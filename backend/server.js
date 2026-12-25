
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

// Database connection
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const userRoutes = require('./routes/userRoutes');
const favouriteRoutes = require('./routes/favouriteRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/users', userRoutes);
app.use('/api/favourites', favouriteRoutes);
app.use('/api/admin', adminRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to RecipeNest Backend!');
});

// Test route
app.get('/api/test', (req, res) => {
    res.json({
        message: 'RecipeNest API is working successfully!'
    });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`RecipeNest Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
