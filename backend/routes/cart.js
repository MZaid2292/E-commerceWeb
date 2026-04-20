const express = require('express');
const router = express.Router();
const { addToCart, getCart, updateCart, removeFromCart } = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

// All cart routes require authentication
router.use(protect);

// @route   POST /api/cart/add
// @access  Private
router.post('/add', addToCart);

// @route   GET /api/cart
// @access  Private
router.get('/', getCart);

// @route   PUT /api/cart/update
// @access  Private
router.put('/update', updateCart);

// @route   DELETE /api/cart/remove/:id
// @access  Private
router.delete('/remove/:id', removeFromCart);

module.exports = router;
