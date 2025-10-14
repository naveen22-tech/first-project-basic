import React from "react";
import "../styles/Card.css";

export default function Card({ data, active, onToggle }) {
  return (
    <div className={`card ${active ? "active" : "inactive"}`}>
      {/* Status icon */}
      <div className="status-icon" onClick={onToggle}>
        {active ? (
          <span className="checkmark">✓</span>
        ) : (
          <span className="cross">✗</span>
        )}
      </div>

      {/* Image placeholder */}
      <div className="image-placeholder">
        <svg width="50" height="50" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" fill="#ccc" />
          <path d="M4 20c0-3.3 2.7-6 6-6h4c3.3 0 6 2.7 6 6H4z" fill="#e5e5e5" />
        </svg>
      </div>

      {/* Name and Designation */}
      <div className="info">
        <p className="label">NAME</p>
        <h3>{data.name}</h3>
        <p className="designation">{data.designation}</p>
      </div>

      {/* Click button */}
      <button className="action-btn" disabled={!active}>
        Click Here
      </button>
    </div>
  );
}
