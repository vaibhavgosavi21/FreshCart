const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:    { type: String, required: true },
  image:   { type: String, default: '' },
  price:   { type: Number, required: true },
  quantity:{ type: Number, required: true, min: [1, 'Quantity must be at least 1'] },
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], validate: { validator: (v) => v.length > 0, message: 'Order must have at least one item' } },
    totalAmount:     { type: Number, required: true, min: 0 },
    deliverySlot:    { type: String, required: [true, 'Delivery slot is required'] },
    deliveryAddress: { type: String, required: [true, 'Delivery address is required'], trim: true },
    paymentMethod:   { type: String, enum: ['wallet', 'cod', 'razorpay'], default: 'wallet' },
    isPaid:          { type: Boolean, default: false },
    razorpayOrderId:   { type: String, default: '' },
    razorpayPaymentId: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
