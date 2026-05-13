import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Discover from "./components/Discover";
import Liked from "./components/Liked";
import WeeklyPlanner from "./components/WeeklyPlanner";
import "./App.css";

const tabs = [
  { id: "discover", label: "Discover" },
  { id: "liked", label: "Saved" },
  { id: "planner", label: "Weekly planner" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <AppProvider>
      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <div className="logo">
              <span className="logo-mark" role="img" aria-label="dinosaur">
                <svg viewBox="0 0 40 40" fill="white" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="22" height="22">
                  <ellipse cx="23" cy="28" rx="12" ry="8"/>
                  <path d="M13 24 C12 17 12 11 15 7" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
                  <ellipse cx="17" cy="6" rx="5" ry="4"/>
                  <path d="M34 26 Q39 21 41 15" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
                  <rect x="15" y="34" width="4" height="5" rx="2" fill="white"/>
                  <rect x="23" y="34" width="4" height="5" rx="2" fill="white"/>
                  <circle cx="19" cy="5" r="1.5" fill="#3d6b4f"/>
                </svg>
              </span>
              <span className="logo-text">Dinner Decided</span>
            </div>
            <nav className="nav">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  className={`nav-btn ${activeTab === t.id ? "nav-active" : ""}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        <main className="app-main">
          {activeTab === "discover" && <Discover />}
          {activeTab === "liked" && <Liked />}
          {activeTab === "planner" && <WeeklyPlanner />}
        </main>
      </div>
    </AppProvider>
  );
}
