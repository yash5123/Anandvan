const router = require('express').Router();
const crypto = require('crypto');
const razorpay = require('../config/razorpay');
const Donation = require('../models/Donation');
const { optionalAuth } = require('../middleware/auth');
const { paymentLimiter } = require('../middleware/rateLimiter');
const { validate, donationSchema } = require('../utils/validators');
const { sendEmail } = require('../config/email');
const { donationThankYouEmail } = require('../utils/emailTemplates');
const { generateReceipt } = require('../utils/generateReceipt');
const { uploadToCloudinary } = require('../config/cloudinary');

/**
 * POST /api/donations/create-order
 * Create a Razorpay order for a donation
 */
router.post(
  '/create-order',
  paymentLimiter,
  optionalAuth,
  validate(donationSchema),
  async (req, res, next) => {
    try {
      const { amount, cause, frequency, name, email, isPublic, message, earmarkedResident } =
        req.validatedBody;

      // Create Razorpay order
      const order = await razorpay.orders.create({
        amount: Math.round(amount * 100), // Razorpay expects paise
        currency: 'INR',
        receipt: `donation_${Date.now()}`,
        notes: {
          cause,
          frequency,
          donorName: req.user?.name || name || 'Anonymous',
          donorEmail: req.user?.email || email || '',
        },
      });

      res.json({
        success: true,
        data: {
          orderId: order.id,
          amount: order.amount,
          currency: order.currency,
          keyId: process.env.RAZORPAY_KEY_ID,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/donations/verify
 * Verify Razorpay payment and record the donation
 */
router.post('/verify', optionalAuth, async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      cause,
      frequency,
      name,
      email,
      isPublic,
      message,
      earmarkedResident,
    } = req.body;

    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed.' });
    }

    // Create donation record
    const donationData = {
      amount,
      cause: cause || 'Any',
      frequency: frequency || 'one-time',
      razorpayPaymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      isPublic: isPublic || false,
      message: message || '',
      earmarkedResident: earmarkedResident || null,
    };

    if (req.user) {
      donationData.donor = req.user._id;
    } else {
      donationData.guestDonor = { name: name || 'Anonymous', email: email || '' };
    }

    const donation = await Donation.create(donationData);

    // Generate 80G receipt PDF
    const donorName = req.user?.name || name || 'Anonymous';
    const donorEmail = req.user?.email || email || '';

    try {
      const pdfBuffer = await generateReceipt(donation, donorName, donorEmail);
      
      // Upload receipt to Cloudinary
      const receiptResult = await uploadToCloudinary(pdfBuffer, 'anandvan/receipts');
      donation.receiptUrl = receiptResult.url;
      await donation.save();

      // Send thank you email with receipt
      if (donorEmail) {
        const emailData = donationThankYouEmail(donorName, amount, cause || 'General');
        sendEmail({
          to: donorEmail,
          ...emailData,
          attachments: [
            {
              filename: `AnandVan_Receipt_${donation._id.toString().slice(-8).toUpperCase()}.pdf`,
              content: pdfBuffer,
              contentType: 'application/pdf',
            },
          ],
        });
      }
    } catch (receiptErr) {
      console.error('Receipt generation/email error:', receiptErr.message);
      // Don't fail the donation — receipt is a bonus
    }

    res.json({
      success: true,
      message: 'Donation successful! Thank you for your generosity.',
      data: {
        donationId: donation._id,
        amount: donation.amount,
        cause: donation.cause,
        receiptUrl: donation.receiptUrl,
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/donations/mock-donate
 * Mock donation endpoint for testing/demo without real payment gateway
 */
router.post('/mock-donate', optionalAuth, async (req, res, next) => {
  try {
    const { amount, cause, frequency, name, email, message } = req.body;

    // Create donation record
    const donationData = {
      amount,
      cause: cause || 'Any',
      frequency: frequency || 'one-time',
      razorpayPaymentId: 'mock_pay_' + Date.now(),
      razorpayOrderId: 'mock_order_' + Date.now(),
      isPublic: true, // Always make public for leaderboard demo
      message: message || '',
    };

    if (req.user) {
      donationData.donor = req.user._id;
    } else {
      donationData.guestDonor = { name: name || 'Anonymous', email: email || '' };
    }

    const donation = await Donation.create(donationData);

    res.json({
      success: true,
      message: 'Mock donation successful!',
      data: {
        donationId: donation._id,
        amount: donation.amount,
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/donations/leaderboard
 * Public donor wall — only shows isPublic donations
 */
router.get('/leaderboard', async (req, res, next) => {
  try {
    const { limit = 20 } = req.query;

    const donations = await Donation.find({ isPublic: true })
      .populate('donor', 'name photo')
      .sort('-createdAt')
      .limit(Number(limit))
      .select('amount cause message donor guestDonor createdAt')
      .lean();

    // Format for display
    const leaderboard = donations.map((d) => ({
      name: d.donor?.name || d.guestDonor?.name || 'Anonymous',
      photo: d.donor?.photo || null,
      amount: d.amount,
      cause: d.cause,
      message: d.message,
      date: d.createdAt,
    }));

    res.json({ success: true, data: leaderboard });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/donations/total
 * Total donation amount (for homepage stats)
 */
router.get('/total', async (req, res, next) => {
  try {
    const result = await Donation.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]);

    const total = result[0]?.total || 0;
    const count = result[0]?.count || 0;

    res.json({ success: true, data: { total, count } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
