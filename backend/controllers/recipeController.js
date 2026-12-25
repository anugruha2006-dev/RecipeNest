
const Recipe = require('../models/recipe');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');
const matchIngredients = require('../utils/matchIngredients');

// Upload image to Cloudinary
const uploadImage = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: 'recipenest' },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result.secure_url);
                }
            }
        );

        streamifier.createReadStream(fileBuffer).pipe(stream);
    });
};

// Add new recipe
const addRecipe = async (req, res) => {
    try {
        console.log('Received recipe request');
        console.log('Request body:', req.body);

        const {
            title,
            description,
            image,
            ingredients,
            instructions,
            category,
            cookingTime,
            servings,
            dietaryType
        } = req.body || {};

        if (!title || !description || !ingredients || !instructions) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }

        const recipeIngredients = typeof ingredients === 'string'
            ? JSON.parse(ingredients)
            : ingredients;

        const recipeInstructions = typeof instructions === 'string'
            ? JSON.parse(instructions)
            : instructions;

        if (!Array.isArray(recipeIngredients) ||
            !Array.isArray(recipeInstructions)) {
            return res.status(400).json({
                message: 'Ingredients and instructions must be arrays'
            });
        }

        let imageUrl = image || '';

        if (req.file) {
            imageUrl = await uploadImage(req.file.buffer);
        }

        const recipe = await Recipe.create({
            title,
            description,
            image: imageUrl,
            ingredients: recipeIngredients,
            instructions: recipeInstructions,
            category,
            cookingTime: Number(cookingTime),
            servings: Number(servings),
            dietaryType,
            author: req.user._id
        });

        res.status(201).json({
            message: 'Recipe added successfully',
            recipe
        });

    } catch (error) {
        console.log('Add Recipe Error:', error);

        res.status(500).json({
            message: error.message
        });
    }
};

// Get all recipes
const getAllRecipes = async (req, res) => {
    try {
        const { search, category, dietaryType } = req.query;

        let filter = {};

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { 'ingredients.name': { $regex: search, $options: 'i' } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (dietaryType) {
            filter.dietaryType = dietaryType;
        }

        const recipes = await Recipe.find(filter)
            .populate('author', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'Recipes fetched successfully',
            count: recipes.length,
            recipes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get recipe by ID
const getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
            .populate('author', 'name');

        if (!recipe) {
            return res.status(404).json({
                message: 'Recipe not found'
            });
        }

        res.status(200).json({
            message: 'Recipe fetched successfully',
            recipe
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update recipe
const updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: 'Recipe not found'
            });
        }

        if (
            recipe.author.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: 'Not authorized to update this recipe'
            });
        }

        recipe.title = req.body.title || recipe.title;
        recipe.description = req.body.description || recipe.description;
        recipe.image = req.body.image || recipe.image;
        recipe.ingredients = req.body.ingredients || recipe.ingredients;
        recipe.instructions = req.body.instructions || recipe.instructions;
        recipe.category = req.body.category || recipe.category;
        recipe.cookingTime = req.body.cookingTime || recipe.cookingTime;
        recipe.servings = req.body.servings || recipe.servings;
        recipe.dietaryType = req.body.dietaryType || recipe.dietaryType;

        const updatedRecipe = await recipe.save();

        res.status(200).json({
            message: 'Recipe updated successfully',
            recipe: updatedRecipe
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete recipe
const deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: 'Recipe not found'
            });
        }

        if (
            recipe.author.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: 'Not authorized to delete this recipe'
            });
        }

        await recipe.deleteOne();

        res.status(200).json({
            message: 'Recipe deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Find recipes by ingredients
const findRecipesByIngredients = async (req, res) => {
    try {
        const { ingredients } = req.body || {};

        if (!ingredients || !Array.isArray(ingredients)) {
            return res.status(400).json({
                message: 'Please provide ingredients as an array'
            });
        }

        const recipes = await Recipe.find();

        const results = matchIngredients(recipes, ingredients);

        res.status(200).json({
            message: 'Matching recipes found',
            count: results.length,
            results
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Export all controller functions
module.exports = {
    addRecipe,
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe,
    findRecipesByIngredients
};
