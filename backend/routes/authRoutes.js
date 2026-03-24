const router = require('express').Router();
const { register, login, getProfile, updateProfile, getAllUsers } = require('../controllers/authController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { registerRules, loginRules } = require('../validators/rules');

router.post('/register', registerRules, validate, register);
router.post('/login',    loginRules,    validate, login);
router.get('/profile',   protect, getProfile);
router.put('/profile',   protect, updateProfile);
router.get('/users',     protect, adminOnly, getAllUsers);

module.exports = router;
