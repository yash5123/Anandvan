const router = require('express').Router();
const Order = require('../models/Order');
const { requireAuth } = require('../middleware/auth');
const { sendEmail } = require('../config/email');
const { shippingUpdateEmail } = require('../utils/emailTemplates');

/**
 * POST /api/orders/cod
 * Create a Cash on Delivery order
 */
router.post('/cod', requireAuth, async (req, res, next) => {
  try {
    const { items, address, total } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    const orderItems = items.map((item) => ({
      productName: item.title || item.name || 'Product',
      productImage: item.image || '',
      quantity: item.quantity || 1,
      price: item.price || 0,
    }));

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
      status: 'pending',
    });

    res.json({
      success: true,
      message: 'Order created successfully',
      data: { orderId: order.orderNumber },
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

module.exports = router;
