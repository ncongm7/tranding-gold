/**
 * Helper functions để phân loại Fear & Greed Index
 */

/**
 * Phân loại chỉ số Fear & Greed
 * @param {number} value - Giá trị chỉ số (0-100)
 * @returns {Object} { level, label, color, textColor }
 */
export const getFearLevel = (value) => {
  if (value >= 0 && value <= 25) {
    return {
      level: "extreme-fear",
      label: "Sợ hãi tột độ",
      labelEn: "Extreme Fear",
      color: "#EF4444", // Đỏ
      textColor: "#FFF",
    };
  }

  if (value >= 26 && value <= 45) {
    return {
      level: "fear",
      label: "Sợ hãi",
      labelEn: "Fear",
      color: "#F97316", // Cam
      textColor: "#FFF",
    };
  }

  if (value >= 46 && value <= 54) {
    return {
      level: "neutral",
      label: "Trung lập",
      labelEn: "Neutral",
      color: "#FACC15", // Vàng
      textColor: "#000",
    };
  }

  if (value >= 55 && value <= 74) {
    return {
      level: "greed",
      label: "Tham lam",
      labelEn: "Greed",
      color: "#84CC16", // Xanh lá nhạt
      textColor: "#000",
    };
  }

  if (value >= 75 && value <= 100) {
    return {
      level: "extreme-greed",
      label: "Tham lam tột độ",
      labelEn: "Extreme Greed",
      color: "#22C55E", // Xanh lá đậm
      textColor: "#FFF",
    };
  }

  // Fallback
  return {
    level: "unknown",
    label: "Không xác định",
    labelEn: "Unknown",
    color: "#6B7280",
    textColor: "#FFF",
  };
};

/**
 * Format ngày tháng hiển thị
 * @param {string} dateString - Chuỗi ngày (YYYY-MM-DD)
 * @returns {string} Ngày đã format (DD/MM)
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  return `${day}/${month}`;
};

/**
 * Format ngày đầy đủ
 * @param {string} dateString - Chuỗi ngày (YYYY-MM-DD)
 * @returns {string} Ngày đã format (DD/MM/YYYY)
 */
export const formatFullDate = (dateString) => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};
