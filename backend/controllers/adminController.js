
const User = require('../models/user');
const Recipe = require('../models/recipe');
const Favourite = require('../models/Favourite');

// Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json({
            message: 'Users fetched successfully',
            count: users.length,
            users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete user
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        // Prevent deleting administrator accounts
        if (user.role === 'admin') {
            return res.status(403).json({
                message: 'Administrator accounts cannot be deleted here.'
            });
        }

        await user.deleteOne();

        // Remove this user's saved favourites
        await Favourite.deleteMany({ user: user._id });

        res.status(200).json({
            message: 'User deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all recipes for admin
const getAllRecipesAdmin = async (req, res) => {
    try {
        const recipes = await Recipe.find()
            .populate('author', 'name email');

        res.status(200).json({
            message: 'All recipes fetched successfully',
            count: recipes.length,
            recipes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete recipe
const deleteRecipeAdmin = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: 'Recipe not found'
            });
        }

        await recipe.deleteOne();

        // Remove saved favourites linked to this recipe
        await Favourite.deleteMany({ recipe: recipe._id });

        res.status(200).json({
            message: 'Recipe deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getAllUsers,
    deleteUser,
    getAllRecipesAdmin,
    deleteRecipeAdmin
};
