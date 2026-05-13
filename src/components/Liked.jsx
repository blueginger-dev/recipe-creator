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
        <div className="empty-dino" aria-hidden="true">
          <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="120" height="80">
            <ellipse cx="72" cy="58" rx="34" ry="20" fill="#d6cfc7"/>
            <path d="M42 50 C40 34 41 20 47 13" stroke="#d6cfc7" strokeWidth="14" strokeLinecap="round"/>
            <ellipse cx="50" cy="11" rx="13" ry="10" fill="#d6cfc7"/>
            <path d="M104 54 Q116 44 120 32" stroke="#d6cfc7" strokeWidth="10" strokeLinecap="round"/>
            <rect x="45" y="74" width="11" height="10" rx="4" fill="#d6cfc7"/>
            <rect x="67" y="74" width="11" height="10" rx="4" fill="#d6cfc7"/>
            <circle cx="54" cy="9" r="3" fill="#f7f5f2"/>
            <circle cx="55" cy="8" r="1.5" fill="#7a7570"/>
          </svg>
        </div>
        <p className="empty-headline">Your collection is empty.</p>
        <p className="empty-sub">Open any recipe in Discover and hit Save.</p>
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
