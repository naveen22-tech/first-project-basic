import React from "react";
import Card from "./Card";
import "../styles/Card.css";

export default function CardList({ cards, markAllInactive, toggleCard }) {
  return (
    <div className="card-list">
      {cards.map((card) => (
        <Card
          key={card.id}
          data={card}
          active={markAllInactive ? false : card.active}
          onToggle={() => toggleCard(card.id)}
        />
      ))}
    </div>
  );
}
