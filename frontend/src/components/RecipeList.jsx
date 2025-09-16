// frontend/src/components/RecipeList.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link

function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    async function fetchRecipes() {
      try {
        const response = await axios.get('http://localhost:8000/api/recipes/');
        setRecipes(response.data);
      } catch (error) {
        console.error("There was an error fetching the recipes:", error);
      }
    }
    fetchRecipes();
  }, []);

  return (
    <div>
      <h1>Recipe & Meal Planner</h1>
      <Link to="/add-recipe">Add New Recipe</Link> 
      <h2>Recipes</h2>
      <ul>
        {recipes.map(recipe => (
          // Use Link to make titles clickable
          <li key={recipe.id}>
            <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecipeList;