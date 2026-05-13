import { useApp } from "../context/AppContext";

export default function RecipeCard({ recipe, onClick }) {
  const { liked, ratings, toggleLike } = useApp();
  const isLiked = !!liked[recipe.id];
  const rating = ratings[recipe.id] || 0;

  return (
    <div className="recipe-card" onClick={onClick}>
      <div className="card-body">
        <div className="card-top">
          <h3 className="card-title">{recipe.name}</h3>
          <button
            className={`card-like ${isLiked ? "liked" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleLike(recipe);
            }}
            aria-label={isLiked ? "Remove from saved" : "Save recipe"}
          >
            {isLiked ? "♥" : "♡"}
          </button>
        </div>

        <p className="card-desc">{recipe.description}</p>

        <div className="card-footer">
          <span className="card-time">{recipe.totalTime} min</span>
          <span className="card-servings">{recipe.servings} servings</span>
          <span className={`difficulty-badge diff-${recipe.difficulty}`}>{recipe.difficulty}</span>
        </div>

        {rating > 0 && (
          <div className="card-rating">
            {"★".repeat(rating)}{"☆".repeat(5 - rating)}
          </div>
        )}
      </div>
    </div>
  );
}
