import { useState } from "react";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import RealTimeTicker from "./components/real-time/RealTimeTicker";
import NewsNotification from "./components/real-time/NewsNotification";
import GoldPriceDashboard from "./components/GoldPriceDashboard";
import FearGreedIndex from "./components/fear-chart/FearGreedIndex";
import CandlestickCharts from "./components/candlestick/CandlestickCharts";

import { useGoldPrices } from "./hooks/useGoldPrices";
import "./App.css";

function App() {
  // Bộ lọc/sắp xếp nâng cao
  const [filterOptions, setFilterOptions] = useState({
    region: "vietnam", // 'vietnam' | 'international'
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

      {/* Real-Time Ticker - Thanh giá real-time */}
      <RealTimeTicker />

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

          {/* Candlestick Charts Section - Đặt bên dưới Fear & Greed */}
          <CandlestickCharts />
        </div>
      </main>

      <Footer />

      {/* News Notification - Thông báo tin tức real-time */}
      <NewsNotification />
    </div>
  );
}

export default App;
