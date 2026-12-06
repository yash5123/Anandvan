const router = require('express').Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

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
      limit = 24,
      madeBy,
    } = req.query;

    const filter = {};

    if (category && category !== 'All') filter.category = category;
    if (fabric) filter.fabric = { $regex: escapeRegex(fabric), $options: 'i' };
    if (color) filter.colors = { $in: Array.isArray(color) ? color : [color] };
    if (madeBy) filter.madeBy = madeBy;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search && search.trim()) {
      const regex = { $regex: escapeRegex(search.trim()), $options: 'i' };
      filter.$or = [{ name: regex }, { description: regex }, { fabric: regex }, { category: regex }];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 24));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('madeBy', 'name slug craftSpecialty photos')
        .sort(sort)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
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
 * Get single product by ObjectId or slug
 */
router.get('/:slug', async (req, res, next) => {
  try {
    const identifier = req.params.slug;
    const query = mongoose.Types.ObjectId.isValid(identifier)
      ? { $or: [{ _id: identifier }, { slug: identifier }] }
      : { slug: identifier };

    const product = await Product.findOne(query)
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
