# Phím tắt & Bắt điểm (Snap)

<figure class="doc-figure">
  <img src="/images/modify-toolbar-icons.svg" alt="Bảng biểu tượng và phím tắt thanh Modify" />
  <figcaption>Bộ biểu tượng trên thanh Modify nổi đi kèm phím tắt 2 chữ cái chuẩn Revit.</figcaption>
</figure>

## 1. Phím tắt 2 chữ cái kiểu Revit

Gõ trực tiếp trên mặt bằng (**không cần bấm Enter**). Có thể tùy biến mã phím trong hộp thoại **Phím tắt**.

| Phím tắt | Tên lệnh | Nhóm chức năng | Mô tả nhanh |
|---|---|---|---|
| <kbd>D</kbd><kbd>T</kbd> | **Draw PT Tendon** | <span class="badge-pill badge-amber">PT</span> | Vẽ mới sợi cáp PT liên tục nhiều nhịp |
| <kbd>M</kbd><kbd>V</kbd> | **Move** | <span class="badge-pill badge-blue">Modify</span> | Di chuyển cáp PT hoặc đối tượng Markup |
| <kbd>C</kbd><kbd>O</kbd> | **Copy** | <span class="badge-pill badge-blue">Modify</span> | Sao chép (hỗ trợ `1200*3`, giữ <kbd>Ctrl</kbd> copy liên tục) |
| <kbd>A</kbd><kbd>L</kbd> | **Align** | <span class="badge-pill badge-blue">Modify</span> | Gióng hàng cáp theo cột, vách hoặc sợi chuẩn |
| <kbd>T</kbd><kbd>R</kbd> | **Trim / Extend** | <span class="badge-pill badge-blue">Modify</span> | Cắt hoặc kéo dài cáp tới đường biên |
| <kbd>A</kbd><kbd>R</kbd> | **Array** | <span class="badge-pill badge-blue">Modify</span> | Rải mảng đều theo số lượng hoặc khoảng cách |
| <kbd>E</kbd><kbd>Q</kbd> | **Distribute** | <span class="badge-pill badge-blue">Modify</span> | Căn đều khoảng cách các sợi/nút đã chọn |
| <kbd>R</kbd><kbd>O</kbd> | **Rotate** | <span class="badge-pill badge-blue">Modify</span> | Xoay cụm cáp quanh tâm chọn |
| <kbd>M</kbd><kbd>M</kbd> | **Mirror** | <span class="badge-pill badge-blue">Modify</span> | Lấy đối xứng qua trục |
| <kbd>C</kbd><kbd>S</kbd> | **Create Similar** | <span class="badge-pill badge-blue">Modify</span> | Tạo tương tự sợi cáp, nút hoặc cụm thép đang chọn |
| <kbd>M</kbd><kbd>A</kbd> | **Match Properties** | <span class="badge-pill badge-blue">Modify</span> | Sao chép thuộc tính từ đối tượng nguồn sang đích |
| <kbd>P</kbd><kbd>P</kbd> | **Profile Polyline** | <span class="badge-pill badge-amber">PT</span> | Gán cao độ cáp hàng loạt theo đường polyline |
| <kbd>I</kbd><kbd>N</kbd> | **Insert Node** | <span class="badge-pill badge-amber">PT</span> | Chèn nút khống chế cao độ trên sợi cáp |
| <kbd>S</kbd><kbd>A</kbd> | **Same Profile** | <span class="badge-pill badge-amber">PT</span> | Chọn toàn bộ nút có cùng cao độ |
| <kbd>S</kbd><kbd>W</kbd> | **Swap Ends** | <span class="badge-pill badge-amber">PT</span> | Đảo đầu kéo Live / Dead |
| <kbd>S</kbd><kbd>B</kbd> | **Stress Both** | <span class="badge-pill badge-amber">PT</span> | Đặt kéo 2 đầu |
| <kbd>S</kbd><kbd>C</kbd> | **Section Along** | <span class="badge-pill badge-green">View</span> | Cắt mặt cắt 2D dọc theo sợi cáp đang chọn |
| <kbd>T</kbd><kbd>H</kbd> | **Tendon Health** | <span class="badge-pill badge-amber">PT</span> | Kiểm tra sức khỏe cáp & lỗi hình học |
| <kbd>D</kbd><kbd>I</kbd> | **Dimension** | <span class="badge-pill badge-green">Annotate</span> | Đặt kích thước đơn / liên tục (có chế độ EQ) |
| <kbd>R</kbd><kbd>P</kbd> | **Construction Line** | <span class="badge-pill badge-green">Annotate</span> | Vẽ đường dựng tham chiếu vô hạn |
| <kbd>M</kbd><kbd>E</kbd> | **Measure** | <span class="badge-pill badge-green">Annotate</span> | Đo khoảng cách nhanh giữa 2 điểm |
| <kbd>Z</kbd><kbd>F</kbd> | **Zoom Fit** | <span class="badge-pill badge-green">View</span> | Thu vừa toàn bộ mô hình |
| <kbd>S</kbd><kbd>N</kbd> | **Snap Settings** | <span class="badge-pill badge-green">View</span> | Mở hộp thoại cài đặt bắt điểm |

## 2. Ghi đè bắt điểm (One-shot Snap) & Nhập số trực tiếp

| Thao tác | Tác dụng |
|---|---|
| Gõ số (`mm`) + <kbd>Enter</kbd> | Di chuyển / vẽ đúng khoảng cách theo hướng con trỏ chuột |
| Gõ `1200*3` + <kbd>Enter</kbd> (khi Copy) | Tạo ngay 3 bản sao cách đều `1200 mm` |
| Giữ <kbd>Ctrl</kbd> khi Copy | Copy liên tục nhiều lần (Multiple) |
| Giữ <kbd>Shift</kbd> | Khóa góc bội số `45°` |
| <kbd>S</kbd><kbd>E</kbd> / <kbd>S</kbd><kbd>M</kbd> / <kbd>S</kbd><kbd>I</kbd> / <kbd>S</kbd><kbd>C</kbd> / <kbd>S</kbd><kbd>P</kbd> / <kbd>S</kbd><kbd>N</kbd> / <kbd>S</kbd><kbd>T</kbd> | Chỉ bắt đúng 1 loại Snap (End, Mid, Intersect, Center, Perp, Nearest, Tangent) cho cú click tiếp theo |
| <kbd>S</kbd><kbd>O</kbd> | Tắt toàn bộ Snap cho 1 cú click tiếp theo |
| <kbd>Esc</kbd> | Xóa số đang gõ → Ngắt chuỗi vẽ → Thoát lệnh |
