const express = require('express');
const router = express.Router();
const { toggleFavorite, getFavorites, checkFavorite } = require('../controllers/favoritesController');
const { protect } = require('../middleware/auth');

// All favorites routes require authentication
router.use(protect);

// @route   POST /api/favorites/toggle
// @access  Private
router.post('/toggle', toggleFavorite);

// @route   GET /api/favorites
// @access  Private
router.get('/', getFavorites);

// @route   GET /api/favorites/check/:productId
// @access  Private
router.get('/check/:productId', checkFavorite);

module.exports = router;
