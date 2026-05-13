import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [liked, setLiked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rc_liked") || "{}");
    } catch {
      return {};
    }
  });

  const [ratings, setRatings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rc_ratings") || "{}");
    } catch {
      return {};
    }
  });

  const [planner, setPlanner] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rc_planner") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("rc_liked", JSON.stringify(liked));
  }, [liked]);

  useEffect(() => {
    localStorage.setItem("rc_ratings", JSON.stringify(ratings));
  }, [ratings]);

  useEffect(() => {
    localStorage.setItem("rc_planner", JSON.stringify(planner));
  }, [planner]);

  function toggleLike(recipe) {
    setLiked((prev) => {
      const next = { ...prev };
      if (next[recipe.id]) {
        delete next[recipe.id];
      } else {
        next[recipe.id] = recipe;
      }
      return next;
    });
  }

  function setRating(recipeId, stars) {
    setRatings((prev) => ({ ...prev, [recipeId]: stars }));
  }

  function addToDay(day, recipe) {
    setPlanner((prev) => {
      const dayRecipes = prev[day] || [];
      if (dayRecipes.some((r) => r.id === recipe.id)) return prev;
      return { ...prev, [day]: [...dayRecipes, recipe] };
    });
  }

  function removeFromDay(day, recipeId) {
    setPlanner((prev) => ({
      ...prev,
      [day]: (prev[day] || []).filter((r) => r.id !== recipeId),
    }));
  }

  function clearDay(day) {
    setPlanner((prev) => ({ ...prev, [day]: [] }));
  }

  return (
    <AppContext.Provider
      value={{ liked, ratings, planner, toggleLike, setRating, addToDay, removeFromDay, clearDay }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
