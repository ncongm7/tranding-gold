import React from "react";
import { formatPrice } from "../services/goldService";
import "./PriceTable.css";

const PriceTable = ({ vendorData }) => {
  if (!vendorData || !vendorData.items || vendorData.items.length === 0) {
    return null;
  }

  return (
    <div className="price-table-card">
      <div className="table-header">
        <h2 className="vendor-name">{vendorData.name}</h2>
        <p className="update-time">
          Cập nhật: {vendorData.fetched_at || vendorData.timestamp}
        </p>
      </div>

      <div className="table-wrapper">
        <table className="price-table">
          <thead>
            <tr>
              <th className="col-product">LOẠI VÀNG</th>
              <th className="col-price">MUA VÀO</th>
              <th className="col-price">BÁN RA</th>
            </tr>
          </thead>
          <tbody>
            {vendorData.items.map((item, index) => (
              <tr
                key={index}
                className={item.purity === "9999" ? "highlight-9999" : ""}
              >
                <td className="product-name">
                  {item.name || item.product}
                  {item.purity === "9999" && (
                    <span className="gold-badge">⭐ 9999</span>
                  )}
                </td>
                <td className="price-buy">{formatPrice(item.buy)}</td>
                <td className="price-sell">{formatPrice(item.sell)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <small>Đơn vị: VNĐ/chỉ</small>
      </div>
    </div>
  );
};

export default PriceTable;
