# Bắt đầu nhanh

**RAM Concept Hybrid Studio** hoạt động song song với **RAM Concept 2025** theo hai chế độ:

1. **Chế độ Headless (Mặc định)**: Mở trực tiếp tệp `.cpt` trên bản sao làm việc tạm (`_workingCptPath`). Tệp `.cpt` gốc chỉ bị ghi đè khi bạn chủ động bấm **Save**.
2. **Chế độ Live GUI**: Khởi chạy hoặc kết nối tới cửa sổ RAM Concept 2025 đang mở qua cổng Scripting Server để đồng bộ hai chiều.

## Mở dự án lần đầu

1. Chọn **File → Mở tệp .cpt** (hoặc chọn từ danh sách dự án gần đây).
2. Studio sẽ tự động tải mô hình 2D/3D, đồng thời kiểm tra thư mục chứa tệp `.cpt`:
   - Nếu đã có tệp **`.apex`** cùng tên: Studio tự động nạp lại toàn bộ Markup, Component Rebar, đường dựng, kích thước, mặt cắt và màu sàn.
   - Nếu chưa có tệp **`.apex`**: Studio xem đây là dự án mới và tự động tạo tệp `.apex` đồng hành.

## Chuyển ngôn ngữ & Đồng bộ RAM

Ở góc trên bên phải thanh tiêu đề, ngay cạnh nút chuyển ngôn ngữ **`VI / EN`**, gồm hai nút điều khiển đồng bộ:

- **Biểu tượng Auto (tia sét)**:
  - **Bật**: Mọi chỉnh sửa cáp/mô hình được ghi xuống RAM ngay ở chế độ nền.
  - **Tắt**: Thay đổi hiển thị tức thì trên Studio và gom vào hàng đợi cho tới khi bạn bấm **Đồng bộ**.
- **Nút Đồng bộ (`Sync`)**: Hiển thị số thay đổi đang chờ (ví dụ `Đồng bộ (5)`). Nhấn để ghi toàn bộ vào RAM trong một bước hoàn tác duy nhất.
