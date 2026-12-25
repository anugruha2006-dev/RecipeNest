const express = require('express');
const router = express.Router();

const {
    addFavourite,
    getFavourites,
    removeFavourite
} = require('../controllers/favouriteController');

const { protect } = require('../middleware/authMiddleware');

// Add recipe to favourites
router.post('/', protect, addFavourite);

// Get all favourite recipes
router.get('/', protect, getFavourites);

// Remove recipe from favourites
router.delete('/:id', protect, removeFavourite);

module.exports = router;