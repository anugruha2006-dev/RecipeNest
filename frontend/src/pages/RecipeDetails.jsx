
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import {
    Clock,
    Users,
    ChefHat,
    ArrowLeft,
    Heart
} from 'lucide-react';
import './RecipeDetails.css';

function RecipeDetails() {
    const { id } = useParams();

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch recipe details
    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/recipes/${id}`
                );

                setRecipe(response.data.recipe);
            } catch (error) {
                console.log('Error fetching recipe:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipe();
    }, [id]);

    // Add recipe to favourites
    const handleAddFavourite = async () => {
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                alert('Please login to add favourites!');
                return;
            }

            const response = await axios.post(
                'http://localhost:5000/api/favourites',
                { recipeId: id },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message || 'Added to favourites!');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Could not add this recipe to favourites.'
            );
        }
    };

    if (loading) {
        return (
            <h2 className="details-message">
                Loading recipe...
            </h2>
        );
    }

    if (!recipe) {
        return (
            <h2 className="details-message">
                Recipe not found!
            </h2>
        );
    }

    return (
        <div className="recipe-details-page">

            <Link to="/explore" className="back-link">
                <ArrowLeft size={18} />
                Back to Explore
            </Link>

            <div className="recipe-details-container">

                <div className="recipe-details-image">
                    {recipe.image ? (
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                        />
                    ) : (
                        <ChefHat size={100} />
                    )}
                </div>

                <div className="recipe-details-content">

                    <span className="recipe-category">
                        {recipe.category}
                    </span>

                    <h1>{recipe.title}</h1>

                    <button
                        className="add-favourite-btn"
                        onClick={handleAddFavourite}
                    >
                        <Heart size={18} />
                        Add to Favourites
                    </button>

                    <p>{recipe.description}</p>

                    <div className="recipe-info">

                        <span>
                            <Clock size={18} />
                            {recipe.cookingTime} minutes
                        </span>

                        <span>
                            <Users size={18} />
                            {recipe.servings} servings
                        </span>

                    </div>

                    <h2>Ingredients</h2>

                    <ul>
                        {recipe.ingredients.map((item, index) => (
                            <li key={index}>
                                {item.name} - {item.quantity}
                            </li>
                        ))}
                    </ul>

                    <h2>Cooking Instructions</h2>

                    <ol>
                        {recipe.instructions.map((step, index) => (
                            <li key={index}>
                                {step}
                            </li>
                        ))}
                    </ol>

                </div>
            </div>
        </div>
    );
}

export default RecipeDetails;
