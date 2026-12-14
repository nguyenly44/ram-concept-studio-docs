# Bắt đầu nhanh

**RAM Concept Hybrid Studio** là môi trường làm việc chuyên sâu chạy song song cùng **RAM Concept 2025**, tối ưu cho kỹ sư thiết kế sàn dự ứng lực (PT) và triển khai bản vẽ cốt thép 2D.

<figure class="doc-figure">
  <img src="/images/hero-workspace.svg" alt="Giao diện tổng thể RAM Concept Hybrid Studio" />
  <figcaption>Tổng quan không gian làm việc: Thanh tiêu đề tích hợp Auto/Sync/Ngôn ngữ/Hướng dẫn, thanh Modify nổi bên trái, mặt bằng 2D + mặt cắt đồng bộ, và thư viện Component Rebar bên phải.</figcaption>
</figure>

## 1. Hai chế độ làm việc

| Chế độ | Nhãn hiển thị | Cơ chế hoạt động | Khi nào dùng |
|---|---|---|---|
| **Headless (Mặc định)** | <span class="badge-pill badge-green">Headless</span> | Mở tệp `.cpt` qua bản sao làm việc tạm (`_workingCptPath`). **Tệp gốc không bị thay đổi** cho tới khi bạn bấm **Save**. | Làm việc hàng ngày, chỉnh sửa cáp hàng loạt, chạy batch, rà soát mô hình an toàn. |
| **Live GUI** | <span class="badge-pill badge-blue">RAM Live</span> | Mở hoặc kết nối trực tiếp vào cửa sổ RAM Concept 2025 qua cổng Scripting Server. | Cần quan sát song song với giao diện gốc RAM Concept hoặc xuất báo cáo trực tiếp. |

## 2. Thanh điều khiển nhanh trên tiêu đề

Ngay góc trên bên phải thanh tiêu đề là bộ 4 nút thao tác nhanh luôn hiển thị ở mọi tab Ribbon:

| Biểu tượng | Chức năng | Ý nghĩa |
|---|---|---|
| <span class="tool-icon"><svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span> **Auto-sync** | Tự động đồng bộ RAM | **Bật**: Ghi mọi thay đổi xuống RAM ngay ở chế độ nền.<br>**Tắt**: Gom các chỉnh sửa vào hàng đợi để sửa cực nhanh, chờ bạn bấm **Đồng bộ**. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg></span> **Đồng bộ / Sync** | Đẩy hàng đợi vào RAM | Hiển thị số thay đổi đang chờ (ví dụ `Đồng bộ (5)`). Nhấn để ghi toàn bộ vào RAM trong **1 bước Undo duy nhất**. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span> **VI / EN** | Chuyển ngôn ngữ | Đổi toàn bộ giao diện, Ribbon, hộp thoại và tài liệu hướng dẫn sang Tiếng Việt hoặc English ngay lập tức. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span> **Hướng dẫn** | Tài liệu trực tuyến | Mở đúng phiên bản ngôn ngữ của trang web hướng dẫn này trên trình duyệt. |

::: tip Mẹo làm việc hiệu quả
Khi cần chỉnh sửa hàng chục sợi cáp PT liên tục, hãy **tắt Auto-sync** (biểu tượng tia sét), hoàn tất toàn bộ thao tác `MV / CO / AL / TR` mượt mà không độ trễ, rồi bấm **Đồng bộ** một lần duy nhất.
:::
