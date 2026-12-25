
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChefHat, Plus, Trash2 } from 'lucide-react';
import './AddRecipe.css';

function AddRecipe() {
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Breakfast');
    const [cookingTime, setCookingTime] = useState('');
    const [servings, setServings] = useState('1');
    const [dietaryType, setDietaryType] = useState('Vegetarian');
    const [image, setImage] = useState(null);

    const [ingredients, setIngredients] = useState([
        { name: '', quantity: '' }
    ]);

    const [instructions, setInstructions] = useState(['']);
    const [loading, setLoading] = useState(false);

    const addIngredient = () => {
        setIngredients([
            ...ingredients,
            { name: '', quantity: '' }
        ]);
    };

    const updateIngredient = (index, field, value) => {
        const updated = [...ingredients];
        updated[index][field] = value;
        setIngredients(updated);
    };

    const removeIngredient = (index) => {
        setIngredients(
            ingredients.filter((_, i) => i !== index)
        );
    };

    const addInstruction = () => {
        setInstructions([...instructions, '']);
    };

    const updateInstruction = (index, value) => {
        const updated = [...instructions];
        updated[index] = value;
        setInstructions(updated);
    };

    const removeInstruction = (index) => {
        setInstructions(
            instructions.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please login before adding a recipe.');
            navigate('/login');
            return;
        }

        const validIngredients = ingredients.filter(
            item => item.name.trim() && item.quantity.trim()
        );

        const validInstructions = instructions.filter(
            step => step.trim()
        );

        if (validIngredients.length === 0 || validInstructions.length === 0) {
            alert('Please enter at least one ingredient and instruction.');
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append('title', title);
            formData.append('description', description);
            formData.append('category', category);
            formData.append('cookingTime', cookingTime);
            formData.append('servings', servings);
            formData.append('dietaryType', dietaryType);
            formData.append('ingredients', JSON.stringify(validIngredients));
            formData.append('instructions', JSON.stringify(validInstructions));

            if (image) {
                formData.append('image', image);
            }

            const response = await axios.post(
                'http://localhost:5000/api/recipes',
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message || 'Recipe added successfully!');
            navigate('/explore');

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Failed to add recipe. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-recipe-page">

            <div className="add-recipe-heading">
                <ChefHat size={40} />
                <h1>Share Your Recipe</h1>
                <p>Add your favourite recipe to our RecipeNest community!</p>
            </div>

            <form className="add-recipe-form" onSubmit={handleSubmit}>

                <label>Recipe Name</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter recipe name"
                    required
                />

                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your recipe"
                    required
                />

                <div className="add-recipe-row">

                    <div>
                        <label>Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option>Breakfast</option>
                            <option>Lunch</option>
                            <option>Dinner</option>
                            <option>Snacks</option>
                            <option>Desserts</option>
                            <option>Drinks</option>
                        </select>
                    </div>

                    <div>
                        <label>Dietary Type</label>
                        <select
                            value={dietaryType}
                            onChange={(e) => setDietaryType(e.target.value)}
                        >
                            <option>Vegetarian</option>
                            <option>Non-Vegetarian</option>
                            <option>Vegan</option>
                        </select>
                    </div>

                </div>

                <div className="add-recipe-row">

                    <div>
                        <label>Cooking Time (minutes)</label>
                        <input
                            type="number"
                            min="1"
                            value={cookingTime}
                            onChange={(e) => setCookingTime(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Servings</label>
                        <input
                            type="number"
                            min="1"
                            value={servings}
                            onChange={(e) => setServings(e.target.value)}
                            required
                        />
                    </div>

                </div>

                <label>Recipe Image</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <div className="recipe-form-section">
                    <h2>Ingredients</h2>

                    {ingredients.map((item, index) => (
                        <div className="ingredient-input-row" key={index}>

                            <input
                                type="text"
                                placeholder="Ingredient name"
                                value={item.name}
                                onChange={(e) =>
                                    updateIngredient(index, 'name', e.target.value)
                                }
                            />

                            <input
                                type="text"
                                placeholder="Quantity"
                                value={item.quantity}
                                onChange={(e) =>
                                    updateIngredient(index, 'quantity', e.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="remove-recipe-item"
                                onClick={() => removeIngredient(index)}
                            >
                                <Trash2 size={18} />
                            </button>

                        </div>
                    ))}

                    <button
                        type="button"
                        className="add-recipe-item"
                        onClick={addIngredient}
                    >
                        <Plus size={17} /> Add Ingredient
                    </button>
                </div>

                <div className="recipe-form-section">
                    <h2>Cooking Instructions</h2>

                    {instructions.map((step, index) => (
                        <div className="instruction-input-row" key={index}>

                            <textarea
                                placeholder={`Step ${index + 1}`}
                                value={step}
                                onChange={(e) =>
                                    updateInstruction(index, e.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="remove-recipe-item"
                                onClick={() => removeInstruction(index)}
                            >
                                <Trash2 size={18} />
                            </button>

                        </div>
                    ))}

                    <button
                        type="button"
                        className="add-recipe-item"
                        onClick={addInstruction}
                    >
                        <Plus size={17} /> Add Instruction
                    </button>
                </div>

                <button
                    type="submit"
                    className="submit-recipe-btn"
                    disabled={loading}
                >
                    {loading ? 'Submitting...' : 'Submit Recipe'}
                </button>

            </form>
        </div>
    );
}

export default AddRecipe;
