const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/admin');
const { handleMultipleUpload } = require('../middleware/upload');
const {
  validate,
  productSchema,
  productUpdateSchema,
  residentSchema,
  residentUpdateSchema,
} = require('../utils/validators');
const { deleteFromCloudinary } = require('../config/cloudinary');
const { sendEmail } = require('../config/email');
const { shippingUpdateEmail } = require('../utils/emailTemplates');

const escapeCsvCell = (value) => {
  const str = String(value ?? '').replace(/[\r\n]+/g, ' ');
  // Neutralize spreadsheet formula prefixes (=, +, -, @, tab)
  const safe = /^[=+\-@\t]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
};

const Resident = require('../models/Resident');
const Product = require('../models/Product');
const Donation = require('../models/Donation');
const Order = require('../models/Order');
const Gallery = require('../models/Gallery');
const User = require('../models/User');

// All admin routes require auth + admin role
router.use(requireAuth, requireAdmin);

// 
// Dashboard
// 

/**
 * GET /api/admin/dashboard
 * Admin dashboard stats
 */
router.get('/dashboard', async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalDonations,
      todayDonations,
      totalOrders,
      todayOrders,
      totalResidents,
      totalProducts,
      totalUsers,
      recentOrders,
      topProducts,
    ] = await Promise.all([
      Donation.aggregate([{ $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }]),
      Donation.aggregate([
        { $match: { createdAt: { $gte: today } } },
        { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
      ]),
      Order.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: today } }),
      Resident.countDocuments(),
      Product.countDocuments(),
      User.countDocuments(),
      Order.find()
        .populate('user', 'name email')
        .sort('-createdAt')
        .limit(5)
        .lean(),
      Product.find()
        .sort('-createdAt')
        .limit(5)
        .select('name price stock category')
        .lean(),
    ]);

    res.json({
      success: true,
      data: {
        donations: {
          total: totalDonations[0]?.total || 0,
          count: totalDonations[0]?.count || 0,
          todayTotal: todayDonations[0]?.total || 0,
          todayCount: todayDonations[0]?.count || 0,
        },
        orders: {
          total: totalOrders,
          today: todayOrders,
        },
        residents: totalResidents,
        products: totalProducts,
        users: totalUsers,
        recentOrders,
        topProducts,
      },
    });
  } catch (error) {
    next(error);
  }
});

// 
// Residents CRUD
// 

/**
 * POST /api/admin/residents
 * Create a new resident
 */
router.post('/residents', handleMultipleUpload('residents'), validate(residentSchema), async (req, res, next) => {
  try {
    const data = req.validatedBody;
    if (req.cloudinaryResults?.length > 0) {
      data.photos = req.cloudinaryResults.map((r) => r.url);
    }
    const resident = await Resident.create(data);
    res.status(201).json({ success: true, data: resident });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/admin/residents/:id
 * Update a resident (allowlisted + Joi validated, triggers slug pre-save hook)
 */
router.put(
  '/residents/:id',
  handleMultipleUpload('residents'),
  validate(residentUpdateSchema),
  async (req, res, next) => {
    try {
      const resident = await Resident.findById(req.params.id);
      if (!resident) {
        return res.status(404).json({ success: false, message: 'Resident not found.' });
      }

      const allowedFields = ['name', 'age', 'condition', 'yearsAtAnandVan', 'craftSpecialty', 'bio', 'featured'];
      for (const field of allowedFields) {
        if (req.validatedBody[field] !== undefined) {
          resident[field] = req.validatedBody[field];
        }
      }

      if (req.cloudinaryResults?.length > 0) {
        const newPhotos = req.cloudinaryResults.map((r) => r.url);
        resident.photos = [...resident.photos, ...newPhotos];
      }

      await resident.save();
      res.json({ success: true, data: resident });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/admin/residents/:id
 * Delete a resident
 */
router.delete('/residents/:id', async (req, res, next) => {
  try {
    const resident = await Resident.findByIdAndDelete(req.params.id);
    if (!resident) {
      return res.status(404).json({ success: false, message: 'Resident not found.' });
    }
    res.json({ success: true, message: 'Resident deleted.' });
  } catch (error) {
    next(error);
  }
});

// 
// Products CRUD
// 

/**
 * POST /api/admin/products
 * Create a new product
 */
router.post('/products', handleMultipleUpload('products'), validate(productSchema), async (req, res, next) => {
  try {
    const data = req.validatedBody;
    if (req.cloudinaryResults?.length > 0) {
      data.images = req.cloudinaryResults.map((r) => r.url);
    }
    const product = await Product.create(data);
    const populated = await Product.findById(product._id).populate('madeBy', 'name slug');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/admin/products/:id
 * Update a product (allowlisted + Joi validated, triggers slug pre-save hook)
 */
router.put(
  '/products/:id',
  handleMultipleUpload('products'),
  validate(productUpdateSchema),
  async (req, res, next) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found.' });
      }

      const allowedFields = [
        'name',
        'description',
        'price',
        'category',
        'fabric',
        'colors',
        'sizes',
        'madeBy',
        'stock',
        'featured',
      ];
      for (const field of allowedFields) {
        if (req.validatedBody[field] !== undefined) {
          product[field] = req.validatedBody[field];
        }
      }

      if (req.cloudinaryResults?.length > 0) {
        const newImages = req.cloudinaryResults.map((r) => r.url);
        product.images = [...product.images, ...newImages];
      }

      await product.save();
      const populated = await Product.findById(product._id).populate('madeBy', 'name slug');
      res.json({ success: true, data: populated });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/admin/products/:id
 * Delete a product
 */
router.delete('/products/:id', async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, message: 'Product deleted.' });
  } catch (error) {
    next(error);
  }
});

// 
// Donations Management
// 

/**
 * GET /api/admin/donations
 * List all donations with optional CSV export
 */
router.get('/donations', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, format } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    if (format === 'csv') {
      const allDonations = await Donation.find()
        .populate('donor', 'name email')
        .populate('earmarkedResident', 'name')
        .sort('-createdAt')
        .lean();

      const csvHeader = 'Date,Donor,Email,Amount,Cause,Frequency,Transaction ID,Public,Message\n';
      const csvRows = allDonations
        .map((d) => {
          const name = d.donor?.name || d.guestDonor?.name || 'Anonymous';
          const email = d.donor?.email || d.guestDonor?.email || '';
          const date = new Date(d.createdAt).toISOString().split('T')[0];
          return [
            date,
            escapeCsvCell(name),
            escapeCsvCell(email),
            d.amount,
            escapeCsvCell(d.cause),
            escapeCsvCell(d.frequency),
            escapeCsvCell(d.transactionId || ''),
            d.isPublic,
            escapeCsvCell(d.message || ''),
          ].join(',');
        })
        .join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=anandvan_donations.csv');
      return res.send(csvHeader + csvRows);
    }

    const [donations, total] = await Promise.all([
      Donation.find()
        .populate('donor', 'name email photo')
        .populate('earmarkedResident', 'name slug')
        .sort('-createdAt')
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Donation.countDocuments(),
    ]);

    res.json({
      success: true,
      data: donations,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
});

// 
// Orders Management
// 

/**
 * GET /api/admin/orders
 * List all orders
 */
router.get('/orders', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const filter = {};
    if (status) filter.status = status;

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('user', 'name email photo')
        .populate('items.product', 'name slug images')
        .sort('-createdAt')
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: orders,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/admin/orders/:id/status
 * Update order status
 */
router.put('/orders/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: `Invalid status. Must be: ${validStatuses.join(', ')}` });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    // Send shipping update email
    if (order.user?.email && ['shipped', 'delivered', 'cancelled'].includes(status)) {
      const emailData = shippingUpdateEmail(order.user.name, order._id, status);
      sendEmail({ to: order.user.email, ...emailData });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

// 
// Gallery Management
// 

/**
 * POST /api/admin/gallery
 * Upload gallery images
 */
router.post('/gallery', handleMultipleUpload('gallery'), async (req, res, next) => {
  try {
    const { category, caption } = req.body;

    if (!req.cloudinaryResults || req.cloudinaryResults.length === 0) {
      return res.status(400).json({ success: false, message: 'No images uploaded.' });
    }

    const images = await Gallery.insertMany(
      req.cloudinaryResults.map((r) => ({
        imageUrl: r.url,
        publicId: r.publicId,
        category: category || 'Daily Life',
        caption: caption || '',
        uploadedBy: req.user._id,
      }))
    );

    res.status(201).json({ success: true, data: images });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/admin/gallery/:id
 * Delete a gallery image
 */
router.delete('/gallery/:id', async (req, res, next) => {
  try {
    const image = await Gallery.findByIdAndDelete(req.params.id);
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found.' });
    }

    // Delete from Cloudinary
    if (image.publicId) {
      await deleteFromCloudinary(image.publicId);
    }

    res.json({ success: true, message: 'Image deleted.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
