
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChefHat, Sparkles } from 'lucide-react';
import axios from 'axios';
import './Home.css';

function Home() {
    const [ingredients, setIngredients] = useState('');
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async () => {
        if (!ingredients.trim()) {
            setError('Please enter some ingredients!');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const ingredientList = ingredients
                .split(',')
                .map(item => item.trim())
                .filter(item => item !== '');

            const response = await axios.post(
                'http://localhost:5000/api/recipes/match',
                { ingredients: ingredientList }
            );

            setRecipes(response.data.results);

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to find recipes.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home">

            <section className="hero">
                <div className="hero-content">

                    <span className="hero-tag">
                        <Sparkles size={16} />
                        Discover Your Next Favourite Meal
                    </span>

                    <h1>
                        Cook Something
                        <span> Amazing Today!</span>
                    </h1>

                    <p>
                        Find delicious recipes using ingredients
                        already available in your kitchen.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/explore" className="explore-btn">
                            Explore Recipes
                        </Link>

                        <Link to="/register" className="register-btn">
                            Join RecipeNest
                        </Link>
                    </div>

                </div>

                <div className="hero-icon">
                    <ChefHat size={150} />
                </div>
            </section>

            <section className="search-section">
                <h2>What's in your kitchen?</h2>
                <p>Enter your ingredients and discover what you can cook.</p>

                <div className="home-search">
                    <Search size={22} />

                    <input
                        type="text"
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        placeholder="Example: Potato, Onion, Tomato"
                    />

                    <button onClick={handleSearch} disabled={loading}>
                        {loading ? 'Searching...' : 'Find Recipes'}
                    </button>
                </div>

                {error && <p className="error-message">{error}</p>}

                {recipes.length > 0 && (
                    <div className="search-results">
                        <h3>Matching Recipes</h3>

                        {recipes.map((item, index) => (
                            <div className="result-card" key={index}>
                                <h4>{item.recipe.title}</h4>

                                <p>
                                    Match: {item.matchPercentage}%
                                </p>

                                <p>
                                    Available: {item.matchedIngredients.join(', ')}
                                </p>

                                <p>
                                    Missing: {item.missingIngredients.join(', ')}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {recipes.length === 0 && !loading && !error && (
                    <p className="result-hint">
                        Your matching recipes will appear here.
                    </p>
                )}

            </section>

        </div>
    );
}

export default Home;
