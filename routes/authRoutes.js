const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { userValidators } = require('../middleware/validators');

router.post('/register', userValidators.register, register);
router.post('/login', userValidators.login, login);
router.get('/me', protect, getMe);

module.exports = router;