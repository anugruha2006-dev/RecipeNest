const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        recipe: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Recipe',
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate favourites
favouriteSchema.index(
    { user: 1, recipe: 1 },
    { unique: true }
);

const Favourite = mongoose.model('Favourite', favouriteSchema);

module.exports = Favourite;