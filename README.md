# YÊU CẦU TÁI THIẾT KẾ GIAO DIỆN SANG "DARK MODE" CHUYÊN NGHIỆP

**Bối cảnh:** Bạn là một chuyên gia UI/UX và Frontend Developer. Logic và cấu trúc component của website giá vàng hiện tại của tôi đã ổn. Tuy nhiên, sếp của tôi yêu cầu một cuộc **đại tu về mặt hình ảnh**, chuyển toàn bộ giao diện sang một **theme tối (dark mode)** hiện đại, sang trọng và chuyên nghiệp, dựa trên phong cách của hình ảnh mẫu tôi đã cung cấp.

**Nhiệm vụ của bạn:**
Tái thiết kế lại toàn bộ phần **Styling (CSS/SCSS)** của dự án. **Không thay đổi logic** gọi API hay quản lý state, chỉ tập trung vào việc làm cho giao diện trông giống như mẫu.

---

## PHẦN 1: HƯỚNG DẪN THIẾT KẾ VÀ BẢNG MÀU MỚI (DESIGN SYSTEM)

Hãy áp dụng một hệ thống thiết kế mới, nhất quán trên toàn bộ trang web.

### **A. Bảng màu (Color Palette):**
Đây là bảng màu chủ đạo cần sử dụng. Hãy định nghĩa chúng thành các biến CSS để dễ quản lý.

*   **Nền chính (Background):** Một màu xám-than rất đậm, không phải đen tuyền.
    *   `--background-dark: #1E293B;` (hoặc `#111827`)
*   **Nền phụ (Card/Table Background):** Một màu xám đậm hơn một chút để tạo chiều sâu.
    *   `--card-background: #334155;` (hoặc `#1F2937`)
*   **Chữ chính (Primary Text):** Màu trắng hoặc xám rất nhạt.
    *   `--text-primary: #F8FAFC;`
*   **Chữ phụ (Secondary Text):** Màu xám nhạt hơn để tạo sự phân cấp.
    *   `--text-secondary: #94A3B8;`
*   **Màu nhấn Vàng (Highlight Gold - QUAN TRỌNG):**
    *   `--accent-yellow: #FACC15;` (màu vàng)
    *   `--accent-yellow-background: #42340C;` (màu nền cho dòng được highlight)
*   **Màu viền (Borders):** Một màu xám rất mờ để tách biệt các element.
    *   `--border-color: #475569;`

### **B. Component Styling:**
*   **Bảng Giá (`PriceTable`):**
    *   Toàn bộ bảng phải có `background-color: var(--card-background);`.
    *   Phải có `border-radius` để bo tròn các góc, tạo cảm giác mềm mại.
    *   Đường kẻ ngang giữa các dòng phải sử dụng `border-color: var(--border-color);`.
    *   Header của bảng (chứa tên nhà cung cấp) có thể có nền đậm hơn một chút hoặc cùng màu với card.
*   **Typography (Kiểu chữ):**
    *   Tên nhà cung cấp và tiêu đề cột ("LOẠI VÀNG"...) phải dùng `font-weight: bold;` và `color: var(--text-primary);`.
    *   Dữ liệu trong bảng dùng `font-weight: normal;`.

### **C. Yêu cầu Highlight Vàng 9999:**
*   **Giữ nguyên yêu cầu cũ, nhưng áp dụng style mới:**
    *   Khi render một dòng có `purity: "9999"`, toàn bộ dòng đó (`<tr>`) phải có `background-color: var(--accent-yellow-background);`.
    *   Chữ trong dòng này có thể đổi thành `color: var(--accent-yellow);` để nổi bật hơn nữa.

---

## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG CỤ THỂ

Bây giờ, hãy áp dụng các thay đổi trên vào code.

*
**2. Cập nhật Style Chung:**
    *   Trong file CSS chính, set `body { background-color: var(--background-dark); color: var(--text-primary); }`.

**3. Viết lại CSS cho Component `PriceTable.jsx`:**
    *   Đây là component cần thay đổi nhiều nhất.
    *   Mở file CSS của component này (hoặc viết mới).
    *   Xóa các style cũ về màu sắc.
    *   Áp dụng toàn bộ các biến màu và quy tắc styling mới đã được định nghĩa ở PHẦN 1. Đặc biệt chú trọng vào `background-color`, `border-radius`, `border-color`, và logic highlight cho vàng 9999.

**4. Cập nhật các Component khác:**
    *   **`Header.jsx` & `Footer.jsx`:** Áp dụng màu nền `--card-background` hoặc một màu tương tự để tách biệt khỏi body. Cập nhật màu chữ.
    *   **`FilterBar.jsx` & `Pagination.jsx`:** Đảm bảo các dropdown, button, và link phân trang cũng sử dụng theme màu tối mới để có sự đồng nhất.

**Tóm tắt yêu cầu:**
1.  Tạo một bảng màu "Dark Mode" chuyên nghiệp dựa trên các biến CSS.
2.  Áp dụng bảng màu này lên toàn bộ layout (body, header, footer).
3.  Thiết kế lại hoàn toàn style của component `PriceTable` để trông hiện đại, sang trọng và dễ đọc trong nền tối.
4.  Triển khai lại tính năng highlight cho vàng 9999 bằng màu vàng nhấn mới.
5.  Đảm bảo tất cả các component khác cũng được cập nhật style cho đồng bộ.