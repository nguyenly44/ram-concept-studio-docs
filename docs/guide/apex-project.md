# Tệp .cpt, Tệp đồng hành .apex & Đồng bộ RAM

Mỗi dự án sàn PT trong RAM Concept Hybrid Studio hoạt động theo mô hình **cặp tệp đồng hành** giúp bảo toàn tuyệt đối tệp `.cpt` gốc của Bentley đồng thời lưu trọn vẹn mọi dữ liệu triển khai nâng cao của Studio.

<figure class="doc-figure">
  <img src="/images/apex-sync-flow.svg" alt="Kiến trúc cặp tệp .cpt và .apex cùng luồng đồng bộ RAM" />
  <figcaption>Luồng dữ liệu giữa tệp mô hình RAM (.cpt), tệp đồng hành Studio (.apex), bộ máy RAM Concept 2025 và xuất JSON sang Revit.</figcaption>
</figure>

## 1. Quy tắc tự động tạo & nạp tệp `.apex`

1. Bạn luôn mở dự án bằng tệp **`.cpt`** như thông thường (**File → Mở tệp .cpt**).
2. Studio tự động kiểm tra trong **cùng thư mục** xem có tệp **`<ten-file>.apex`** hay không:
   - **Đã có `.apex`**: Studio nạp `.cpt` và đọc ngay `.apex` để khôi phục toàn bộ Markup, Component Rebar, đường dựng, Dim, mặt cắt 2D và màu sàn.
   - **Chưa có `.apex`**: Studio coi đây là dự án mới, khởi tạo dữ liệu sạch và tự động tạo tệp `<ten-file>.apex` ngay cạnh `.cpt`.

::: info Tương thích ngược tự động
Nếu thư mục dự án có tệp `.markup.json` từ phiên bản cũ, Studio sẽ tự động chuyển đổi (migrate) toàn bộ dữ liệu Markup sang tệp `.apex` mới trong lần mở đầu tiên.
:::

## 2. Những dữ liệu được lưu trong `.apex`

| Nhóm dữ liệu | Chi tiết kỹ thuật | Lưu trong RAM `.cpt`? |
|---|---|---|
| **Markup Sheets & Review** | Danh sách Sheet (`Top/Bottom/Shear/General`), Callout, Revision Cloud, Arrow, Text, Stamp | Không — chỉ lưu trong `.apex` |
| **Component Rebar Library** | Các component thép chuẩn & tự tạo (kích thước, móc, vị trí thanh, offset dim, tag) + toàn bộ cụm thép đã đặt | Không — chỉ lưu trong `.apex` |
| **Ghi chú mặt bằng** | Đường dựng (`RP`), kích thước (`DI`), ghi chú chữ (`User Notes`) tách riêng theo từng dự án | Không — chỉ lưu trong `.apex` |
| **Mặt cắt 2D** | Toàn bộ tuyến cắt `A-A`, `B-B`... cùng chiều sâu Crop Box | Không — chỉ lưu trong `.apex` |
| **Màu sắc tiết diện sàn** | Bảng màu phân biệt chiều dày & cao độ mặt sàn (TOC) | Không — chỉ lưu trong `.apex` |
| **Hàng đợi chưa đồng bộ RAM** | Ghi nhận danh sách lệnh đang chờ khi tắt Auto-sync để cảnh báo và tránh thất lạc | Đẩy vào `.cpt` khi bấm **Đồng bộ** |

::: warning Khi chia sẻ dự án cho đồng nghiệp
Hãy gửi kèm **cả 2 tệp** `TenDuAn.cpt` và `TenDuAn.apex` trong cùng một thư mục để người nhận mở lên thấy nguyên vẹn toàn bộ Markup, Mặt cắt và Component Rebar.
:::
