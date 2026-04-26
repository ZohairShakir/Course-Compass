const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../controllers/recommendationController');

// Recommendation routes
router.post('/', getRecommendations);

module.exports = router;