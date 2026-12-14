# Markup & Component Rebar (Chuẩn JSON cho Revit)

## Quản lý Markup Sheet

- Mở tab **Markup** để tạo và quản lý các bản vẽ triển khai (`Top`, `Bottom`, `Shear`, `General`) đặt trên nền mặt bằng RAM Concept dạng halftone.
- Ở danh sách Sheet bên trái, bấm nút **`⋮`** ở mép phải mỗi thẻ để **Nhân bản (Duplicate)** hoặc **Xóa (Remove)**.

## Thư viện Component Rebar

1. Trên tab **Markup**, bấm nút **`Component Rebar`** để mở bảng thư viện ở **bên phải màn hình**.
2. **Sử dụng Component theo 2 cách**:
   - **Kéo thả (Drag & Drop)**: Kéo trực tiếp thẻ component từ bảng bên phải thả vào vị trí bất kỳ trên mặt bằng.
   - **Nhấn để vẽ**: Bấm nút **`Vẽ`** trên thẻ component rồi click các điểm trên mặt bằng.
3. **Tự tạo Component mới**: Bấm **`+ Tạo Component`** để cấu hình đầy đủ:
   - Hình dạng (`Straight`, `HookStart`, `HookBoth`, `Cranked`, `Hairpin`, `Diagonal`), lớp thép (`T1/T2/B1/B2/Extra`), đường kính, bước rải / số thanh.
   - Chiều dài thanh, bề rộng vùng rải, chiều dài móc 2 đầu, lớp bảo vệ.
   - Tỉ lệ vị trí thanh thép đại diện, vị trí & khoảng cách đường Dim, độ lệch nhãn tag.

## Xuất JSON sang Revit

Nhấn nút **`JSON`** trên đầu bảng Component Rebar để xuất tệp `.revit-rebar.json` (đơn vị `mm`), bao gồm:

```json
{
  "schemaVersion": 1,
  "units": "mm",
  "sheetName": "Markup 01",
  "instances": [
    {
      "componentId": "Straight Bar T1 (N12@200)",
      "shape": "Straight",
      "layer": "T1",
      "diameterMm": 12,
      "spacingMm": 200,
      "barCount": 13,
      "barLinePointsMm": [[1200.0, 3500.0], [4400.0, 3500.0]],
      "distributionLineMm": [[2800.0, 2300.0], [2800.0, 4700.0]],
      "dimension": { "show": true, "placement": "Above", "offsetMm": 350 },
      "tag": { "text": "13-N12-200 T1 (L=3200)", "textPositionMm": [3050.0, 3750.0] }
    }
  ]
}
```
