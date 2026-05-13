import { useState } from "react";
import { useApp } from "../context/AppContext";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function RecipeModal({ recipe, onClose }) {
  const { liked, ratings, planner, toggleLike, setRating, addToDay } = useApp();
  const [planDay, setPlanDay] = useState("");
  const [addedMsg, setAddedMsg] = useState("");

  const isLiked = !!liked[recipe.id];
  const currentRating = ratings[recipe.id] || 0;

  function handleAddToPlan() {
    if (!planDay) return;
    addToDay(planDay, recipe);
    setAddedMsg(`Added to ${planDay}`);
    setTimeout(() => setAddedMsg(""), 2000);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        <div className="modal-header">
          <h2>{recipe.name}</h2>
          <p className="modal-desc">{recipe.description}</p>
          <div className="modal-meta">
            <span>{recipe.totalTime} min</span>
            <span>{recipe.servings} servings</span>
            <span className={`difficulty-badge diff-${recipe.difficulty}`}>{recipe.difficulty}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button
            className={`btn-like ${isLiked ? "liked" : ""}`}
            onClick={() => toggleLike(recipe)}
          >
            {isLiked ? "Saved" : "Save recipe"}
          </button>

          <div className="star-row">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                className={`star ${currentRating >= s ? "filled" : ""}`}
                onClick={() => setRating(recipe.id, s)}
                aria-label={`Rate ${s} stars`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3>Ingredients</h3>
            <ul className="ingredient-list">
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>
                  <span className="ing-amount">
                    {ing.amount} {ing.unit}
                  </span>
                  <span className="ing-name">{ing.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3>Method</h3>
            <ol className="step-list">
              {recipe.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="modal-planner">
          <h3>Add to week</h3>
          <div className="plan-row">
            <select value={planDay} onChange={(e) => setPlanDay(e.target.value)}>
              <option value="">Select day</option>
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                  {planner[d]?.some((r) => r.id === recipe.id) ? " ✓" : ""}
                </option>
              ))}
            </select>
            <button className="btn-add-plan" onClick={handleAddToPlan} disabled={!planDay}>
              Add
            </button>
            {addedMsg && <span className="add-confirm">{addedMsg}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
