// frontend/src/components/RecipeDetail.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link as RouterLink } from 'react-router-dom'; // Import useParams

function RecipeDetail() {
  const [recipe, setRecipe] = useState(null);
  const { id } = useParams(); // Get the recipe ID from the URL

  useEffect(() => {
    async function fetchRecipeDetail() {
      try {
        // Use the ID to fetch a single recipe
        const response = await axios.get(`http://localhost:8000/api/recipes/${id}/`);
        setRecipe(response.data);
      } catch (error) {
        console.error("Error fetching recipe details:", error);
      }
    }
    fetchRecipeDetail();
  }, [id]); // Re-run effect if the ID changes

  if (!recipe) return <div>Loading...</div>;

  return (
    <div>
        <RouterLink to="/">&larr; Back to Recipes</RouterLink>
        <h1>{recipe.title}</h1>
        <h3>Description</h3>
        <p>{recipe.description}</p>
        <h3>Ingredients</h3>
        <ul>
            {recipe.ingredients.map(ingredient => (
                <li key={ingredient.id}>{ingredient.name}</li>
            ))}
        </ul>
        <h3>Instructions</h3>
        <p>{recipe.instructions}</p>
    </div>
  );
}

export default RecipeDetail;