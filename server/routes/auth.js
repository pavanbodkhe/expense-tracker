const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe, updateBudget } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.put('/budget', protect, updateBudget);

module.exports = router;
