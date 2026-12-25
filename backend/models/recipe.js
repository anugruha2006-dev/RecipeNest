const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        image: {
            type: String,
            default: ''
        },

        ingredients: [
            {
                name: {
                    type: String,
                    required: true
                },
                quantity: {
                    type: String,
                    required: true
                }
            }
        ],

        instructions: [
            {
                type: String,
                required: true
            }
        ],

        category: {
            type: String,
            enum: [
                'Breakfast',
                'Lunch',
                'Dinner',
                'Snacks',
                'Desserts',
                'Drinks'
            ],
            required: true
        },

        cookingTime: {
            type: Number,
            required: true
        },

        servings: {
            type: Number,
            default: 1
        },

        dietaryType: {
            type: String,
            enum: ['Vegetarian', 'Non-Vegetarian', 'Vegan'],
            default: 'Vegetarian'
        },

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Recipe = mongoose.model('Recipe', recipeSchema);

module.exports = Recipe;