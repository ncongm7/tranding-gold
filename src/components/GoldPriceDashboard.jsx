import React from "react";
import FilterBar from "./filter-bar/FilterBar";
import PriceTable from "./table-price/PriceTable";

// Presentational component: không chứa logic nghiệp vụ
// Props: loading, error, displayedPrices, filterOptions, onFilterChange, loadingProgress, availableCountries
const GoldPriceDashboard = ({
  loading,
  error,
  displayedPrices,
  filterOptions,
  onFilterChange,
  loadingProgress,
  availableCountries,
}) => {
  // Hiển thị progress khi đang load
  if (loading && displayedPrices.length === 0) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Đang tải dữ liệu giá vàng...</p>
        {loadingProgress.total > 0 && (
          <p className="loading-progress">
            Đã tải {loadingProgress.loaded}/{loadingProgress.total} nguồn
          </p>
        )}
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">⚠️ {error}</p>
        <button className="retry-btn" onClick={() => window.location.reload()}>
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <>
      <FilterBar
        filterOptions={filterOptions}
        onFilterChange={onFilterChange}
        availableCountries={availableCountries}
      />

      {displayedPrices.length === 0 ? (
        <div className="no-data">
          <p>Không có dữ liệu để hiển thị</p>
        </div>
      ) : (
        <>
          {loading && (
            <div className="loading-banner">
              <span className="spinner-small"></span>
              Đang tải thêm... ({loadingProgress.loaded}/{loadingProgress.total}
              )
            </div>
          )}
          <div className={`price-grid ${filterOptions.region === 'international' ? 'grid-international' : ''}`}>
            {displayedPrices.map((priceData, index) => (
              <PriceTable 
                key={index} 
                vendorData={priceData}
                isInternational={filterOptions.region === 'international'}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default GoldPriceDashboard;
