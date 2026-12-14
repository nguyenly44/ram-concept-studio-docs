# Tệp .cpt & .apex + Đồng bộ RAM

<figure class="doc-figure">
  <img src="/images/mindmap-apex.svg" alt="Sơ đồ hoạt động của file .cpt và .apex" />
  <figcaption>Mỗi file RAM (.cpt) luôn đi kèm 1 file .apex cùng thư mục để ghi nhớ mọi dữ liệu mở rộng.</figcaption>
</figure>

## Nguyên tắc cực đơn giản

- **Mở dự án**: Luôn mở file **`.cpt`** như bình thường.
- **Có `.apex` cùng thư mục**: Tự động đọc luôn (giữ nguyên Markup, Component Rebar, Dim, Mặt cắt, Màu sàn).
- **Chưa có `.apex`**: Coi là dự án mới và tự tạo file `.apex` mới ngay cạnh file `.cpt`.

::: tip Mẹo gửi file cho đồng nghiệp
Gửi kèm **cả 2 file** `.cpt` và `.apex` chung thư mục để người nhận mở lên thấy đầy đủ bản vẽ Markup và mặt cắt.
:::
