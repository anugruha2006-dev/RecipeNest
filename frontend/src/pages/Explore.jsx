
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Search,
    Clock,
    Users,
    ChefHat,
    Heart
} from 'lucide-react';
import './Explore.css';

function Explore() {
    const [recipes, setRecipes] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [favouriteIds, setFavouriteIds] = useState([]);
    const [savingIds, setSavingIds] = useState([]);

    // Fetch recipes
    const fetchRecipes = async (searchValue = search) => {
        try {
            setLoading(true);
            setError('');

            const response = await axios.get(
                'http://localhost:5000/api/recipes',
                {
                    params: { search: searchValue }
                }
            );

            setRecipes(response.data.recipes || []);

        } catch (err) {
            setError('Unable to load recipes. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Fetch user's favourites
    const fetchFavourites = async () => {
        const token = localStorage.getItem('token');

        if (!token) return;

        try {
            const response = await axios.get(
                'http://localhost:5000/api/favourites',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const ids = (response.data.favourites || [])
                .map(item => {
                    return item.recipe?._id || item.recipe;
                })
                .filter(Boolean)
                .map(id => id.toString());

            setFavouriteIds(ids);

        } catch (error) {
            console.log('Unable to load favourites:', error);
        }
    };

    useEffect(() => {
        fetchRecipes();
        fetchFavourites();
    }, []);

    // Search recipes
    const handleSearch = (e) => {
        e.preventDefault();
        fetchRecipes(search);
    };

    // Add recipe to favourites
    const handleFavourite = async (recipeId) => {
        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please login to add favourites!');
            return;
        }

        if (favouriteIds.includes(recipeId)) {
            alert('This recipe is already in your favourites!');
            return;
        }

        try {
            setSavingIds(prev => [...prev, recipeId]);

            const response = await axios.post(
                'http://localhost:5000/api/favourites',
                { recipeId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setFavouriteIds(prev => [...prev, recipeId]);

            alert(response.data.message || 'Added to favourites!');

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to add favourite.'
            );
        } finally {
            setSavingIds(prev =>
                prev.filter(id => id !== recipeId)
            );
        }
    };

    return (
        <div className="explore-page">

            <div className="explore-header">
                <span>
                    <ChefHat size={18} /> Recipe Collection
                </span>

                <h1>Explore Delicious Recipes</h1>

                <p>Find your next favourite meal at RecipeNest.</p>
            </div>

            <form
                className="explore-search"
                onSubmit={handleSearch}
            >
                <Search size={22} />

                <input
                    type="text"
                    placeholder="Search recipes or ingredients..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">Search</button>
            </form>

            {loading && (
                <p className="explore-message">
                    Loading recipes...
                </p>
            )}

            {error && (
                <p className="explore-message">{error}</p>
            )}

            {!loading && !error && recipes.length === 0 && (
                <p className="explore-message">
                    No recipes found. Try another search!
                </p>
            )}

            <div className="recipe-grid">

                {recipes.map((recipe) => {
                    const isFavourite = favouriteIds.includes(
                        recipe._id.toString()
                    );

                    return (
                        <div
                            className="recipe-card"
                            key={recipe._id}
                        >

                            <div className="recipe-card-image">

                                {recipe.image ? (
                                    <img
                                        src={recipe.image}
                                        alt={recipe.title}
                                    />
                                ) : (
                                    <div className="recipe-placeholder">
                                        <ChefHat size={55} />
                                    </div>
                                )}

                                <button
                                    type="button"
                                    className={`recipe-heart-btn ${
                                        isFavourite ? 'active' : ''
                                    }`}
                                    onClick={() =>
                                        handleFavourite(recipe._id.toString())
                                    }
                                    disabled={savingIds.includes(
                                        recipe._id.toString()
                                    )}
                                    title="Add to Favourites"
                                >
                                    <Heart
                                        size={23}
                                        fill={
                                            isFavourite
                                                ? '#d65a31'
                                                : 'none'
                                        }
                                    />
                                </button>

                            </div>

                            <div className="recipe-info">

                                <h3>{recipe.title}</h3>

                                <p>{recipe.description}</p>

                                <div className="recipe-meta">

                                    <span>
                                        <Clock size={16} />
                                        {recipe.cookingTime} min
                                    </span>

                                    <span>
                                        <Users size={16} />
                                        {recipe.servings} servings
                                    </span>

                                </div>

                                <button
                                    onClick={() =>
                                        window.location.href =
                                        `/recipe/${recipe._id}`
                                    }
                                >
                                    View Recipe
                                </button>

                            </div>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default Explore;
