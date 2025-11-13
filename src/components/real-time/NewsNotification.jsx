import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import useRealTimeData from "../../hooks/useRealTimeData";
import "./NewsNotification.css";

/**
 * Component quản lý thông báo tin tức real-time
 */
const NewsNotification = () => {
  const { liveData } = useRealTimeData();
  const [shownNewsIds, setShownNewsIds] = useState(new Set());
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    if (!liveData?.ContentNew || !Array.isArray(liveData.ContentNew)) {
      return;
    }

    // Kiểm tra tin mới mỗi 30 giây
    const interval = setInterval(() => {
      const newsArray = liveData.ContentNew;

      // Tìm tin tức mới nhất chưa được hiển thị
      const newNews = newsArray.find((news) => !shownNewsIds.has(news.id));

      if (newNews) {
        // Hiển thị notification
        showNewsNotification(newNews);

        // Cập nhật danh sách đã hiển thị
        setShownNewsIds((prev) => new Set([...prev, newNews.id]));
      }
    }, 30000); // 30 giây

    // Cleanup
    return () => clearInterval(interval);
  }, [liveData, shownNewsIds]);

  const showNewsNotification = (news) => {
    toast.custom(
      (t) => (
        <div
          className={`news-toast ${t.visible ? "show" : "hide"}`}
          onClick={() => {
            toast.dismiss(t.id);
            setSelectedNews(news);
          }}
        >
          <div className="toast-icon">📰</div>
          <div className="toast-content">
            <div className="toast-title">Tin tức mới</div>
            <div className="toast-message">{news.title}</div>
          </div>
          <button
            className="toast-close"
            onClick={(e) => {
              e.stopPropagation();
              toast.dismiss(t.id);
            }}
          >
            ✕
          </button>
        </div>
      ),
      {
        duration: 15000, // 15 giây
        position: "bottom-right",
      }
    );
  };

  const closeModal = () => {
    setSelectedNews(null);
  };

  return (
    <>
      <Toaster
        position="bottom-right"
        containerStyle={{
          bottom: 40,
          right: 40,
        }}
      />

      {/* Modal hiển thị chi tiết tin tức */}
      {selectedNews && (
        <div className="news-modal-overlay" onClick={closeModal}>
          <div className="news-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedNews.title}</h2>
              <button className="modal-close" onClick={closeModal}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div
                className="modal-content"
                dangerouslySetInnerHTML={{ __html: selectedNews.content }}
              />
            </div>
            <div className="modal-footer">
              <button className="modal-btn-close" onClick={closeModal}>
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewsNotification;
