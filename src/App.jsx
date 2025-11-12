import { useState } from "react";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import GoldPriceDashboard from "./components/GoldPriceDashboard";

import { useGoldPrices } from "./hooks/useGoldPrices";
import "./App.css";

function App() {
  // Bộ lọc/sắp xếp nâng cao
  const [filterOptions, setFilterOptions] = useState({
    type: "gold", // 'gold' | 'silver'
    sortBy: null, // 'buyPrice' | 'sellPrice' | 'reputation' | null
    sortOrder: "desc", // 'asc' | 'desc'
  });
  const { loading, error, displayedPrices, lastUpdated } =
    useGoldPrices(filterOptions);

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
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
