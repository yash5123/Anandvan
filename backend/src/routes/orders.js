const router = require('express').Router();
const crypto = require('crypto');
const razorpay = require('../config/razorpay');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Donation = require('../models/Donation');
const { requireAuth } = require('../middleware/auth');
const { paymentLimiter } = require('../middleware/rateLimiter');
const { validate, orderSchema } = require('../utils/validators');
const { sendEmail } = require('../config/email');
const { orderConfirmationEmail } = require('../utils/emailTemplates');

/**
 * POST /api/orders/cod
 * Create a simple Cash on Delivery order (Mock endpoint for frontend checkout)
 */
router.post('/cod', requireAuth, async (req, res, next) => {
  try {
    const { items, address, total } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    const orderItems = items.map(item => ({
      productName: item.title || item.name || 'Product',
      productImage: item.image || '',
      quantity: item.quantity || 1,
      price: item.price || 0
    }));

    // Map frontend formData fields to the Order model's addressSchema
    const mappedAddress = {
      fullName: address.name || address.fullName || '',
      line1: address.address || address.line1 || '',
      line2: address.line2 || '',
      city: address.city || '',
      state: address.state || 'N/A',
      pincode: address.pincode || '',
      phone: address.phone || '',
    };

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      total: total,
      address: mappedAddress,
      status: 'pending'
    });

    res.json({
      success: true,
      message: 'Order created successfully',
      data: { orderId: order.orderNumber }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/orders/:id/deliver
 * Mark an order as delivered (user self-service)
 */
router.patch('/:id/deliver', requireAuth, async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    if (order.status === 'delivered') {
      return res.status(400).json({ success: false, message: 'Order is already marked as delivered.' });
    }

    if (order.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Cannot deliver a cancelled order.' });
    }

    order.status = 'delivered';
    await order.save();

    res.json({
      success: true,
      message: 'Order marked as delivered!',
      data: { orderId: order._id, status: order.status },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/orders/create
 * Create a Razorpay order for cart checkout
 */
router.post(
  '/create',
  paymentLimiter,
  requireAuth,
  validate(orderSchema),
  async (req, res, next) => {
    try {
      const { items, address, roundUpDonation } = req.validatedBody;

      // Verify products exist and calculate total
      let total = 0;
      const orderItems = [];

      for (const item of items) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({
            success: false,
            message: `Product not found: ${item.product}`,
          });
        }
        if (product.stock < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `Insufficient stock for ${product.name}. Available: ${product.stock}`,
          });
        }

        orderItems.push({
          product: product._id,
          quantity: item.quantity,
          price: product.price,
        });
        total += product.price * item.quantity;
      }

      // Add round-up donation
      const donationAmount = roundUpDonation || 0;
      const chargeTotal = total + donationAmount;

      // Create Razorpay order
      const razorpayOrder = await razorpay.orders.create({
        amount: Math.round(chargeTotal * 100), // paise
        currency: 'INR',
        receipt: `order_${Date.now()}`,
        notes: {
          userId: req.user._id.toString(),
          roundUpDonation: donationAmount,
        },
      });

      // Create order in DB (pending)
      const order = await Order.create({
        user: req.user._id,
        items: orderItems,
        total,
        roundUpDonation: donationAmount,
        address,
        razorpayOrderId: razorpayOrder.id,
        status: 'pending',
      });

      res.json({
        success: true,
        data: {
          orderId: order._id,
          razorpayOrderId: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          keyId: process.env.RAZORPAY_KEY_ID,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/orders/verify
 * Verify Razorpay payment and confirm order
 */
router.post('/verify', requireAuth, async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed.' });
    }

    // Update order
    const order = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
      user: req.user._id,
    }).populate('items.product', 'name stock');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    order.razorpayPaymentId = razorpay_payment_id;
    order.status = 'confirmed';
    await order.save();

    // Reduce stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product._id || item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    // If round-up donation, create a donation record
    if (order.roundUpDonation > 0) {
      await Donation.create({
        donor: req.user._id,
        amount: order.roundUpDonation,
        cause: 'General',
        frequency: 'one-time',
        razorpayPaymentId: razorpay_payment_id,
        razorpayOrderId: razorpay_order_id,
        message: 'Round-up donation from order',
      });
    }

    // Send order confirmation email
    if (req.user.email) {
      const populatedOrder = await Order.findById(order._id).populate('items.product', 'name');
      const emailData = orderConfirmationEmail(populatedOrder, req.user.name);
      sendEmail({ to: req.user.email, ...emailData });
    }

    res.json({
      success: true,
      message: 'Order confirmed successfully!',
      data: { orderId: order._id, status: order.status },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
