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
  const reconnectAttemptsRef = useRef(0);

  // State quản lý tin tức cho notification bell
  const [news, setNews] = useState([]);
  const [unreadNewsCount, setUnreadNewsCount] = useState(0);
  const [seenNewsIds, setSeenNewsIds] = useState(() => new Set());

  // Toggle này để bật/tắt WebSocket
  const ENABLE_WEBSOCKET = true; // Bật WebSocket để real-time

  useEffect(() => {
    let isMounted = true;

    // Fetch initial data từ REST API trước khi WebSocket connect
    const fetchInitialData = async () => {
      try {
        console.log("🌐 Fetching from REST API...");
        
        // Luôn dùng HTTPS cho REST API (an toàn cho cả HTTP và HTTPS sites)
        const response = await fetch(
          "https://services.vang247.vn/ws-prices/api/v1/prices",
          { 
            method: "GET",
            headers: { "Content-Type": "application/json" }
          }
        );
        console.log(`📡 REST API Response Status: ${response.status}`);
        
        if (response.ok) {
          const data = await response.json();
          console.log("✅ Initial data loaded from REST API");
          console.log("📦 Data keys:", Object.keys(data));
          setLiveData(data);
        } else {
          console.error(`❌ REST API failed with status: ${response.status}`);
        }
      } catch (error) {
        console.error("❌ REST API không khả dụng:", error.message);
        // Không sao, app vẫn có thể hoạt động với WebSocket hoặc cached data
      }
    };

    const connectWebSocket = () => {
      if (!ENABLE_WEBSOCKET) {
        console.log("⚠️ WebSocket disabled. Using REST API polling only.");
        return;
      }

      try {
        // Auto-detect protocol: Nếu trang là HTTPS thì dùng WSS, nếu HTTP thì dùng WS
        const isSecure = window.location.protocol === "https:";
        
        // Thử nhiều URL khác nhau - ưu tiên protocol phù hợp với trang
        const wsUrls = isSecure ? [
          "wss://services.vang247.vn/ws-prices/ws/v1/prices",  // HTTPS secure (ưu tiên)
          "wss://services.vang247.vn/ws-prices/prices",
          "wss://services.vang247.vn/ws/v1/prices",
        ] : [
          "ws://services.vang247.vn/ws-prices/ws/v1/prices",   // HTTP (local dev)
          "wss://services.vang247.vn/ws-prices/ws/v1/prices",  // Fallback to secure
          "ws://services.vang247.vn/ws-prices/prices",
          "ws://services.vang247.vn/ws/v1/prices",
        ];
        
        // Nếu đã retry, thử URL khác
        const urlIndex = reconnectAttemptsRef.current % wsUrls.length;
        const wsUrl = wsUrls[urlIndex];
        
        console.log(`🔌 [Attempt ${reconnectAttemptsRef.current + 1}] Connecting to ${wsUrl}...`);
        console.log(`📍 Protocol: ${window.location.protocol}, Origin: ${window.location.origin}`);
        
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (isMounted) {
            console.log("✅ WebSocket connected");
            setIsConnected(true);
            reconnectAttemptsRef.current = 0; // Reset retry counter
            
            // Request initial data ngay sau khi connect
            // Một số WebSocket server yêu cầu ping hoặc request để bắt đầu stream
            try {
              ws.send(JSON.stringify({ action: "subscribe", channel: "prices" }));
            } catch (e) {
              // Nếu server không cần request message thì bỏ qua
              console.log("Server không cần subscription message");
            }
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
            setSeenNewsIds((currentSeenIds) => {
              const newCount = sortedNews.filter(
                (item) => !currentSeenIds.has(item.id || item.ID)
              ).length;
              setUnreadNewsCount(newCount);
              return currentSeenIds;
            });
            }
          } catch (error) {
            console.error("Error parsing WebSocket data:", error);
          }
        };

        ws.onerror = (error) => {
          console.error("❌ WebSocket error:", error);
          console.error(`❌ Failed URL: ${ws.url}`);
          console.error(`❌ ReadyState: ${ws.readyState}`); // 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED
          // Không set isConnected = false ở đây vì onclose sẽ được gọi sau
        };

        ws.onclose = (event) => {
          if (!isMounted) return;

          console.log(`🔌 WebSocket disconnected`);
          console.log(`   Code: ${event.code}`);
          console.log(`   Reason: ${event.reason || "No reason provided"}`);
          console.log(`   Clean close: ${event.wasClean}`);
          
          // Giải thích error codes
          const errorMessages = {
            1000: "Normal closure",
            1001: "Going away",
            1002: "Protocol error",
            1003: "Unsupported data",
            1006: "Abnormal closure (no close frame)",
            1007: "Invalid frame payload",
            1008: "Policy violation",
            1009: "Message too big",
            1011: "Internal server error",
            1015: "TLS handshake failed"
          };
          
          if (errorMessages[event.code]) {
            console.log(`   Message: ${errorMessages[event.code]}`);
          }
          
          setIsConnected(false);

          // Tăng retry counter
          reconnectAttemptsRef.current += 1;
          const maxRetries = 20; // Tăng lên để thử nhiều URL hơn
          
          if (reconnectAttemptsRef.current >= maxRetries) {
            console.log("❌ Max reconnect attempts reached. Stopping reconnect...");
            console.log("💡 Tip: Kiểm tra Network tab để xem chi tiết lỗi");
            console.log("💡 Hoặc xem lại URL WebSocket từ Postman");
            console.log("💡 App vẫn hoạt động với data từ REST API fallback");
            return;
          }

          // Retry nhanh hơn: 0.5s, 1s, 2s, ... max 5s
          const delay = Math.min(500 * Math.pow(2, Math.floor(reconnectAttemptsRef.current / 4)), 5000);
          
          console.log(`🔄 Reconnecting in ${delay / 1000}s... (Attempt ${reconnectAttemptsRef.current}/${maxRetries})`);
          
          reconnectTimeoutRef.current = setTimeout(() => {
            if (isMounted) {
              connectWebSocket();
            }
          }, delay);
        };
      } catch (error) {
        console.error("Error creating WebSocket:", error);
      }
    };

    // Load initial data trước, sau đó connect WebSocket
    fetchInitialData();
    connectWebSocket();

    // Polling fallback: Nếu WebSocket fail, polling REST API mỗi 30s
    let pollingInterval;
    if (!ENABLE_WEBSOCKET) {
      console.log("🔄 WebSocket disabled. Using REST API polling every 30s");
      pollingInterval = setInterval(() => {
        if (isMounted) {
          console.log("🔄 Polling REST API...");
          fetchInitialData();
        }
      }, 30000); // Poll mỗi 30 giây
    }

    // Cleanup khi component unmount
    return () => {
      isMounted = false;

      if (pollingInterval) {
        clearInterval(pollingInterval);
      }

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
