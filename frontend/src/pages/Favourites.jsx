import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Favourite.css';

function Favourites() {
    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavourites = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await axios.get(
                    'http://localhost:5000/api/favourites',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setFavourites(response.data.favourites);
            } catch (error) {
                console.log('Error fetching favourites:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFavourites();
    }, []);

    if (loading) {
        return <h2 className="favourite-message">Loading favourites...</h2>;
    }

    return (
        <div className="favourites-page">
            <h1><Heart fill="#d65a31" /> My Favourite Recipes</h1>

            {favourites.length === 0 ? (
                <div className="empty-favourites">
                    <Heart size={55} />
                    <h2>No favourites yet!</h2>
                    <p>Explore recipes and save your favourites.</p>
                    <Link to="/explore">Explore Recipes</Link>
                </div>
            ) : (
                <div className="favourites-grid">
                    {favourites.map((item) => {
                        const recipe = item.recipe;

                        if (!recipe) return null;

                        return (
                            <div className="favourite-card" key={item._id}>
                                {recipe.image ? (
                                    <img src={recipe.image} alt={recipe.title} />
                                ) : (
                                    <div className="favourite-placeholder">
                                        <Heart size={45} />
                                    </div>
                                )}

                                <div className="favourite-card-content">
                                    <h2>{recipe.title}</h2>
                                    <p>{recipe.description}</p>

                                    <Link to={`/recipe/${recipe._id}`}>
                                        View Recipe
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Favourites;