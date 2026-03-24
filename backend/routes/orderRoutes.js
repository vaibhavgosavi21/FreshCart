const router = require('express').Router();
const {
  placeOrder, getMyOrders, getOrderById,
  getAllOrders, updateOrderStatus, getDashboardStats,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { orderRules } = require('../validators/rules');

// ── IMPORTANT: specific routes must come before /:id param route ──────────────
router.get('/my',          protect, getMyOrders);
router.get('/admin/all',   protect, adminOnly, getAllOrders);
router.get('/admin/stats', protect, adminOnly, getDashboardStats);

// ── General ───────────────────────────────────────────────────────────────────
router.post('/',            protect, orderRules, validate, placeOrder);
router.get('/:id',          protect, getOrderById);
router.put('/:id/status',   protect, adminOnly, updateOrderStatus);

module.exports = router;
