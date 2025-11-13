/**
 * Helper functions để trích xuất dữ liệu từ WebSocket real-time data
 */

/**
 * Tìm item trong mảng theo name và location
 * @param {Array} array - Mảng dữ liệu
 * @param {string} name - Tên cần tìm
 * @param {string} location - Vị trí (hanoi/saigon)
 * @returns {Object|null}
 */
const findItem = (array, name, location = "hanoi") => {
  if (!array || !Array.isArray(array)) return null;
  const item = array.find((i) => i.name === name);
  if (!item) return null;
  return item[location] || item;
};

/**
 * NHÓM VÀNG - Trích xuất giá vàng
 */
export const getSjcPrice = (data) => {
  if (!data?.sjcNationWide) return null;
  return findItem(data.sjcNationWide, "SJC", "hanoi");
};

export const getSjcTdPrice = (data) => {
  if (!data?.sjcNationWide) return null;
  return findItem(data.sjcNationWide, "SJC TD", "hanoi");
};

export const getMiHongPrice = (data) => {
  if (!data?.goldNationWide) return null;
  return findItem(data.goldNationWide, "Mihong_999", "saigon");
};

export const getBtmcPrice = (data) => {
  if (!data?.sjcNationWide) return null;
  return findItem(data.sjcNationWide, "BTMC", "hanoi");
};

export const getPhuQuyPrice = (data) => {
  if (!data?.vsg_gold_table) return null;
  return findItem(data.vsg_gold_table, "Phú Quý", "saigon");
};

export const getPnjPrice = (data) => {
  if (!data?.vsg_gold_table) return null;
  return findItem(data.vsg_gold_table, "PNJ Hà Nội", "saigon");
};

export const getDojiPrice = (data) => {
  if (!data?.vsg_gold_table) return null;
  return findItem(data.vsg_gold_table, "Doji Hà Nội", "saigon");
};

/**
 * NHÓM BẠC - Trích xuất giá bạc
 */
export const getPhuQuySilver = (data) => {
  if (!data?.silver_price) return null;
  //   return data.silver_price.find((i) => i.name === "PHUQUY_1KG");
  return findItem(data.silver_price, "PHUQUY_1KG", "hanoi");
};

export const getAncaratSilver = (data) => {
  if (!data?.silver_price) return null;
  //   return data.silver_price.find((i) => i.name === "ANCARAT_1KG");
  return findItem(data.silver_price, "ANCARAT_1KG", "hanoi");
};

export const getGoldenFundSilver = (data) => {
  if (!data?.silver_price) return null;
  //   return data.silver_price.find((i) => i.name === "GOLDENFUND_1KG");
  return findItem(data.silver_price, "GOLDENFUND_1KG", "hanoi");
};

/**
 * NHÓM TỶ GIÁ - Trích xuất tỷ giá
 */
export const getUsdRate = (data) => {
  if (!data?.currencyNationWide) return null;
  //   return data.currencyNationWide.find((i) => i.name === "USD");
  return findItem(data.currencyNationWide, "USD", "hanoi");
};

/**
 * Tính giá SJC Quy đổi
 * Công thức: SJC buy * 1.20565303 * USD buy
 */
export const calculateSjcConversion = (data) => {
  const sjc = getSjcPrice(data);
  const usd = getUsdRate(data);

  if (!sjc?.buy || !usd?.buy) return null;

  const converted = sjc.buy * 1.20565303 * usd.buy;
  return {
    buy: Math.round(converted),
    sell: Math.round(converted),
  };
};

/**
 * Format giá tiền
 */
export const formatTickerPrice = (price) => {
  if (!price && price !== 0) return "N/A";
  return new Intl.NumberFormat("vi-VN").format(Math.round(price));
};
