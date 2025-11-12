import React from "react";
import "./FilterBar.css";

// Lọc theo loại vàng/bạc
const FilterBar = ({ selectedType, onTypeChange }) => {
  return (
    <div className="filter-bar">
      <div className="filter-container">
        <div className="filter-label">
          <span className="filter-icon">🔍</span>
          <span>Lọc theo loại:</span>
        </div>
        <div className="type-tabs">
          <button
            className={selectedType === "gold" ? "active" : ""}
            onClick={() => onTypeChange("gold")}
          >
            Vàng
          </button>
          <button
            className={selectedType === "silver" ? "active" : ""}
            onClick={() => onTypeChange("silver")}
          >
            Bạc
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
