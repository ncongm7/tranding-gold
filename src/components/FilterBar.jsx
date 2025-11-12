import React from "react";
import "./FilterBar.css";

// Thanh công cụ lọc/sắp xếp chuyên nghiệp
// Props: filterOptions { type: 'gold'|'silver', sortBy: 'buyPrice'|'sellPrice'|'reputation'|null, sortOrder: 'asc'|'desc' }
// onFilterChange(next)
const FilterBar = ({ filterOptions, onFilterChange }) => {
  const setType = (type) => {
    onFilterChange({ ...filterOptions, type });
  };

  const onChangeBuy = (order) => {
    if (!order) {
      // Clear sort if currently buyPrice
      if (filterOptions.sortBy === "buyPrice") {
        onFilterChange({ ...filterOptions, sortBy: null, sortOrder: "desc" });
      }
      return;
    }
    onFilterChange({ ...filterOptions, sortBy: "buyPrice", sortOrder: order });
  };

  const onChangeSell = (order) => {
    if (!order) {
      if (filterOptions.sortBy === "sellPrice") {
        onFilterChange({ ...filterOptions, sortBy: null, sortOrder: "desc" });
      }
      return;
    }
    onFilterChange({ ...filterOptions, sortBy: "sellPrice", sortOrder: order });
  };

  const onChangeReputation = (order) => {
    if (!order) {
      if (filterOptions.sortBy === "reputation") {
        onFilterChange({ ...filterOptions, sortBy: null, sortOrder: "desc" });
      }
      return;
    }
    // Reputation chỉ hỗ trợ Cao -> Thấp (desc)
    onFilterChange({
      ...filterOptions,
      sortBy: "reputation",
      sortOrder: "desc",
    });
  };

  const buyValue =
    filterOptions.sortBy === "buyPrice" ? filterOptions.sortOrder : "";
  const sellValue =
    filterOptions.sortBy === "sellPrice" ? filterOptions.sortOrder : "";
  const repValue = filterOptions.sortBy === "reputation" ? "desc" : "";

  return (
    <div className="filter-bar">
      <div className="filter-container">
        <div className="toolbar">
          {/* Type pills */}
          <div className="pill-group">
            <button
              className={`pill-btn ${
                filterOptions.type === "gold" ? "active" : ""
              }`}
              onClick={() => setType("gold")}
            >
              Vàng
            </button>
            <button
              className={`pill-btn ${
                filterOptions.type === "silver" ? "active" : ""
              }`}
              onClick={() => setType("silver")}
            >
              Bạc
            </button>
          </div>

          {/* Sort dropdowns */}
          <div className="pill-selects">
            <label className="pill-select">
              <span className="label">Giá mua vào</span>
              <select
                value={buyValue}
                onChange={(e) => onChangeBuy(e.target.value)}
              >
                <option value="">Không sắp xếp</option>
                <option value="desc">Cao đến Thấp</option>
                <option value="asc">Thấp đến Cao</option>
              </select>
            </label>

            <label className="pill-select">
              <span className="label">Giá bán ra</span>
              <select
                value={sellValue}
                onChange={(e) => onChangeSell(e.target.value)}
              >
                <option value="">Không sắp xếp</option>
                <option value="desc">Cao đến Thấp</option>
                <option value="asc">Thấp đến Cao</option>
              </select>
            </label>

            <label className="pill-select">
              <span className="label">Độ uy tín</span>
              <select
                value={repValue}
                onChange={(e) => onChangeReputation(e.target.value)}
              >
                <option value="">Không sắp xếp</option>
                <option value="desc">Cao đến Thấp</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
