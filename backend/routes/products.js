const express = require('express');
const router = express.Router();
const { getAllProducts, getProduct, searchProducts } = require('../controllers/productController');

// @route   GET /api/products
// @access  Public
router.get('/', getAllProducts);

// @route   GET /api/products/search?q=
// @access  Public
router.get('/search', searchProducts);

// @route   GET /api/products/:id
// @access  Public
router.get('/:id', getProduct);

module.exports = router;
