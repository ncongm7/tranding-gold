import { useState } from "react";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import GoldPriceDashboard from "./components/GoldPriceDashboard";
import FearGreedIndex from "./components/fear-chart/FearGreedIndex";

import { useGoldPrices } from "./hooks/useGoldPrices";
import "./App.css";

function App() {
  // Bộ lọc/sắp xếp nâng cao
  const [filterOptions, setFilterOptions] = useState({
    type: "gold", // 'gold' | 'silver'
    sortBy: null, // 'buyPrice' | 'sellPrice' | 'reputation' | 'spread' | null
    sortOrder: "desc", // 'asc' | 'desc'
    country: "all", // 'all' | 'Vietnam' | 'Thailand' | ...
  });
  const {
    loading,
    error,
    displayedPrices,
    lastUpdated,
    loadingProgress,
    availableCountries,
  } = useGoldPrices(filterOptions);

  const handleFilterChange = (next) => setFilterOptions(next);
  return (
    <div className="app">
      <Header lastUpdated={lastUpdated} />

      <main className="main-content">
        <div className="container">
          <GoldPriceDashboard
            loading={loading}
            error={error}
            displayedPrices={displayedPrices}
            filterOptions={filterOptions}
            onFilterChange={handleFilterChange}
            loadingProgress={loadingProgress}
            availableCountries={availableCountries}
          />

          {/* Fear & Greed Index Section - Đặt bên dưới bảng giá */}
          <FearGreedIndex />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
