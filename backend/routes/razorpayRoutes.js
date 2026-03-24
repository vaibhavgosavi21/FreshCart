const router = require('express').Router();
const { createRazorpayOrder, verifyAndPlaceOrder } = require('../controllers/razorpayController');
const { protect } = require('../middleware/auth');

router.post('/create-order', protect, createRazorpayOrder);
router.post('/verify',       protect, verifyAndPlaceOrder);

module.exports = router;
