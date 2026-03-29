const router = require('express').Router();
const Gallery = require('../models/Gallery');

/**
 * GET /api/gallery
 * List gallery images with optional category filter
 */
router.get('/', async (req, res, next) => {
  try {
    const { category, page = 1, limit = 24 } = req.query;
    const filter = {};

    if (category) filter.category = category;

    const skip = (Number(page) - 1) * Number(limit);

    const [images, total] = await Promise.all([
      Gallery.find(filter)
        .sort('-createdAt')
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Gallery.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: images,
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

module.exports = router;
