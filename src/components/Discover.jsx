import { useState, useMemo } from "react";
import { recipes, filterCategories } from "../data/recipes";
import RecipeCard from "./RecipeCard";
import RecipeModal from "./RecipeModal";

const MAX_TIME = 180;

export default function Discover() {
  const [maxTime, setMaxTime] = useState(MAX_TIME);
  const [activeFilters, setActiveFilters] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  function toggleFilter(filterId) {
    setActiveFilters((prev) => {
      const next = { ...prev };
      if (next[filterId]) {
        delete next[filterId];
      } else {
        next[filterId] = true;
      }
      return next;
    });
  }

  function clearAll() {
    setActiveFilters({});
    setMaxTime(MAX_TIME);
  }

  const activeFilterIds = Object.keys(activeFilters);

  const grouped = useMemo(() => {
    const byCategory = {};
    filterCategories.forEach((cat) => {
      const ids = cat.filters.map((f) => f.id).filter((id) => activeFilters[id]);
      if (ids.length > 0) byCategory[cat.label] = ids;
    });
    return byCategory;
  }, [activeFilters]);

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      if (r.totalTime > maxTime) return false;
      for (const categoryFilters of Object.values(grouped)) {
        const hasAny = categoryFilters.some(
          (f) => r.tags.includes(f) || (f === "easy" && r.difficulty === "easy")
        );
        if (!hasAny) return false;
      }
      return true;
    });
  }, [maxTime, grouped]);

  const timeLabel = maxTime >= MAX_TIME ? "Any time" : `Up to ${maxTime} min`;

  return (
    <div className="discover">
      <div className="filter-panel">
        <div className="filter-header">
          <h2>Filters</h2>
          {(activeFilterIds.length > 0 || maxTime < MAX_TIME) && (
            <button className="clear-btn" onClick={clearAll}>Clear all</button>
          )}
        </div>

        <div className="time-filter">
          <label>
            <span>Journey time</span>
            <span className="time-label">{timeLabel}</span>
          </label>
          <div className="track-wrapper">
            <input
              type="range"
              min={10}
              max={MAX_TIME}
              step={5}
              value={maxTime}
              onChange={(e) => setMaxTime(Number(e.target.value))}
              className="time-slider"
            />
          </div>
          <div className="time-range-labels">
            <span>10 min</span>
            <span>3 hr+</span>
          </div>
        </div>

        {filterCategories.map((cat) => {
          const isOpen = expandedCategory === cat.label;
          const activeInCat = cat.filters.filter((f) => activeFilters[f.id]).length;
          return (
            <div key={cat.label} className="filter-category">
              <button
                className={`category-toggle ${activeInCat > 0 ? "has-active" : ""}`}
                onClick={() => setExpandedCategory(isOpen ? null : cat.label)}
              >
                <span>{cat.label}</span>
                <span className="toggle-right">
                  {activeInCat > 0 && <span className="active-count">{activeInCat}</span>}
                  <span className="chevron">{isOpen ? "▲" : "▼"}</span>
                </span>
              </button>
              {isOpen && (
                <div className="filter-chips">
                  {cat.filters.map((f) => (
                    <button
                      key={f.id}
                      className={`chip ${activeFilters[f.id] ? "chip-active" : ""}`}
                      onClick={() => toggleFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="results-panel">
        <div className="results-header">
          <span className="results-count">
            {filtered.length} {filtered.length === 1 ? "recipe" : "recipes"}
          </span>
          {activeFilterIds.length > 0 && (
            <div className="active-tags">
              {activeFilterIds.map((id) => (
                <span key={id} className="active-tag">
                  {id}
                  <button onClick={() => toggleFilter(id)} aria-label="Remove filter">×</button>
                </span>
              ))}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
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
                <path d="M56 16 L58 19 L54 19 Z" fill="#c4a882" opacity="0.6"/>
              </svg>
            </div>
            <p className="empty-headline">Nothing roaming in these parts.</p>
            <p className="empty-sub">Try different filters or clear them all.</p>
            <button className="clear-btn" onClick={clearAll}>Clear filters</button>
          </div>
        ) : (
          <div className="recipe-grid">
            {filtered.map((r) => (
              <RecipeCard key={r.id} recipe={r} onClick={() => setSelectedRecipe(r)} />
            ))}
          </div>
        )}
      </div>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}
