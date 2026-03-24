const Razorpay = require('razorpay');
const crypto   = require('crypto');
const Order    = require('../models/Order');
const Product  = require('../models/Product');

// Initialize lazily so dotenv is already loaded when first request hits
const getRazorpay = () => new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ── POST /api/razorpay/create-order ──────────────────────────────────────────
const createRazorpayOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || isNaN(amount) || Number(amount) <= 0)
      return res.status(400).json({ success: false, message: 'Invalid amount' });

    const razorpayOrder = await getRazorpay().orders.create({
      amount:   Math.round(Number(amount) * 100),
      currency: 'INR',
      receipt:  `receipt_${Date.now()}`,
    });

    res.json({
      success:  true,
      orderId:  razorpayOrder.id,
      amount:   razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId:    process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('Razorpay create-order error:', err);
    res.status(500).json({ success: false, message: err.error?.description || err.message });
  }
};

// ── POST /api/razorpay/verify ─────────────────────────────────────────────────
// Verifies Razorpay signature, then creates the app order
const verifyAndPlaceOrder = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      // app order data
      items, deliverySlot, deliveryAddress,
    } = req.body;

    // ── Signature verification ────────────────────────────────────────────────
    const body      = razorpay_order_id + '|' + razorpay_payment_id;
    const expected  = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expected !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    // ── Build order items + validate stock ────────────────────────────────────
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product || !product.isAvailable)
        return res.status(400).json({ success: false, message: `Product "${item.name || item.product}" is unavailable` });
      if (product.stock < item.quantity)
        return res.status(400).json({ success: false, message: `Insufficient stock for "${product.name}"` });

      totalAmount += product.price * item.quantity;
      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity: item.quantity });
    }

    // ── Deduct stock ──────────────────────────────────────────────────────────
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    // ── Create order ──────────────────────────────────────────────────────────
    const order = await Order.create({
      user:            req.user._id,
      items:           orderItems,
      totalAmount,
      deliverySlot,
      deliveryAddress,
      paymentMethod:   'razorpay',
      isPaid:          true,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
    });

    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createRazorpayOrder, verifyAndPlaceOrder };
