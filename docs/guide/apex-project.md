# Tệp .cpt, Tệp đồng hành .apex & Đồng bộ RAM

## Tệp `.apex` là gì?

RAM Concept `.cpt` chỉ lưu dữ liệu mô hình tính toán (sàn, cột, vách, cáp PT, tải trọng). Để không làm hỏng định dạng `.cpt` gốc nhưng vẫn giữ nguyên toàn bộ dữ liệu triển khai của Studio, mỗi mô hình `.cpt` sẽ đi kèm một tệp **`<ten-file>.apex`** (định dạng JSON UTF-8) nằm **cùng thư mục**.

### Nội dung được lưu trong `.apex`

| Nhóm dữ liệu | Chi tiết |
|---|---|
| **Markup & Review** | Toàn bộ Markup Sheets, ghi chú Callout, Revision Cloud, Arrow, Text, Stamp |
| **Component Rebar** | Thư viện component thép tùy biến + tất cả cụm thép 2D đã đặt |
| **Ghi chú mặt bằng** | Đường dựng (`RP`), kích thước (`DI`), ghi chú chữ (`User Notes`) theo từng dự án |
| **Mặt cắt 2D** | Vị trí và phạm vi nhìn (Crop Box) của các mặt cắt `A-A`, `B-B`... |
| **Màu sắc tiết diện sàn** | Bảng màu sàn theo chiều dày / cao độ mặt sàn (TOC) |
| **Thay đổi chưa đồng bộ RAM** | Ghi nhận danh sách lệnh đang chờ trong hàng đợi khi tắt Auto-sync |

## Quy tắc nạp dự án

- Bạn luôn mở dự án bằng tệp **`.cpt`** như bình thường.
- Nếu thư mục có tệp **`.apex`** trùng tên → Studio tự động đọc luôn.
- Nếu thư mục chưa có **`.apex`** → Studio coi là mô hình mới và tự khởi tạo `.apex`.
- Khi gửi dự án cho đồng nghiệp, hãy gửi kèm cả hai tệp `.cpt` và `.apex` để giữ nguyên toàn bộ Markup và Component Rebar.
