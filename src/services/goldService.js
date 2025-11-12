// API endpoints cho các nhà cung cấp vàng
const API_ENDPOINTS = [
  "https://api_gold.thinkdiff.us/btmc",
  "https://api_gold.thinkdiff.us/ngoctham",
  "https://api_gold.thinkdiff.us/vangphutai",
  "https://api_gold.thinkdiff.us/pnj",
  "https://api_gold.thinkdiff.us/ancarat_giabac",
  "https://api_gold.thinkdiff.us/kimhoancamau",
  "https://api_gold.thinkdiff.us/kimchau_info",
  "https://api_gold.thinkdiff.us/vang_sinhdien",
  "https://api_gold.thinkdiff.us/vangchienminh",
  "https://api_gold.thinkdiff.us/kimnganphuc",
  "https://api_gold.thinkdiff.us/baotinlanvy",
  "https://api_gold.thinkdiff.us/ancarat_giavang",
  "https://api_gold.thinkdiff.us/lamngocthanh",
  "https://api_gold.thinkdiff.us/teokimtruc",
  "https://api_gold.thinkdiff.us/sjc_com_vn",
];

/**
 * Format số tiền từ VND sang dạng hiển thị dễ đọc
 * @param {number} amount - Số tiền cần format
 * @returns {string} - Số tiền đã được format
 */
export const formatPrice = (amount) => {
  if (!amount) return "N/A";
  return new Intl.NumberFormat("vi-VN").format(amount);
};

/**
 * Lấy tên nhà cung cấp từ site URL
 * @param {string} site - URL site
 * @returns {string} - Tên hiển thị của nhà cung cấp
 */
const getVendorName = (site) => {
  const vendorMap = {
    "btmc.vn": "Bảo Tín Minh Châu",
    ngoctham: "Ngọc Thẩm",
    vangphutai: "Vàng Phú Tài",
    "pnj.io": "PNJ",
    ancarat: "An Carat",
    kimhoancamau: "Kim Hoàn Cà Mau",
    kimchau: "Kim Châu",
    sinhdien: "Sinh Diễn",
    vangchienminh: "Vàng Chiến Minh",
    kimnganphuc: "Kim Ngân Phúc",
    baotinlanvy: "Bảo Tín Lan Vy",
    lamngocthanh: "Lâm Ngọc Thành",
    teokimtruc: "Teo Kim Trúc",
    sjc: "SJC",
  };

  // Tìm key phù hợp trong vendorMap
  for (const [key, value] of Object.entries(vendorMap)) {
    if (site.includes(key)) {
      return value;
    }
  }

  return site; // Fallback về site name nếu không tìm thấy
};

/**
 * Gọi một API endpoint
 * @param {string} url - URL của API
 * @returns {Promise} - Promise chứa dữ liệu hoặc lỗi
 */
// Fallback điểm uy tín theo nhà cung cấp (nếu API không trả về do_uy_tin)
const inferVendorTrust = (siteOrName = "") => {
  const s = (siteOrName || "").toLowerCase();
  // Bạn có thể tinh chỉnh các giá trị này theo thực tế
  if (s.includes("pnj")) return 5;
  if (s.includes("btmc") || s.includes("bao tin minh chau")) return 5;
  if (s.includes("sjc")) return 5;
  if (s.includes("ngoc tham") || s.includes("ngoctham")) return 4;
  if (s.includes("ancarat")) return 4;
  if (s.includes("vang phu tai") || s.includes("phutai")) return 4;
  // Mặc định nếu không khớp
  return 3;
};

const fetchSingleAPI = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    // Kiểm tra cấu trúc dữ liệu
    if (data.status === "success" && data.data && data.data.data) {
      const priceData = data.data.data;
      const site = priceData.site || data.data.site;
      const name = getVendorName(site);
      const do_uy_tin =
        typeof priceData.do_uy_tin !== "undefined" &&
        priceData.do_uy_tin !== null
          ? priceData.do_uy_tin
          : inferVendorTrust(site || name);

      return {
        site,
        name,
        fetched_at: priceData.fetched_at || priceData.time_date_get,
        items: priceData.items || [],
        timestamp: priceData.site_timestamp || priceData.time_date_get,
        do_uy_tin,
      };
    }

    throw new Error("Invalid data structure");
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    throw error;
  }
};

/**
 * Gọi tất cả các API endpoints song song
 * @returns {Promise<Array>} - Mảng chứa dữ liệu từ tất cả các API thành công
 */
export const fetchAllGoldPrices = async () => {
  try {
    // Sử dụng Promise.allSettled để gọi tất cả API song song
    const results = await Promise.allSettled(
      API_ENDPOINTS.map((url) => fetchSingleAPI(url))
    );

    // Lọc ra các API call thành công và lấy dữ liệu
    const successfulData = results
      .filter((result) => result.status === "fulfilled")
      .map((result) => result.value);

    // Log các API call thất bại để debug
    const failedCalls = results
      .filter((result) => result.status === "rejected")
      .map((result, index) => ({
        url: API_ENDPOINTS[index],
        reason: result.reason,
      }));

    if (failedCalls.length > 0) {
      console.warn("Some API calls failed:", failedCalls);
    }

    return successfulData;
  } catch (error) {
    console.error("Error in fetchAllGoldPrices:", error);
    throw error;
  }
};

/**
 * Lấy thời gian cập nhật mới nhất từ tất cả các nhà cung cấp
 * @param {Array} pricesData - Mảng dữ liệu giá vàng
 * @returns {string} - Thời gian cập nhật mới nhất
 */
export const getLatestUpdateTime = (pricesData) => {
  if (!pricesData || pricesData.length === 0) return "";

  // Lấy thời gian mới nhất
  const latestData = pricesData.reduce((latest, current) => {
    if (!latest.timestamp) return current;
    return new Date(current.timestamp) > new Date(latest.timestamp)
      ? current
      : latest;
  }, pricesData[0]);

  return latestData.fetched_at || latestData.timestamp;
};
