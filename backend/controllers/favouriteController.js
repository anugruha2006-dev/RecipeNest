const Favourite = require('../models/Favourite');
const Recipe = require('../models/recipe');

// Add recipe to favourites
const addFavourite = async (req, res) => {
    try {
        const { recipeId } = req.body;

        const recipe = await Recipe.findById(recipeId);

        if (!recipe) {
            return res.status(404).json({
                message: 'Recipe not found'
            });
        }

        const existingFavourite = await Favourite.findOne({
            user: req.user._id,
            recipe: recipeId
        });

        if (existingFavourite) {
            return res.status(400).json({
                message: 'Recipe already added to favourites'
            });
        }

        const favourite = await Favourite.create({
            user: req.user._id,
            recipe: recipeId
        });

        res.status(201).json({
            message: 'Recipe added to favourites',
            favourite
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get user favourites
const getFavourites = async (req, res) => {
    try {
        const favourites = await Favourite.find({
            user: req.user._id
        }).populate('recipe');

        res.status(200).json({
            message: 'Favourite recipes fetched successfully',
            favourites
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Remove favourite
const removeFavourite = async (req, res) => {
    try {
        const favourite = await Favourite.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!favourite) {
            return res.status(404).json({
                message: 'Favourite not found'
            });
        }

        await favourite.deleteOne();

        res.status(200).json({
            message: 'Recipe removed from favourites'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addFavourite,
    getFavourites,
    removeFavourite
};