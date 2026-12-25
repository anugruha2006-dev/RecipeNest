
const express = require('express');
const router = express.Router();

const recipeController = require('../controllers/recipeController');

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Get all recipes
router.get('/', recipeController.getAllRecipes);

// Get recipe by ID
router.get('/:id', recipeController.getRecipeById);

// Match ingredients
router.post('/match', recipeController.findRecipesByIngredients);

// Add recipe
router.post(
    '/',
    protect,
    upload.single('image'),
    recipeController.addRecipe
);

// Update recipe
router.put('/:id', protect, recipeController.updateRecipe);

// Delete recipe
router.delete('/:id', protect, recipeController.deleteRecipe);

module.exports = router;
