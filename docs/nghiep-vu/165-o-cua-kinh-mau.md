# 165 · 9 Ô Kính Nhiệm Màu: game ghép kính kể chuyện từ Bê-lem đến mộ trống

Tài liệu này mang số 164 tới ngày 2/1/2027; đổi thành 165 khi gộp nhánh cha, vì 164 ở đó là Chip Lọc Nước Sạch. Migration đã áp vẫn ghi số cũ trong chú thích.

**Trạng thái (2/1/2027): đã làm xong bản đầu. Chủ dự án quyết đưa lên trang ngày 2/1/2027; lời kể chờ Tiến sĩ kiểm định (mục 6).**

Chủ dự án duyệt 2/1/2027: tên game **"9 ô Kính Nhiệm Màu"** (trên trang viết "9 Ô Kính Nhiệm Màu" cho cùng kiểu với các game khác), thuộc sự kiện mùa Phục Sinh, ở trang chủ nằm trong nhóm giải đố, phong cách hình như bản phác.

Chủ dự án, 2/1/2027: gửi video "Tóm Tắt Toàn Bộ Cuộc Đời Chúa Giêsu: Từ Bê-lem Đến Mộ Trống" (kênh Ánh Sáng Lời Ngài) và bảo "hãy mang game này vào game9k.com"; khi được hỏi, chọn "làm game mới theo chủ đề", rồi chọn sửa luật để làm đúng chủ đề. Luật A6 (file 02) và file 01 đã ghi ngoại lệ cùng ngày.

Người soạn mới đọc được tiêu đề video, chưa xem nội dung. Game không dùng lời, hình hay bố cục của video: câu chuyện lấy từ bốn sách Tin Mừng, lời và hình tự làm.

## Bài hướng dẫn

Bài Viết từ Chip `/news/glass-story-guide` (02/01/2027): cách chơi viết từ lượt chơi thật ô kính đầu bằng Playwright (kéo thả và chạm-đặt đều được, ghép xong 1.986 điểm trong 7 giây), kèm ba ảnh game thật (đang ghép, ghép xong hiện đoạn kể, trang đầu chín ô) và ảnh chia sẻ. Phần chữ chia sẻ của bài tránh gọi tên nhân vật và địa danh của câu chuyện theo luật A6, chỉ gọi tên trong thân bài của chính game; bài ghi rõ lời kể chờ người am hiểu kiểm định và Chip không xuất hiện trong game.

## 1. Cổng 1: vì sao làm game này

Lý do thật: chủ dự án quyết định làm, như một game nổi bật theo mùa cho **Mùa Phục Sinh (28/3/2027)**. Đây là loại ngoại lệ mà skill `game9k-own-game-quality` cho phép, không phải vì số liệu.

Số liệu hiện có không đủ để nói người chơi muốn game này:

- Game9K (Supabase, 2/1/2027): 804 người chơi có lượt chơi ghi lại, 262 game. Chưa có dữ liệu từ khoá tìm kiếm. Game theo mùa gần nhất, Mê cung Giáng Sinh, có 13 người chơi; game ghép/lật hình (`g9k-grid-reveal`, `g9k-forest-reveal`) có 7 và 5.
- Ngành: có các ứng dụng game kể chuyện Kinh Thánh cho gia đình (Superbook Kids Bible, TruPlay), nhưng người soạn không tìm được con số lượt tải đã kiểm chứng. Các con số trong `docs/north-star-charter.md` (LightSide, TruPlay) chưa được kiểm lại.
- Kho: chưa có game nào kể câu chuyện này.

Điểm đèn xanh: `G = 0,40·40 + 0,25·90 + 0,20·60 + 0,15·60 = 59,5`. **Dưới ngưỡng 70.** Game được làm theo quyết định của chủ dự án, và phải qua cổng 5 như mọi game: sau 21 ngày mà dưới phân vị 40 thì gỡ.

## 2. Cách chơi

Thể loại: ghép hình (`category: 'puzzle'`, nhóm giải đố). Mỗi cảnh là một ô cửa kính màu bị tháo rời thành 15–20 mảnh; khay hiện bốn mảnh một lúc.

1. Mảnh kính nằm ở khay dưới màn hình. Kéo (hoặc chạm mảnh rồi chạm chỗ) để đặt vào khung chì.
2. Đặt đúng thì mảnh khớp vào, có tiếng nhẹ và tia sáng; đặt sai thì mảnh trở về khay, không trừ điểm.
3. Ghép xong, ánh sáng rọi qua ô cửa, hiện hai câu kể cảnh đó bằng lời thường, rồi tới cảnh sau.
4. Kẹt 20 giây: một chỗ trống nhấp nháy (Chip không xuất hiện trong game này).

Lượt chơi: một lượt là một ô kính. Điểm = 100 cho mỗi mảnh, cộng tối đa 300 nếu ghép nhanh (`scoreOrder` DESC; bản thiết kế đầu ghi tính theo giây, đổi vì ô đầu ít mảnh sẽ luôn giữ kỷ lục). Không có câu hỏi, không chấm hiểu biết hay đức tin. Tiến trình lưu bằng `G9K.save`: ô đã xong, điểm cao nhất từng ô và ô đang ghép dở; có nút "Ghép lại từ đầu" kèm xác nhận.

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

Cảnh 9 là một ô cửa chia đôi bằng một vệt sáng: bên trái là chiều trên đồi, bên phải là bình minh trước ngôi mộ. Không vẽ máu hay cảnh đau đớn (luật A4): thập giá chỉ là bóng xa.

Lời kể (`public/g/glass-story/text.js`, tiếng Việt và tiếng Anh): phía trên mỗi đoạn có dòng "Theo sách Tin Mừng", một hoặc hai câu mỗi cảnh, không trích nguyên văn, không ghi chương câu, không kêu gọi tin theo. Gọi "Đức Giêsu" và "Người" theo cách viết quen thuộc của bản dịch Công giáo. Ví dụ cảnh 1: "Đức Giêsu chào đời ở Bê-lem, trong một chuồng gia súc, và được đặt nằm trong máng cỏ vì quán trọ đã hết chỗ." Hình cảnh 2 vẽ ba người cưỡi lạc đà theo truyền thống; lời kể chỉ nói "những nhà chiêm tinh" như sách.

**Lời kể do AI soạn, chưa ai kiểm.** Trước khi lên trang cần một người am hiểu (linh mục hoặc giáo lý viên chủ dự án chọn) đọc cả chín cảnh.

## 4. Cổng 2: giao diện

- Phong cách kính màu: mảng màu phẳng, viền chì đậm, khung vòm đá, nền tối. Nhân vật không vẽ mặt. Hình SVG tự vẽ cho game này.
- Bản phác cảnh 1 ở hai trạng thái (đang ghép, đã xong) đã gửi chủ dự án trong cuộc trò chuyện ngày 2/1/2027; theo CLAUDE.md ảnh không nằm trong repo.
- Thước đo: so cạnh game ghép hình đứng đầu trên Poki/CrazyGames trước khi lên kệ. Chưa làm.

## 5. Kỹ thuật và kiểm thử

- Thư mục `public/g/glass-story/` (`core.js` bản lưu và điểm, `scenes.js` hình, `text.js` lời kể, `game.js` màn hình), id `g9k-glass-story`. Đường dẫn không chứa chữ tôn giáo (skill `game9k-english-urls`).
- Kéo thả, hoặc chạm mảnh rồi chạm chỗ của nó. Không dùng canvas nên không có clip.
- `G9K.roundStart` khi mở một ô, `G9K.roundEnd(điểm, { stats: { time, placed } })` khi ghép xong, `G9K.roundEnd()` khi bỏ dở.
- Migration `20270313090000_own_game_glass_story` (một dòng `GameCuration`). Đã chạy lại toàn bộ migration và 130 test SQL trên Postgres tạm: đạt. **Chưa đẩy lên Supabase.**
- `tests/player/glass-story.test.ts`: chín ô, mã mảnh, lời kể không chương câu, điểm chỉ từ việc ghép, bản lưu được kiểm trước khi dùng.
- Chromium giả lập 390×844, 360×640 và 900×600: ghép trọn chín ô bằng cả kéo thả lẫn chạm, thả sai không được nhận, không lỗi, không cuộn. Đo: 29 kB, 60 khung hình/giây.
- **Chưa thử:** iPhone và Android thật, Safari; chưa so cạnh game ghép hình đứng đầu Poki/CrazyGames (cổng 2).
- Tên game 12 ngôn ngữ do AI dịch, chưa có người bản ngữ đọc. Trong game chỉ có tiếng Việt và tiếng Anh.
- Sự kiện Mùa Phục Sinh (28/3/2027; chủ dự án đổi tên từ "Mùa Hồi Sinh" ngày 2/1/2027) chưa có trong mã; khi làm trang sự kiện đó thì gắn game này vào.

## 6. Còn mở

1. **Kiểm định lời kể.** Chín đoạn do AI soạn. Chủ dự án, 2/1/2027: Tiến sĩ sẽ kiểm định sau. Tới lúc đó lời kể trên trang là bản chưa kiểm.
2. **Luật tín ngưỡng, tôn giáo.** Chưa có ý kiến luật sư (Nghị định 95/2023/NĐ-CP; báo chí cho biết Luật Tín ngưỡng, tôn giáo sửa đổi có quy định về hoạt động tôn giáo trên không gian mạng). Người soạn không phải luật sư và chưa đọc văn bản luật. Chủ dự án quyết đưa game lên trang ngày 2/1/2027.
3. Trang sự kiện Mùa Phục Sinh chưa có; game chưa gắn vào sự kiện nào.
