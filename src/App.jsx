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
              <span className="logo-mark">D</span>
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
