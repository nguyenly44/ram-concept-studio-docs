# Vẽ mới & Chỉnh sửa cáp dự ứng lực (PT)

## Vẽ mới sợi cáp PT (`DT`)

Trên tab **PT & Rebar → Vẽ cáp PT mới** (hoặc gõ phím tắt **`DT`**):

1. Trên thanh **Tùy chọn lệnh (Tool Options)**, chọn:
   - **Phương**: `Tự động` (theo góc vẽ), `X (Lat)` hoặc `Y (Lon)`.
   - **Số tao (`Strands`)**: Mặc định `4`.
   - **Luân phiên Cao/Thấp**: Bật để tự động đặt nút High (Top Cover) → Low (Bottom Cover) luân phiên theo từng nhịp giống RAM Concept.
   - **Lớp bảo vệ (`Cover mm`)**: Mặc định `30 mm`.
2. Click lần lượt các điểm nút trên mặt bằng (hỗ trợ bắt điểm, giữ `Shift` khóa góc 45°, hoặc gõ khoảng cách `mm` rồi bấm `Enter`).
3. Bấm **`Esc` lần 1** để ngắt sợi hiện tại và bắt đầu vẽ sợi mới; bấm **`Esc` lần 2** hoặc chuột phải để thoát lệnh.

## Các lệnh chỉnh sửa kiểu Revit

- **`MV` (Move)** / **`CO` (Copy)**: Di chuyển hoặc sao chép cáp; hỗ trợ gõ `1200*3` khi Copy để nhân 3 bản cách đều 1200 mm, giữ `Ctrl` để Copy liên tục.
- **`AL` (Align)**: Gióng hàng đầu/chân sợi cáp theo mép cột, vách hoặc sợi khác.
- **`TR` (Trim / Extend)**: Cắt hoặc kéo dài sợi cáp tới đường biên chọn.
- **`AR` (Array)** / **`EQ` (Distribute)**: Rải mảng đều hoặc căn đều khoảng cách các sợi đã chọn.
- **`RO` (Rotate)** / **`MM` (Mirror)**: Xoay và lấy đối xứng cụm cáp.
- **`CS` (Create Similar)**: Chọn một sợi cáp hoặc nút cao độ có sẵn rồi gõ `CS` để vẽ mới giống hệt thuộc tính đó.
- **`MA` (Match Properties)**: Sao chép thuộc tính từ sợi/nút nguồn sang đối tượng đích.
- **`PP` (Profile Polyline)** & **`IN` (Insert Node)**: Vẽ đường đa tuyến gán cao độ hàng loạt hoặc chèn thêm nút trên sợi cáp.
