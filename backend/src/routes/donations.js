const crypto = require('crypto');
const router = require('express').Router();
const Donation = require('../models/Donation');
const { requireAuth } = require('../middleware/auth');
const { paymentLimiter } = require('../middleware/rateLimiter');
const { validate, donationSchema } = require('../utils/validators');
const { sendEmail } = require('../config/email');
const { donationThankYouEmail } = require('../utils/emailTemplates');
const { generateReceipt } = require('../utils/generateReceipt');

/**
 * POST /api/donations/mock-donate
 * Authenticated donation endpoint with Joi validation & PDF receipt generation
 */
router.post('/mock-donate', requireAuth, paymentLimiter, validate(donationSchema), async (req, res, next) => {
  try {
    const { amount, cause, frequency, name, email, isPublic, message, earmarkedResident } = req.validatedBody;
    const transactionId = `AV-DON-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const donationData = {
      donor: req.user._id,
      amount,
      cause,
      frequency,
      isPublic,
      message: message || '',
      transactionId,
      ...(earmarkedResident ? { earmarkedResident } : {}),
    };

    const donation = await Donation.create(donationData);

    const donorName = name?.trim() || req.user.name || 'Donor';
    const donorEmail = email?.trim() || req.user.email;

    if (donorEmail) {
      generateReceipt(donation, donorName, donorEmail)
        .then((pdfBuffer) => {
          const emailPayload = donationThankYouEmail(donorName, donation.amount, donation.cause);
          return sendEmail({
            to: donorEmail,
            ...emailPayload,
            attachments: [
              {
                filename: `AnandVan-Receipt-${donation._id.toString().slice(-8).toUpperCase()}.pdf`,
                content: pdfBuffer,
                contentType: 'application/pdf',
              },
            ],
          });
        })
        .catch((err) => console.error('Receipt email generation failed:', err.message));
    }

    res.status(201).json({
      success: true,
      message: 'Donation successful!',
      data: {
        donationId: donation._id,
        amount: donation.amount,
        transactionId: donation.transactionId,
        cause: donation.cause,
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/donations/:id/receipt
 * Download PDF 80G receipt for a donation (donor or admin)
 */
router.get('/:id/receipt', requireAuth, async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id).populate('donor', 'name email').lean();

    if (!donation) {
      return res.status(404).json({ success: false, message: 'Donation not found.' });
    }

    const isOwner = donation.donor?._id?.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    const donorName = donation.donor?.name || donation.guestDonor?.name || req.user.name || 'Donor';
    const donorEmail = donation.donor?.email || donation.guestDonor?.email || req.user.email || '';
    const pdfBuffer = await generateReceipt(donation, donorName, donorEmail);
    const shortId = donation._id.toString().slice(-8).toUpperCase();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=AnandVan-Receipt-${shortId}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/donations/leaderboard
 * Public donor wall - only shows isPublic donations
 */
router.get('/leaderboard', async (req, res, next) => {
  try {
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const sortBy = req.query.sort === 'amount' ? { amount: -1, createdAt: -1 } : { createdAt: -1 };

    const donations = await Donation.find({ isPublic: true })
      .populate('donor', 'name photo')
      .sort(sortBy)
      .limit(limit)
      .select('amount cause message donor guestDonor createdAt')
      .lean();

    const leaderboard = donations.map((d) => ({
      id: d._id,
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
