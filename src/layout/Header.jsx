import React, { useState } from "react";
import "./Header.css";
import NotificationBell from "../components/notification/NotificationBell";

const Header = ({ lastUpdated }) => {
  const [selectedNews, setSelectedNews] = useState(null);

  const handleNewsClick = (newsItem) => {
    setSelectedNews(newsItem);
  };

  const closeModal = () => {
    setSelectedNews(null);
  };
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="site-title">Bảng Giá Vàng Trực Tuyến</h1>
        </div>
        <div className="header-right">
          <NotificationBell onNewsClick={handleNewsClick} />
          <a
            href="https://zalo.me/g/vyxxfp724"
            target="_blank"
            rel="noopener noreferrer"
            className="zalo-btn"
            title="Tham gia Zalo Group"
          >
            {/* <svg className="zalo-icon" viewBox="0 0 48 48" fill="currentColor">
              <path d="M24 4C12.95 4 4 12.95 4 24c0 8.85 5.76 16.36 13.74 18.96v-13.4h-4.13v-5.56h4.13v-4.24c0-4.08 2.43-6.33 6.15-6.33 1.78 0 3.64.32 3.64.32v4h-2.05c-2.02 0-2.65 1.25-2.65 2.54v3.05h4.51l-.72 5.56h-3.79v13.4C38.24 40.36 44 32.85 44 24c0-11.05-8.95-20-20-20z" />
            </svg> */}
            <span className="zalo-text">Nhóm zalo liên hệ</span>
          </a>
          {lastUpdated && (
            <div className="update-info">
              <svg
                className="clock-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
              </svg>
              <span className="update-text">Cập nhật lúc: {lastUpdated}</span>
            </div>
          )}
        </div>
      </div>

      {/* Modal hiển thị chi tiết tin tức */}
      {selectedNews && (
        <div className="news-modal-overlay" onClick={closeModal}>
          <div
            className="news-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="news-modal-close" onClick={closeModal}>
              ✕
            </button>
            <h2 className="news-modal-title">{selectedNews.title}</h2>
            <div
              className="news-modal-body"
              dangerouslySetInnerHTML={{ __html: selectedNews.content }}
            />
            <div className="news-modal-footer">
              <small>
                {new Date(selectedNews.created_at).toLocaleString("vi-VN")}
              </small>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
