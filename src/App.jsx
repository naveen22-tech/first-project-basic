import React, { useState, useEffect } from "react";
import CardList from "./components/CardList";
import "./styles/App.css";

export default function App() {
  const initialCards = [
    { id: 1, name: "Alice Johnson", designation: "Frontend Dev", active: false },
    { id: 2, name: "Michael Brown", designation: "Product Manager", active: true },
    { id: 3, name: "Priya Singh", designation: "UX Designer", active: false },
  ];

  const [cards, setCards] = useState(initialCards);
  const [markAllInactive, setMarkAllInactive] = useState(false);

  useEffect(() => {
    if (markAllInactive) {
      setCards((prev) => prev.map((c) => ({ ...c, active: false })));
    }
  }, [markAllInactive]);

  const toggleCard = (id) => {
    if (markAllInactive) return;
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Team Members</h1>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={markAllInactive}
            onChange={(e) => setMarkAllInactive(e.target.checked)}
          />
          Mark All Inactive
        </label>
      </div>

      <CardList
        cards={cards}
        markAllInactive={markAllInactive}
        toggleCard={toggleCard}
      />
    </div>
  );
}
