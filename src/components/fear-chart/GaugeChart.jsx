import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { getFearLevel } from "../../utils/fearLevelHelper";
import "./GaugeChart.css";

/**
 * Component đồng hồ đo Fear & Greed Index
 * @param {number} value - Giá trị chỉ số (0-100)
 * @param {string} size - Kích thước: 'large' | 'small'
 * @param {string} label - Label hiển thị bên dưới (optional)
 * @param {boolean} showLabel - Có hiển thị label hay không
 */
const GaugeChart = ({
  value,
  size = "large",
  label = null,
  showLabel = true,
}) => {
  const fearData = getFearLevel(value);
  const displayValue = value !== undefined && value !== null ? value : 0;

  const containerClass = size === "large" ? "gauge-large" : "gauge-small";

  return (
    <div className={`gauge-container ${containerClass}`}>
      <div className="gauge-chart">
        <CircularProgressbar
          value={displayValue}
          text={`${displayValue}`}
          styles={buildStyles({
            textSize: size === "large" ? "28px" : "20px",
            textColor: fearData.textColor,
            pathColor: fearData.color,
            trailColor: "rgba(255, 255, 255, 0.1)",
            pathTransitionDuration: 0.5,
          })}
        />
      </div>

      {showLabel && (
        <div className="gauge-label">{label || fearData.label}</div>
      )}
    </div>
  );
};

export default GaugeChart;
