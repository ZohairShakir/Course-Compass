const express = require('express');
const router = express.Router();
const { signup, login, protected } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Admin routes
router.post('/signup', signup);
router.post('/login', login);
router.get('/protected', protect, protected);

module.exports = router;