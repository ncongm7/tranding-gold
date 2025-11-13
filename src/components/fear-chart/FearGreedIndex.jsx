import React, { useState, useEffect, useMemo } from "react";
import { fetchFearIndex, filterByDays } from "../../services/analysisService";
import GaugeChart from "./GaugeChart";
import AnimatedGaugeChart from "./AnimatedGaugeChart";
import FearGreedChart from "./FearGreedChart";
import "./FearGreedIndex.css";

/**
 * Component chính: Phân tích Tâm lý Thị trường
 * Hiển thị Fear & Greed Index với 2 phần:
 * 1. Gauge charts (Hiện tại + So sánh)
 * 2. Line chart (Lịch sử biến động)
 */
const FearGreedIndex = () => {
  // State quản lý dữ liệu
  const [fullHistory, setFullHistory] = useState([]); // Toàn bộ data đã sắp xếp
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState(30); // Default 30 ngày

  // Fetch dữ liệu từ API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchFearIndex();
        setFullHistory(data);
        setError(null);
      } catch (err) {
        console.error("Error loading fear index:", err);
        setError("Không thể tải dữ liệu. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Lọc dữ liệu theo khoảng thời gian
  const displayHistory = useMemo(() => {
    return filterByDays(fullHistory, timeRange);
  }, [fullHistory, timeRange]);

  // Lấy chỉ số mới nhất (phần tử cuối mảng đã sắp xếp)
  const latestIndex = useMemo(() => {
    if (fullHistory.length === 0) return null;
    return fullHistory[fullHistory.length - 1];
  }, [fullHistory]);

  // Lấy chỉ số hôm qua
  const yesterdayIndex = useMemo(() => {
    if (fullHistory.length < 2) return null;
    return fullHistory[fullHistory.length - 2];
  }, [fullHistory]);

  // Lấy chỉ số tuần trước (7 ngày trước)
  const weekAgoIndex = useMemo(() => {
    if (fullHistory.length < 8) return null;
    return fullHistory[fullHistory.length - 8];
  }, [fullHistory]);

  // Lấy chỉ số tháng trước (30 ngày trước)
  const monthAgoIndex = useMemo(() => {
    if (fullHistory.length < 31) return null;
    return fullHistory[fullHistory.length - 31];
  }, [fullHistory]);

  // Render loading
  if (loading) {
    return (
      <div className="fear-greed-section">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu phân tích...</p>
        </div>
      </div>
    );
  }

  // Render error
  if (error) {
    return (
      <div className="fear-greed-section">
        <div className="error-container">
          <p className="error-message">⚠️ {error}</p>
        </div>
      </div>
    );
  }

  // Render empty
  if (!latestIndex) {
    return (
      <div className="fear-greed-section">
        <div className="no-data">
          <p>Không có dữ liệu để hiển thị</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fear-greed-section">
      <div className="section-header">
        <h2 className="section-title">📊 jmbullion</h2>
        <p className="section-subtitle">
          Chỉ số Fear & Greed - Đo lường tâm lý nhà đầu tư
        </p>
      </div>

      <div className="fear-greed-content">
        {/* PHẦN 1: Tổng quan Hiện tại (Gauge Charts) */}
        <div className="overview-section">
          <div className="main-gauge">
            <h3 className="gauge-title">Chỉ số Hiện tại</h3>
            <AnimatedGaugeChart value={latestIndex.chiso} />
            <div className="gauge-date">Cập nhật: {latestIndex.id_time}</div>
          </div>

          <div className="comparison-gauges">
            <div className="gauge-item">
              <h4>Hôm qua</h4>
              {yesterdayIndex ? (
                <GaugeChart
                  value={yesterdayIndex.chiso}
                  size="small"
                  showLabel={false}
                />
              ) : (
                <p className="no-data-small">N/A</p>
              )}
            </div>

            <div className="gauge-item">
              <h4>Tuần trước</h4>
              {weekAgoIndex ? (
                <GaugeChart
                  value={weekAgoIndex.chiso}
                  size="small"
                  showLabel={false}
                />
              ) : (
                <p className="no-data-small">N/A</p>
              )}
            </div>

            <div className="gauge-item">
              <h4>Tháng trước</h4>
              {monthAgoIndex ? (
                <GaugeChart
                  value={monthAgoIndex.chiso}
                  size="small"
                  showLabel={false}
                />
              ) : (
                <p className="no-data-small">N/A</p>
              )}
            </div>
          </div>
        </div>

        {/* PHẦN 2: Lịch sử Biến động (Line Chart) */}
        <div className="history-section">
          <div className="history-header">
            <h3 className="history-title">Lịch sử Biến động</h3>

            <div className="time-filter">
              <button
                className={`filter-btn ${timeRange === 7 ? "active" : ""}`}
                onClick={() => setTimeRange(7)}
              >
                7 ngày
              </button>
              <button
                className={`filter-btn ${timeRange === 30 ? "active" : ""}`}
                onClick={() => setTimeRange(30)}
              >
                30 ngày
              </button>
              <button
                className={`filter-btn ${timeRange === 90 ? "active" : ""}`}
                onClick={() => setTimeRange(90)}
              >
                90 ngày
              </button>
              <button
                className={`filter-btn ${timeRange === 365 ? "active" : ""}`}
                onClick={() => setTimeRange(365)}
              >
                1 năm
              </button>
            </div>
          </div>

          <FearGreedChart data={displayHistory} />
        </div>
      </div>
    </div>
  );
};

export default FearGreedIndex;
