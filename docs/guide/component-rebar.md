# Markup & Component Rebar (Chuẩn JSON cho Revit)

Phân hệ **Markup** cho phép kỹ sư triển khai thép gia cường 2D và ghi chú rà soát trực tiếp trên nền mặt bằng RAM Concept mà không ảnh hưởng mô hình tính toán.

<figure class="doc-figure">
  <img src="/images/component-rebar-anatomy.svg" alt="Cấu trúc hình học Component Rebar và ánh xạ JSON Revit" />
  <figcaption>Cấu trúc tham số đầy đủ của một Component Rebar: đường thép đại diện, móc 2 đầu, vùng rải W, đường kích thước và nhãn gọi thép sẵn sàng xuất JSON cho Revit.</figcaption>
</figure>

## 1. Quản lý Markup Sheets

- Mở tab **Markup → Tạo Sheet Markup** để tạo các bản vẽ độc lập (`Top`, `Bottom`, `Shear`, `General`).
- Trên danh sách Sheet bên trái, bấm biểu tượng **`⋮`** ở mép phải mỗi thẻ để:
  - **Nhân bản (Duplicate)**: Tạo bản sao giữ nguyên toàn bộ thép và ghi chú.
  - **Xóa (Remove)**: Xóa sheet không dùng.

## 2. Thư viện Component Rebar (Panel bên phải)

1. Trên tab **Markup**, bấm nút **`Component Rebar`** để bật/tắt bảng thư viện bên phải màn hình.
2. **Đặt thép vào mặt bằng bằng 2 cách**:
   - **Kéo thả (Drag & Drop)**: Giữ chuột kéo trực tiếp thẻ component từ bảng bên phải thả vào vị trí bất kỳ trên mặt bằng — cụm thép được đặt ngay lập tức theo đúng chiều dài, bề rộng vùng rải, vị trí dim và nhãn đã định nghĩa.
   - **Nhấn nút `Vẽ`**: Kích hoạt chế độ vẽ tương tác theo đúng thông số của component đó.
3. **Tự tạo Component tùy biến (`+ Tạo Component`)**:

| Nhóm thông số | Các trường cấu hình | Vai trò khi xuất JSON Revit |
|---|---|---|
| **Thông số thép** | Tên, Hình dạng (`Straight / HookStart / HookBoth / Cranked / Hairpin / Diagonal`), Lớp (`T1/T2/B1/B2/Extra`), Đường kính, Chế độ rải (`BySpacing / ByCount / FixedBundle`) | Dựng đúng loại thanh Rebar Shape, đường kính và số lượng thanh |
| **Kích thước hình học** | Chiều dài thanh (`mm`), Bề rộng vùng rải (`mm`), Móc đầu 1 & đầu 2 (`mm`), Lớp bảo vệ (`mm`) | Tính tọa độ chính xác `barLinePointsMm[]` và `distributionLineMm[]` |
| **Vị trí đường thép & Dim** | Tỉ lệ vị trí thanh (`0.0 – 1.0`), Vị trí Dim (`Above / Below / Left / Right / Center`), Khoảng cách Dim (`mm`), Độ lệch Tag (`X / Y mm`) | Vẽ lại Detail Line, Dimension và Rebar Tag đúng vị trí bản vẽ |

## 3. Xuất JSON chuẩn cho Revit

Bấm nút **`JSON`** ở đầu bảng **Component Rebar** để xuất tệp `.revit-rebar.json` (đơn vị `mm`, hệ tọa độ mặt bằng thực):

```json
{
  "schemaVersion": 1,
  "units": "mm",
  "sourceModel": "LEVEL_17_PT_SLAB.cpt",
  "sheetName": "Markup 01",
  "sheetKind": "Top",
  "instances": [
    {
      "id": "a1b2c3d4e5",
      "componentId": "U-Hook Bar T1 (N16@200)",
      "shape": "HookBoth",
      "layer": "T1",
      "diameterMm": 16,
      "spacingMm": 200,
      "barCount": 13,
      "barLengthMm": 3500.0,
      "distributionLengthMm": 2400.0,
      "hookStartMm": 250,
      "hookEndMm": 250,
      "barLinePointsMm": [[1200, 3750], [1200, 3500], [4200, 3500], [4200, 3750]],
      "distributionLineMm": [[2700, 2300], [2700, 4700]],
      "dimension": {
        "show": true,
        "placement": "Above",
        "offsetMm": 350,
        "startMm": [1200, 3500],
        "endMm": [4200, 3500],
        "dimLineMidMm": [2700, 3850]
      },
      "tag": {
        "text": "13-N16-200 T1 (L=3500)",
        "anchorMm": [2700, 3500],
        "textPositionMm": [2950, 3750]
      }
    }
  ]
}
```
