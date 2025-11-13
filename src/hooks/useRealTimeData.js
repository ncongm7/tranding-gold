import { useState, useEffect, useRef } from "react";

//demo mock data
const generateMockData = () => ({
  sjcNationWide: [
    {
      name: "SJC",
      hanoi: { buy: 8850000, sell: 8950000 },
    },
    {
      name: "SJC TD",
      hanoi: { buy: 8750000, sell: 8850000 },
    },
    {
      name: "BTMC",
      hanoi: { buy: 8820000, sell: 8920000 },
    },
  ],
  goldNationWide: [
    {
      name: "Mihong_999",
      saigon: { buy: 8800000, sell: 8900000 },
    },
  ],
  vsg_gold_table: [
    {
      name: "Phú Quý",
      saigon: { buy: 8780000, sell: 8880000 },
    },
    {
      name: "PNJ Hà Nội",
      hanoi: { buy: 8790000, sell: 8890000 },
    },
    {
      name: "Doji Hà Nội",
      hanoi: { buy: 8770000, sell: 8870000 },
    },
  ],
  silver_price: [
    {
      name: "PHUQUY_1KG",
      buy: 950000,
      sell: 970000,
    },
    {
      name: "ANCARAT_1KG",
      buy: 945000,
      sell: 965000,
    },
    {
      name: "GOLDENFUND_1KG",
      buy: 955000,
      sell: 975000,
    },
  ],
  currencyNationWide: [
    {
      name: "USD",
      buy: 25350,
      sell: 25450,
    },
  ],
  ContentNew: [
    {
      id: 1,
      title: "Giá vàng hôm nay tăng mạnh",
      content: "<p>Giá vàng trong nước tăng mạnh theo xu hướng thế giới...</p>",
    },
  ],
});

/**
 * Custom hook để kết nối WebSocket và lấy dữ liệu real-time
 * @returns {Object|null} - Dữ liệu real-time từ WebSocket
 */
const useRealTimeData = () => {
  const [liveData, setLiveData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const mockIntervalRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    let useMockData = false;

    const connectWebSocket = () => {
      try {
        const ws = new WebSocket(
          "wss://services.vang247.vn/ws-prices/ws/v1/prices"
        );
        wsRef.current = ws;

        ws.onopen = () => {
          if (isMounted) {
            console.log("✅ WebSocket connected");
            setIsConnected(true);
            useMockData = false;
          }
        };

        ws.onmessage = (event) => {
          if (!isMounted) return;

          try {
            const data = JSON.parse(event.data);
            setLiveData(data);
          } catch (error) {
            console.error("Error parsing WebSocket data:", error);
          }
        };

        ws.onerror = (error) => {
          console.error("❌ WebSocket error - switching to mock data");
        };

        ws.onclose = (event) => {
          if (!isMounted) return;

          console.log("🔌 WebSocket disconnected");
          setIsConnected(false);

          // Nếu server từ chối kết nối, dùng mock data
          if (event.code === 1006) {
            console.log("⚠️ Using mock data for demo");
            useMockData = true;
            startMockDataUpdates();
            return;
          }

          // Thử reconnect
          reconnectTimeoutRef.current = setTimeout(() => {
            if (isMounted && !useMockData) {
              connectWebSocket();
            }
          }, 5000);
        };
      } catch (error) {
        console.error("Error creating WebSocket:", error);
        useMockData = true;
        startMockDataUpdates();
      }
    };

    const startMockDataUpdates = () => {
      // Set initial mock data
      setLiveData(generateMockData());
      setIsConnected(true);

      // Update mock data every 5 seconds to simulate real-time
      mockIntervalRef.current = setInterval(() => {
        if (isMounted) {
          const mockData = generateMockData();
          // Random fluctuation ±0.5%
          const fluctuate = (price) => {
            const change = price * (Math.random() * 0.01 - 0.005);
            return Math.round(price + change);
          };

          // Apply fluctuation
          mockData.sjcNationWide.forEach((item) => {
            if (item.hanoi) {
              item.hanoi.buy = fluctuate(item.hanoi.buy);
              item.hanoi.sell = fluctuate(item.hanoi.sell);
            }
          });

          setLiveData(mockData);
        }
      }, 5000);
    };

    connectWebSocket();

    // Cleanup khi component unmount
    return () => {
      isMounted = false;

      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }

      if (mockIntervalRef.current) {
        clearInterval(mockIntervalRef.current);
      }

      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return { liveData, isConnected };
};

export default useRealTimeData;
