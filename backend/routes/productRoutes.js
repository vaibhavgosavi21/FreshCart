const router = require('express').Router();
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { productRules } = require('../validators/rules');

// Public
router.get('/',    getProducts);
router.get('/:id', getProductById);

// Admin only
router.post('/',    protect, adminOnly, productRules, validate, createProduct);
router.put('/:id',  protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
