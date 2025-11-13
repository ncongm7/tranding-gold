import { useState, useEffect, useRef } from "react";

/**
 * Custom hook để kết nối WebSocket và lấy dữ liệu real-time
 * @returns {Object|null} - Dữ liệu real-time từ WebSocket
 */
const useRealTimeData = () => {
  const [liveData, setLiveData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  // State quản lý tin tức cho notification bell
  const [news, setNews] = useState([]);
  const [unreadNewsCount, setUnreadNewsCount] = useState(0);
  const [seenNewsIds, setSeenNewsIds] = useState(() => new Set());

  useEffect(() => {
    let isMounted = true;

    const connectWebSocket = () => {
      try {
        const ws = new WebSocket(
          "ws://services.vang247.vn/ws-prices/ws/v1/prices"
        );
        wsRef.current = ws;

        ws.onopen = () => {
          if (isMounted) {
            console.log("✅ WebSocket connected");
            setIsConnected(true);
          }
        };

        ws.onmessage = (event) => {
          if (!isMounted) return;

          try {
            const data = JSON.parse(event.data);
            console.log("📦 Received data:", data);
            setLiveData(data);

            // Xử lý tin tức từ ContentNew
            if (data.ContentNew && Array.isArray(data.ContentNew)) {
              const sortedNews = [...data.ContentNew].sort(
                (a, b) =>
                  new Date(b.created_at || b.id) -
                  new Date(a.created_at || a.id)
              );
              setNews(sortedNews);

              // Tính số tin chưa đọc
              const newCount = sortedNews.filter(
                (item) => !seenNewsIds.has(item.id || item.ID)
              ).length;
              setUnreadNewsCount(newCount);
            }
          } catch (error) {
            console.error("Error parsing WebSocket data:", error);
          }
        };

        ws.onerror = (error) => {
          console.error(" WebSocket error:", error);
        };

        ws.onclose = (event) => {
          if (!isMounted) return;

          console.log(" WebSocket disconnected. Code:", event.code);
          setIsConnected(false);

          // Tự động reconnect sau 5 giây
          reconnectTimeoutRef.current = setTimeout(() => {
            if (isMounted) {
              console.log(" Attempting to reconnect...");
              connectWebSocket();
            }
          }, 5000);
        };
      } catch (error) {
        console.error("Error creating WebSocket:", error);
      }
    };

    connectWebSocket();

    // Cleanup khi component unmount
    return () => {
      isMounted = false;

      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }

      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  // Hàm đánh dấu tất cả tin tức là đã đọc
  const markNewsAsSeen = () => {
    const allNewsIds = news.map((item) => item.id || item.ID);
    setSeenNewsIds(new Set(allNewsIds));
    setUnreadNewsCount(0);
  };

  return {
    liveData,
    isConnected,
    news,
    unreadNewsCount,
    markNewsAsSeen,
  };
};

export default useRealTimeData;
