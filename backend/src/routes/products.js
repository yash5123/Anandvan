const router = require('express').Router();
const Product = require('../models/Product');

/**
 * GET /api/products
 * List products with filtering, searching, sorting, and pagination
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      category,
      fabric,
      color,
      minPrice,
      maxPrice,
      search,
      sort = '-createdAt',
      page = 1,
      limit = 12,
      madeBy,
    } = req.query;

    const filter = {};

    if (category) filter.category = category;
    if (fabric) filter.fabric = { $regex: fabric, $options: 'i' };
    if (color) filter.colors = { $in: Array.isArray(color) ? color : [color] };
    if (madeBy) filter.madeBy = madeBy;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('madeBy', 'name slug craftSpecialty photos')
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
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
 * GET /api/products/featured
 * Get featured products (for homepage strip)
 */
router.get('/featured', async (req, res, next) => {
  try {
    const products = await Product.find({ featured: true, stock: { $gt: 0 } })
      .populate('madeBy', 'name slug')
      .sort('-createdAt')
      .limit(6)
      .lean();

    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/products/by-resident/:residentId
 * Products made by a specific resident
 */
router.get('/by-resident/:residentId', async (req, res, next) => {
  try {
    const products = await Product.find({ madeBy: req.params.residentId })
      .populate('madeBy', 'name slug craftSpecialty')
      .sort('-createdAt')
      .lean();

    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/products/:slug
 * Get single product by slug
 */
router.get('/:slug', async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
      .populate('madeBy', 'name slug craftSpecialty bio photos')
      .lean();

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Get related products (same category, exclude current)
    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      stock: { $gt: 0 },
    })
      .populate('madeBy', 'name slug')
      .limit(3)
      .lean();

    res.json({ success: true, data: { ...product, related } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
