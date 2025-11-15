import React from "react";
import "./FilterBar.css";

// Thanh công cụ lọc/sắp xếp chuyên nghiệp
// Props: filterOptions { type: 'gold'|'silver', region: 'vietnam'|'international', sortBy: 'buyPrice'|'sellPrice'|'reputation'|'spread'|null, sortOrder: 'asc'|'desc', country: 'all'|... }
// onFilterChange(next), availableCountries: string[]
const FilterBar = ({ filterOptions, onFilterChange, availableCountries }) => {
  const setType = (type) => {
    onFilterChange({ ...filterOptions, type });
  };

  const setRegion = (region) => {
    onFilterChange({ ...filterOptions, region });
  };

  const setCountry = (country) => {
    onFilterChange({ ...filterOptions, country });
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
  //chenh lệnh spread (giá bán giá mua )

  const onChangeSpread = (order) => {
    if (!order) {
      if (filterOptions.sortBy === "spread") {
        onFilterChange({ ...filterOptions, sortBy: null, sortOrder: "desc" });
      }
      return;
    }
    onFilterChange({ ...filterOptions, sortBy: "spread", sortOrder: order });
  };

  const buyValue =
    filterOptions.sortBy === "buyPrice" ? filterOptions.sortOrder : "";
  const sellValue =
    filterOptions.sortBy === "sellPrice" ? filterOptions.sortOrder : "";
  const repValue = filterOptions.sortBy === "reputation" ? "desc" : "";
  const spreadValue =
    filterOptions.sortBy === "spread" ? filterOptions.sortOrder : "";

  return (
    <div className="filter-bar">
      <div className="filter-container">
        <div className="toolbar">
          {/* Region pills - Việt Nam / Quốc Tế */}
          <div className="pill-group">
            <button
              className={`pill-btn ${
                filterOptions.region === "vietnam" ? "active" : ""
              }`}
              onClick={() => setRegion("vietnam")}
            >
              🇻🇳 Việt Nam
            </button>
            <button
              className={`pill-btn ${
                filterOptions.region === "international" ? "active" : ""
              }`}
              onClick={() => setRegion("international")}
            >
              🌍 Quốc Tế
            </button>
          </div>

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
                <option value="">Tất cả</option>
                <option value="desc">Cao xuống Thấp</option>
                <option value="asc">Thấp đến Cao</option>
              </select>
            </label>

            <label className="pill-select">
              <span className="label">Giá bán ra</span>
              <select
                value={sellValue}
                onChange={(e) => onChangeSell(e.target.value)}
              >
                <option value="">Tất cả</option>
                <option value="desc">Cao xuống Thấp</option>
                <option value="asc">Thấp đến Cao</option>
              </select>
            </label>

            <label className="pill-select">
              <span className="label">Độ uy tín</span>
              <select
                value={repValue}
                onChange={(e) => onChangeReputation(e.target.value)}
              >
                <option value="">Tất cả</option>
                <option value="desc">Uy Tín Nhất</option>
              </select>
            </label>

            <label className="pill-select">
              <span className="label">Chênh lệch giá</span>
              <select
                value={spreadValue}
                onChange={(e) => onChangeSpread(e.target.value)}
              >
                <option value="">Tất cả</option>
                <option value="desc">Cao nhất</option>
                <option value="asc">Thấp nhất</option>
              </select>
            </label>

            <label className="pill-select">
              <span className="label">Quốc gia</span>
              <select
                value={filterOptions.country || "all"}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="all">Tất cả</option>
                {availableCountries &&
                  availableCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
