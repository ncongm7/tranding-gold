import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>AI ANALYSIS</h3>
          <p className="company-tagline">
            Sử dụng AI để phân tích biến động giá vàng
          </p>
        </div>

        <div className="footer-section">
          <h4>Liên hệ</h4>

          <p>
            Zalo:{" "}
            <a href="https://zalo.me/g/vyxxfp724" target="_blank" rel="noopener noreferrer">
              Nhóm zalo liên hệ
            </a>
          </p>
        </div>

        <div className="footer-section">
          <h4>⚠️ Tuyên bố miễn trừ trách nhiệm</h4>
          <p className="disclaimer">
            Thông tin giá vàng được hiển thị trên trang web này chỉ mang tính
            chất tham khảo. Vui lòng liên hệ trực tiếp với các nhà cung cấp để
            có thông tin chính xác và cập nhật nhất. ThinkDiff không chịu trách
            nhiệm về bất kỳ sai sót hoặc thiệt hại nào phát sinh từ việc sử dụng
            thông tin này.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ThinkDiff. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
