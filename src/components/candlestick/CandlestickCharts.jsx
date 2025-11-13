import React, { useState, useEffect, useMemo } from "react";
import { fetchCandlestickData } from "../../services/historyService";
import { filterDataByTimeRange } from "../../utils/timeRangeHelper";
import SingleCandlestickChart from "./SingleCandlestickChart";
import TimeRangeFilter from "./TimeRangeFilter";
import "./CandlestickCharts.css";

/**
 * Component chính: Biểu đồ Lịch sử Giá (Candlestick)
 * Hiển thị 3 biểu đồ nến:
 * 1. SJC Tự do
 * 2. Vàng Nguyên liệu
 * 3. Tỷ giá USD/VND
 */
const CandlestickCharts = () => {
  // State quản lý dữ liệu GỐC (toàn bộ lịch sử)
  const [fullChartData, setFullChartData] = useState({
    sjcData: [],
    nguyenLieuData: [],
    usdData: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State quản lý khoảng thời gian được chọn (mặc định: 1 tháng)
  const [timeRange, setTimeRange] = useState("1M");

  // Fetch dữ liệu từ API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchCandlestickData();
        setFullChartData(data); // Lưu toàn bộ dữ liệu gốc
        setError(null);
      } catch (err) {
        console.error("Error loading candlestick data:", err);
        setError("Không thể tải dữ liệu biểu đồ. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Tính toán dữ liệu HIỂN THỊ dựa trên timeRange (useMemo tự động tính lại khi dependencies thay đổi)
  const displayedChartData = useMemo(() => {
    if (!fullChartData.sjcData) {
      return { sjcData: [], nguyenLieuData: [], usdData: [] };
    }

    return {
      sjcData: filterDataByTimeRange(fullChartData.sjcData, timeRange),
      nguyenLieuData: filterDataByTimeRange(
        fullChartData.nguyenLieuData,
        timeRange
      ),
      usdData: filterDataByTimeRange(fullChartData.usdData, timeRange),
    };
  }, [fullChartData, timeRange]);

  // Render loading
  if (loading) {
    return (
      <div className="candlestick-section">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Đang tải biểu đồ lịch sử giá...</p>
        </div>
      </div>
    );
  }

  // Render error
  if (error) {
    return (
      <div className="candlestick-section">
        <div className="error-container">
          <p className="error-message">⚠️ {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="candlestick-section">
      <div className="section-header">
        <h2 className="section-title">📈 BIỂU ĐỒ LỊCH SỬ GIÁ</h2>
        <p className="section-subtitle">
          Biểu đồ nến (Candlestick) hiển thị lịch sử biến động giá
        </p>
      </div>

      {/* Bộ lọc thời gian */}
      <TimeRangeFilter activeRange={timeRange} onRangeChange={setTimeRange} />

      <div className="charts-grid">
        {/* Biểu đồ 1: SJC Tự do */}
        <SingleCandlestickChart
          data={displayedChartData.sjcData}
          title="SJC Tự do"
        />

        {/* Biểu đồ 2: Vàng Nguyên liệu */}
        <SingleCandlestickChart
          data={displayedChartData.nguyenLieuData}
          title="Vàng Nguyên liệu"
        />

        {/* Biểu đồ 3: Tỷ giá USD/VND */}
        <SingleCandlestickChart
          data={displayedChartData.usdData}
          title="Tỷ giá USD/VND"
        />
      </div>
    </div>
  );
};

export default CandlestickCharts;
