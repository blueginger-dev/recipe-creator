import { useState } from "react";
import { useApp } from "../context/AppContext";
import RecipeCard from "./RecipeCard";
import RecipeModal from "./RecipeModal";

export default function Liked() {
  const { liked } = useApp();
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const likedList = Object.values(liked);

  if (likedList.length === 0) {
    return (
      <div className="liked-empty">
        <p>No saved recipes yet.</p>
        <p>Open any recipe in Discover and hit Save.</p>
      </div>
    );
  }

  return (
    <div className="liked">
      <div className="liked-header">
        <h2>Saved recipes</h2>
        <span className="results-count">{likedList.length} saved</span>
      </div>
      <div className="recipe-grid">
        {likedList.map((r) => (
          <RecipeCard key={r.id} recipe={r} onClick={() => setSelectedRecipe(r)} />
        ))}
      </div>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}
