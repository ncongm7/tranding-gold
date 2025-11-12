import { useState, useEffect, useMemo } from "react";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import FilterBar from "./components/FilterBar";
import PriceTable from "./components/PriceTable";

import {
  fetchAllGoldPrices,
  getLatestUpdateTime,
} from "./services/goldService";
import "./App.css";

function App() {
  // States
  const [allPrices, setAllPrices] = useState([]);
  const [selectedType, setSelectedType] = useState("gold"); // Mặc định hiển thị vàng
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data khi component mount
  useEffect(() => {
    const loadGoldPrices = async () => {
      try {
        setLoading(true);
        const data = await fetchAllGoldPrices();
        setAllPrices(data);
        setError(null);
      } catch (err) {
        console.error("Error loading gold prices:", err);
        setError("Không thể tải dữ liệu giá vàng. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    loadGoldPrices();
  }, []);

  // Lọc dữ liệu theo TYPE (Vàng/Bạc)
  const displayedPrices = useMemo(() => {
    // Lọc từng vendor, chỉ lấy items có TYPE phù hợp
    return allPrices
      .map((vendor) => ({
        ...vendor,
        items: vendor.items.filter((item) => {
          const itemType = item.TYPE?.toUpperCase();
          if (selectedType === "gold") {
            return itemType === "VANG" || itemType === "GOLD";
          } else if (selectedType === "silver") {
            return itemType === "BAC" || itemType === "SILVER";
          }
          return true;
        }),
      }))
      .filter((vendor) => vendor.items.length > 0);
  }, [allPrices, selectedType]);

  // Lấy thời gian cập nhật mới nhất
  const lastUpdated = useMemo(() => {
    return getLatestUpdateTime(allPrices);
  }, [allPrices]);

  // Handle type selection change
  const handleTypeChange = (type) => {
    setSelectedType(type);
  };
  return (
    <div className="app">
      <Header lastUpdated={lastUpdated} />

      <main className="main-content">
        <div className="container">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Đang tải dữ liệu giá vàng...</p>
            </div>
          ) : error ? (
            <div className="error-container">
              <p className="error-message">⚠️ {error}</p>
              <button
                className="retry-btn"
                onClick={() => window.location.reload()}
              >
                Thử lại
              </button>
            </div>
          ) : (
            <>
              <FilterBar
                selectedType={selectedType}
                onTypeChange={handleTypeChange}
              />

              {displayedPrices.length === 0 ? (
                <div className="no-data">
                  <p>Không có dữ liệu để hiển thị</p>
                </div>
              ) : (
                <div className="price-grid">
                  {displayedPrices.map((priceData, index) => (
                    <PriceTable key={index} vendorData={priceData} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
