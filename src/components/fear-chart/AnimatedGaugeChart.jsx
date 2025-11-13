import React, { useState, useEffect, useRef } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { Tooltip } from "react-tooltip";
import "react-circular-progressbar/dist/styles.css";
import { getFearLevel } from "../../utils/fearLevelHelper";
import { getTooltipText } from "../../utils/tooltipHelper";
import "./GaugeChart.css";

/**
 * Component đồng hồ đo Fear & Greed Index với hiệu ứng animation và tooltip
 * Sử dụng cho biểu đồ chính (large)
 * @param {number} value - Giá trị chỉ số thật (0-100)
 * @param {string} label - Label hiển thị bên dưới (optional)
 * @param {boolean} showLabel - Có hiển thị label hay không
 */
const AnimatedGaugeChart = ({ value, label = null, showLabel = true }) => {
  const displayValue = value !== undefined && value !== null ? value : 0;

  const [animatedValue, setAnimatedValue] = useState(displayValue);
  const [isHovering, setIsHovering] = useState(false);
  const animationFrameRef = useRef(null);

  // Lấy màu động theo animatedValue (để màu chạy theo animation)
  const fearData = getFearLevel(animatedValue); // Set giá trị ban đầu khi component mount hoặc value thay đổi
  useEffect(() => {
    setAnimatedValue(displayValue);
  }, [displayValue]);

  // Hàm xử lý animation khi hover
  const handleMouseEnter = () => {
    setIsHovering(true);

    // Hủy animation cũ nếu có
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    // Reset về 0 trước khi bắt đầu animation
    setAnimatedValue(0);

    // Delay nhỏ để đảm bảo state đã update
    setTimeout(() => {
      const duration = 2000; // 2 giây
      const startTime = performance.now();
      const startValue = 0;
      const endValue = displayValue;

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (easeOutCubic) để animation mượt hơn
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue =
          startValue + (endValue - startValue) * easeProgress;

        setAnimatedValue(Math.round(currentValue));

        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(animate);
        }
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    }, 10);
  };

  // Reset về giá trị ban đầu khi chuột rời đi
  const handleMouseLeave = () => {
    setIsHovering(false);

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setAnimatedValue(displayValue);
  };

  // Cleanup khi component unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="gauge-container gauge-large">
      <div
        className="gauge-chart animated-gauge"
        data-tooltip-id="fear-greed-tooltip"
        data-tooltip-content={getTooltipText(displayValue)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <CircularProgressbar
          value={animatedValue}
          text={`${displayValue}`}
          styles={buildStyles({
            textSize: "28px",
            textColor: fearData.textColor,
            pathColor: fearData.color,
            trailColor: "rgba(255, 255, 255, 0.1)",
            pathTransitionDuration: 0.05, // Transition rất nhanh để màu chạy theo animation
          })}
        />
      </div>

      {showLabel && (
        <div className="gauge-label">{label || fearData.label}</div>
      )}

      {/* Tooltip component */}
      <Tooltip
        id="fear-greed-tooltip"
        place="top"
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          color: "#FACC15",
          fontSize: "0.875rem",
          fontWeight: "600",
          padding: "0.75rem 1rem",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
          maxWidth: "300px",
          zIndex: 1000,
        }}
      />
    </div>
  );
};

export default AnimatedGaugeChart;
