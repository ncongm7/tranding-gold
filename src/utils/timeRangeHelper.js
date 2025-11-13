/**
 * Tính toán ngày bắt đầu dựa trên khoảng thời gian được chọn
 * @param {string} range - Khoảng thời gian ('1W', '1M', '6M', '1Y', 'ALL')
 * @returns {Date|null} - Ngày bắt đầu (hoặc null nếu là 'ALL')
 */
export const calculateStartDate = (range) => {
  const endDate = new Date(); // Ngày hiện tại
  const startDate = new Date(endDate);

  switch (range) {
    case "1W":
      // Lùi lại 1 tuần (7 ngày)
      startDate.setDate(startDate.getDate() - 7);
      break;

    case "1M":
      // Lùi lại 1 tháng
      startDate.setMonth(startDate.getMonth() - 1);
      break;

    case "6M":
      // Lùi lại 6 tháng
      startDate.setMonth(startDate.getMonth() - 6);
      break;

    case "1Y":
      // Lùi lại 1 năm
      startDate.setFullYear(startDate.getFullYear() - 1);
      break;

    case "ALL":
      // Hiển thị tất cả - không cần lọc
      return null;

    default:
      // Mặc định: 1 năm
      startDate.setFullYear(startDate.getFullYear() - 1);
      break;
  }

  return startDate;
};

/**
 * Lọc dữ liệu biểu đồ theo khoảng thời gian
 * @param {Array} data - Mảng dữ liệu gốc [{ x: timestamp, o, h, l, c }]
 * @param {string} range - Khoảng thời gian ('1W', '1M', '6M', '1Y', 'ALL')
 * @returns {Array} - Mảng dữ liệu đã lọc
 */
export const filterDataByTimeRange = (data, range) => {
  // Nếu không có data hoặc chọn ALL, trả về data gốc
  if (!data || data.length === 0 || range === "ALL") {
    return data;
  }

  const startDate = calculateStartDate(range);
  if (!startDate) return data;

  const startTimestamp = startDate.getTime();

  // Lọc các điểm dữ liệu có timestamp >= startTimestamp
  return data.filter((item) => item.x >= startTimestamp);
};
