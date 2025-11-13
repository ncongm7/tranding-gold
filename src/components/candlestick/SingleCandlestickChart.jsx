import React from "react";
import {
  Chart as ChartJS,
  TimeScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  CandlestickController,
  CandlestickElement,
} from "chartjs-chart-financial";
import { Chart } from "react-chartjs-2";
import "chartjs-adapter-date-fns";
import "./SingleCandlestickChart.css";

// Đăng ký các components cần thiết
ChartJS.register(
  TimeScale,
  LinearScale,
  CandlestickController,
  CandlestickElement,
  Title,
  Tooltip,
  Legend
);

/**
 * Component hiển thị 1 biểu đồ nến (Candlestick)
 * @param {Array} data - Dữ liệu chart [{ x: Date, y: [o,h,l,c] }]
 * @param {string} title - Tiêu đề biểu đồ
 */
const SingleCandlestickChart = ({ data, title }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-wrapper">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-empty">
          <p>Không có dữ liệu</p>
        </div>
      </div>
    );
  }

  // Chuẩn bị dữ liệu cho Chart.js
  const chartData = {
    datasets: [
      {
        label: title,
        data: data,
        borderColor: "#64748B",
        backgroundColor: "rgba(100, 116, 139, 0.1)",
        // Màu cho nến
        color: {
          up: "#22C55E", // Nến tăng: Xanh lá
          down: "#EF4444", // Nến giảm: Đỏ
          unchanged: "#64748B",
        },
        borderWidth: 1,
      },
    ],
  };

  // Dark Mode Options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1E293B",
        titleColor: "#FACC15",
        bodyColor: "#F1F5F9",
        borderColor: "#FACC15",
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context) => {
            const point = context.raw;
            if (!point) return [];
            const { o, h, l, c } = point;
            return [
              `Open: ${o?.toLocaleString() || 0}`,
              `High: ${h?.toLocaleString() || 0}`,
              `Low: ${l?.toLocaleString() || 0}`,
              `Close: ${c?.toLocaleString() || 0}`,
            ];
          },
        },
      },
    },
    scales: {
      x: {
        type: "time",
        time: {
          unit: "day",
          displayFormats: {
            day: "dd/MM",
          },
        },
        grid: {
          color: "rgba(148, 163, 184, 0.1)",
          drawBorder: false,
        },
        ticks: {
          color: "#64748B",
          font: {
            size: 11,
            family: "Inter, sans-serif",
          },
        },
      },
      y: {
        grid: {
          color: "rgba(148, 163, 184, 0.1)",
          drawBorder: false,
        },
        ticks: {
          color: "#64748B",
          font: {
            size: 11,
            family: "Inter, sans-serif",
          },
          callback: (value) => value.toLocaleString(),
        },
      },
    },
  };

  return (
    <div className="chart-wrapper">
      <h3 className="chart-title">{title}</h3>
      <div className="chart-container">
        <Chart type="candlestick" data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default SingleCandlestickChart;
