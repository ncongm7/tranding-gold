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
  "https://api_gold.thinkdiff.us/goldavenue",
  "https://api_gold.thinkdiff.us/suissegold",
  "https://api_gold.thinkdiff.us/igold_silver",
  "https://api_gold.thinkdiff.us/kanzjewels",
  "https://api_gold.thinkdiff.us/gvs_trading",
  "https://api_gold.thinkdiff.us/goldavenue",
  "https://api_gold.thinkdiff.us/suissegold",
  "https://api_gold.thinkdiff.us/igold_silver",
  "https://api_gold.thinkdiff.us/kanzjewels",
  "https://api_gold.thinkdiff.us/gvs_trading",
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
 * Tính chênh lệch giá (spread) giữa giá bán và giá mua
 * @param {number} sellPrice - Giá bán
 * @param {number} buyPrice - Giá mua
 * @returns {number} - Chênh lệch (sell - buy)
 */
export const calculateSpread = (sellPrice, buyPrice) => {
  if (!sellPrice || !buyPrice) return 0;
  return sellPrice - buyPrice;
};

/**
 * Gọi một API endpoint
 * @param {string} url - URL của API
 * @returns {Promise} - Promise chứa dữ liệu hoặc lỗi
 */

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

      // name, do_uy_tin và quoc_gia nằm ở root level của response
      const name = data.name || site;
      const do_uy_tin =
        typeof data.do_uy_tin !== "undefined" && data.do_uy_tin !== null
          ? data.do_uy_tin
          : undefined;
      const quoc_gia = data.quoc_gia || "Vietnam"; // Default Vietnam

      return {
        site,
        name,
        fetched_at: priceData.fetched_at || priceData.time_date_get,
        items: priceData.items || [],
        timestamp: priceData.site_timestamp || priceData.time_date_get,
        do_uy_tin,
        quoc_gia,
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
 * Gọi API song song và emit từng vendor ngay khi hoàn thành (incremental loading)
 * Cải thiện UX: hiển thị vendor nhanh nhất trước, không đợi tất cả
 * @param {(vendor: object, loaded: number, total: number) => void} onVendorLoaded - Callback khi một vendor hoàn thành
 * @returns {Promise<Array>} - Mảng chứa dữ liệu từ tất cả các API thành công
 */
export const fetchGoldPricesIncremental = async (onVendorLoaded) => {
  const total = API_ENDPOINTS.length;
  let loaded = 0;
  const successfulData = [];

  try {
    // Tạo array các promise với callback khi complete
    const promises = API_ENDPOINTS.map((url) =>
      fetchSingleAPI(url)
        .then((vendor) => {
          loaded++;
          successfulData.push(vendor);
          // Emit vendor ngay khi xong
          if (onVendorLoaded) {
            try {
              onVendorLoaded(vendor, loaded, total);
            } catch (callbackError) {
              console.warn("Callback error in onVendorLoaded:", callbackError);
            }
          }
          return { status: "fulfilled", value: vendor };
        })
        .catch((error) => {
          loaded++;
          console.error(`Failed to fetch ${url}:`, error);
          return { status: "rejected", reason: error, url };
        })
    );

    // Đợi tất cả hoàn thành
    const results = await Promise.all(promises);

    // Log các API thất bại
    const failedCalls = results
      .filter((r) => r.status === "rejected")
      .map((r) => ({ url: r.url, reason: r.reason }));

    if (failedCalls.length > 0) {
      console.warn("Some API calls failed (incremental):", failedCalls);
    }

    return successfulData;
  } catch (error) {
    console.error("Error in fetchGoldPricesIncremental:", error);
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
