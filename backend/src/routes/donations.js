const router = require('express').Router();
const Donation = require('../models/Donation');
const { requireAuth } = require('../middleware/auth');

/**
 * POST /api/donations/mock-donate
 * Donation endpoint for demo
 */
router.post('/mock-donate', requireAuth, async (req, res, next) => {
  try {
    const { amount, cause, frequency, name, email, message } = req.body;

    const donationData = {
      amount,
      cause: cause || 'Any',
      frequency: frequency || 'one-time',
      isPublic: true,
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
      message: 'Donation successful!',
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
