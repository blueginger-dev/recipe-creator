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
        <h2>Weekly planner</h2>
        {totalRecipes > 0 && (
          <button className="btn-list-toggle" onClick={() => setShowList(!showList)}>
            {showList ? "Hide shopping list" : "Shopping list"}
          </button>
        )}
      </div>

      {showList && shoppingList.length > 0 && (
        <div className="shopping-list">
          <h3>Shopping list</h3>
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
                  <div className="day-empty">No recipes added</div>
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
