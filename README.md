# YÊU CẦU XÂY DỰNG MODULE PHÂN TÍCH TÂM LÝ THỊ TRƯỜNG (FEAR & GREED INDEX)

**Bối cảnh:** Bạn là một Senior Frontend Developer chuyên về Trực quan hóa Dữ liệu (Data Visualization). Tôi cần bạn xây dựng một section mới trên trang web giá vàng để hiển thị "Chỉ số Sợ hãi & Tham lam". Section này sẽ được đặt bên dưới lưới các bảng giá.

**Nhiệm vụ của bạn:**
Xây dựng một module trực quan hóa hoàn chỉnh bao gồm **hai phần**: một **biểu đồ tròn** thể hiện chỉ số mới nhất và một **biểu đồ đường** thể hiện lịch sử biến động.

---

## PHẦN 1: PHÂN TÍCH DỮ LIỆU VÀ LOGIC NGHIỆP VỤ

### **A. API và Dữ liệu:**
*   **API Endpoint:** `api_gold.thinkdiff.us/phantich_fear`


{
  "chi_so_noi_so": [
    {
      "chiso": 80,
      "id_time": "2025-10-27",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 86,
      "id_time": "2025-11-11",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 84,
      "id_time": "2025-11-10",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 80,
      "id_time": "2025-11-09",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 80,
      "id_time": "2025-11-08",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 80,
      "id_time": "2025-11-07",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 77,
      "id_time": "2025-11-06",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 74,
      "id_time": "2025-11-05",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 73,
      "id_time": "2025-11-04",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 75,
      "id_time": "2025-11-03",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 73,
      "id_time": "2025-11-02",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 73,
      "id_time": "2025-11-01",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 73,
      "id_time": "2025-10-31",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 76,
      "id_time": "2025-10-30",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 76,
      "id_time": "2025-10-29",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 75,
      "id_time": "2025-10-28",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-12",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 85,
      "id_time": "2025-10-26",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 85,
      "id_time": "2025-10-25",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 85,
      "id_time": "2025-10-24",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 89,
      "id_time": "2025-10-23",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 89,
      "id_time": "2025-10-22",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 92,
      "id_time": "2025-10-21",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-20",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-19",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-18",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-17",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-16",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-15",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-14",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    },
    {
      "chiso": 99,
      "id_time": "2025-10-13",
      "time_insert": "Wed, 12 Nov 2025 22:39:18 GMT"
    }
  ],
  "status": "success"
}

*   **Cấu trúc dữ liệu:** API trả về một mảng đối tượng, mỗi đối tượng chứa `chiso` (giá trị từ 0-100) và `id_time` (ngày).
*   **Logic xử lý dữ liệu (QUAN TRỌNG):**
    1.  Dữ liệu từ API **không được sắp xếp**. Bước đầu tiên khi nhận dữ liệu là phải **sắp xếp lại toàn bộ mảng theo `id_time` TĂNG DẦN** (từ cũ nhất đến mới nhất). Điều này rất quan trọng để vẽ biểu đồ đường chính xác.
    2.  Dữ liệu cho **biểu đồ tròn** sẽ là `chiso` của bản ghi **cuối cùng** trong mảng đã sắp xếp.
    3.  Dữ liệu cho **biểu đồ đường** sẽ là toàn bộ mảng đã sắp xếp.

### **B. Giải thích Ý nghĩa Chỉ số (Logic cho Nhà đầu tư):**
*   **0-25:** Sợ hãi tột độ (Extreme Fear) - Màu đỏ
*   **26-45:** Sợ hãi (Fear)
*   **46-54:** Trung lập (Neutral) - Màu cam/vàng
*   **55-74:** Tham lam (Greed)
*   **75-100:** Tham lam tột độ (Extreme Greed) - Màu xanh lá cây

---

## PHẦN 2: ĐỀ XUẤT THIẾT KẾ GIAO DIỆN (UI/UX)

Hãy tạo một section mới có tiêu đề rõ ràng: **"PHÂN TÍCH TÂM LÝ THỊ TRƯỜG"**. Section này sẽ được chia làm 2 phần chính:

### **Phần 2.1: Tổng quan Hiện tại (Biểu đồ Tròn)**
*   **Vị trí:** Có thể đặt ở bên trái hoặc bên trên.
*   **Nội dung:**
    *   **Một đồng hồ đo lớn, nổi bật:** Sử dụng thư viện `react-circular-progressbar`.
        *   **Giá trị:** `chiso` của ngày mới nhất.
        *   **Text bên trong:** Chỉ hiển thị giá trị số (ví dụ: `86`). **Không cần text giải thích bên trong.**
        *   **Màu sắc động:** Màu của thanh progress bar phải thay đổi dựa trên giá trị (Đỏ/Cam/Xanh).
    *   **Text giải thích (bên dưới đồng hồ):** Hiển thị diễn giải bằng chữ tương ứng (ví dụ: "Tham lam tột độ").
    *   **Các chỉ số so sánh (nhỏ hơn):**
        *   Hiển thị 3 đồng hồ đo nhỏ hơn: "Hôm qua", "Tuần trước", "Tháng trước".

### **Phần 2.2: Lịch sử Biến động (Biểu đồ Đường)**
*   **Vị trí:**  bên dưới phần biểu đồ tròn.
*   **Nội dung:**
    *   **Một biểu đồ đường (Line Chart)** giống hệt như hình ảnh mẫu.
    *   **Trục X (Hoành):** Hiển thị các mốc thời gian (`id_time`).
    *   **Trục Y (Tung):** Hiển thị thang đo chỉ số từ 0 đến 100.
    *   **Dữ liệu:** Vẽ đường nối các điểm dữ liệu (`chiso`) theo thời gian.
    *   **Tương tác:** Khi di chuột (hover) lên một điểm trên biểu đồ, hiển thị một tooltip nhỏ cho biết ngày và giá trị chỉ số chính xác.
    *   **Bộ lọc thời gian (Nâng cao):** Phía trên biểu đồ, thêm các nút để lọc khoảng thời gian hiển thị: `7 ngày`, `30 ngày`, `90 ngày`, `1 năm`.

---

## PHẦN 3: KẾ HOẠCH LẬP TRÌNH CỤ THỂ

**1. Cài đặt Thư viện:**
   Tôi đã cài đặt đủ 2 thư viện  *   `npm install react-circular-progressbar`
    *   `npm install chart.js react-chartjs-2` (Đây là một thư viện phổ biến và mạnh mẽ để vẽ biểu đồ).

**2. Cập nhật Service API (`/api/analysisService.js`):**
    *   Tạo hàm `fetchFearIndex()`.
    *   Trong hàm này, gọi API, sau đó **sắp xếp mảng trả về theo `id_time` TĂNG dần** và trả về mảng đã sắp xếp.

**3. Tạo Component mới (`FearGreedIndex.jsx`):**
    *   **Quản lý State:**
        *   `useState` để lưu `fullHistory` (toàn bộ mảng từ API).
        *   `useState` để lưu `displayHistory` (mảng dữ liệu đã được lọc theo khoảng thời gian để vẽ biểu đồ đường).
        *   `useState` để lưu `latestIndex` và các chỉ số so sánh khác.
        *   `useState` để quản lý khoảng thời gian đang được chọn (ví dụ: `timeRange = '30d'`).
    *   **Logic Fetch Dữ liệu:**
        *   Sử dụng `useEffect` để gọi `fetchFearIndex()` khi component được tải.
        *   Sau khi có dữ liệu, xử lý và cập nhật vào các state tương ứng.
    *   **Logic Lọc:** Viết một `useEffect` khác để theo dõi `timeRange`. Khi `timeRange` thay đổi, lọc lại `fullHistory` và cập nhật `displayHistory`.
    *   **Render Giao diện (JSX):**
        *   **Phần biểu đồ tròn:** Import và sử dụng `CircularProgressBar` như đã mô tả, với logic màu sắc động.
        *   **Phần biểu đồ đường:**
            *   Import `Line` từ `react-chartjs-2`.
            *   Chuẩn bị dữ liệu `labels` (mảng các `id_time`) và `data` (mảng các `chiso`) từ `displayHistory`.
            *   Render component `<Line />` và truyền dữ liệu, cùng các tùy chọn (options) để style cho biểu đồ (màu sắc, lưới, tooltip...).
        *   Render các nút lọc thời gian.

**Tóm tắt yêu cầu:**
1.  Tạo một component mới chứa **cả hai loại biểu đồ**.
2.  Viết logic để gọi API và **sắp xếp dữ liệu theo thời gian tăng dần**.
3.  Sử dụng `react-circular-progressbar` để vẽ biểu đồ tròn cho chỉ số mới nhất, với màu sắc động.
4.  Sử dụng `react-chartjs-2` để vẽ biểu đồ đường thể hiện lịch sử.
5.  Thêm tính năng lọc dữ liệu biểu đồ đường theo các khoảng thời gian.