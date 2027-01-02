import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-glass-story',
    topic: 'puzzle',
    date: '2027-01-02T13:00',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/glass-story/2-playing-1440x900.webp',
            crop: [420, 55, 720],
            vi: 'Đang ghép ô “1 · Bê-lem”: khay bên phải hiện bốn mảnh, chỗ còn trống trên ô cửa hiện viền đứt nét, game báo “Còn 9 mảnh”.',
            en: 'Setting window “1 · Bethlehem”: the tray on the right shows four pieces, empty places keep dashed outlines, and the game says “9 pieces left”.',
        },
        {
            from: 'docs/nghiep-vu/anh/glass-story/3-done-1440x900.webp',
            crop: [480, 60, 720],
            vi: 'Ghép xong ô đầu: cửa kính sáng lên, đoạn kể hiện dưới dòng “Theo sách Tin Mừng”, có “Điểm: 1.986 · 0:07” và nút “Ô kính tiếp theo”.',
            en: 'First window finished: the glass lights up, the telling appears under “As the Gospels tell”, with “Score: 1,986 · 0:07” and a “Next window” button.',
        },
        {
            from: 'docs/nghiep-vu/anh/glass-story/1-home-1440x900.webp',
            crop: [230, 40, 720],
            vi: 'Trang đầu xếp chín ô cửa kính thành hàng ngang: ô đầu tiên sẵn sàng để ghép, các ô sau khóa tới khi ghép xong ô trước.',
            en: 'The home screen lines the nine glass windows up in a row: the first is ready to set, the later ones stay locked until the window before them is finished.',
        },
    ],
    vi: {
        title: '9 Ô Kính Nhiệm Màu: ghép chín cửa kính từ lúc chào đời đến mộ trống',
        dek: 'Ghép chín ô cửa kính màu bị tháo thành nhiều mảnh, rồi đọc một đoạn kể ngắn sau mỗi ô. Kéo thả hoặc chạm để đặt mảnh, sai chỗ mảnh tự quay về khay.',
        story: [
            'Chip đứng trước chín ô cửa kính màu tối om, bên trong còn trống nhiều chỗ. Vậy mà chỉ cần ghép đúng từng mảnh, cả câu chuyện hiện ra sáng rực như được nắng rọi qua.',
            'Chín ô cửa kể lại cuộc đời Đức Giêsu bằng hình kính màu, từ Bê-lem tới ngôi mộ trống: hài nhi trong máng cỏ, những nhà chiêm tinh lần theo ngôi sao, những người chài bỏ lưới đi theo, và buổi sáng tảng đá đã lăn ra.',
            'Ghép xong một ô, ánh sáng rọi qua kính và hiện đoạn kể ngắn phía trên ghi “Theo sách Tin Mừng”. Không câu hỏi đố, không chấm đúng sai chuyện kể — điểm chỉ tính từ việc ghép kính. Ai cũng chơi được.',
        ],
        steps: [
            'Ở trang đầu, chín ô cửa kính xếp hàng ngang dưới tên game. Ô đầu tiên đã sẵn sàng (đánh số 1), các ô sau bị khóa cho tới khi bạn ghép xong ô trước. Bấm “Bắt đầu” — những lần sau nút này thành “Ghép ô kính số …” theo ô chưa xong, hoặc “Ghép tiếp” nếu đang ghép dở một ô.',
            'Mở một ô ra, trên đầu hiện tên cảnh, ví dụ “1 · Bê-lem”, và đồng hồ đếm thời gian chạy ở góc trên. Khay mảnh kính hiện bốn mảnh một lúc; cả ô đầu có 17 mảnh nên ghép xong một mảnh, khay lại đầy thêm một mảnh mới.',
            'Kéo một mảnh tới đúng chỗ của nó trong khung chì rồi thả ra, hoặc chạm mảnh để chọn rồi chạm vào chỗ của mảnh trên ô cửa. Đúng thì mảnh khớp vào và sáng lên; sai thì mảnh trở về khay, chạm sai chỗ game nhắc “Chưa đúng chỗ, thử chỗ khác nhé” — không trừ điểm, không mất lượt.',
            'Nhìn hình mờ nét đứt trong các chỗ trống và màu của mảnh trong khay để ghép cặp: mảnh trời xanh đặt cạnh ngôi sao, mảnh máng cỏ đặt cạnh hai người đứng như ở ô Bê-lem chẳng hạn. Tip đầu mỗi ô là “Kéo từng mảnh kính vào đúng chỗ”, và sau mỗi mảnh đúng game báo còn bao nhiêu mảnh.',
            'Để yên không chạm vào mảnh nào trong 20 giây, một chỗ trống sẽ sáng viền nhấp nháy và mảnh tương ứng trong khay rung nhẹ, kèm lời gợi ý “Gợi ý: xem chỗ đang sáng viền trên ô cửa”. Đây là cách game gợi ý — trong game không có nhân vật nào khác hiện ra chỉ giúp.',
            'Ghép mảnh cuối cùng, cả ô sáng lên và đoạn kể ngắn hiện ra dưới dòng “Theo sách Tin Mừng”, kèm điểm, thời gian và nút “Ô kính tiếp theo” (ô cuối là “Xem cả chín ô kính”). Bấm nút “‹” ở góc trên để quay về danh sách chín ô bất cứ lúc nào; ô đang ghép dở tự được lưu để chơi tiếp.',
        ],
        tips: [
            'Khay chỉ hiện bốn mảnh: chưa thấy mảnh cần tìm thì mảnh đó chưa tới lượt lên khay. Cứ ghép bốn mảnh đang có trước, ghép đúng một mảnh khay sẽ đầy thêm một mảnh mới từ đống còn lại.',
            'Ghép theo mảng màu lớn trước rồi tới chi tiết nhỏ: trời, cỏ, áo người. Các ô có từ 15 tới 20 mảnh; ô “Hồ Ga-li-lê” nhiều nhất với 20 mảnh.',
            'Đặt sai không mất gì: kéo nhầm mảnh tự quay về khay, chạm nhầm chỉ được nhắc thử chỗ khác. Sai bao nhiêu lần cũng không trừ điểm nên cứ thử thoải mái khi chưa chắc chỗ.',
            'Điểm mỗi ô là 100 cho mỗi mảnh cộng tối đa 300 điểm ghép nhanh, giảm 2 điểm mỗi giây — ô đầu 17 mảnh làm trong 1 phút được 1.880 điểm, chậm hơn nữa vẫn giữ trọn 100 điểm mỗi mảnh. Ô đã mở chơi lại được để tập ghép nhanh hơn.',
            'Đọc đoạn kể ngắn dưới dòng “Theo sách Tin Mừng” sau mỗi ô ghép xong. Mỗi cảnh chỉ một-hai câu bằng lời thường, không trích nguyên văn và không ghi chương câu — vừa ghép hình vừa nghe chuyện.',
        ],
        facts: [
            'Chín ô kính lần lượt là Bê-lem, Theo ngôi sao, Na-da-rét, Sông Gio-đan, Hồ Ga-li-lê, Năm chiếc bánh, hai con cá, Vào Giê-ru-sa-lem, Bữa tối cuối cùng, và Đồi Sọ và mộ trống.',
            'Trong hình, nhân vật không vẽ mặt; cảnh cuối thập giá chỉ là bóng xa trên đồi, không có máu hay cảnh đau đớn. Ô cuối chia một bên là chiều trên đồi, một bên là bình minh trước ngôi mộ với tảng đá đã lăn ra.',
            'Cảnh “Theo ngôi sao”: hình vẽ ba người cưỡi lạc đà theo truyền thống quen thuộc, còn đoạn kể chỉ nói “những nhà chiêm tinh” như sách kể.',
            'Đoạn kể ghi “Theo sách Tin Mừng” là lời kể lại bằng lời thường của người soạn game cho từng cảnh, không trích nguyên văn; trong game cũng không có câu hỏi hay chấm điểm hiểu biết.',
        ],
        who: 'Hợp với các bạn thích ghép hình, ngắm kính màu, và cả gia đình muốn cùng ghép một câu chuyện quen thuộc từng ô một.',
        time: 'Mỗi ô khoảng vài phút tùy tốc độ tay, cả chín ô độ 20–30 phút. Game tự lưu ô đang ghép dở và điểm cao nhất từng ô trên máy.',
        dare: 'Ô đầu tiên có 17 mảnh. Bạn ghép xong trong 1 phút để ghi ít nhất 1.880 điểm không?',
        share: {
            question: 'Chín ô cửa kính màu ghép xong sẽ hiện ra cảnh gì',
            topic: 'ghép tranh kính màu và nghe kể chuyện',
            subject: 'Mỹ thuật',
        },
        note: 'Đoạn kể trong game là lời kể lại bằng lời thường, chờ người am hiểu kiểm định; điểm trong game chỉ tính từ việc ghép mảnh kính.',
    },
    en: {
        title: '9 Wondrous Glass Windows: set nine windows from birth to an empty tomb',
        dek: 'Set nine stained-glass windows cut into loose pieces, then read a short telling after each one. Drag or tap to place a piece; a wrong spot sends it back.',
        story: [
            'Chip stood before nine dark stained-glass windows with many empty spaces inside. Yet set each piece in its right place and the whole story lights up, as if sunlight were shining through it.',
            'The nine windows tell the life of Jesus in coloured glass, from Bethlehem to the empty tomb: a baby in a manger, wise men following a star, fishermen leaving their nets to follow, and a morning when the stone had rolled away.',
            'Finish a window and light shines through the glass while a short telling appears under “As the Gospels tell”. No quiz questions, no marking of the story — points come only from setting the glass. Everyone is welcome to play.',
        ],
        steps: [
            'On the home screen, nine glass windows sit in a row under the game title. The first window is ready (numbered 1); the later ones stay locked until you finish the window before them. Press “Start” — on later visits it becomes “Set window …” for the next unfinished one, or “Continue” if a window is half set.',
            'Open a window and its name shows at the top, such as “1 · Bethlehem”, with a timer counting up in the corner. The tray shows four pieces at a time; the first window has 17 pieces, so every piece you set brings a fresh one into the tray.',
            'Drag a piece to its place in the lead frame and let go, or tap the piece to pick it up and then tap its place in the window. A right piece clicks in and lights up; a wrong one returns to the tray, and a wrong tap only earns “Not there, try another spot” — no points lost, no turn lost.',
            'Match each tray piece to the dashed outline in the empty spaces and to its colours: a blue sky piece sits beside the star, a manger piece beside the two standing figures, as in the Bethlehem window. The tip at the start of each window reads “Drag each piece of glass into place”, and after every right piece the game says how many pieces are left.',
            'Leave the pieces untouched for 20 seconds and one empty place glows with a pulsing outline while its piece nudges in the tray, with the hint “Hint: look for the glowing outline in the window”. That glow is how the game helps — no character appears inside the game to help you.',
            'Set the last piece and the whole window lights up, with a short telling under “As the Gospels tell”, your score and time, and a “Next window” button (“See all nine windows” on the last one). Press the “‹” button in the top corner any time to return to the nine windows; a half-set window is saved so you can continue later.',
        ],
        tips: [
            'The tray shows only four pieces: if the piece you need is not there, it has not reached the tray yet. Set the four you have first; every right piece brings a fresh one up from the pile.',
            'Set the big colour areas first, then the small details: sky, grass, clothing. The windows have 15 to 20 pieces; “The Sea of Galilee” has the most, with 20.',
            'A wrong place costs nothing: a piece dragged to the wrong spot returns to the tray, and a wrong tap only prompts you to try elsewhere. No number of mistakes loses points, so guess freely when unsure.',
            'Each window scores 100 per piece plus up to 300 for speed, losing 2 points per second — the first window, 17 pieces in 1 minute, scores 1,880, and slower still keeps the full 100 per piece. Unlocked windows can be replayed to get quicker.',
            'Read the short telling under “As the Gospels tell” after each window. Each scene is only a sentence or two in plain words, with no verbatim quotation and no chapter and verse — set the picture and hear the story together.',
        ],
        facts: [
            'The nine windows in order are Bethlehem, Following the star, Nazareth, The River Jordan, The Sea of Galilee, Five loaves and two fish, Entering Jerusalem, The Last Supper, and Calvary and the empty tomb.',
            'In the pictures, the figures have no faces; in the last scene the crosses are only distant shadows on the hill, with no blood or suffering shown. The last window is split: evening on the hill on one side, dawn at the tomb with the stone rolled away on the other.',
            'In “Following the star”, the picture shows three camel riders, as tradition pictures them, while the telling only says “wise men”, as the Gospels tell it.',
            'The telling headed “As the Gospels tell” is retold in plain words by the game maker for each scene, with no verbatim quotation; the game also has no questions and never scores understanding.',
        ],
        who: 'Great for players who enjoy jigsaws and stained glass, and families who want to set a familiar story window by window together.',
        time: 'A few minutes per window depending on your hands, about 20–30 minutes for all nine. The game saves your half-set window and your best score per window on your device.',
        dare: 'The first window has 17 pieces. Can you finish it within 1 minute to score at least 1,880?',
        share: {
            question: 'What picture appears when the nine glass windows are finished',
            topic: 'stained-glass jigsaws and storytelling',
            subject: 'art',
        },
        note: 'The telling in the game is retold in plain words by the game maker and waits for a knowledgeable reader to check it; points in the game come only from setting glass pieces.',
    },
    cards: {
        zh: '拼合九扇被拆成碎片的彩色玻璃窗，每扇拼好后读一小段讲述。拖放或点按，错了碎片会回到托盘。',
        es: 'Monta nueve ventanas de cristal de colores y, al terminar cada una, lee una breve narración. Arrastra o toca; la pieza errónea vuelve.',
        hi: 'रंगीन काँच की नौ खिड़कियाँ जोड़ें, हर खिड़की के बाद छोटी कहानी पढ़ें। खींचें या छूकर रखें, गलत टुकड़ा वापस जाएगा।',
        ar: 'ركّب تسع نوافذ زجاج ملون مفككة إلى قطع، واقرأ رواية قصيرة بعد كل نافذة. اسحب أو انقر، والقطعة الخاطئة تعود إلى الصينية.',
        fr: 'Assemble neuf fenêtres de vitrail en pièces détachées, puis lis un court récit après chacune. Glisse ou touche, la mauvaise pièce revient.',
        pt: 'Monte nove janelas de vitral desmontadas em peças e leia uma breve narração após cada uma. Arraste ou toque; a peça errada volta.',
        ru: 'Соберите девять витражных окон из отдельных кусочков и читайте небольшой рассказ после каждого. Тяните или касайтесь — ошибка вернётся в лоток.',
        ja: 'バラバラになったステンドグラスの窓を9つ組み立て、各窓のあとに短い物語を読もう。ドラッグかタップで置き、間違えたら戻るよ。',
        ko: '조각으로 흩어진 스테인드글라스 창문 아홉 개를 맞추고, 창문마다 짧은 이야기를 읽어 보세요. 끌거나 눌러 놓으면 틀린 조각은 돌아갑니다.',
        it: 'Assembla nove finestre di vetro colorato in frammenti e leggi un breve racconto dopo ciascuna. Trascina o tocca; il pezzo sbagliato torna nel vassoio.',
    },
};

export default article;
