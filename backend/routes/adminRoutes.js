
const express = require('express');
const router = express.Router();

const {
    getAllUsers,
    deleteUser,
    getAllRecipesAdmin,
    deleteRecipeAdmin
} = require('../controllers/adminController');

const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Get all users
router.get('/users', protect, admin, getAllUsers);

// Delete a user
router.delete('/users/:id', protect, admin, deleteUser);

// Get all recipes
router.get('/recipes', protect, admin, getAllRecipesAdmin);

// Delete a recipe
router.delete('/recipes/:id', protect, admin, deleteRecipeAdmin);

module.exports = router;
