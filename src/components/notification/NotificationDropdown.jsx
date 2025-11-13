import React from "react";
import "./NotificationDropdown.css";

/**
 * Component dropdown hiển thị danh sách tin tức
 * @param {Array} newsItems - Danh sách tin tức
 * @param {Function} onNewsClick - Callback khi click vào tin
 * @param {Function} onClose - Callback khi đóng dropdown
 */
const NotificationDropdown = ({ newsItems, onNewsClick, onClose }) => {
  if (!newsItems || newsItems.length === 0) {
    return (
      <div className="notification-dropdown">
        <div className="dropdown-header">
          <h3>Thông báo</h3>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>Chưa có tin tức mới</p>
        </div>
      </div>
    );
  }

  return (
    <div className="notification-dropdown">
      <div className="dropdown-header">
        <h3>Thông báo ({newsItems.length})</h3>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="news-list">
        {newsItems.slice(0, 10).map((item) => (
          <div
            key={item.id || item.ID}
            className="news-item"
            onClick={() => onNewsClick(item)}
          >
            <div className="news-icon">📰</div>
            <div className="news-content">
              <div className="news-title">{item.title}</div>
              {item.created_at && (
                <div className="news-time">
                  {new Date(item.created_at).toLocaleString("vi-VN")}
                </div>
              )}
            </div>
            <div className="news-arrow">›</div>
          </div>
        ))}
      </div>

      <div className="dropdown-footer">
        <button className="view-all-btn">Xem tất cả</button>
      </div>
    </div>
  );
};

export default NotificationDropdown;
