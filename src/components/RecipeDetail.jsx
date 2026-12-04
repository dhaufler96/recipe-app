import { Link, useParams } from "react-router-dom";
import recipes from "../data/recipes";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((recipe) => recipe.id === Number(id));

  if (!recipe) {
    return (
      <div className="recipe-detail">
        <h2>Recipe not found</h2>
        <Link to="/">Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="recipe-detail">
      <Link to="/" className="button">
        Back to Recipes
      </Link>

      <h1>{recipe.name}</h1>
      <p>{recipe.description}</p>
      <p>Category: {recipe.category}</p>
      <p>Time: {recipe.time} minutes</p>
      <p>Servings: {recipe.servings}</p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      <ol>
        {recipe.instructions.map((instruction, index) => (
          <li key={index}>{instruction}</li>
        ))}
      </ol>
    </div>
  );
}