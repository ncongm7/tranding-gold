import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ThinkDiff</h3>
          <p className="company-tagline">Công nghệ thông tin sáng tạo</p>
        </div>

        <div className="footer-section">
          <h4>Liên hệ</h4>
          <p>📍 Địa chỉ: Số 30 Đường Louis 7, Louis city, Hà Nội, Vietnam</p>
          <p>📧 Email: contact@thinkdiff.us</p>
          <p>🌐 Website: thinkdiff.us</p>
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
