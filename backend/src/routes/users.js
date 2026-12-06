const router = require('express').Router();
const mongoose = require('mongoose');
const { requireAuth } = require('../middleware/auth');
const { validate, profileUpdateSchema } = require('../utils/validators');
const Order = require('../models/Order');
const Donation = require('../models/Donation');
const Product = require('../models/Product');
const User = require('../models/User');

// All user routes require authentication
router.use(requireAuth);

/**
 * GET /api/users/me/orders
 * Get current user's order history
 */
router.get('/me/orders', async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [orders, total] = await Promise.all([
      Order.find({ user: req.user._id })
        .populate('items.product', 'name slug images price')
        .sort('-createdAt')
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Order.countDocuments({ user: req.user._id }),
    ]);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/users/me/donations
 * Get current user's donation history
 */
router.get('/me/donations', async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [donations, total] = await Promise.all([
      Donation.find({ donor: req.user._id })
        .populate('earmarkedResident', 'name slug')
        .sort('-createdAt')
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Donation.countDocuments({ donor: req.user._id }),
    ]);

    res.json({
      success: true,
      data: donations,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/users/me/wishlist
 * Get current user's wishlist products
 */
router.get('/me/wishlist', async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'wishlist',
        select: 'name slug price images category madeBy',
        populate: { path: 'madeBy', select: 'name slug' },
      })
      .lean();

    res.json({ success: true, data: user.wishlist || [] });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/users/me/wishlist/:productId
 * Toggle a product in the user's wishlist
 */
router.put('/me/wishlist/:productId', async (req, res, next) => {
  try {
    const { productId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ success: false, message: 'Invalid product ID.' });
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const user = await User.findById(req.user._id);
    const exists = user.wishlist.some((id) => id.toString() === productId);

    if (exists) {
      // Remove from wishlist
      user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
      await user.save();
      res.json({ success: true, message: 'Removed from wishlist.', inWishlist: false });
    } else {
      // Add to wishlist
      user.wishlist.push(product._id);
      await user.save();
      res.json({ success: true, message: 'Added to wishlist.', inWishlist: true });
    }
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/users/me/profile
 * Update user profile (phone, city)
 */
router.put('/me/profile', validate(profileUpdateSchema), async (req, res, next) => {
  try {
    const { phone, city } = req.validatedBody;
    const update = {};
    if (phone !== undefined) update.phone = phone;
    if (city !== undefined) update.city = city;

    const user = await User.findByIdAndUpdate(req.user._id, update, {
      new: true,
      runValidators: true,
    }).select('-__v');

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
