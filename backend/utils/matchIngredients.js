
const matchIngredients = (recipes, userIngredients) => {

    // Convert user ingredients into lowercase strings
    const searchIngredients = userIngredients.map(item => {
        const name = typeof item === 'string' ? item : item.name;
        return name.trim().toLowerCase();
    });

    const results = recipes.map(recipe => {

        const recipeIngredients = recipe.ingredients.map(item =>
            item.name.trim().toLowerCase()
        );

        const matchedIngredients = recipeIngredients.filter(item =>
            searchIngredients.includes(item)
        );

        const missingIngredients = recipeIngredients.filter(item =>
            !searchIngredients.includes(item)
        );

        const matchPercentage = recipeIngredients.length === 0
            ? 0
            : Math.round(
                (matchedIngredients.length / recipeIngredients.length) * 100
            );

        return {
            recipe,
            matchedIngredients,
            missingIngredients,
            matchPercentage
        };

    });

    return results
        .filter(item => item.matchedIngredients.length > 0)
        .sort((a, b) => b.matchPercentage - a.matchPercentage);
};

module.exports = matchIngredients;
