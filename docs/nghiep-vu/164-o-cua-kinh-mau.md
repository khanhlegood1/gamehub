# 164 · Ô Cửa Kính Màu: game ghép kính kể chuyện từ Bê-lem đến mộ trống

**Trạng thái: bản thiết kế, chờ chủ dự án duyệt. Chưa có dòng mã nào của game.**

Chủ dự án, 2/1/2027: gửi video "Tóm Tắt Toàn Bộ Cuộc Đời Chúa Giêsu: Từ Bê-lem Đến Mộ Trống" (kênh Ánh Sáng Lời Ngài) và bảo "hãy mang game này vào game9k.com"; khi được hỏi, chọn "làm game mới theo chủ đề", rồi chọn sửa luật để làm đúng chủ đề. Luật A6 (file 02) và file 01 đã ghi ngoại lệ cùng ngày.

Người soạn mới đọc được tiêu đề video, chưa xem nội dung. Game không dùng lời, hình hay bố cục của video: câu chuyện lấy từ bốn sách Tin Mừng, lời và hình tự làm.

## 1. Cổng 1: vì sao làm game này

Lý do thật: chủ dự án quyết định làm, như một game nổi bật theo mùa cho **Mùa Hồi Sinh (28/3/2027)**. Đây là loại ngoại lệ mà skill `game9k-own-game-quality` cho phép, không phải vì số liệu.

Số liệu hiện có không đủ để nói người chơi muốn game này:

- Game9K (Supabase, 2/1/2027): 804 người chơi có lượt chơi ghi lại, 262 game. Chưa có dữ liệu từ khoá tìm kiếm. Game theo mùa gần nhất, Mê cung Giáng Sinh, có 13 người chơi; game ghép/lật hình (`g9k-grid-reveal`, `g9k-forest-reveal`) có 7 và 5.
- Ngành: có các ứng dụng game kể chuyện Kinh Thánh cho gia đình (Superbook Kids Bible, TruPlay), nhưng người soạn không tìm được con số lượt tải đã kiểm chứng. Các con số trong `docs/north-star-charter.md` (LightSide, TruPlay) chưa được kiểm lại.
- Kho: chưa có game nào kể câu chuyện này.

Điểm đèn xanh: `G = 0,40·40 + 0,25·90 + 0,20·60 + 0,15·60 = 59,5`. **Dưới ngưỡng 70.** Game được làm theo quyết định của chủ dự án, và phải qua cổng 5 như mọi game: sau 21 ngày mà dưới phân vị 40 thì gỡ.

## 2. Cách chơi

Thể loại: ghép hình. Mỗi cảnh là một ô cửa kính màu bị tháo rời thành 18–26 mảnh.

1. Mảnh kính nằm ở khay dưới màn hình. Kéo (hoặc chạm mảnh rồi chạm chỗ) để đặt vào khung chì.
2. Đặt đúng thì mảnh khớp vào, có tiếng "cạch" nhẹ; đặt sai thì mảnh trở về khay, không trừ điểm.
3. Ghép xong, ánh sáng rọi qua ô cửa, hiện hai câu kể cảnh đó bằng lời thường, rồi tới cảnh sau.
4. Kẹt 20 giây: một chỗ trống nhấp nháy (Chip không xuất hiện trong game này).

Lượt chơi: một lượt là một cảnh. Điểm là thời gian ghép, ít hơn thì tốt hơn (`scoreOrder` ASC). Không có câu hỏi, không chấm hiểu biết hay đức tin. Tiến trình (cảnh đã mở) lưu bằng `G9K.save`.

## 3. Chín cảnh (đề xuất, chủ dự án có thể thêm bớt)

| # | Cảnh | Hình chính |
| --- | --- | --- |
| 1 | Bê-lem | Chuồng gia súc, máng cỏ, ngôi sao |
| 2 | Theo ngôi sao | Ba nhà chiêm tinh trên lạc đà |
| 3 | Na-da-rét | Xưởng mộc, cậu bé phụ việc |
| 4 | Sông Gio-đan | Dòng sông, chim bồ câu |
| 5 | Hồ Ga-li-lê | Thuyền, lưới, những người chài |
| 6 | Năm chiếc bánh, hai con cá | Đám đông trên đồi, chiếc giỏ |
| 7 | Vào Giê-ru-sa-lem | Cổng thành, cành lá, con lừa |
| 8 | Bữa tối cuối cùng | Bàn ăn, bánh và chén |
| 9 | Đồi Sọ và mộ trống | Ba cây thập giá xa trên đồi lúc chiều; rồi tảng đá đã lăn ra lúc bình minh |

Cảnh 9 gồm hai ô cửa liền nhau. Không vẽ máu hay cảnh đau đớn (luật A4): thập giá chỉ là bóng xa.

Lời kể: mở đầu bằng "Theo sách Tin Mừng, …", hai câu mỗi cảnh, không trích nguyên văn, không ghi chương câu, không kêu gọi tin theo. Ví dụ cảnh 1: "Theo sách Tin Mừng, Giêsu chào đời ở Bê-lem, trong một chuồng gia súc, và được đặt nằm trong máng cỏ vì quán trọ đã hết chỗ."

**Lời kể do AI soạn, chưa ai kiểm.** Trước khi lên trang cần một người am hiểu (linh mục hoặc giáo lý viên chủ dự án chọn) đọc cả chín cảnh.

## 4. Cổng 2: giao diện

- Phong cách kính màu: mảng màu phẳng, viền chì đậm, khung vòm đá, nền tối. Nhân vật không vẽ mặt. Hình SVG tự vẽ cho game này.
- Bản phác cảnh 1 ở hai trạng thái (đang ghép, đã xong) đã gửi chủ dự án trong cuộc trò chuyện ngày 2/1/2027; theo CLAUDE.md ảnh không nằm trong repo.
- Thước đo: so cạnh game ghép hình đứng đầu trên Poki/CrazyGames trước khi lên kệ. Chưa làm.

## 5. Kỹ thuật

- Thư mục `public/g/glass-story/`, id `g9k-glass-story` (đường dẫn không chứa chữ tôn giáo, theo skill `game9k-english-urls`).
- `G9K.roundStart` / `G9K.roundEnd(giây)` mỗi cảnh; `G9K.save` / `G9K.load`; nút "Ghép lại từ đầu" có xác nhận.
- Một migration cho dòng `GameCuration`; test trên PGlite trước, đẩy Supabase một lần khi chủ dự án duyệt.
- Test đang chặn chữ "Chúa", "Kinh Thánh" ở nhiều nơi (`seo.test.ts`, `own-games.test.ts`…): phải thêm ngoại lệ đúng cho id này, không nới cho nơi khác.

## 6. Chủ dự án cần quyết

1. **Tên game.** "Ô Cửa Kính Màu" (tên trung tính, chuyện nằm trong game) hay tên có chữ "Chúa Giêsu".
2. **Chỗ đặt.** Chỉ ở trang riêng và trang sự kiện Mùa Hồi Sinh, hay cả trang chủ và các kệ chung.
3. **Chín cảnh** như bảng trên, hay thêm bớt.
4. **Ai đọc kiểm lời kể**, và **ý kiến luật sư** về luật tín ngưỡng, tôn giáo (Nghị định 95/2023/NĐ-CP; báo chí cho biết Luật Tín ngưỡng, tôn giáo sửa đổi có quy định về hoạt động tôn giáo trên không gian mạng). Người soạn không phải luật sư và chưa đọc văn bản luật.
5. **Ngôn ngữ.** Đề xuất tiếng Việt và tiếng Anh trước.
