const router = require('express').Router();
const { getWallet, addMoney } = require('../controllers/walletController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { walletRules } = require('../validators/rules');

router.get('/',     protect, getWallet);
router.post('/add', protect, walletRules, validate, addMoney);

module.exports = router;
