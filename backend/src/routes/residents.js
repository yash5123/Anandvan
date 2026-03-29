const router = require('express').Router();
const Resident = require('../models/Resident');

/**
 * GET /api/residents
 * List residents with filtering and search
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      search,
      craftSpecialty,
      featured,
      sort = 'name',
      page = 1,
      limit = 20,
    } = req.query;

    const filter = {};

    if (craftSpecialty) filter.craftSpecialty = { $regex: craftSpecialty, $options: 'i' };
    if (featured === 'true') filter.featured = true;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { craftSpecialty: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [residents, total] = await Promise.all([
      Resident.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Resident.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: residents,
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
 * GET /api/residents/featured
 * Get featured residents (for homepage carousel)
 */
router.get('/featured', async (req, res, next) => {
  try {
    const residents = await Resident.find({ featured: true })
      .sort('-createdAt')
      .limit(5)
      .lean();

    res.json({ success: true, data: residents });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/residents/:slug
 * Get single resident by slug with their products
 */
router.get('/:slug', async (req, res, next) => {
  try {
    const resident = await Resident.findOne({ slug: req.params.slug }).lean();

    if (!resident) {
      return res.status(404).json({ success: false, message: 'Resident not found.' });
    }

    // Manually populate products (since lean() doesn't support virtuals)
    const Product = require('../models/Product');
    const products = await Product.find({ madeBy: resident._id })
      .select('name slug price images category')
      .lean();

    res.json({ success: true, data: { ...resident, products } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
