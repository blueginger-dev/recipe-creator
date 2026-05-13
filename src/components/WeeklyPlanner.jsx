import { useState } from "react";
import { useApp } from "../context/AppContext";
import RecipeModal from "./RecipeModal";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function aggregateIngredients(planner) {
  const map = {};

  Object.values(planner).forEach((dayRecipes) => {
    (dayRecipes || []).forEach((recipe) => {
      recipe.ingredients.forEach((ing) => {
        const key = `${ing.name.toLowerCase()}__${ing.unit}`;
        if (map[key]) {
          map[key].amount += ing.amount;
        } else {
          map[key] = { name: ing.name, amount: ing.amount, unit: ing.unit };
        }
      });
    });
  });

  return Object.values(map).sort((a, b) => a.name.localeCompare(b.name));
}

function formatAmount(amount) {
  if (Number.isInteger(amount)) return String(amount);
  return parseFloat(amount.toFixed(2)).toString();
}

export default function WeeklyPlanner() {
  const { planner, removeFromDay, clearDay } = useApp();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showList, setShowList] = useState(false);

  const shoppingList = aggregateIngredients(planner);
  const totalRecipes = Object.values(planner).reduce((sum, day) => sum + (day?.length || 0), 0);

  return (
    <div className="planner">
      <div className="planner-header">
        <h2>
          <span className="train-icon" aria-hidden="true">
            <svg viewBox="0 0 48 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="36" height="18">
              <rect x="2" y="4" width="30" height="14" rx="3"/>
              <rect x="7" y="1" width="5" height="6" rx="2"/>
              <rect x="24" y="2" width="8" height="9" rx="2"/>
              <circle cx="8" cy="20" r="4"/>
              <circle cx="22" cy="20" r="4"/>
              <rect x="34" y="6" width="13" height="12" rx="2"/>
              <circle cx="37" cy="20" r="3"/>
              <circle cx="44" cy="20" r="3"/>
              <rect x="1" y="16" width="47" height="2" rx="1" opacity="0.3"/>
            </svg>
          </span>
          Weekly planner
        </h2>
        {totalRecipes > 0 && (
          <button className="btn-list-toggle" onClick={() => setShowList(!showList)}>
            {showList ? "Hide provisions" : "Show provisions"}
          </button>
        )}
      </div>

      {showList && shoppingList.length > 0 && (
        <div className="shopping-list">
          <h3>Provisions for the week</h3>
          <ul>
            {shoppingList.map((item, i) => (
              <li key={i}>
                <span className="sl-amount">{formatAmount(item.amount)} {item.unit}</span>
                <span className="sl-name">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="planner-grid">
        {DAYS.map((day) => {
          const dayRecipes = planner[day] || [];
          return (
            <div key={day} className="planner-day">
              <div className="day-header">
                <span className="day-label">{day}</span>
                {dayRecipes.length > 0 && (
                  <button className="day-clear" onClick={() => clearDay(day)}>Clear</button>
                )}
              </div>

              <div className="day-recipes">
                {dayRecipes.length === 0 ? (
                  <div className="day-empty">· · · platform empty</div>
                ) : (
                  dayRecipes.map((r) => (
                    <div key={r.id} className="planner-recipe">
                      <button
                        className="planner-recipe-name"
                        onClick={() => setSelectedRecipe(r)}
                      >
                        {r.name}
                      </button>
                      <div className="planner-recipe-meta">
                        <span>{r.totalTime} min</span>
                        <button
                          className="remove-btn"
                          onClick={() => removeFromDay(day, r.id)}
                          aria-label="Remove"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}
