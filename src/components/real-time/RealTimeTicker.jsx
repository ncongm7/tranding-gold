import React, { useMemo, useState, useEffect } from "react";
import useRealTimeData from "../../hooks/useRealTimeData";
import {
  getSjcPrice,
  getSjcTdPrice,
  getMiHongPrice,
  getBtmcPrice,
  getPhuQuyPrice,
  getPnjPrice,
  getDojiPrice,
  getPhuQuySilver,
  getAncaratSilver,
  getGoldenFundSilver,
  getUsdRate,
  calculateSjcConversion,
  formatTickerPrice,
} from "../../utils/realTimeHelper";
import "./RealTimeTicker.css";

/**
 * Component hiển thị thanh giá real-time
 */
const RealTimeTicker = () => {
  const { liveData, isConnected } = useRealTimeData();
  const [prevPrices, setPrevPrices] = useState({});

  // Trích xuất tất cả giá trị cần hiển thị
  const prices = useMemo(() => {
    if (!liveData) return null;

    return {
      // VÀNG
      sjc: getSjcPrice(liveData),
      sjcConverted: calculateSjcConversion(liveData),
      sjcTd: getSjcTdPrice(liveData),
      miHong: getMiHongPrice(liveData),
      btmc: getBtmcPrice(liveData),
      phuQuy: getPhuQuyPrice(liveData),
      pnj: getPnjPrice(liveData),
      doji: getDojiPrice(liveData),
      // BẠC
      phuQuySilver: getPhuQuySilver(liveData),
      ancaratSilver: getAncaratSilver(liveData),
      goldenFundSilver: getGoldenFundSilver(liveData),
      // TỶ GIÁ
      usd: getUsdRate(liveData),
    };
  }, [liveData]);

  // Cập nhật prevPrices và detect thay đổi
  useEffect(() => {
    if (prices) {
      setPrevPrices(prices);
    }
  }, [prices]);

  if (!isConnected) {
    return (
      <div className="real-time-ticker connecting">
        <div className="ticker-status">
          <span className="status-dot"></span>
          Đang kết nối dữ liệu real-time...
        </div>
      </div>
    );
  }

  if (!prices) {
    return (
      <div className="real-time-ticker">
        <div className="ticker-status">Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div className="real-time-ticker">
      <div className="ticker-status connected">
        <span className="status-dot"></span>
        LIVE
      </div>

      <div className="ticker-scroll">
        <div className="ticker-content">
          {/* NHÓM VÀNG */}
          <div className="ticker-group">
            <span className="group-label">VÀNG</span>

            {/* <TickerItem
              label="SJC TQ"
              data={prices.sjc}
              prevData={prevPrices.sjc}
            />
            <TickerItem
              label="SJC Quy đổi"
              data={prices.sjcConverted}
              prevData={prevPrices.sjcConverted}
            /> */}
            <TickerItem
              label="SJC TD"
              data={prices.sjcTd}
              prevData={prevPrices.sjcTd}
            />
            <TickerItem
              label="Mi Hồng 999"
              data={prices.miHong}
              prevData={prevPrices.miHong}
            />
            <TickerItem
              label="BTMC"
              data={prices.btmc}
              prevData={prevPrices.btmc}
            />
            <TickerItem
              label="Phú Quý"
              data={prices.phuQuy}
              prevData={prevPrices.phuQuy}
            />
            <TickerItem
              label="PNJ"
              data={prices.pnj}
              prevData={prevPrices.pnj}
            />
            <TickerItem
              label="DOJI"
              data={prices.doji}
              prevData={prevPrices.doji}
            />
          </div>

          {/* NHÓM BẠC */}
          <div className="ticker-group">
            <span className="group-label">BẠC</span>

            <TickerItem
              label="Phú Quý 1KG"
              data={prices.phuQuySilver}
              prevData={prevPrices.phuQuySilver}
            />
            <TickerItem
              label="Ancarat 1KG"
              data={prices.ancaratSilver}
              prevData={prevPrices.ancaratSilver}
            />
            <TickerItem
              label="GoldenFund 1KG"
              data={prices.goldenFundSilver}
              prevData={prevPrices.goldenFundSilver}
            />
          </div>

          {/* NHÓM TỶ GIÁ */}
          <div className="ticker-group">
            <span className="group-label">TỶ GIÁ</span>

            <TickerItem
              label="USD"
              data={prices.usd}
              prevData={prevPrices.usd}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Component hiển thị một item giá
 */
const TickerItem = ({ label, data, prevData }) => {
  const [flashClass, setFlashClass] = useState("");

  // Detect thay đổi và thêm flash effect
  useEffect(() => {
    if (!prevData || !data) return;

    if (data.buy > prevData.buy || data.sell > prevData.sell) {
      setFlashClass("flash-green");
      const timer = setTimeout(() => setFlashClass(""), 1000);
      return () => clearTimeout(timer);
    } else if (data.buy < prevData.buy || data.sell < prevData.sell) {
      setFlashClass("flash-red");
      const timer = setTimeout(() => setFlashClass(""), 1000);
      return () => clearTimeout(timer);
    }
  }, [data, prevData]);

  if (!data) {
    return (
      <div className="ticker-item">
        <span className="item-label">{label}</span>
        <span className="item-price">N/A</span>
      </div>
    );
  }

  return (
    <div className={`ticker-item ${flashClass}`}>
      <span className="item-label">{label}</span>
      <div className="item-prices">
        <span className="price-buy">Mua: {formatTickerPrice(data.buy)}</span>
        <span className="price-sell">Bán: {formatTickerPrice(data.sell)}</span>
      </div>
    </div>
  );
};

export default RealTimeTicker;
