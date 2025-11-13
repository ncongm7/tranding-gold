/**
 * Service để lấy dữ liệu lịch sử giá (Candlestick)
 */

import { formatCandlestickData } from "../utils/candlestickHelper";

const API_ENDPOINT =
  "https://api_gold.thinkdiff.us/history_sjc_nguyenlieu_USD_SILVER_GOLDENFUN";

/**
 * Fetch dữ liệu Candlestick từ API
 * @returns {Promise<Object>} { sjcData, nguyenLieuData, usdData }
 */
export const fetchCandlestickData = async () => {
  try {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    // Trích xuất 3 mảng dữ liệu chính
    const sjcRaw = data.SJC || [];
    const nguyenLieuRaw = data.vang_nguyenlieu || [];
    const usdRaw = data.tygia_usd || [];

    // Format dữ liệu cho từng loại
    const sjcData = formatCandlestickData(sjcRaw);
    const nguyenLieuData = formatCandlestickData(nguyenLieuRaw);
    const usdData = formatCandlestickData(usdRaw);

    return {
      sjcData,
      nguyenLieuData,
      usdData,
    };
  } catch (error) {
    console.error("Error fetching candlestick data:", error);
    throw error;
  }
};
