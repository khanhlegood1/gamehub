# 141 · Thiệp Giáng sinh 3D của Chip

Chủ dự án, 25/12/2026: thêm thiệp Giáng sinh vào menu con của Chip tại `/chip/holiday-card`; xoá dòng "By: Peter Yang", sửa thành "Built by: Game9K".

Không có SQL. Trang mới `/chip/holiday-card` là tab thứ sáu trong thanh tab của Chip (tài liệu 61, mục menu `src/lib/chip/menu.ts`), có SEO (`seo.chipHolidayCard.*`, đủ 12 ngôn ngữ) và vào sitemap.

**Sau vòng rà soát trước khi gộp (25/12/2026), trang tạm chỉ mở bản tiếng Việt**: mọi chữ trong thiệp đã Việt hoá, các địa chỉ ngôn ngữ khác chuyển về bản tiếng Việt, sitemap và hreflang chỉ liệt kê tiếng Việt, chờ dịch thiệp sau. Vòng này cũng bỏ ô thêm ảnh cá nhân (mô tả SEO không còn hứa có ảnh), vá `unseal` để không tin dữ liệu trong token (ảnh chỉ đến từ phần byte niêm phong), đặt cảnh 3D sau nút "Mở thiệp" (quy tắc 06: three.js chỉ tải khi người chơi bấm, kể cả link của bạn bè), và đưa trang vào danh sách Clarity không ghi hình (`src/lib/clarity/policy.ts`) vì link thiệp mang nội dung đã niêm phong.

## 1. Thiệp nằm ở đâu

Thiệp là một app HTML độc lập trong `public/g/holiday-card/index.html` (đặt dưới `/g/` như các game của Game9K, nên khung trang được phép đóng khung ở `src/middleware.ts`). Trang `/chip/holiday-card` (`src/app/[lang]/chip/holiday-card/`) chỉ có Navbar, thanh tab của Chip, khung thiệp và Footer; khung cao theo chiều cao còn lại của màn hình.

Ba cảnh: làng tuyết Giáng sinh, ao trượt băng dưới cực quang, sân thượng đón năm mới. Người làm thiệp chọn cảnh, chọn một lời chúc soạn sẵn (mục 5), lưu thiệp và bấm "Sao chép link" gửi cho từng người bạn. Người nhận mở link là vào thẳng cảnh thiệp của mình, không cần tài khoản.

## 2. Khác bản artefact Claude gốc ở chỗ nào

Bản chủ dự án gửi là một artefact trên claude.ai: mỗi lần lưu thiệp, nó dựng lại toàn bộ tài liệu HTML đã chứa thiệp niêm phong rồi đăng lại artefact, và link chia sẻ là link của artefact. Cách đó không có trên Game9K, nên phần lưu/chia sẻ được sửa tối thiểu, giữ nguyên cảnh 3D, tranh vẽ và cách mở thiệp:

- Mọi thứ thuộc `window.claude` (db/user/artifact), hàm dựng lại tài liệu và bước "dán link Share của Claude" đều bỏ.
- Thiệp đã lưu nằm trong `localStorage` của máy người làm (khoá `g9k-holiday-card-v1`), tối đa 10 thiệp, sửa/xoá được ngay trên trang.
- Link gửi bạn mang thiệp đã niêm phong ngay trong fragment: `/chip/holiday-card#c.<token>`. Token chứa thiệp (đã mã hoá AES-GCM bằng khoá riêng của thiệp) và chính khoá đó; máy chủ không thấy nội dung, người nhận mở link trên máy mình là giải mã được. Trang chuyển fragment vào trong khung thiệp (`holiday-card-frame.tsx`) vì file tĩnh không đọc được fragment của trang ngoài.
- Dòng cuối trang đổi từ "By: Peter Yang" thành "Built by: Game9K".

## 3. Thư viện gói kèm (không gọi CDN)

Như các game `/g/` khác, thiệp không gọi CDN:

- three 0.170.0 (`three.module.min.js`, addons `RoomEnvironment` của three và `Pass` mà n8ao cần), postprocessing 6.36.4, n8ao 1.9.4 — đúng các bản file gốc đã pin, kèm giấy phép, trong `public/g/vendor/holiday-card/` như các thư viện bên thứ ba khác của `/g/`.
- Phông Baloo 2 (600/700/800), Be Vietnam Pro (400/500/600/700), Patrick Hand (400) từ Fontsource, gồm subset latin, latin-ext và tiếng Việt, trong `public/g/vendor/holiday-card/fonts/` kèm giấy phép OFL.

## 4. Vòng rà soát 25/12/2026 đã sửa những gì

- Bỏ ô "Thêm ảnh" trong nơi làm thiệp và mọi lời hứa ảnh cá nhân trong mô tả SEO 12 ngôn ngữ: ảnh cá nhân trong link cần máy chủ lưu trữ và duyệt nội dung, ngoài phạm vi. Thiệp mẫu vẫn có ảnh polaroid vẽ sẵn trong cảnh.
- `unseal` ép kiểu mọi trường (chuỗi bị cắt độ dài, `at` là số) và chỉ lấy ảnh từ phần byte niêm phong, không bao giờ từ JSON trong token; `photoFor` từ chối mọi địa chỉ không phải ảnh mẫu nội bộ hay `data:image/`. Trước đây một token chế có thể bắt máy người nhận tải một URL bên ngoài (trình theo dõi) và thiệp có `msg` không phải chuỗi làm trang sập.
- Việt hoá nốt các chuỗi tiếng Anh còn sót ("Dear", gợi ý chạm, chữ trên bìa thiệp) và tạm chỉ mở bản tiếng Việt.
- Bìa thiệp + nút "Mở thiệp" đứng trước khung: three.js (~1,9 MB) chỉ tải khi người chơi bấm, kể cả khi mở link của bạn bè.

## 5. Vòng rà soát thứ hai (25/12/2026)

Chủ dự án duyệt các sửa chữa này sau khi PR đầu gộp:

- **Chỉ lời chúc soạn sẵn** (luật N9): bỏ ô viết chữ tự do; mỗi cảnh có 4 lời chúc mẫu để chọn. `unseal` chỉ chấp nhận lời chúc trong danh sách soạn sẵn — token chế mang chữ tự do bị thay bằng lời chúc mẫu đầu tiên của cảnh. Tên người gửi/người nhận được làm sạch (chỉ chữ, số, dấu cách tối đa 40 ký tự) và chữ ký không được là "Game9K" hay "Chip", nên không mạo danh được. Thiệp cũ có lời chúc tự do sẽ hiện lời chúc mẫu khi mở lại.
- Nút đạt tối thiểu 44px trên điện thoại (luật 06): `.lnk`, `.btn.sm` và nút chọn lời chúc.
- Ngày lưu thiệp hiện theo `vi-VN` ("25 thg 12", không còn "Dec 25"); gợi ý người nhận là "An", không phải "Ana".
- Mẫu thiệp đổi "Họ nhà Chip" thành "Họ nhà Cún" (luật 03).
- Nút "Mở thiệp" dùng màu chuẩn `bg-color_accent text-white dark:text-background`; trang ngoài có `h1` ẩn cho SEO.
- Giấy phép OFL cho font ở luật 05 được chủ dự án duyệt riêng 25/12/2026 và ghi ngày trong `docs/quy-tac/README.md`.
- "Chip" viết chữ Latin trong mô tả SEO tiếng Ả Rập, Hàn, Nga (luật P12), để test `chip-name` xanh.

## 6. Test

- `tests/player/chip-holiday-card.test.ts`: dòng credit, không còn máy móc Claude, lưu thiệp bằng localStorage và link `#c.<token>`, không CDN và đủ file vendor/phông, trang có tab Chip và chuyển fragment vào khung, có mặt trong menu Chip, sitemap và SEO; vòng rà soát: không ô thêm ảnh, `unseal` không tin JSON, chỉ tiếng Việt, nút "Mở thiệp", Clarity loại trừ; vòng hai gồm lời chúc soạn sẵn, nút 44px, ngày vi-VN, "Họ nhà Chip", `h1`, màu nút chuẩn và Chip chữ Latin ở SEO.
- `tests/player/chip-menu.test.ts` và `tests/mobile/chip-menu.test.mjs`: sáu trang của Chip thay vì năm.
