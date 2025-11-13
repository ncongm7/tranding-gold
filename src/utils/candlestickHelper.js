/**
 * Helper functions để xử lý dữ liệu Candlestick Chart
 */

/**

 * @param {Array} rawData - Mảng dữ liệu thô từ API [{ id_time, open, high, low, close }]
 * @returns {Array} Mảng đã format [{ x: timestamp, o, h, l, c }]
 */
export const formatCandlestickData = (rawData) => {
  if (!rawData || rawData.length === 0) return [];

  // Sắp xếp theo id_time TĂNG DẦN (cũ nhất → mới nhất)
  const sortedData = [...rawData].sort((a, b) => {
    return new Date(a.id_time) - new Date(b.id_time);
  });

  // format chartjs-chart-financial
  // Format: { x: timestamp, o: open, h: high, l: low, c: close }
  const formattedData = sortedData.map((item) => ({
    x: new Date(item.id_time).getTime(), 
    o: item.open || 0, // Open
    h: item.high || 0, // High
    l: item.low || 0, // Low
    c: item.close || 0, // Close
  }));

  return formattedData;
};

/**
 * Format số tiền hiển thị (VND)
 * @param {number} amount - Số tiền
 * @returns {string} Số tiền đã format
 */
export const formatCurrency = (amount) => {
  if (!amount) return "N/A";
  return new Intl.NumberFormat("vi-VN").format(amount);
};
