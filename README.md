# King Football - Website Bán Giày Đá Bóng & Chatbot AI Tư Vấn

Dự án cá nhân xây dựng giao diện cửa hàng bán giày đá bóng tích hợp Chatbot AI hỗ trợ tư vấn chọn giày, kiểm tra tồn kho theo thời gian thực và đặt hàng trực tiếp trên khung chat.

## Tính năng chính
- Hiển thị & Lọc sản phẩm: Lọc nhanh danh sách giày theo thương hiệu (Nike, Adidas, Puma) bằng Vanilla JavaScript.
- Đồng bộ tồn kho Realtime: Đọc dữ liệu số lượng theo từng size (38–44) trực tiếp từ Google Sheets (xuất dạng CSV).
- Chatbot AI & Xử lý theo kịch bản (Hybrid Chatbot):
  - Kết hợp luật từ khóa (Rule-based) để kiểm tra tồn kho và chốt đơn nhanh, tiết kiệm lượt gọi API.
  - Tích hợp Google Gemini API để tư vấn tự nhiên theo mặt sân và vị trí thi đấu.
- Đặt hàng trực tiếp: Tạo form nhập thông tin ngay trong hội thoại và gửi dữ liệu đơn hàng về Google Sheets qua Google Apps Script Webhook.

## Công nghệ sử dụng
- HTML5, CSS3 (Flexbox, CSS Grid, Responsive)
- JavaScript (ES6+, Fetch API, Async/Await, DOM Manipulation)
- Google Gemini API, Google Sheets & Google Apps Script

## Hướng dẫn chạy thử
1. Clone repository về máy.
2. Mở file `script.js`, thay `YOUR_GEMINI_API_KEY` bằng API Key của bạn (nếu muốn test tính năng chat AI tự do).
3. Mở file `index.html` bằng trình duyệt hoặc Live Server trên VS Code.
