import { useState, useEffect, useMemo } from "react";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import FilterBar from "./components/FilterBar";
import PriceTable from "./components/PriceTable";
import Pagination from "./components/pagination/Pagination";
import {
  fetchAllGoldPrices,
  getLatestUpdateTime,
} from "./services/goldService";
import "./App.css";

function App() {
  // States
  const [allPrices, setAllPrices] = useState([]);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const ITEMS_PER_PAGE = 9;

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

  // Lấy danh sách tất cả vendors
  const allVendors = useMemo(() => {
    return allPrices.map((price) => price.name);
  }, [allPrices]);

  // Lọc dữ liệu theo vendors được chọn
  const filteredPrices = useMemo(() => {
    if (selectedVendors.length === 0) {
      return allPrices;
    }
    return allPrices.filter((price) => selectedVendors.includes(price.name));
  }, [allPrices, selectedVendors]);

  // Tính toán phân trang
  const totalPages = Math.ceil(filteredPrices.length / ITEMS_PER_PAGE);

  const displayedPrices = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredPrices.slice(startIndex, endIndex);
  }, [filteredPrices, currentPage]);

  // Reset về trang 1 khi filter thay đổi
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedVendors]);

  // Lấy thời gian cập nhật mới nhất
  const lastUpdated = useMemo(() => {
    return getLatestUpdateTime(allPrices);
  }, [allPrices]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle vendor selection change
  const handleVendorSelectionChange = (vendors) => {
    setSelectedVendors(vendors);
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
                vendors={allVendors}
                selectedVendors={selectedVendors}
                onSelectionChange={handleVendorSelectionChange}
              />

              {filteredPrices.length === 0 ? (
                <div className="no-data">
                  <p>Không có dữ liệu để hiển thị</p>
                </div>
              ) : (
                <>
                  <div className="price-grid">
                    {displayedPrices.map((priceData, index) => (
                      <PriceTable key={index} vendorData={priceData} />
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </>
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
