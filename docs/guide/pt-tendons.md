# Vẽ mới & Chỉnh sửa cáp dự ứng lực (PT)

RAM Concept Hybrid Studio mang trải nghiệm thao tác kiểu **Revit** trực tiếp lên mô hình cáp PT của RAM Concept 2025.

<figure class="doc-figure">
  <img src="/images/pt-tendon-profile.svg" alt="Biểu đồ cao độ cáp PT nhiều nhịp và công cụ Draw PT Tendon" />
  <figcaption>Nguyên lý đặt cao độ High / Low luân phiên theo chuẩn RAM Concept khi vẽ sợi cáp PT mới bằng lệnh DT.</figcaption>
</figure>

## 1. Vẽ mới sợi cáp PT độc lập (<kbd>D</kbd><kbd>T</kbd>)

Truy cập **Tab PT & Rebar → Vẽ cáp PT mới** hoặc gõ phím tắt <kbd>D</kbd><kbd>T</kbd>.

### Bước 1 — Cấu hình trên thanh Tool Options
- **Phương (`Dir`)**:
  - `Tự động (Auto)`: Tự nhận phương `X (Latitude)` hoặc `Y (Longitude)` theo góc vẽ đoạn cáp.
  - `X (Lat)` / `Y (Lon)`: Khóa cố định theo một phương thiết kế.
- **Số tao (`Strands`)**: Nhập số tao cáp (mặc định `4`).
- **Luân phiên Cao/Thấp (`Alt High/Low`)**: Khi bật, các điểm click liên tiếp sẽ tự động luân phiên **Top Cover (điểm cao tại gối)** và **Bottom Cover (điểm thấp giữa nhịp)** theo đúng chuẩn RAM Concept.
- **Lớp bảo vệ (`Cover mm`)**: Lớp bê tông bảo vệ mặc định (ví dụ `30 mm`).

### Bước 2 — Vẽ polyline nhiều nhịp trên mặt bằng
1. Click điểm đầu (hỗ trợ đầy đủ Object Snap vào cột, vách, biên sàn, đường dựng).
2. Di chuyển chuột theo hướng tuyến cáp:
   - Giữ <kbd>Shift</kbd> để khóa góc bội số `45°`.
   - Hoặc **gõ thẳng chiều dài (`mm`)** (ví dụ `7500`) rồi bấm <kbd>Enter</kbd>.
3. Click tiếp các điểm nút tiếp theo để tạo chuỗi nhiều nhịp liên tục.
4. Bấm <kbd>Esc</kbd> **lần 1** để ngắt sợi hiện tại (bắt đầu vẽ sợi mới); bấm <kbd>Esc</kbd> **lần 2** hoặc chuột phải để thoát lệnh.

## 2. Bộ công cụ Modify cáp PT (Thanh công cụ nổi bên trái)

<figure class="doc-figure">
  <img src="/images/modify-toolbar-icons.svg" alt="Bộ icon thanh Modify nổi và phím tắt Revit" />
  <figcaption>Bảng tra cứu nhanh toàn bộ biểu tượng đơn sắc trên thanh Modify nổi và phím tắt 2 chữ cái tương ứng.</figcaption>
</figure>

| Icon | Lệnh | Phím tắt | Thao tác nhanh & Mẹo dùng |
|---|---|---|---|
| <span class="tool-icon"><svg viewBox="0 0 24 24"><path d="M5 9l-3 3 3 3"/><path d="M9 5l3-3 3 3"/><path d="M15 19l-3 3-3-3"/><path d="M19 9l3 3-3 3"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg></span> | **Move** | <kbd>M</kbd><kbd>V</kbd> | Chọn cáp/nút → gõ khoảng cách `mm` + <kbd>Enter</kbd> để dời chính xác. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></span> | **Copy** | <kbd>C</kbd><kbd>O</kbd> | Gõ `1200*3` để tạo 3 bản cách đều `1200 mm`; giữ <kbd>Ctrl</kbd> khi click để copy liên tục. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><line x1="4" y1="4" x2="4" y2="20"/><rect x="8" y="6" width="12" height="4" rx="1"/><rect x="8" y="14" width="8" height="4" rx="1"/></svg></span> | **Align** | <kbd>A</kbd><kbd>L</kbd> | Click đường chuẩn (mép cột/vách/cáp) rồi click đầu cáp hoặc cả sợi cần gióng hàng. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/></svg></span> | **Trim / Extend** | <kbd>T</kbd><kbd>R</kbd> | Click biên cắt trước, sau đó click từng sợi cáp để cắt gọn hoặc kéo tới biên. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></span> | **Array** | <kbd>A</kbd><kbd>R</kbd> | Hỗ trợ 3 chế độ: theo bước `Second Offset`, chia đều đến điểm cuối `Last`, hoặc kéo theo bước cố định. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span> | **Insert Node** | <kbd>I</kbd><kbd>N</kbd> | Click lên thân sợi cáp bất kỳ để tách đoạn và chèn thêm điểm khống chế cao độ. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M5 17A12 12 0 0 1 17 5"/></svg></span> | **Profile Polyline** | <kbd>P</kbd><kbd>P</kbd> | Vẽ 1 đường polyline cắt qua nhiều sợi cáp để gán đồng loạt cùng cao độ gối/nhịp. |
