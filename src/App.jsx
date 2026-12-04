import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import RecipeCard from "./components/RecipeCard";
import RecipeDetail from "./components/RecipeDetail";
import recipes from "./data/recipes";
import "./App.css";

function RecipeList() {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    const query = search.trim().toLowerCase();

    return (
      recipe.name.toLowerCase().includes(query) ||
      recipe.category.toLowerCase().includes(query) ||
      recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(query)
      )
    );
  });

  return (
    <main className="container">
      <h1>All Recipes</h1>

      <input
        className="search"
        type="text"
        placeholder="Search recipes..."
        aria-label="Search recipes"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p>{filteredRecipes.length} recipes found</p>

      <div className="recipe-list">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <p>No recipes found.</p>
      )}
    </main>
  );
}

export default function App() {
  return (
    <>
      <header>
        <Link to="/">Recipe App</Link>
      </header>

      <Routes>
        <Route path="/" element={<RecipeList />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="*" element={<RecipeList />} />
      </Routes>
    </>
  );
}