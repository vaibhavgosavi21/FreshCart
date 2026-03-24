const { body } = require('express-validator');

// ── Auth ──────────────────────────────────────────────────────────────────────
const registerRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2–50 characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Enter a valid email address')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),

  body('phone')
    .optional()
    .isMobilePhone().withMessage('Enter a valid phone number'),
];

const loginRules = [
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// ── Products ──────────────────────────────────────────────────────────────────
const productRules = [
  body('name').trim().notEmpty().withMessage('Product name is required').isLength({ max: 100 }).withMessage('Name max 100 chars'),
  body('price').notEmpty().withMessage('Price is required').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').notEmpty().withMessage('Category is required')
    .isIn(['Fruits','Vegetables','Dairy','Bakery','Beverages','Snacks','Meat','Frozen','Personal Care','Household'])
    .withMessage('Invalid category'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
];

// ── Orders ────────────────────────────────────────────────────────────────────
const orderRules = [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('items.*.product').notEmpty().withMessage('Each item must have a product ID'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('deliverySlot').notEmpty().withMessage('Delivery slot is required'),
  body('deliveryAddress').trim().notEmpty().withMessage('Delivery address is required'),
  body('paymentMethod').optional().isIn(['wallet', 'cod']).withMessage('Payment method must be wallet or cod'),
];

// ── Wallet ────────────────────────────────────────────────────────────────────
const walletRules = [
  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isFloat({ min: 1, max: 10000 }).withMessage('Amount must be between ₹1 and ₹10,000'),
];

module.exports = { registerRules, loginRules, productRules, orderRules, walletRules };
