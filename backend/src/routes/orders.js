const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { requireAuth } = require('../middleware/auth');
const { paymentLimiter } = require('../middleware/rateLimiter');
const { validate, orderSchema } = require('../utils/validators');
const { sendEmail } = require('../config/email');
const { orderConfirmationEmail } = require('../utils/emailTemplates');

/**
 * POST /api/orders/cod
 * Create a Cash on Delivery order with server-side pricing & stock verification
 */
router.post('/cod', requireAuth, paymentLimiter, validate(orderSchema), async (req, res, next) => {
  const decrementedItems = [];

  try {
    const { items, address, roundUpDonation = 0 } = req.validatedBody;

    // Combine duplicate product entries in cart
    const quantityById = new Map();
    for (const item of items) {
      quantityById.set(item.product, (quantityById.get(item.product) || 0) + item.quantity);
    }

    const productIds = Array.from(quantityById.keys());
    const dbProducts = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(dbProducts.map((p) => [p._id.toString(), p]));

    for (const id of productIds) {
      if (!productMap.has(id)) {
        return res.status(404).json({ success: false, message: 'One or more products were not found.' });
      }
    }

    const orderItems = [];
    let subtotal = 0;

    // Atomically reserve stock per product
    for (const [productId, quantity] of quantityById.entries()) {
      const updated = await Product.findOneAndUpdate(
        { _id: productId, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
      );

      if (!updated) {
        const product = productMap.get(productId);
        // Roll back previously reserved items
        await Promise.all(
          decrementedItems.map((entry) =>
            Product.findByIdAndUpdate(entry.product, { $inc: { stock: entry.quantity } })
          )
        );
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Only ${product.stock} left.`,
        });
      }

      decrementedItems.push({ product: productId, quantity });
      subtotal += updated.price * quantity;
      orderItems.push({
        product: updated._id,
        productName: updated.name,
        productImage: updated.images?.[0] || '',
        quantity,
        price: updated.price,
      });
    }

    const serverTotal = subtotal + roundUpDonation;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      total: serverTotal,
      roundUpDonation,
      address,
      status: 'pending',
    });

    if (req.user.email) {
      const emailData = orderConfirmationEmail(order, req.user.name);
      sendEmail({ to: req.user.email, ...emailData });
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: {
        orderId: order.orderNumber,
        id: order._id,
        total: order.total,
      },
    });
  } catch (error) {
    if (decrementedItems.length > 0) {
      await Promise.all(
        decrementedItems.map((entry) =>
          Product.findByIdAndUpdate(entry.product, { $inc: { stock: entry.quantity } })
        )
      ).catch(() => {});
    }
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

module.exports = router;
