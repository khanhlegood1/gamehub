# 142 · Xưởng Lắp Robot (`g9k-robot-workshop`)

Ngày 26/12/2026. Trang: `/play/g9k-robot-workshop`, mã: `public/g/robot-workshop/`.

## Vì sao làm

Chủ dự án yêu cầu đưa ý tưởng "Robot Workshop" (lắp robot) vào Game9K, theo hình mẫu Chip.

**Chỗ khác với luật (tên):** Chip là chú cáo hoa tiêu, không phải robot. Vì vậy tên game và chữ trong game không gọi Chip là robot; robot trong xưởng chỉ có thể lắp bộ phận kiểu cáo giống Chip.

**Chỗ khác với luật (số liệu):** cổng 1 của skill `game9k-own-game-quality` đòi số liệu người chơi muốn thể loại này và điểm G ≥ 70. **Chưa có số liệu, chưa chấm G.** Game làm theo lời chủ dự án; sau khi ra mắt chấm theo cổng 5, không đạt thì gỡ.

## Cách chơi

- **Đơn hàng:** 5 đơn một lượt. Số bộ phận đổi: 3, 4, 5, 6, 7. Bản vẽ: đơn 1 luôn hiện; đơn 2–5 hiện 12, 10, 8, 7 giây. Xem lại (4 giây) trừ 100.
- **Điểm:** 100 mỗi bộ phận đổi đúng; giống hệt bản vẽ thêm 200 và thưởng nhanh (200 trừ 4 mỗi giây). Cao hơn tốt hơn.
- **Lắp tự do:** không tính điểm; kệ giữ 12 robot (chỉ mã bộ phận, không tên).

## Kỹ thuật và nguồn

- Mã viết mới, không chép từ mẫu nào. Đầu, mắt, mũi miệng, khăn, tai, đuôi Chip lấy từ `docs/brand/chip-fox` của Game9K; phần còn lại vẽ mới bằng SVG.
- Phông: Baloo 2, Plus Jakarta Sans (OFL), dùng chung `public/g/chip-courier/fonts/`.
- Không gọi mạng ngoài, không quảng cáo. SDK: `ready`, `round_start`, `round_end`, `save`/`load`.
- Chữ trong game: tiếng Việt và tiếng Anh. Tên game đủ 12 ngôn ngữ (ngoài tiếng Việt dùng tên tiếng Anh).

## Chưa làm

Chip gợi ý khi kẹt, sổ học tập, xuất ảnh robot.
