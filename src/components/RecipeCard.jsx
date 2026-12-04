import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <h2>{recipe.name}</h2>
      <p>{recipe.description}</p>
      <p>Category: {recipe.category}</p>
      <p>Time: {recipe.time} minutes</p>
      <Link to={`/recipe/${recipe.id}`} className="button">
        View Recipe
      </Link>
    </div>
  );
}