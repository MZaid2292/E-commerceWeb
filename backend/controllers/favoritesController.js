const User = require('../models/User');

// @desc    Toggle favorite
// @route   POST /api/favorites/toggle
// @access  Private
exports.toggleFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;

    if (!productId) {
      return res.status(400).json({ error: 'Please provide productId' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const favoriteIndex = user.favorites.indexOf(productId);

    if (favoriteIndex > -1) {
      // Remove from favorites
      user.favorites.splice(favoriteIndex, 1);
    } else {
      // Add to favorites
      user.favorites.push(productId);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Favorite toggled',
      data: user.favorites
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get favorites
// @route   GET /api/favorites
// @access  Private
exports.getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate('favorites');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      success: true,
      count: user.favorites.length,
      data: user.favorites
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Check if product is in favorites
// @route   GET /api/favorites/check/:productId
// @access  Private
exports.checkFavorite = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isFavorite = user.favorites.includes(productId);

    res.status(200).json({
      success: true,
      isFavorite
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
