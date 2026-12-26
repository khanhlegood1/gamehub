import type { WikiQuestion } from '@/src/lib/wiki/types';

/**
 * "Chip đố bạn" (doc 118) questions for our own games, in the two languages a
 * page is written in. One source for the whole feature: the game's wiki page,
 * its news article, its play page and the 24/7 daily quiz (src/lib/quiz/daily.ts)
 * all read from here, so they ask the same questions. Nothing is graded or sent
 * (rule P8): a wrong answer is crossed out and the reader picks again.
 */
export interface GameQuiz {
    vi: WikiQuestion[];
    en: WikiQuestion[];
}

export const GAME_QUIZZES: Record<string, GameQuiz> = {
    'g9k-lat-the': {
        vi: [
            { ask: 'Trong Lật thẻ trí nhớ, làm gì để ghi điểm?', options: ['Lật hai tấm thẻ trùng nhau', 'Lật một tấm thẻ bất kỳ', 'Chơi tối đa ba bàn', 'Đặt hết thẻ lên'], answer: 0, why: 'Lật hai tấm thẻ trùng nhau mới ghi điểm; lật sai càng nhiều thì điểm càng thấp.' },
            { ask: 'Game này có mấy bàn chơi?', options: ['Một', 'Ba', 'Năm', 'Bảy'], answer: 1, why: 'Lật thẻ trí nhớ chơi trên ba bàn, từng bàn một.' },
            { ask: 'Điểm số phụ thuộc vào điều gì?', options: ['Số lần lật sai và tốc độ', 'Chỉ số lượng thẻ', 'Màu sắc thẻ', 'Thời gian nghỉ'], answer: 0, why: 'Lật sai ít và chơi nhanh thì điểm cao hơn.' },
        ],
        en: [
            { ask: 'In the memory-flip game, what makes you score?', options: ['Flipping two matching cards', 'Flipping any one card', 'Playing at most three boards', 'Putting all cards down'], answer: 0, why: 'Only flipping two matching cards scores; the more wrong flips, the lower the score.' },
            { ask: 'How many boards does this game have?', options: ['One', 'Three', 'Five', 'Seven'], answer: 1, why: 'The memory game is played across three boards, one after another.' },
            { ask: 'What does the score depend on?', options: ['Wrong flips and speed', 'Only the number of cards', 'The card colours', 'Rest time'], answer: 0, why: 'Fewer wrong flips and a faster run give a higher score.' },
        ],
    },
    'g9k-tinh-nham': {
        vi: [
            { ask: 'Trong Tính nhẩm 60 giây, bạn có bao nhiêu giây để làm tính?', options: ['30 giây', '60 giây', '90 giây', '120 giây'], answer: 1, why: 'Bạn có 60 giây để trả lời càng nhiều phép tính càng tốt.' },
            { ask: 'Khi trả lời sai, điều gì xảy ra?', options: ['Mất 3 giây', 'Mất 1 điểm', 'Trò chơi dừng ngay', 'Không ảnh hưởng'], answer: 0, why: 'Một đáp án sai mất 3 giây, còn một loạt đáp đúng nhân điểm.' },
            { ask: 'Game này có thể chơi mấy người?', options: ['Chỉ một', 'Hai người trên một máy', 'Tối đa bốn', 'Không giới hạn'], answer: 1, why: 'Có thể chơi hai người trên một thiết bị, mỗi người một mức độ.' },
        ],
        en: [
            { ask: 'In the 60-second mental math game, how many seconds do you have?', options: ['30 seconds', '60 seconds', '90 seconds', '120 seconds'], answer: 1, why: 'You have 60 seconds to answer as many sums as you can.' },
            { ask: 'What happens when you answer wrong?', options: ['You lose 3 seconds', 'You lose 1 point', 'The game stops', 'Nothing changes'], answer: 0, why: 'A wrong answer costs 3 seconds, while a run of right answers multiplies your points.' },
            { ask: 'How many people can play this game?', options: ['Only one', 'Two on one device', 'Up to four', 'Unlimited'], answer: 1, why: 'Two people can play on one device, each at their own level.' },
        ],
    },
    'g9k-2048': {
        vi: [
            { ask: 'Trong Ghép số 2048, hai ô số bằng nhau làm gì?', options: ['Ghép thành một ô lớn hơn', 'Biến mất', 'Đổi màu', 'Đứng yên'], answer: 0, why: 'Hai ô bằng nhau khi trượt vào sẽ ghép thành một ô có số gấp đôi.' },
            { ask: 'Bạn di chuyển các ô bằng cách nào?', options: ['Trượt (vuốt)', 'Nhấp vào ô', 'Kêu lên', 'Kéo dài ô'], answer: 0, why: 'Bạn vuốt để trượt các ô về bốn hướng, hai ô bằng nhau sẽ ghép lại.' },
            { ask: 'Mục tiêu của game là gì?', options: ['Tạo được ô 2048', 'Thu thập số 512', 'Phá vỡ bảng', 'Đạt thời gian cao'], answer: 0, why: 'Mục tiêu là ghép các số lên để tạo được ô 2048, và nghĩ trước vài bước để đi xa hơn.' },
        ],
        en: [
            { ask: 'In 2048, what do two equal tiles do?', options: ['Merge into one bigger tile', 'Disappear', 'Change colour', 'Stay still'], answer: 0, why: 'Two equal tiles slide together and merge into one tile with double the number.' },
            { ask: 'How do you move the tiles?', options: ['Swipe', 'Click a tile', 'Shout', 'Stretch a tile'], answer: 0, why: 'You swipe to slide the tiles in four directions; two equal ones merge.' },
            { ask: 'What is the goal of the game?', options: ['Reach the 2048 tile', 'Collect 512', 'Break the board', 'Set a high time'], answer: 0, why: 'The goal is to merge up to a 2048 tile, thinking a few moves ahead to go beyond it.' },
        ],
    },
    'g9k-cham-nhanh': {
        vi: [
            { ask: 'Trong Chạm nhanh, bạn phải chạm vào gì?', options: ['Vòng tròn xanh', 'Hình vuông đỏ', 'Bất kỳ đâu', 'Liên tục chạm'], answer: 0, why: 'Bạn chạm nhanh vào các vòng tròn xanh và tránh hình vuông đỏ.' },
            { ask: 'Mỗi lượt chơi kéo dài bao lâu?', options: ['15 giây', '30 giây', '45 giây', '60 giây'], answer: 2, why: 'Một lượt chơi kéo dài 45 giây.' },
            { ask: 'Điểm số phụ thuộc vào điều gì?', options: ['Tốc độ phản xạ', 'Số lần chạm sai', 'Màu nền', 'Thời gian chờ'], answer: 0, why: 'Phản xạ càng nhanh, điểm càng cao.' },
        ],
        en: [
            { ask: 'In the quick-tap game, what must you tap?', options: ['The green circles', 'The red squares', 'Anything', 'Continuously'], answer: 0, why: 'You tap the green circles fast and avoid the red squares.' },
            { ask: 'How long does a round last?', options: ['15 seconds', '30 seconds', '45 seconds', '60 seconds'], answer: 2, why: 'A round lasts 45 seconds.' },
            { ask: 'What does the score depend on?', options: ['Reaction speed', 'Wrong taps', 'The background colour', 'Wait time'], answer: 0, why: 'The quicker your reactions, the more points you get.' },
        ],
    },
    'g9k-xe-ui-tuyet': {
        vi: [
            { ask: 'Trong Xe ủi tuyết, bạn điều khiển gì?', options: ['Xe ủi tuyết trên hành tinh tuyết 3D', 'Tàu vũ trụ', 'Tàu ngầm', 'Máy bay'], answer: 0, why: 'Bạn lái xe ủi tuyết trên một hành tinh tuyết 3D để dọn tuyết.' },
            { ask: 'Mỗi lượt chơi kéo dài bao lâu?', options: ['1 phút', '3 phút', '5 phút', '10 phút'], answer: 1, why: 'Bạn có 3 phút để dọn càng nhiều tuyết càng tốt.' },
            { ask: 'Làm gì để đánh bại boss?', options: ['Ném bóng tuyết', 'Chạy trốn', 'Nghỉ ngơi', 'Thu thập vàng'], answer: 0, why: 'Bạn ném bóng tuyết để đánh bại boss và nâng cấp xe ủi.' },
        ],
        en: [
            { ask: 'In the snow-plow game, what do you drive?', options: ['A snowplow on a 3D snow planet', 'A spaceship', 'A submarine', 'A plane'], answer: 0, why: 'You drive a plow on a 3D snow planet to clear snow.' },
            { ask: 'How long does a round last?', options: ['1 minute', '3 minutes', '5 minutes', '10 minutes'], answer: 1, why: 'You have 3 minutes to clear as much snow as you can.' },
            { ask: 'What do you do to beat the boss?', options: ['Throw snowballs', 'Run away', 'Rest', 'Collect gold'], answer: 0, why: 'You throw snowballs to beat the boss and upgrade your plow.' },
        ],
    },
    'g9k-dau-phao-tuyet': {
        vi: [
            { ask: 'Trong Đấu pháo tuyết, hai nhân vật gì đấu nhau?', options: ['Hai người tuyết', 'Hai xe ủi', 'Hai gấu', 'Hai robot'], answer: 0, why: 'Hai người tuyết đấu nhau, ném bóng tuyết qua một ngọn đồi.' },
            { ask: 'Khi ném bóng tuyết, bạn phải xem xét những yếu tố nào?', options: ['Góc, lực và gió', 'Màu sắc, âm thanh', 'Tốc độ, nhiệt độ', 'Thời gian, ngày'], answer: 0, why: 'Bạn phải phán đoán góc, lực và gió để ném bóng tuyết cho chuẩn.' },
            { ask: 'Có bao nhiêu kiểu ném để chọn?', options: ['Ba', 'Sáu', 'Chín', 'Mười hai'], answer: 1, why: 'Có sáu kiểu ném, từ một đám tuyết nhỏ đến một quả bóng tuyết lăn lớn.' },
        ],
        en: [
            { ask: 'In the snow-cannon game, who fights each other?', options: ['Two snowmen', 'Two plows', 'Two bears', 'Two robots'], answer: 0, why: 'Two snowmen take turns throwing snowballs over a hill.' },
            { ask: 'When throwing a snowball, what must you judge?', options: ['Angle, power and wind', 'Colour and sound', 'Speed and temperature', 'Time and date'], answer: 0, why: 'You judge the angle, power and wind to throw the snowball well.' },
            { ask: 'How many throw types can you choose from?', options: ['Three', 'Six', 'Nine', 'Twelve'], answer: 1, why: 'There are six throws, from a puff of snowflakes to a rolling snowball.' },
        ],
    },
    'g9k-me-cung-giang-sinh': {
        vi: [
            { ask: 'Trong Mê cung Giáng Sinh, bạn dẫn ai đi qua mê cung?', options: ['Một chú cún bông', 'Một chú cún thực', 'Một chú penguin', 'Một mèo'], answer: 2, why: 'Bạn vuốt để dẫn một chú penguin đi qua mê cung tuyết.' },
            { ask: 'Trên đường đi, bạn cần làm gì?', options: ['Thu thập các chữ của một từ Giáng sinh', 'Né tránh tuyết', 'Đánh bại boss', 'Thu thập vàng'], answer: 0, why: 'Bạn thu thập các chữ của một từ Giáng sinh rồi đến cây thông.' },
            { ask: 'Game có bao nhiêu cấp độ?', options: ['Ba', 'Sáu', 'Chín', 'Mười hai'], answer: 1, why: 'Mê cung Giáng Sinh có 6 cấp độ, mỗi lượt là một mê cung mới.' },
        ],
        en: [
            { ask: 'In the Christmas maze, who do you guide through it?', options: ['A plush dog', 'A real dog', 'A penguin', 'A cat'], answer: 2, why: 'You swipe to guide a penguin through a snowy maze.' },
            { ask: 'On the way, what must you do?', options: ['Collect the letters of a Christmas word', 'Avoid snow', 'Beat a boss', 'Collect gold'], answer: 0, why: 'You collect the letters of a Christmas word, then reach the tree.' },
            { ask: 'How many levels does the game have?', options: ['Three', 'Six', 'Nine', 'Twelve'], answer: 1, why: 'The Christmas maze has 6 levels, with a new maze every round.' },
        ],
    },
    'g9k-xay-thap': {
        vi: [
            { ask: 'Trong Xây tháp, bạn điều khiển cái gì để xếp các tầng?', options: ['Cẩu swinging', 'Tàu bay', 'Xe xúc', 'Robot'], answer: 0, why: 'Bạn tính thời điểm để cẩu swinging thả từng tầng tháp xuống thẳng.' },
            { ask: 'Khi tầng thả chính xác, điều gì xảy ra?', options: ['Có bonus điểm', 'Tầng bị hư', 'Tháp ngã', 'Game dừng'], answer: 0, why: 'Tầng thả thẳng hoàn hảo được bonus điểm.' },
            { ask: 'Điều gì kết thúc lượt chơi?', options: ['Ba lần thả sai khỏi tháp', 'Thu thập đủ vàng', 'Hết thời gian', 'Đạt 20 tầng'], answer: 0, why: 'Ba lần thả lệch khỏi tháp sẽ kết thúc lượt; điểm là số tầng xếp được.' },
        ],
        en: [
            { ask: 'In the tower-building game, what do you control to stack floors?', options: ['A swinging crane', 'A spaceship', 'A digger', 'A robot'], answer: 0, why: 'You time the swinging crane to drop each tower floor straight.' },
            { ask: 'What happens when a floor lands perfectly?', options: ['You earn a bonus', 'The floor breaks', 'The tower falls', 'The game stops'], answer: 0, why: 'A perfect fit earns a bonus point.' },
            { ask: 'What ends the round?', options: ['Three drops off the tower', 'Collecting enough gold', 'Running out of time', 'Reaching 20 floors'], answer: 0, why: 'Three drops off the tower end the round; your score is the number of floors.' },
        ],
    },
    'g9k-ban-sao': {
        vi: [
            { ask: 'Trong Bắn sao trong vòng tròn, bạn điều khiển gì?', options: ['Tàu vũ trụ', 'Tàu ngầm', 'Máy bay tuyến', 'Xe đua'], answer: 0, why: 'Bạn lái một tàu vũ trụ, bắn các ngôi sao và hình tròn từ mọi phía.' },
            { ask: 'Thu thập vật phẩm giúp gì?', options: ['Giúp bạn mạnh hơn theo cấp', 'Tăng số mạng', 'Đi nhanh hơn', 'Ẩn hình'], answer: 0, why: 'Vật phẩm giúp tàu mạnh hơn qua từng cấp.' },
            { ask: 'Kẻ thù xuất hiện từ đâu?', options: ['Mọi phía', 'Chỉ từ trên', 'Chỉ từ trái', 'Từ dưới lên'], answer: 0, why: 'Các ngôi sao và hình tròn bay đến từ mọi phía quanh tàu.' },
        ],
        en: [
            { ask: 'In the circle star-shooter, what do you control?', options: ['A spaceship', 'A submarine', 'A plane', 'A racer'], answer: 0, why: 'You fly a spaceship, shooting down stars and round shapes from every side.' },
            { ask: 'What do collected items do?', options: ['Make you stronger level by level', 'Add lives', 'Speed you up', 'Hide you'], answer: 0, why: 'Items make the ship stronger level by level.' },
            { ask: 'Where do the enemies come from?', options: ['Every side', 'Only from above', 'Only from the left', 'From below'], answer: 0, why: 'Stars and round shapes come from every side around the ship.' },
        ],
    },
    'g9k-sudoku': {
        vi: [
            { ask: 'Trong Sudoku, bạn điền số nào vào mỗi ô?', options: ['1 đến 9', '1 đến 5', '0 đến 9', '1 đến 10'], answer: 0, why: 'Bạn điền các số từ 1 đến 9 vào bảng.' },
            { ask: 'Số phải thỏa mãn điều kiện gì?', options: ['Mỗi hàng, từng cột và mỗi ô 3×3 đều đủ cả chín số', 'Chỉ mỗi hàng đủ chín số', 'Chỉ mỗi cột đủ chín số', 'Chỉ mỗi ô 3×3 đủ chín số'], answer: 0, why: 'Mỗi hàng, từng cột và mỗi ô 3×3 đều phải có đủ cả chín số 1–9.' },
            { ask: 'Game có bao nhiêu mức độ?', options: ['Hai', 'Bốn', 'Sáu', 'Tám'], answer: 1, why: 'Sudoku có bốn mức độ, từ Dễ đến Rất khó.' },
        ],
        en: [
            { ask: 'In Sudoku, which numbers do you fill into each cell?', options: ['1 to 9', '1 to 5', '0 to 9', '1 to 10'], answer: 0, why: 'You fill the numbers 1 to 9 into the grid.' },
            { ask: 'What must the numbers satisfy?', options: ['Every row, column and 3×3 box holds all nine', 'Only rows hold nine', 'Only columns hold nine', 'Only boxes hold nine'], answer: 0, why: 'Every row, every column and every 3×3 box must hold all nine numbers.' },
            { ask: 'How many levels does the game have?', options: ['Two', 'Four', 'Six', 'Eight'], answer: 1, why: 'Sudoku has four levels, from Easy to Very hard.' },
        ],
    },
    'g9k-o-an-quan': {
        vi: [
            { ask: 'Ô ăn quan là game của nước nào?', options: ['Việt Nam', 'Trung Quốc', 'Ấn Độ', 'Nhật Bản'], answer: 0, why: 'Ô ăn quan là một trò chơi dân gian của Việt Nam.' },
            { ask: 'Mỗi ô mandarin (ô quan) trị giá bao nhiêu điểm?', options: ['5 điểm', '10 điểm', '15 điểm', '20 điểm'], answer: 1, why: 'Mỗi ô mandarin trị giá 10 điểm.' },
            { ask: 'Trong game, bạn làm gì với các viên đá?', options: ['Rải viên đá quanh bàn và bắt đối phương', 'Ném viên đá', 'Xếp viên đá thành hàng', 'Giấu viên đá'], answer: 0, why: 'Bạn rải viên đá quanh các ô nhỏ và bắt nhiều viên của đối phương càng tốt.' },
        ],
        en: [
            { ask: 'Ô ăn quan is a game from which country?', options: ['Viet Nam', 'China', 'India', 'Japan'], answer: 0, why: 'Ô ăn quan is a Vietnamese folk game.' },
            { ask: 'How many points is each mandarin square worth?', options: ['5 points', '10 points', '15 points', '20 points'], answer: 1, why: 'Each mandarin square is worth 10 points.' },
            { ask: 'In the game, what do you do with the stones?', options: ['Sow stones around the board and capture', 'Throw the stones', 'Line the stones up', 'Hide the stones'], answer: 0, why: "You sow stones around the small squares and capture as many of the opponent's as you can." },
        ],
    },
    'g9k-co-caro': {
        vi: [
            { ask: 'Trong Cờ caro, bạn phải xếp mấy viên cùng màu thành hàng?', options: ['4 viên', '5 viên', '6 viên', '7 viên'], answer: 1, why: 'Bạn xếp 5 viên cùng màu thành hàng ngang, dọc hoặc chéo trước đối thủ.' },
            { ask: 'Hàng thắng có thể theo những hướng nào?', options: ['Ngang, dọc hoặc chéo', 'Chỉ ngang', 'Chỉ dọc', 'Chỉ chéo'], answer: 0, why: 'Hàng 5 viên thắng dù là ngang, dọc hoặc chéo.' },
            { ask: 'Điểm số phụ thuộc vào điều gì?', options: ['Số nước đi ít để thắng máy', 'Số viên đã xếp', 'Thời gian chơi', 'Màu viên'], answer: 0, why: 'Cần ít nước đi hơn để thắng máy thì điểm cao hơn.' },
        ],
        en: [
            { ask: 'In Gomoku (cờ caro), how many stones in a row do you need?', options: ['4 stones', '5 stones', '6 stones', '7 stones'], answer: 1, why: 'You line up 5 stones in a row across, down or diagonal before your opponent.' },
            { ask: 'Which directions can a winning row go?', options: ['Across, down or diagonal', 'Only across', 'Only down', 'Only diagonal'], answer: 0, why: 'A row of 5 wins whether across, down or diagonal.' },
            { ask: 'What does the score depend on?', options: ['Fewer moves to beat the computer', 'The number of stones placed', 'Play time', 'Stone colour'], answer: 0, why: 'The fewer moves you need to beat the computer, the higher your score.' },
        ],
    },
    'g9k-co-vua-3d': {
        vi: [
            { ask: 'Trong Cờ vua 3D, các quân cờ làm bằng gì?', options: ['Đá', 'Thạch cao', 'Gỗ nhựa', 'Thủy tinh'], answer: 0, why: 'Các quân cờ làm bằng đá, dưới bầu trời đầy sao.' },
            { ask: 'Làm sao để xoay bàn cờ?', options: ['Kéo (drag)', 'Nhấp hai lần', 'Kêu lên', 'Nhấn nút'], answer: 0, why: 'Bạn kéo để xoay bàn cờ 3D.' },
            { ask: 'Khi bắt được quân đối phương, điều gì xảy ra?', options: ['Quân bị vỡ thành mảnh', 'Quân biến mất', 'Bàn sáng lên', 'Game dừng'], answer: 0, why: 'Quân bị bắt vỡ thành các mảnh vụn.' },
        ],
        en: [
            { ask: 'In 3D chess, what are the pieces made of?', options: ['Stone', 'Plaster', 'Plastic', 'Glass'], answer: 0, why: 'The pieces are stone, under a starry sky.' },
            { ask: 'How do you turn the board?', options: ['Drag', 'Double-click', 'Shout', 'Press a button'], answer: 0, why: 'You drag to turn the 3D board.' },
            { ask: 'When you capture an opponent piece, what happens?', options: ['The piece breaks into shards', 'The piece vanishes', 'The board lights up', 'The game stops'], answer: 0, why: 'A captured piece breaks into shards.' },
        ],
    },
    'g9k-co-vua-thang-dau': {
        vi: [
            { ask: 'Trong Cờ vua Thang Đấu, bạn leo qua mấy đối thủ?', options: ['5 đối thủ', '8 đối thủ', '10 đối thủ', '12 đối thủ'], answer: 1, why: 'Bạn leo qua 8 đối thủ cờ vua, từ Bé Su đến Ông Đức.' },
            { ask: 'Đối thủ đầu tiên có chỉ số Elo bao nhiêu?', options: ['600', '800', '1000', '1200'], answer: 0, why: 'Đối thủ đầu tiên là Bé Su ở 600 Elo.' },
            { ask: 'Làm gì để mở khóa đối thủ tiếp theo?', options: ['Thắng đối thủ hiện tại', 'Thua một ván', 'Chơi hòa', 'Bỏ cuộc'], answer: 0, why: 'Bạn phải thắng đối thủ hiện tại để mở khóa đối thủ tiếp theo.' },
        ],
        en: [
            { ask: 'In the chess ladder, how many opponents do you climb?', options: ['5 opponents', '8 opponents', '10 opponents', '12 opponents'], answer: 1, why: 'You climb 8 chess opponents, from Bé Su to Ông Đức.' },
            { ask: "What is the first opponent's Elo rating?", options: ['600', '800', '1000', '1200'], answer: 0, why: 'The first opponent is Bé Su at 600 Elo.' },
            { ask: 'What unlocks the next opponent?', options: ['Beating the current one', 'Losing a game', 'Drawing', 'Quitting'], answer: 0, why: 'You must beat the current opponent to unlock the next one.' },
        ],
    },
    'g9k-xep-bi': {
        vi: [
            { ask: 'Trong Xếp 5 bi cùng màu, bạn phải xếp mấy viên cùng màu?', options: ['4 viên', '5 viên', '6 viên', '7 viên'], answer: 1, why: 'Bạn xếp 5 viên cùng màu thành hàng để xóa chúng.' },
            { ask: 'Khi một nước đi không xóa được bi nào, điều gì xảy ra?', options: ['Thêm 3 viên bi mới', 'Bi giảm đi', 'Game dừng', 'Thay màu bi'], answer: 0, why: 'Một nước đi không xóa được bi nào sẽ mang thêm 3 viên bi mới.' },
            { ask: 'Điều gì kết thúc lượt chơi?', options: ['Bảng đầy bi', 'Hết bi', 'Thu thập đủ màu', 'Đạt điểm tối đa'], answer: 0, why: 'Khi bảng đầy bi thì lượt chơi kết thúc.' },
        ],
        en: [
            { ask: 'In the line-up game, how many same-colour balls do you line up?', options: ['4 balls', '5 balls', '6 balls', '7 balls'], answer: 1, why: 'You line up 5 same-colour balls in a row to clear them.' },
            { ask: 'When a move clears nothing, what happens?', options: ['3 new balls appear', 'Balls decrease', 'The game stops', 'Balls change colour'], answer: 0, why: 'A move that clears nothing brings 3 new balls.' },
            { ask: 'What ends the round?', options: ['A full board', 'No balls left', 'Collecting all colours', 'Reaching max score'], answer: 0, why: 'A full board ends the round.' },
        ],
    },
    'g9k-ran-san-moi': {
        vi: [
            { ask: 'Trong Rắn săn mồi, rắn dài ra bằng cách gì?', options: ['Ăn mồi', 'Uống nước', 'Nghỉ ngơi', 'Chạy nhanh'], answer: 0, why: 'Rắn dài ra khi ăn mồi.' },
            { ask: 'Rắn có những hạn chế gì?', options: ['Không được chạm tường hoặc cắn mình', 'Không được đổi hướng', 'Không được nghỉ', 'Không được lớn'], answer: 0, why: 'Rắn không được chạm tường hoặc cắn vào chính mình.' },
            { ask: 'Khi rắn càng dài thì sao?', options: ['Rắn đi nhanh hơn', 'Rắn đi chậm hơn', 'Rắn biến mất', 'Rắn đổi màu'], answer: 0, why: 'Rắn càng dài thì đi càng nhanh; điểm là độ dài của rắn.' },
        ],
        en: [
            { ask: 'In the snake game, how does the snake grow?', options: ['By eating prey', 'By drinking water', 'By resting', 'By running fast'], answer: 0, why: 'The snake grows longer when it eats prey.' },
            { ask: 'What must the snake avoid?', options: ['Hitting a wall or biting itself', 'Changing direction', 'Resting', 'Growing'], answer: 0, why: 'The snake must not hit a wall or bite itself.' },
            { ask: 'What happens as the snake gets longer?', options: ['It moves faster', 'It moves slower', 'It vanishes', 'It changes colour'], answer: 0, why: 'The longer the snake, the faster it goes; your score is its length.' },
        ],
    },
    'g9k-do-min': {
        vi: [
            { ask: 'Trong Dò mìn, số trên một ô cho biết gì?', options: ['Số mìn xung quanh ô', 'Số ô còn lại', 'Số điểm', 'Số mìn tổng'], answer: 0, why: 'Số trên ô cho biết có bao nhiêu mìn xung quanh ô đó.' },
            { ask: 'Làm sao để cắm cờ mìn?', options: ['Nhấn và giữ', 'Nhấp nhanh', 'Kéo', 'Kích hoạt'], answer: 0, why: 'Bạn nhấn và giữ để cắm cờ lên một ô.' },
            { ask: 'Mục tiêu của game là gì?', options: ['Mở hết các ô không có mìn', 'Tìm tất cả mìn', 'Chôn cờ', 'Đạt điểm cao'], answer: 0, why: 'Mục tiêu là mở hết các ô không có mìn.' },
        ],
        en: [
            { ask: 'In Minesweeper, what does a number on a cell tell you?', options: ['How many mines are around it', 'Cells left', 'Points', 'Total mines'], answer: 0, why: 'The number tells how many mines surround that cell.' },
            { ask: 'How do you plant a flag on a mine?', options: ['Press and hold', 'Quick click', 'Drag', 'Activate'], answer: 0, why: 'You press and hold to plant a flag on a cell.' },
            { ask: 'What is the goal of the game?', options: ['Open every square without a mine', 'Find all mines', 'Bury flags', 'Reach a high score'], answer: 0, why: 'The goal is to open every square that has no mine.' },
        ],
    },
    'g9k-noi-so': {
        vi: [
            { ask: 'Trong Nối số 1→25, bạn phải chạm theo thứ tự nào?', options: ['1 đến 25', '25 đến 1', 'Ngẫu nhiên', '1 đến 10'], answer: 0, why: 'Bạn chạm các số từ 1 đến 25 theo đúng thứ tự.' },
            { ask: 'Khi chạm sai, điều gì xảy ra?', options: ['Thêm 2 giây', 'Mất 1 điểm', 'Game dừng', 'Bỏ số'], answer: 0, why: 'Một lần chạm sai thêm 2 giây.' },
            { ask: 'Game này giúp rèn luyện gì?', options: ['Sắc mắt và sự tập trung', 'Tốc độ đánh máy', 'Kỹ năng vẽ', 'Trí nhớ dài hạn'], answer: 0, why: 'Game giúp rèn sắc mắt và sự tập trung.' },
        ],
        en: [
            { ask: 'In the number-connect game, what order must you tap?', options: ['1 to 25', '25 to 1', 'Random', '1 to 10'], answer: 0, why: 'You tap the numbers from 1 to 25 in order.' },
            { ask: 'What happens when you tap wrong?', options: ['2 seconds are added', 'You lose a point', 'The game stops', 'You skip the number'], answer: 0, why: 'A wrong tap adds 2 seconds.' },
            { ask: 'What does this game train?', options: ['Sharp eyes and focus', 'Typing speed', 'Drawing skill', 'Long-term memory'], answer: 0, why: 'The game trains sharp eyes and focus.' },
        ],
    },
    'g9k-gap-chuoi': {
        vi: [
            { ask: 'Trong Gấp chuỗi, bạn làm gì với chuỗi hạt?', options: ['Kéo và xoay chuỗi trên bảng', 'Ném chuỗi', 'Cắt chuỗi', 'Màu chuỗi'], answer: 0, why: 'Bạn kéo và xoay một chuỗi hạt trên bảng để xếp chúng lại.' },
            { ask: 'Bạn cần xếp những hạt nào vào bên trong?', options: ['Hạt màu cam, kỵ nước', 'Hạt màu xanh', 'Hạt vàng', 'Hạt trắng'], answer: 0, why: 'Bạn xếp các hạt màu cam, kỵ nước vào trong sao cho chúng chạm nhau.' },
            { ask: 'Game có bao nhiêu cấp độ?', options: ['5', '11', '15', '20'], answer: 1, why: 'Gấp chuỗi có 11 cấp độ, từ 8 hạt đến các chuỗi chuẩn nhà khoa học dùng.' },
        ],
        en: [
            { ask: 'In the chain-fold game, what do you do with the bead chain?', options: ['Drag and turn it on a grid', 'Throw it', 'Cut it', 'Colour it'], answer: 0, why: 'You drag and turn a bead chain on a grid to rearrange it.' },
            { ask: 'Which beads must you tuck inside?', options: ['The orange, water-shy beads', 'The blue beads', 'The yellow beads', 'The white beads'], answer: 0, why: 'You tuck the orange, water-shy beads inside so they touch each other.' },
            { ask: 'How many levels does the game have?', options: ['5', '11', '15', '20'], answer: 1, why: 'The chain game has 11 levels, from 8 beads to the standard chains scientists use.' },
        ],
    },
    'g9k-chip-courier': {
        vi: [
            { ask: 'Trong Chip Giao Hàng, bạn lái Chip qua đâu?', options: ['Một thị trấn kênh 3D', 'Thành phố đêm', 'Rừng sâu', 'Sa mạc'], answer: 0, why: 'Bạn lái Chip qua một thị trấn kênh 3D để giao hàng.' },
            { ask: 'Bạn cần giao gói hàng theo cách nào?', options: ['Theo đúng thứ tự trước khi hết giờ', 'Ngẫu nhiên', 'Cùng lúc', 'Bỏ gói'], answer: 0, why: 'Bạn giao các gói hàng theo đúng thứ tự trước khi hết giờ.' },
            { ask: 'Làm gì để nhân đôi điểm?', options: ['Đánh trúng hồng tâm', 'Chạm vào người', 'Né tránh', 'Nghỉ'], answer: 0, why: 'Đánh trúng hồng tâm sẽ nhân đôi điểm của bạn.' },
        ],
        en: [
            { ask: 'In the courier game, where does Chip drive through?', options: ['A 3D canal town', 'A night city', 'A deep forest', 'A desert'], answer: 0, why: 'You drive Chip through a 3D canal town to deliver parcels.' },
            { ask: 'How must you deliver the parcels?', options: ['In the right order before time runs out', 'At random', 'All at once', 'Skipping parcels'], answer: 0, why: 'You deliver the parcels in the right order before time runs out.' },
            { ask: 'What doubles your points?', options: ['Hitting the bullseye', 'Touching people', 'Avoiding', 'Resting'], answer: 0, why: 'Hitting the bullseye doubles your points.' },
        ],
    },
    'g9k-chip-taxi-puzzle': {
        vi: [
            { ask: 'Trong Chip Taxi Xếp Xe, bạn làm gì với các xe?', options: ['Trượt các xe trong bãi 6×6 để mở đường', 'Ném xe', 'Mài xe', 'Mua xe'], answer: 0, why: 'Bạn trượt các xe trong bãi đỗ 6×6 để mở đường ra cho taxi của Chip.' },
            { ask: 'Game có bao nhiêu cấp độ?', options: ['20', '40', '60', '80'], answer: 1, why: 'Game có 40 cấp độ, từ dễ đến rất khó.' },
            { ask: 'Điểm (sao) phụ thuộc vào điều gì?', options: ['Số nước đi ít dùng', 'Số xe có', 'Thời gian', 'Màu xe'], answer: 0, why: 'Bạn dùng càng ít nước đi thì được càng nhiều sao.' },
        ],
        en: [
            { ask: 'In the taxi parking puzzle, what do you do with the cars?', options: ['Slide the cars in a 6×6 lot to clear the way', 'Throw the cars', 'Polish the cars', 'Buy the cars'], answer: 0, why: "You slide the cars in a 6×6 car park to clear the way out for Chip's taxi." },
            { ask: 'How many levels does the game have?', options: ['20', '40', '60', '80'], answer: 1, why: 'The game has 40 levels, from easy to very hard.' },
            { ask: 'What do the stars depend on?', options: ['The fewer moves you use', 'The number of cars', 'Time', 'Car colour'], answer: 0, why: 'The fewer moves you use, the more stars you get.' },
        ],
    },
    'g9k-forest-reveal': {
        vi: [
            { ask: 'Trong Chip Tô Rừng, bạn tô các khu vực bằng gì?', options: ['Các chấm', 'Màu nước', 'Bút chì', 'Dán'], answer: 0, why: 'Bạn nhấp hoặc kéo để tô mỗi khu vực bằng một chấm, để lại các khu khác trắng.' },
            { ask: 'Khi tô xong, điều gì xuất hiện?', options: ['Một con vật giữa lá, sóng và núi', 'Một câu đố', 'Một cốt truyện', 'Một bản đồ'], answer: 0, why: 'Khi tô xong, một con vật xuất hiện giữa lá, sóng và núi.' },
            { ask: 'Sau khi tô, bạn còn cần tìm gì?', options: ['2 trái tim giấu trong tranh', 'Vàng', 'Chìa khóa', 'Quái vật'], answer: 0, why: 'Bạn cần tìm 2 trái tim giấu trong tranh.' },
        ],
        en: [
            { ask: 'In the forest colouring game, what do you colour the areas with?', options: ['Dots', 'Watercolour', 'Pencil', 'Stickers'], answer: 0, why: 'You tap or drag to colour each area with a dot, leaving the others white.' },
            { ask: 'When colouring is done, what appears?', options: ['An animal among leaves, waves and mountains', 'A puzzle', 'A story', 'A map'], answer: 0, why: 'When done, an animal appears among leaves, waves and mountains.' },
            { ask: 'After colouring, what else must you find?', options: ['2 hearts hidden in the picture', 'Gold', 'A key', 'A monster'], answer: 0, why: 'You must find 2 hearts hidden in the picture.' },
        ],
    },
    'g9k-grid-reveal': {
        vi: [
            { ask: 'Trong Chip Tranh Ô Số, bạn tô các ô theo chỉ dẫn gì?', options: ['Số clue của từng hàng và cột', 'Màu random', 'Chữ', 'Biểu đồ'], answer: 0, why: 'Bạn tô các ô theo số clue của từng hàng và từng cột để lộ ra hình con vật.' },
            { ask: 'Game có các kích thước bảng nào?', options: ['5×5 đến 15×15', '3×3 đến 9×9', '4×4 đến 12×12', '6×6 đến 18×18'], answer: 0, why: 'Game có 31 cấp độ từ 5×5 đến 15×15.' },
            { ask: 'Mỗi cấp độ có bao nhiêu nghiệm?', options: ['Đúng một nghiệm, tìm bằng logic', 'Nhiều nghiệm', 'Không nghiệm', 'Ngẫu nhiên'], answer: 0, why: 'Mỗi cấp độ chỉ có đúng một nghiệm, tìm bằng logic, không đoán.' },
        ],
        en: [
            { ask: 'In the grid-reveal game, what clues do you colour the cells by?', options: ['The number clues of each row and column', 'Random colours', 'Letters', 'Charts'], answer: 0, why: 'You colour cells by the number clues of each row and column to reveal an animal.' },
            { ask: 'What grid sizes does the game have?', options: ['5×5 to 15×15', '3×3 to 9×9', '4×4 to 12×12', '6×6 to 18×18'], answer: 0, why: 'The game has 31 levels from 5×5 to 15×15.' },
            { ask: 'How many solutions does each level have?', options: ['Exactly one, found by logic', 'Many solutions', 'No solution', 'Random'], answer: 0, why: 'Each level has exactly one solution, found by logic, never by guessing.' },
        ],
    },
    'g9k-pond-drop': {
        vi: [
            { ask: 'Trong Chip Soi Giọt Nước Màu, bạn nuôi gì trong một giọt nước?', options: ['Nhóm sinh vật nhỏ và một loại virus', 'Cá lớn', 'Rong rêu', 'Hạt'], answer: 0, why: 'Bạn nuôi chín nhóm sinh vật nhỏ thực tế và một loại virus trong một giọt nước.' },
            { ask: 'Bạn cần đảm bảo gì cho những loài săn mồi?', options: ['Có đủ mồi', 'Có đủ ánh sáng', 'Có đủ oxy', 'Có đủ không gian'], answer: 0, why: 'Bạn cần giữ đủ mồi cho những loài săn mồi.' },
            { ask: 'Cuối game, bạn làm gì với các nang?', options: ['Đưa nang đến một giọt nước mới', 'Tiêu diệt nang', 'Giấu nang', 'Nuôi nang thêm'], answer: 0, why: 'Bạn đưa các nang đến một giọt nước mới.' },
        ],
        en: [
            { ask: 'In the pond-drop game, what do you raise in a drop of water?', options: ['Groups of tiny creatures and one kind of virus', 'Big fish', 'Algae', 'Seeds'], answer: 0, why: 'You raise nine groups of real tiny creatures and one kind of virus in a drop of water.' },
            { ask: 'What must you keep enough of for the hunters?', options: ['Prey', 'Light', 'Oxygen', 'Space'], answer: 0, why: 'You must keep enough prey for the hunters.' },
            { ask: 'At the end, what do you do with the cysts?', options: ['Carry the cysts to a new drop', 'Destroy the cysts', 'Hide the cysts', 'Raise more cysts'], answer: 0, why: 'You carry the cysts to a new drop.' },
        ],
    },
    'g9k-animal-cell': {
        vi: [
            { ask: 'Trong Chip Cắt Lát Tế Bào, bạn mở cái gì ra?', options: ['Một tế bào động vật 3D', 'Một tế bào thực vật', 'Một virus', 'Một phân tử'], answer: 0, why: 'Bạn mổ mở một tế bào động vật 3D ra.' },
            { ask: 'Bạn sẽ thăm bao nhiêu phần của tế bào?', options: ['7', '10', '14', '20'], answer: 2, why: 'Bạn cùng Chip thăm 14 phần của tế bào.' },
            { ask: 'Sau khi thăm, bạn làm gì?', options: ['Theo clue truy tìm các bào quan', 'Chơi nhạc', 'Vẽ tế bào', 'Nghỉ'], answer: 0, why: 'Bạn theo clue truy tìm các bào quan, tìm đúng và nhanh để điểm cao.' },
        ],
        en: [
            { ask: 'In the cell-slice game, what do you open up?', options: ['A 3D animal cell', 'A plant cell', 'A virus', 'A molecule'], answer: 0, why: 'You slice open a 3D animal cell.' },
            { ask: 'How many cell parts do you visit?', options: ['7', '10', '14', '20'], answer: 2, why: 'You visit 14 parts of the cell with Chip.' },
            { ask: 'After visiting, what do you do?', options: ['Hunt organelles from clues', 'Play music', 'Draw the cell', 'Rest'], answer: 0, why: 'You hunt organelles from clues, finding them first time and fast to score high.' },
        ],
    },
    'g9k-leaf-cell': {
        vi: [
            { ask: 'Trong Chip Thăm Tế Bào Lá, bào quan nào tạo đường vào ban ngày?', options: ['Lục lạp', 'Ty thể', 'Ribosome', 'Màng'], answer: 0, why: 'Lục lạp tạo đường (sugar) vào ban ngày qua quang hợp.' },
            { ask: 'Bào quan nào tạo ATP?', options: ['Ty thể', 'Lục lạp', 'Ribosome', 'Lỗ nhân'], answer: 1, why: 'Ty thể tạo ATP cho tế bào.' },
            { ask: 'Ribosome làm gì?', options: ['Tạo protein', 'Tạo đường', 'Tạo ATP', 'Tách nhân'], answer: 0, why: 'Ribosome tạo protein cho tế bào.' },
        ],
        en: [
            { ask: 'In the leaf-cell game, which organelle makes sugar during the day?', options: ['Chloroplast', 'Mitochondrion', 'Ribosome', 'Membrane'], answer: 0, why: 'Chloroplasts make sugar during the day by photosynthesis.' },
            { ask: 'Which organelle makes ATP?', options: ['Mitochondrion', 'Chloroplast', 'Ribosome', 'Nuclear pore'], answer: 1, why: 'Mitochondria make ATP for the cell.' },
            { ask: 'What do ribosomes do?', options: ['Build proteins', 'Make sugar', 'Make ATP', 'Split the nucleus'], answer: 0, why: 'Ribosomes build proteins for the cell.' },
        ],
    },
    'g9k-molecule-lab': {
        vi: [
            { ask: 'Trong Chip Ghép Phân Tử, bạn ghép các nguyên tử theo gì?', options: ['Độ hóa trị đúng', 'Màu sắc', 'Khối lượng', 'Kích thước'], answer: 0, why: 'Bạn kéo các nguyên tử lại để ghép phân tử có độ hóa trị đúng.' },
            { ask: 'Game có bao nhiêu phản ứng thực tế để cân bằng?', options: ['5', '13', '20', '30'], answer: 1, why: 'Game có 13 phản ứng thực tế để cân bằng trên bàn cân hai bàn.' },
            { ask: 'Ngoài ghép phân tử, game còn có gì?', options: ['Thí nghiệm pH và kim loại, sổ lab', 'Nhạc', 'Đồ họa 3D', 'Cốt truyện'], answer: 0, why: 'Game còn có thí nghiệm pH, kim loại và một sổ lab.' },
        ],
        en: [
            { ask: 'In the molecule lab, what do you build the molecules with?', options: ['The right valence', 'Colours', 'Mass', 'Size'], answer: 0, why: 'You drag atoms together to build molecules with the right valence.' },
            { ask: 'How many real reactions must you balance?', options: ['5', '13', '20', '30'], answer: 1, why: 'The game has 13 real reactions to balance on a two-pan scale.' },
            { ask: 'Besides building molecules, what else does the game have?', options: ['pH and metal experiments, a lab notebook', 'Music', '3D graphics', 'A story'], answer: 0, why: 'The game also has pH and metal experiments and a lab notebook.' },
        ],
    },
    'g9k-nerve-path': {
        vi: [
            { ask: 'Trong Chip Nối Đường Thần Kinh, bạn nối đường tín hiệu từ đâu đến đâu?', options: ['Từ giác quan đến não, tủy sống và cơ', 'Chỉ đến não', 'Chỉ đến cơ', 'Chỉ giữa các cơ quan'], answer: 0, why: 'Bạn nối đường tín hiệu từ mắt, tai, da đến não, tủy sống và cơ.' },
            { ask: 'Game có bao nhiêu tình huống hàng ngày?', options: ['10', '20', '30', '40'], answer: 2, why: 'Game có 30 tình huống hàng ngày như chạm ly nóng, bắt bóng.' },
            { ask: 'Để tín hiệu đến kịp thời, bạn cần làm gì?', options: ['Chọn đường ngắn và đặt myelin đúng chỗ', 'Đi đường dài', 'Bỏ tín hiệu', 'Tăng nhiệt'], answer: 0, why: 'Bạn chọn đường ngắn và đặt myelin đúng chỗ để tín hiệu đến kịp thời.' },
        ],
        en: [
            { ask: 'In the nerve-path game, what signal path do you connect?', options: ['From the senses to the brain, spinal cord and muscles', 'Only to the brain', 'Only to the muscles', 'Only between organs'], answer: 0, why: 'You connect the signal path from the eyes, ears and skin to the brain, spinal cord and muscles.' },
            { ask: 'How many everyday situations does the game have?', options: ['10', '20', '30', '40'], answer: 2, why: 'The game has 30 everyday situations, like touching a hot cup or catching a ball.' },
            { ask: 'To make the signal arrive in time, what must you do?', options: ['Choose short paths and put myelin in the right places', 'Take long paths', 'Drop the signal', 'Raise the heat'], answer: 0, why: 'You choose short paths and put myelin in the right places so the signal arrives in time.' },
        ],
    },
    'g9k-heart-beat': {
        vi: [
            { ask: 'Trong Chip Hoà Cùng Nhịp Đập, bạn giúp gì cho cơ thể?', options: ['Giúp tim, phổi và hồng cầu mang O₂ đến các cơ quan', 'Chỉ tim', 'Chỉ phổi', 'Chỉ máu'], answer: 0, why: 'Bạn giúp tim, phổi và hồng cầu mang O₂ đến sáu cơ quan.' },
            { ask: 'Bạn cần điều chỉnh gì cho từng hoạt động?', options: ['Nhịp tim và nhịp thở', 'Chỉ nhịp tim', 'Chỉ nhịp thở', 'Chỉ máu'], answer: 0, why: 'Bạn đặt nhịp tim và nhịp thở cho nghỉ ngơi, đi nhanh hay đá bóng.' },
            { ask: 'Để mở rộng mạng mao mạch, bạn cần tìm gì?', options: ['Điểm nghẽn', 'Điểm sáng', 'Điểm tối', 'Điểm mờ'], answer: 0, why: 'Bạn tìm điểm nghẽn để mở rộng mạng mao mạch.' },
        ],
        en: [
            { ask: 'In the heart-beat game, what do you help the body do?', options: ['Help the heart, lungs and red cells bring O₂ to the organs', 'Only the heart', 'Only the lungs', 'Only the blood'], answer: 0, why: 'You help the heart, lungs and red cells bring O₂ to six organs.' },
            { ask: 'What do you adjust for each activity?', options: ['Heart rate and breathing', 'Only heart rate', 'Only breathing', 'Only blood'], answer: 0, why: 'You set the heart rate and breathing for resting, brisk walking or playing football.' },
            { ask: 'To grow the capillary network, what must you find?', options: ['The bottleneck', 'A bright spot', 'A dark spot', 'A blur'], answer: 0, why: 'You find the bottleneck to grow the network of capillaries.' },
        ],
    },
    'g9k-rice-field': {
        vi: [
            { ask: 'Trong Chip Chăm Ruộng Lúa, bạn nuôi cây lúa trong bao nhiêu ngày?', options: ['30 ngày', '60 ngày', '120 ngày', '365 ngày'], answer: 2, why: 'Bạn nuôi cây lúa trong 120 ngày, từ hạt mầm đến lúa chín.' },
            { ask: 'Bạn đọc màu lá để biết cây thiếu chất gì?', options: ['Nitơ, photpho hoặc kali', 'Nước', 'Đất', 'Ánh sáng'], answer: 0, why: 'Bạn đọc màu lá để biết cây thiếu nitơ, photpho hay kali.' },
            { ask: 'Cuối vụ, bạn làm gì?', options: ['Thu hoạch hạt cho vụ sau', 'Tiêu diệt lúa', 'Thay đất', 'Nghỉ'], answer: 0, why: 'Bạn thu hoạch hạt cho vụ sau.' },
        ],
        en: [
            { ask: 'In the rice-field game, how many days do you raise the rice plant?', options: ['30 days', '60 days', '120 days', '365 days'], answer: 2, why: 'You raise the rice plant for 120 days, from a sprouting seed to ripe grain.' },
            { ask: 'What do you read the leaf colour to tell?', options: ['Whether it lacks nitrogen, phosphorus or potassium', 'Water', 'Soil', 'Light'], answer: 0, why: 'You read the leaf colour to tell whether it lacks nitrogen, phosphorus or potassium.' },
            { ask: 'At the end of the season, what do you do?', options: ['Harvest seeds for the next season', 'Destroy the rice', 'Change the soil', 'Rest'], answer: 0, why: 'You harvest seeds for the next season.' },
        ],
    },
    'g9k-pea-garden': {
        vi: [
            { ask: 'Trong Chip Trồng Vườn Đậu, bạn trồng và lai đậu theo nhà khoa học nào?', options: ['Mendel', 'Darwin', 'Pasteur', 'Curie'], answer: 0, why: 'Bạn trồng và lai đậu theo cách của Mendel.' },
            { ask: 'Bạn dùng gì để dự đoán tỷ lệ thế hệ sau?', options: ['Bản Punnett', 'Bảng màu', 'Bản đồ', 'Đồng hồ'], answer: 0, why: 'Bạn đọc bản Punnett để dự đoán tỷ lệ thế hệ sau.' },
            { ask: 'Game có bao nhiêu mùa?', options: ['Ba', 'Bốn', 'Năm', 'Sáu'], answer: 2, why: 'Game có năm mùa, từ một tính chất đến gen liên kết và di truyền quần thể.' },
        ],
        en: [
            { ask: 'In the pea-garden game, which scientist do you grow and cross peas like?', options: ['Mendel', 'Darwin', 'Pasteur', 'Curie'], answer: 0, why: 'You grow and cross peas like Mendel.' },
            { ask: "What do you use to predict the next generation's ratios?", options: ['The Punnett square', 'A colour chart', 'A map', 'A clock'], answer: 0, why: 'You read the Punnett square to predict the ratios of the next generation.' },
            { ask: 'How many seasons does the game have?', options: ['Three', 'Four', 'Five', 'Six'], answer: 2, why: 'The game has five seasons, from a single trait to linked genes and population genetics.' },
        ],
    },
    'g9k-meal-journey': {
        vi: [
            { ask: 'Trong Chip Du Lịch Trong Bụng, bạn theo đồ ăn từ đâu đến đâu?', options: ['Từ miệng đến ruột già', 'Chỉ dạ dày', 'Chỉ ruột non', 'Chỉ miệng'], answer: 0, why: 'Bạn theo từng món ăn từ miệng đến ruột già.' },
            { ask: 'Bạn cần làm gì với enzyme?', options: ['Thả enzyme đúng vào đúng chỗ', 'Thả tùy enzyme', 'Bỏ enzyme', 'Đốt enzyme'], answer: 0, why: 'Bạn thả enzyme đúng vào đúng chỗ để tiêu hóa.' },
            { ask: 'Bạn cần giữ cân bằng gì?', options: ['Năm nhóm thực phẩm', 'Chỉ protein', 'Chỉ đường', 'Chỉ mỡ'], answer: 0, why: 'Bạn giữ cân bằng cả năm nhóm thực phẩm.' },
        ],
        en: [
            { ask: 'In the meal-journey game, where do you follow each food from and to?', options: ['From the mouth to the large intestine', 'Only the stomach', 'Only the small intestine', 'Only the mouth'], answer: 0, why: 'You follow each food from the mouth to the large intestine.' },
            { ask: 'What must you do with the enzymes?', options: ['Drop the right enzyme in the right place', 'Drop any enzyme', 'Skip the enzymes', 'Burn the enzymes'], answer: 0, why: 'You drop the right enzyme in the right place to digest.' },
            { ask: 'What must you keep in balance?', options: ['The five food groups', 'Only protein', 'Only sugar', 'Only fat'], answer: 0, why: 'You keep all five food groups in balance.' },
        ],
    },
    'g9k-carbon-chain': {
        vi: [
            { ask: 'Trong Chip Nối Mạch Carbon, bạn nối carbon thành gì?', options: ['30 hợp chất hữu cơ thực tế', '10 hợp chất', '50 hợp chất', 'Chỉ polymer'], answer: 0, why: 'Bạn nối carbon và nhóm chức thành 30 hợp chất hữu cơ thực tế.' },
            { ask: 'Bạn có thể nối các hợp chất thành gì?', options: ['10 polymer như PE, nylon, tơ tằm', '5 polymer', '20 polymer', 'Chỉ kim loại'], answer: 0, why: 'Bạn nối chúng thành 10 polymer như PE, nylon và tơ tằm.' },
            { ask: 'Game hướng đến học sinh cấp nào?', options: ['Lớp 11 và 12', 'Lớp 1–3', 'Tiểu học', 'Mầm non'], answer: 0, why: 'Game là hóa học hữu cơ dành cho lớp 11 và 12.' },
        ],
        en: [
            { ask: 'In the carbon-chain game, what do you join carbons into?', options: ['30 real organic compounds', '10 compounds', '50 compounds', 'Only polymers'], answer: 0, why: 'You join carbons and functional groups into 30 real organic compounds.' },
            { ask: 'What can you link the compounds into?', options: ['10 polymers such as PE, nylon and silk', '5 polymers', '20 polymers', 'Only metals'], answer: 0, why: 'You link them into 10 polymers such as PE, nylon and silk.' },
            { ask: 'Which grades is the game for?', options: ['Grades 11 and 12', 'Grades 1–3', 'Primary', 'Preschool'], answer: 0, why: 'The game is organic chemistry for grades 11 and 12.' },
        ],
    },
    'g9k-immune-team': {
        vi: [
            { ask: 'Trong Chip Và Đội Bạch Cầu, bạn điều khiển tế bào gì?', options: ['Một tế bào thực bào (macrophage)', 'Một hồng cầu', 'Một tế bào thần kinh', 'Một tế bào da'], answer: 0, why: 'Bạn điều khiển một tế bào thực bào để bảo vệ các cơ quan.' },
            { ask: 'Kháng thể giúp gì trong game?', options: ['Ghi dấu vi khuẩn để thực bào ăn', 'Diệt vi khuẩn một mình', 'Giấu vi khuẩn', 'Làm đóng băng vi khuẩn'], answer: 0, why: 'Kháng thể ghi dấu vi khuẩn để bạn ăn chúng theo chuỗi nhanh.' },
            { ask: 'Bạn bảo vệ những cơ quan nào?', options: ['Phổi, dạ dày, thận, gan, tim và não', 'Chỉ phổi', 'Chỉ tim', 'Chỉ da'], answer: 0, why: 'Bạn bảo vệ phổi, dạ dày, thận, gan, tim và não.' },
        ],
        en: [
            { ask: 'In the immune-team game, which cell do you steer?', options: ['A macrophage', 'A red cell', 'A nerve cell', 'A skin cell'], answer: 0, why: 'You steer a macrophage to protect the organs.' },
            { ask: 'What do the antibodies do in the game?', options: ['Tag the bacteria so you can eat them', 'Kill the bacteria alone', 'Hide the bacteria', 'Freeze the bacteria'], answer: 0, why: 'Antibodies tag the bacteria so you eat them in quick chains.' },
            { ask: 'Which organs do you protect?', options: ['The lungs, stomach, kidneys, liver, heart and brain', 'Only the lungs', 'Only the heart', 'Only the skin'], answer: 0, why: 'You protect the lungs, stomach, kidneys, liver, heart and brain.' },
        ],
    },
    'g9k-organ-tank': {
        vi: [
            { ask: 'Trong Chip Và Xe Tăng Tí Hon, bạn lái gì trong các cơ quan?', options: ['Một xe tăng tưởng tượng', 'Một xe tăng thật', 'Một tàu ngầm', 'Một máy bay'], answer: 0, why: 'Bạn lái một xe tăng tưởng tượng cùng Chip trong các cơ quan.' },
            { ask: 'Bạn làm gì với vi khuẩn?', options: ['Bắn vi khuẩn và dựng lá chắn', 'Cho vi khuẩn ăn', 'Trốn vi khuẩn', 'Làm đông vi khuẩn'], answer: 0, why: 'Bạn bắn vi khuẩn và dựng lá chắn để chặn đường của chúng.' },
            { ask: 'Bạn có thể nhờ gì của mỗi cơ quan?', options: ['Sức phòng thủ thực tế của cơ quan', 'Chỉ lá chắn', 'Chỉ vũ khí', 'Chỉ tốc độ'], answer: 0, why: 'Bạn gọi sức phòng thủ thực tế của mỗi cơ quan.' },
        ],
        en: [
            { ask: 'In the organ-tank game, what do you drive inside the organs?', options: ['An imaginary tank', 'A real tank', 'A submarine', 'A plane'], answer: 0, why: 'You drive an imaginary tank with Chip inside the organs.' },
            { ask: 'What do you do to the bacteria?', options: ['Shoot them and set up shields', 'Feed them', 'Hide from them', 'Freeze them'], answer: 0, why: 'You shoot the bacteria and set up shields to block their way.' },
            { ask: "What can you call on from each organ?", options: ["The organ's real defences", 'Only shields', 'Only weapons', 'Only speed'], answer: 0, why: "You call on each organ's real defences." },
        ],
    },
    'g9k-light-city': {
        vi: [
            { ask: 'Trong Chip Thắp Sáng Thành Phố, bạn đặt những gì để tạo điện?', options: ['Tấm năng lượng mặt trời, tua-bin gió, đập thủy điện và pin', 'Chỉ tấm mặt trời', 'Chỉ tua-bin gió', 'Chỉ đập thủy điện'], answer: 0, why: 'Bạn đặt tấm năng lượng mặt trời, tua-bin gió, đập thủy điện và pin.' },
            { ask: 'Bảng chart cho biết gì?', options: ['Những giờ nào thiếu điện', 'Chỉ ban ngày', 'Chỉ ban đêm', 'Chỉ tổng điện'], answer: 0, why: 'Bảng chart cho biết những giờ nào thành phố chạy thiếu điện.' },
            { ask: 'Game có bao nhiêu thành phố?', options: ['6', '10', '12', '20'], answer: 2, why: 'Game có 12 thành phố, thêm một thành phố lớn lên mỗi ngày.' },
        ],
        en: [
            { ask: 'In the light-city game, what do you place to make electricity?', options: ['Solar panels, wind turbines, a hydro dam and batteries', 'Only solar panels', 'Only wind', 'Only dams'], answer: 0, why: 'You place solar panels, wind turbines, a hydro dam and batteries.' },
            { ask: 'What does the chart show?', options: ['Which hours run short of power', 'Only daytime', 'Only nighttime', 'Only total power'], answer: 0, why: 'The chart shows which hours run short of power.' },
            { ask: 'How many cities does the game have?', options: ['6', '10', '12', '20'], answer: 2, why: 'The game has 12 cities, plus one that grows every day.' },
        ],
    },
    'g9k-cell-patrol': {
        vi: [
            { ask: 'Trong Chip Tuần Tra Tế Bào, bạn ăn gì để gọi tế bào máu trắng?', options: ['Virus', 'Vi khuẩn', 'Hồng cầu', 'Protein'], answer: 0, why: 'Bạn ăn virus để gọi tế bào máu trắng đến.' },
            { ask: 'Bạn gửi tế bào gì để dọn các cụm tế bào bất thường?', options: ['Tế bào T hoặc tế bào NK', 'Hồng cầu', 'Tế bào da', 'Tế bào thần kinh'], answer: 0, why: 'Bạn gửi tế bào T hoặc tế bào NK để dọn năm cụm tế bào bất thường.' },
            { ask: 'Bạn cần tránh gì?', options: ['Các bong bóng ngủ', 'Vi khuẩn', 'Hồng cầu', 'Protein'], answer: 0, why: 'Bạn cần tránh các bong bóng ngủ.' },
        ],
        en: [
            { ask: 'In the cell-patrol game, what do you eat to call the white blood cells?', options: ['Viruses', 'Bacteria', 'Red cells', 'Proteins'], answer: 0, why: 'You eat viruses to call the white blood cells.' },
            { ask: 'Which cells do you send to clear the abnormal cell clumps?', options: ['T cells or NK cells', 'Red cells', 'Skin cells', 'Nerve cells'], answer: 0, why: 'You send T cells or NK cells to clear five clumps of abnormal cells.' },
            { ask: 'What must you dodge?', options: ['The sleep bubbles', 'The bacteria', 'The red cells', 'The proteins'], answer: 0, why: 'You must dodge the sleep bubbles.' },
        ],
    },
    'g9k-river-detective': {
        vi: [
            { ask: 'Trong Chip Thám Tử Qua Sông, bạn là thám tử giải gì?', options: ['Các vụ qua sông', 'Các vụ án mạng', 'Các vụ tìm kho báu', 'Các vụ không gian'], answer: 0, why: 'Bạn cùng Chip giải 28 vụ qua sông.' },
            { ask: 'Một ví dụ vụ qua sông là gì?', options: ['Con chó sói và con dê ngồi thế nào trên thuyền', 'Tìm trộm', 'Đào hố', 'Bay máy bay'], answer: 0, why: 'Một ví dụ là xếp con chó sói và con dê trên thuyền sao cho không hại nhau.' },
            { ask: 'Game có bao nhiêu vụ?', options: ['10', '20', '28', '40'], answer: 2, why: 'Game có 28 vụ qua sông, mỗi ngày một vụ mới.' },
        ],
        en: [
            { ask: 'In the river-detective game, what cases do you solve?', options: ['River-crossing cases', 'Murder cases', 'Treasure cases', 'Space cases'], answer: 0, why: 'You solve 28 river-crossing cases with Chip.' },
            { ask: 'What is an example of a river-crossing case?', options: ['How the wolf and the goat sit on the boat', 'How to find a thief', 'How to dig a hole', 'How to fly a plane'], answer: 0, why: 'An example is where the wolf and the goat sit so they do not harm each other.' },
            { ask: 'How many cases does the game have?', options: ['10', '20', '28', '40'], answer: 2, why: 'The game has 28 cases, with a new puzzle every day.' },
        ],
    },
    'g9k-chip-runner': {
        vi: [
            { ask: 'Trong Chip Khám Phá Cơ Thể, Chip chạy qua những cơ quan nào?', options: ['Phổi, dạ dày, thận, gan, tim và não', 'Chỉ phổi', 'Chỉ tim', 'Chỉ da'], answer: 0, why: 'Chip chạy và nhảy hai lần qua phổi, dạ dày, thận, gan, tim và não.' },
            { ask: 'Chip bắn gì vào vi khuẩn và virus thực tế?', options: ['Kháng thể', 'Đạn', 'Đá', 'Lửa'], answer: 0, why: 'Chip bắn kháng thể vào vi khuẩn và virus thực tế.' },
            { ask: 'Chip dùng gì để chặn bong bóng?', options: ['Một lá chắn', 'Một kiếm', 'Một bức tường', 'Một lưới'], answer: 0, why: 'Chip dùng lá chắn để chặn bong bóng.' },
        ],
        en: [
            { ask: 'In the body-runner game, which organs does Chip run through?', options: ['The lungs, stomach, kidneys, liver, heart and brain', 'Only the lungs', 'Only the heart', 'Only the skin'], answer: 0, why: 'Chip runs and double-jumps through the lungs, stomach, kidneys, liver, heart and brain.' },
            { ask: 'What does Chip fire at real bacteria and viruses?', options: ['Antibodies', 'Bullets', 'Rocks', 'Fire'], answer: 0, why: 'Chip fires antibodies at real bacteria and viruses.' },
            { ask: 'What does Chip use to block the bubbles?', options: ['A shield', 'A sword', 'A wall', 'A net'], answer: 0, why: 'Chip blocks bubbles with a shield.' },
        ],
    },
    'g9k-command-car': {
        vi: [
            { ask: 'Trong Chip Ra Lệnh, bạn ghép các khối lệnh nào?', options: ['Tiến, quay, lặp, nếu và hàm', 'Chỉ tiến', 'Chỉ quay', 'Chỉ nhảy'], answer: 0, why: 'Bạn ghép các khối lệnh: tiến, quay, lặp, nếu và hàm.' },
            { ask: 'Xe tự hành của Chip cần làm gì?', options: ['Thu thập mẫu đá và dừng ở trạm', 'Chỉ thu thập đá', 'Chỉ dừng', 'Chỉ chạy'], answer: 0, why: 'Xe tự hành của Chip thu thập mẫu đá và dừng ở trạm.' },
            { ask: 'Game có bao nhiêu cấp độ?', options: ['10', '15', '28', '40'], answer: 2, why: 'Game có 28 cấp độ, từ bãi luyện đến Mặt Trăng và Sao Hỏa.' },
        ],
        en: [
            { ask: 'In the command-car game, which command blocks do you snap together?', options: ['Forward, turn, repeat, if and functions', 'Only forward', 'Only turn', 'Only jump'], answer: 0, why: 'You snap together command blocks: forward, turn, repeat, if and functions.' },
            { ask: "What must Chip's rover do?", options: ['Collect rock samples and stop at the station', 'Only collect rocks', 'Only stop', 'Only drive'], answer: 0, why: "Chip's rover collects rock samples and stops at the station." },
            { ask: 'How many levels does the game have?', options: ['10', '15', '28', '40'], answer: 2, why: 'The game has 28 levels, from the practice yard to the Moon and Mars.' },
        ],
    },
    'g9k-fair-slice': {
        vi: [
            { ask: 'Trong Chip Chia Phần, bạn cắt đồ ăn thành những phần nào?', options: ['Đúng một nửa, một phần ba hoặc 30%', 'Chỉ một nửa', 'Chỉ một phần tư', 'Chỉ nguyên'], answer: 0, why: 'Bạn vuốt một lần để cắt đúng một nửa, một phần ba hoặc 30% đồ ăn.' },
            { ask: 'Game đo lường chính xác đến đâu?', options: ['Một phần mười phần trăm', 'Một phần trăm', 'Một phần năm', 'Chỉ thô'], answer: 0, why: 'Game đo lường chính xác đến một phần mười phần trăm.' },
            { ask: 'Mỗi lượt có bao nhiêu món ăn?', options: ['5', '8', '10', '15'], answer: 2, why: 'Mỗi lượt có 10 món ăn.' },
        ],
        en: [
            { ask: 'In the fair-slice game, what portions do you cut the food into?', options: ['Exactly a half, a third or 30%', 'Only halves', 'Only quarters', 'Only whole'], answer: 0, why: 'You swipe once to cut off exactly a half, a third or 30% of the food.' },
            { ask: 'How precisely does the game measure?', options: ['To a tenth of a percent', 'To a whole percent', 'To a fifth', 'Roughly'], answer: 0, why: 'The game measures to a tenth of a percent.' },
            { ask: 'How many foods are in a round?', options: ['5', '8', '10', '15'], answer: 2, why: 'A round has ten foods.' },
        ],
    },
    'g9k-animal-guess': {
        vi: [
            { ask: 'Trong Chip Đoán Con Gì, Chip nghĩ về bao nhiêu con vật thực tế?', options: ['12', '24', '30', '40'], answer: 1, why: 'Chip nghĩ về một trong 24 con vật thực tế, từ sao la đến bạch tuộc.' },
            { ask: 'Bạn hỏi câu gì để đoán?', options: ['Câu hỏi đúng/sai khôn ngoan', 'Câu toán', 'Câu đố', 'Câu màu'], answer: 0, why: 'Bạn hỏi các câu đúng/sai khôn ngoan để loại dần các con vật.' },
            { ask: 'Khi đoán đúng, bạn làm gì?', options: ['Nhắc tên con vật đó', 'Bỏ cuộc', 'Hỏi lại', 'Bỏ qua'], answer: 0, why: 'Khi loại hết, bạn nhắc chính xác tên con vật đó.' },
        ],
        en: [
            { ask: 'In the animal-guess game, how many real animals does Chip think of?', options: ['12', '24', '30', '40'], answer: 1, why: 'Chip thinks of one of 24 real animals, from the saola to the octopus.' },
            { ask: 'What questions do you ask to guess?', options: ['Clever yes or no questions', 'Math questions', 'Riddle questions', 'Colour questions'], answer: 0, why: 'You ask clever yes or no questions to rule animals out.' },
            { ask: 'When you have ruled them all out, what do you do?', options: ['Name the right animal', 'Give up', 'Ask again', 'Skip'], answer: 0, why: 'You name the right animal once you have ruled the others out.' },
        ],
    },
    'g9k-music-hall': {
        vi: [
            { ask: 'Trong Chip Hoà Nhạc, bạn chơi nhạc gì?', options: ['Bảy bài dân ca Việt Nam', 'Bài rock', 'Bài pop', 'Bài cổ điển'], answer: 0, why: 'Bạn chơi bảy bài dân ca Việt Nam cùng Chip.' },
            { ask: 'Bạn có thể chơi bằng những nhạc cụ nào?', options: ['Trống cơm, đàn tam, sáo trúc, đàn tranh, đàn nguyệt và đàn bầu', 'Chỉ đàn piano', 'Chỉ đàn gui-tac', 'Chỉ trống'], answer: 0, why: 'Bạn chơi bằng trống cơm, đàn tam, sáo trúc, đàn tranh, đàn nguyệt và đàn bầu.' },
            { ask: 'Game có bao nhiêu mức độ?', options: ['Hai', 'Ba', 'Bốn', 'Năm'], answer: 1, why: 'Game có ba mức độ, có thể chơi không cần âm thanh.' },
        ],
        en: [
            { ask: 'In the music-hall game, what do you play?', options: ['Seven Vietnamese folk songs', 'Rock songs', 'Pop songs', 'Classical songs'], answer: 0, why: 'You play seven Vietnamese folk songs with Chip.' },
            { ask: 'Which instruments can you play?', options: ['Rice drum, bamboo xylophone, bamboo flute, zither, moon lute and one-string gourd', 'Only piano', 'Only guitar', 'Only drums'], answer: 0, why: 'You play the rice drum, bamboo xylophone, bamboo flute, zither, moon lute and one-string gourd.' },
            { ask: 'How many levels does the game have?', options: ['Two', 'Three', 'Four', 'Five'], answer: 1, why: 'The game has three levels, playable without sound.' },
        ],
    },
    'g9k-winter-bells': {
        vi: [
            { ask: 'Trong Chip Rung Chuông Đêm Đông, bạn làm gì theo nhịp?', options: ['Rung chuông tay', 'Chơi trống', 'Hát', 'Gảy dây'], answer: 0, why: 'Bạn rung chuông tay theo nhịp để thắp sáng các cửa sổ thị trấn tuyết.' },
            { ask: 'Game có bao nhiêu bài nhạc?', options: ['3', '4', '6', '8'], answer: 2, why: 'Game có 6 bài nhạc quen thuộc.' },
            { ask: 'Khi chơi hai người, điều gì xảy ra?', options: ['Cả hai cùng rung thì mới ra nhạc', 'Chỉ một người rung', 'Thay phiên', 'Dừng'], answer: 0, why: 'Hai người chia nhau nửa chuông, bài nhạc chỉ ra khi cả hai cùng rung.' },
        ],
        en: [
            { ask: 'In the winter-bells game, what do you do on the beat?', options: ['Ring a set of handbells', 'Play drums', 'Sing', 'Pluck strings'], answer: 0, why: 'You ring handbells on the beat to light up the windows of a snowy town.' },
            { ask: 'How many tunes does the game have?', options: ['3', '4', '6', '8'], answer: 2, why: 'The game has six well-known tunes.' },
            { ask: 'When two play, what happens?', options: ['The tune only comes out when both ring', 'Only one rings', 'They take turns', 'They stop'], answer: 0, why: 'Two take half the bells each; the tune only comes out when both ring.' },
        ],
    },
    'g9k-english-hunt': {
        vi: [
            { ask: 'Trong Chip Tìm Đồ Bằng Tiếng Anh, bạn nghe gì rồi chạm?', options: ['Chip nói một từ tiếng Anh', 'Một bài hát', 'Một câu đố', 'Một số'], answer: 0, why: 'Bạn nghe Chip nói một từ tiếng Anh, rồi chạm đúng đồ trong hình.' },
            { ask: 'Các bối cảnh hình có những nơi nào?', options: ['Nhà bếp, lớp học, công viên, chợ, phòng ngủ và bãi biển', 'Chỉ nhà bếp', 'Chỉ công viên', 'Chỉ chợ'], answer: 0, why: 'Các bối cảnh là nhà bếp, lớp học, công viên, chợ, phòng ngủ và bãi biển.' },
            { ask: 'Từ dễ đến khó, bạn học gì?', options: ['Từ đơn, rồi cụm, rồi câu ngắn', 'Chỉ từ', 'Chỉ câu', 'Chỉ số'], answer: 0, why: 'Bạn bắt đầu từ từ đơn, đến cụm, rồi câu ngắn.' },
        ],
        en: [
            { ask: 'In the English-hunt game, what do you hear before tapping?', options: ['Chip says an English word', 'A song', 'A riddle', 'A number'], answer: 0, why: 'You hear Chip say an English word, then tap the right thing in the picture.' },
            { ask: 'Which picture scenes are there?', options: ['A kitchen, a classroom, a park, a market, a bedroom and a beach', 'Only a kitchen', 'Only a park', 'Only a market'], answer: 0, why: 'The scenes are a kitchen, classroom, park, market, bedroom and beach.' },
            { ask: 'From easy to hard, what do you learn?', options: ['Single words, then phrases, then short sentences', 'Only words', 'Only sentences', 'Only numbers'], answer: 0, why: 'You start with single words, move on to phrases, then short sentences.' },
        ],
    },
    'g9k-earth-pin': {
        vi: [
            { ask: 'Trong Chip Thả Ghim Trái Đất, Chip đưa clue về gì?', options: ['Một địa điểm thực tế', 'Một địa điểm giả', 'Một bài toán', 'Một màu'], answer: 0, why: 'Chip đưa clue về cảnh quan, khí hậu và một con vật sống ở một địa điểm thực tế.' },
            { ask: 'Bạn thả ghim vào đâu?', options: ['Bản đồ thế giới', 'Một cuốn sách', 'Một đồng hồ', 'Một điện thoại'], answer: 0, why: 'Bạn thả ghim lên bản đồ thế giới.' },
            { ask: 'Điểm phụ thuộc vào điều gì?', options: ['Ghim càng gần địa điểm càng nhiều điểm', 'Chỉ tốc độ', 'Chỉ số ghim', 'Chỉ thời gian'], answer: 0, why: 'Ghim càng gần địa điểm thực tế thì điểm càng cao.' },
        ],
        en: [
            { ask: 'In the earth-pin game, what does Chip give clues about?', options: ['A real place', 'A fictional place', 'A math problem', 'A colour'], answer: 0, why: 'Chip gives clues about the landscape, climate and an animal of a real place.' },
            { ask: 'Where do you drop your pin?', options: ['On the world map', 'On a book', 'On a clock', 'On a phone'], answer: 0, why: 'You drop your pin on the world map.' },
            { ask: 'What does the score depend on?', options: ['The closer the pin, the more points', 'Only the speed', 'Only the number of pins', 'Only the time'], answer: 0, why: 'The closer your pin is to the real place, the more points you get.' },
        ],
    },
    'g9k-bridge-builder': {
        vi: [
            { ask: 'Trong Chip Bắc Cầu, bạn kết hợp những vật liệu nào?', options: ['Gỗ, thép và dây cáp', 'Chỉ gỗ', 'Chỉ thép', 'Chỉ đá'], answer: 0, why: 'Bạn kết hợp gỗ, thép và dây cáp trong ngân sách để xây cầu.' },
            { ask: 'Các thanh bị kéo và bị ấn hiển thị thế nào?', options: ['Kéo thì xanh, ấn thì cam', 'Cả hai xanh', 'Cả hai cam', 'Cả hai đỏ'], answer: 0, why: 'Thanh bị kéo chuyển xanh, thanh bị ấn chuyển cam, để bạn biết cần tăng cường chỗ nào.' },
            { ask: 'Game có bao nhiêu cấp độ?', options: ['10', '15', '20', '25'], answer: 1, why: 'Game có 15 cấp độ và một sổ về các cầu thực tế.' },
        ],
        en: [
            { ask: 'In the bridge-builder game, which materials do you join?', options: ['Wood, steel and cables', 'Only wood', 'Only steel', 'Only stone'], answer: 0, why: 'You join wood, steel and cables within a budget so Chip can cross.' },
            { ask: 'How are pulled and pressed bars shown?', options: ['Pulled turns blue, pressed turns orange', 'Both blue', 'Both orange', 'Both red'], answer: 0, why: 'Pulled bars turn blue and pressed bars turn orange, so you see what to strengthen.' },
            { ask: 'How many levels does the game have?', options: ['10', '15', '20', '25'], answer: 1, why: 'The game has 15 levels and a notebook of real bridges.' },
        ],
    },
    'g9k-orbit-launch': {
        vi: [
            { ask: 'Trong Chip Phóng Tàu, bạn làm gì trước khi phóng?', options: ['Xoay tàu và đặt sức đẩy', 'Chỉ xoay', 'Chỉ đặt sức đẩy', 'Chỉ chờ'], answer: 0, why: 'Bạn xoay tàu, đặt sức đẩy rồi phóng cùng Chip.' },
            { ask: 'Bạn dùng gì để tiết kiệm nhiên liệu?', options: ['Quay quanh các hành tinh để mượn trọng lực', 'Chỉ nhiên liệu', 'Chỉ tốc độ', 'Chỉ may mắn'], answer: 0, why: 'Bạn quay quanh các hành tinh để mượn trọng lực của chúng, như Voyager và Cassini.' },
            { ask: 'Game có bao nhiêu nhiệm vụ?', options: ['12', '24', '30', '40'], answer: 1, why: 'Game có 24 nhiệm vụ, mỗi ngày một bản đồ mới.' },
        ],
        en: [
            { ask: 'In the orbit-launch game, what do you do before launching?', options: ['Turn the ship and set the power', 'Only turn', 'Only set power', 'Only wait'], answer: 0, why: 'You turn the ship, set the power and launch with Chip.' },
            { ask: 'What do you use to save fuel?', options: ['Swing past planets to borrow their gravity', 'Only fuel', 'Only speed', 'Only luck'], answer: 0, why: 'You swing past planets to borrow their gravity, as Voyager and Cassini did.' },
            { ask: 'How many missions does the game have?', options: ['12', '24', '30', '40'], answer: 1, why: 'The game has 24 missions, with a new map every day.' },
        ],
    },
    'g9k-time-train': {
        vi: [
            { ask: 'Trong Đoàn Tàu Thời Gian, bạn xếp các toa theo gì?', options: ['Thứ tự thời gian', 'Thứ tự chữ', 'Ngẫu nhiên', 'Thứ tự màu'], answer: 0, why: 'Bạn xếp các toa tàu theo đúng thứ tự thời gian.' },
            { ask: 'Tàu có các mốc thời gian thực về những gì?', options: ['Phát minh, lịch sử thế giới và lịch sử Việt Nam', 'Chỉ phát minh', 'Chỉ lịch sử thế giới', 'Chỉ toán'], answer: 0, why: 'Tàu có 54 mốc thời gian thực về phát minh, lịch sử thế giới và Việt Nam.' },
            { ask: 'Game có bao nhiêu mốc thời gian?', options: ['30', '40', '54', '60'], answer: 2, why: 'Game có 54 mốc thời gian thực.' },
        ],
        en: [
            { ask: 'In the time-train game, what order do you put the wagons in?', options: ['Time order', 'Alphabetical order', 'Random order', 'Colour order'], answer: 0, why: 'You put the train wagons in order of time.' },
            { ask: 'The real dates cover what?', options: ['Inventions, world history and the history of Viet Nam', 'Only inventions', 'Only world history', 'Only math'], answer: 0, why: 'The dates cover inventions, world history and the history of Viet Nam.' },
            { ask: 'How many real dates does the game have?', options: ['30', '40', '54', '60'], answer: 2, why: 'The game has 54 real dates.' },
        ],
    },
    'g9k-chip-family-tree-18': {
        vi: [
            { ask: 'Trong Chip tập gọi tên gia phả 18 đời, bạn treo gì lên đèn lồng?', options: ['Tên tiếng Việt của mỗi thế hệ', 'Tên tiếng Anh', 'Số', 'Hình'], answer: 0, why: 'Bạn treo tên tiếng Việt của mỗi thế hệ lên đèn lồng.' },
            { ask: 'Cây gia phả có bao nhiêu bước lên và xuống?', options: ['9 lên, 9 xuống', '5 lên, 5 xuống', '10 lên, 10 xuống', '3 lên, 3 xuống'], answer: 0, why: 'Cây gia phả có 9 bước lên và 9 bước xuống.' },
            { ask: 'Game giúp bạn biết gì về cách gọi?', options: ['Cách Bắc và Nam gọi tên', 'Chỉ miền Bắc', 'Chỉ miền Nam', 'Chỉ tiếng Anh'], answer: 0, why: 'Game giúp bạn biết cách gọi tên của miền Bắc và miền Nam.' },
        ],
        en: [
            { ask: 'In the 18-generation family-tree game, what do you hang on the lanterns?', options: ['The Vietnamese name of each generation', 'English names', 'Numbers', 'Pictures'], answer: 0, why: 'You hang the Vietnamese name of each generation on its lantern.' },
            { ask: 'How many steps up and down does the family tree have?', options: ['Nine up and nine down', 'Five up and five down', 'Ten up and ten down', 'Three up and three down'], answer: 0, why: 'The family tree has nine steps up and nine steps down.' },
            { ask: 'What does the game teach you about the names?', options: ['How the North and the South say them', 'Only the North', 'Only the South', 'Only English'], answer: 0, why: 'The game teaches how the North and the South say the names.' },
        ],
    },
    'g9k-rice-breeder': {
        vi: [
            { ask: 'Trong Chip Lai Giống Lúa, bạn lai các giống lúa để vượt qua những điều gì?', options: ['Lũ lụt, mặn và hạn', 'Chỉ lũ', 'Chỉ mặn', 'Chỉ hạn'], answer: 0, why: 'Bạn lai các giống lúa thực tế để vượt qua lũ lụt, mặn và hạn ở Đồng bằng sông Cửu Long.' },
            { ask: 'Bạn đọc gì của các cây non?', options: ['DNA của tám cây non', 'Chỉ lá', 'Chỉ chiều cao', 'Chỉ màu'], answer: 0, why: 'Bạn đọc DNA của tám cây non để chọn cây tốt.' },
            { ask: 'Game trải qua bao nhiêu mùa?', options: ['4', '6', '8', '10'], answer: 2, why: 'Game trải qua tám mùa, đếm thùng lúa thu hoạch.' },
        ],
        en: [
            { ask: 'In the rice-breeder game, what do you cross rice varieties to survive?', options: ['Floods, salt and drought', 'Only floods', 'Only salt', 'Only drought'], answer: 0, why: 'You cross real rice varieties to get through floods, salt and drought in the Mekong Delta.' },
            { ask: 'What do you read of the young plants?', options: ['The DNA of eight young plants', 'Only the leaves', 'Only the height', 'Only the colour'], answer: 0, why: 'You read the DNA of eight young plants to pick the good ones.' },
            { ask: 'How many seasons does the game go through?', options: ['4', '6', '8', '10'], answer: 2, why: 'The game goes through eight seasons, counting the harvested baskets.' },
        ],
    },
    'g9k-chip-spot-the-mistake': {
        vi: [
            { ask: 'Trong Chip soi chỗ sai, bạn xoay gì để tìm lỗi?', options: ['Mô hình 3D của các loài thực tế', 'Hình 2D', 'Tranh vẽ', 'Bản đồ'], answer: 0, why: 'Bạn xoay các mô hình 3D của mười loài thực tế để tìm chỗ sai.' },
            { ask: 'Khi tìm được lỗi, điều gì xảy ra?', options: ['Mô hình tự sửa và Chip nói lý do', 'Mô hình hỏng', 'Game dừng', 'Không gì'], answer: 0, why: 'Mô hình tự sửa lỗi và Chip giải thích lý do, kèm nguồn.' },
            { ask: 'Một ví dụ lỗi là gì?', options: ['Một con nhện có 6 chân', 'Một con nhện có 8 chân', 'Một cá voi có phổi', 'Một con cá có chân'], answer: 0, why: 'Một ví dụ là một con nhện có 6 chân (nhện có 8 chân).' },
        ],
        en: [
            { ask: 'In the spot-the-mistake game, what do you turn to find the mistake?', options: ['3D models of real species', '2D pictures', 'Drawings', 'Maps'], answer: 0, why: 'You turn 3D models of ten real species to find what is wrong.' },
            { ask: 'When you find the mistake, what happens?', options: ['The model fixes itself and Chip says why', 'The model breaks', 'The game stops', 'Nothing'], answer: 0, why: 'The model fixes itself and Chip tells you why, with a source.' },
            { ask: 'What is an example of a mistake?', options: ['A spider with six legs', 'A spider with eight legs', 'A whale with lungs', 'A fish with legs'], answer: 0, why: 'An example is a spider with six legs (spiders have eight).' },
        ],
    },
    'g9k-tide-maze': {
        vi: [
            { ask: 'Trong Chip Và Con Nước, bạn dẫn Chip qua đâu?', options: ['Rừng ngập mặn', 'Sa mạc', 'Thành phố', 'Núi'], answer: 0, why: 'Bạn dẫn Chip qua một khu rừng ngập mặn.' },
            { ask: 'Trên đường, bạn làm gì với rác và cây?', options: ['Nhặt rác nhựa và trồng cây', 'Chỉ nhặt rác', 'Chỉ trồng cây', 'Bỏ qua'], answer: 0, why: 'Bạn nhặt rác nhựa và trồng cây trên đường đi.' },
            { ask: 'Mực nước lên và xuống ảnh hưởng thế nào?', options: ['Nước lên che đường, nước xuống mở lại mê cung', 'Chỉ nước lên', 'Chỉ nước xuống', 'Không ảnh hưởng'], answer: 0, why: 'Nước lên che các đường đi, nước xuống mở lại mê cung.' },
        ],
        en: [
            { ask: 'In the tide-maze game, where do you guide Chip through?', options: ['A mangrove forest', 'A desert', 'A city', 'A mountain'], answer: 0, why: 'You guide Chip through a mangrove forest.' },
            { ask: 'On the way, what do you do with litter and trees?', options: ['Pick up plastic litter and plant trees', 'Only pick litter', 'Only plant trees', 'Skip them'], answer: 0, why: 'You pick up plastic litter and plant trees on the way.' },
            { ask: 'How do the rising and falling tides affect the paths?', options: ['Rising water hides the paths, falling water opens the maze', 'Only rising hides', 'Only falling opens', 'No effect'], answer: 0, why: 'Rising water hides the paths; falling water opens the maze again.' },
        ],
    },
    'g9k-chip-garden-design': {
        vi: [
            { ask: 'Trong Chip thiết kế vườn, bạn xếp bao nhiêu loài cây trên 5 mảnh đất?', options: ['10', '15', '19', '25'], answer: 2, why: 'Bạn xếp 19 loài cây và đồ làm vườn lên 5 mảnh đất.' },
            { ask: 'Một năm trong game có những mùa nào?', options: ['Mưa, khô và nóng', 'Xuân, hạ, thu', 'Chỉ hai mùa', 'Bốn mùa'], answer: 0, why: 'Một năm có ba mùa: mưa, khô và nóng.' },
            { ask: 'Cây lớn giúp gì cho ô đất bên cạnh?', options: ['Tạo bóng mát', 'Làm mặn', 'Thoát nước', 'Bộc lộ ánh sáng'], answer: 0, why: 'Cây lớn che mát các ô xung quanh, giúp chỗ râm cho cây ưa bóng.' },
        ],
        en: [
            { ask: 'In the garden-design game, how many plant species do you place on five plots?', options: ['10', '15', '19', '25'], answer: 2, why: 'You place 19 plant species and garden tools on five plots.' },
            { ask: 'What seasons make up a game year?', options: ['Rainy, dry and hot', 'Spring, summer, autumn', 'Only two seasons', 'Four seasons'], answer: 0, why: 'A game year has three seasons: rainy, dry and hot.' },
            { ask: 'What does a large tree do for the plots next to it?', options: ['Shades them', 'Makes them salty', 'Drains them', 'Blocks their light need'], answer: 0, why: 'Large trees shade neighbouring plots, giving a cool spot for shade-loving plants.' },
        ],
    },
    'g9k-chip-zoo': {
        vi: [
            { ask: 'Trong Tìm Chip trong vườn thú, bạn tìm Chip ở những khu nào?', options: ['Năm khu vườn thú', 'Ba khu', 'Một khu', 'Mười khu'], answer: 0, why: 'Bạn tìm Chip trong năm khu vườn thú, từ savan Đông Phi đến Nam Cực.' },
            { ask: 'Mỗi lần tìm thấy Chip, điều gì xảy ra?', options: ['Mở một thẻ về con vật thực tế', 'Game dừng', 'Mất điểm', 'Không gì'], answer: 0, why: 'Mỗi lần tìm thấy Chip, mở một thẻ về con vật thực tế, kèm nguồn.' },
            { ask: 'Ngoài việc tìm Chip, bạn còn có gì?', options: ['Mã để thách bạn bè cùng cảnh', 'Chỉ mã', 'Chỉ thẻ', 'Không gì'], answer: 0, why: 'Bạn có mã để thách bạn bè cùng cảnh vườn thú.' },
        ],
        en: [
            { ask: 'In the zoo-find game, which areas do you search for Chip in?', options: ['Five zoo areas', 'Three areas', 'One area', 'Ten areas'], answer: 0, why: 'You search for Chip in five zoo areas, from the East African savanna to Antarctica.' },
            { ask: 'Each time you find Chip, what happens?', options: ['A card about a real animal opens', 'The game ends', 'You lose points', 'Nothing'], answer: 0, why: 'Each find opens a card about a real animal, with its source.' },
            { ask: 'Besides finding Chip, what else is there?', options: ['Codes to challenge a friend to the same scenes', 'Only codes', 'Only cards', 'Nothing'], answer: 0, why: 'There are codes to challenge a friend to the same scenes.' },
        ],
    },
    'g9k-color-lab': {
        vi: [
            { ask: 'Trong Phòng màu của Chip, bạn trộn gì để bắt màu mục tiêu?', options: ['Ba đèn, rồi ba loại mực', 'Chỉ đèn', 'Chỉ mực', 'Chỉ sơn'], answer: 0, why: 'Bạn trộn ba đèn, rồi ba loại mực để bắt đúng màu mục tiêu.' },
            { ask: 'Thêm đèn và thêm mực ảnh hưởng thế nào?', options: ['Thêm đèn sáng hơn, thêm mực tối hơn', 'Cả hai sáng hơn', 'Cả hai tối hơn', 'Không ảnh hưởng'], answer: 0, why: 'Thêm đèn làm màu sáng hơn, thêm mực làm màu tối hơn.' },
            { ask: 'Game có chế độ gì để đọc màu bằng lời?', options: ['Chế độ đọc màu bằng từ', 'Chỉ chế độ sáng', 'Chỉ chế độ tối', 'Không có'], answer: 0, why: 'Game có chế độ đọc màu bằng từ, và mã để bạn bè.' },
        ],
        en: [
            { ask: 'In the color lab, what do you mix to match the target colour?', options: ['Three lamps, then three inks', 'Only lamps', 'Only inks', 'Only paints'], answer: 0, why: 'You mix three lamps, then three inks, to match the target colour.' },
            { ask: 'What do adding lamps and adding ink do?', options: ['Lamps make it brighter, ink makes it darker', 'Both brighter', 'Both darker', 'No effect'], answer: 0, why: 'Adding lamps makes it brighter; adding ink makes it darker.' },
            { ask: 'What mode reads the colours in words?', options: ['A mode that reads colours in words', 'Only a light mode', 'Only a dark mode', 'No such mode'], answer: 0, why: 'There is a mode that reads colours in words, plus codes for friends.' },
        ],
    },
    'g9k-green-village': {
        vi: [
            { ask: 'Trong Chip Xây Làng Xanh, bạn đặt những gì lên bản đồ?', options: ['Nhà, đường, cây, cửa hàng, xưởng và trạm xe buýt', 'Chỉ nhà', 'Chỉ đường', 'Chỉ cây'], answer: 0, why: 'Bạn đặt nhà, đường, cây, cửa hàng, xưởng và trạm xe buýt lên bản đồ có sông và đồi.' },
            { ask: 'Bạn trồng cây để làm gì?', options: ['Làm mát các ngôi nhà', 'Che nắng', 'Trồng thực phẩm', 'Tạo tiếng ồn'], answer: 0, why: 'Bạn trồng cây để làm mát các ngôi nhà.' },
            { ask: 'Trạm xe buýt giúp gì?', options: ['Giảm mật độ giao thông', 'Tăng giao thông', 'Chặn đường', 'Làm chậm'], answer: 0, why: 'Trạm xe buýt giúp giảm mật độ giao thông.' },
        ],
        en: [
            { ask: 'In the green-village game, what do you place on the map?', options: ['Homes, roads, trees, shops, workshops and bus stops', 'Only homes', 'Only roads', 'Only trees'], answer: 0, why: 'You place homes, roads, trees, shops, workshops and bus stops on a map with a river and hills.' },
            { ask: 'What do you plant trees to do?', options: ['Cool the homes', 'Block the sun', 'Grow food', 'Make noise'], answer: 0, why: 'You plant trees to cool the homes.' },
            { ask: 'What do the bus stops help with?', options: ['Thin the traffic', 'Make traffic', 'Block roads', 'Slow down'], answer: 0, why: 'Bus stops help thin the traffic.' },
        ],
    },
    'g9k-chip-spine-disc': {
        vi: [
            { ask: 'Trong Chip tìm hiểu Thoát Vị, bạn chăm sóc gì?', options: ['Một đĩa đệm ở lưng dưới', 'Một trái tim', 'Một lá phổi', 'Một chiếc răng'], answer: 0, why: 'Bạn chăm sóc một đĩa đệm ở lưng dưới trong một ngày đi học, gõ chữ, nâng và ngủ.' },
            { ask: 'Khi bạn chọn một tư thế, điều gì xảy ra với đĩa đệm?', options: ['Đĩa bị ép hoặc hút nước', 'Đĩa lớn hơn', 'Đĩa nhỏ hơn', 'Đĩa dịch chuyển'], answer: 0, why: 'Khi bạn chọn tư thế, đĩa đệm bị ép hoặc hút nước.' },
            { ask: 'Điểm được ghi khi nào?', options: ['Khi lưng được thoải mái', 'Khi lưng mỏi', 'Luôn', 'Không bao giờ'], answer: 0, why: 'Điểm được ghi khi lưng được thoải mái.' },
        ],
        en: [
            { ask: 'In the spine-disc game, what do you look after?', options: ['A low-back disc', 'A heart', 'A lung', 'A tooth'], answer: 0, why: 'You look after a low-back disc through a day of school, typing, lifting and sleep.' },
            { ask: 'When you pick a position, what happens to the disc?', options: ['It gets squeezed or soaks up water', 'It grows', 'It shrinks', 'It moves'], answer: 0, why: 'When you pick a position, the disc gets squeezed or soaks up water.' },
            { ask: 'When is the score given?', options: ['When the back has it easy', 'When the back is tired', 'Always', 'Never'], answer: 0, why: 'The score is given when the back has it easy.' },
        ],
    },
    'g9k-chip-tallest-tower': {
        vi: [
            { ask: 'Trong Chip chinh phục tháp cao nhất Thế Giới, bạn xây tháp cao bao nhiêu?', options: ['400 m', '600 m', '828 m', '1000 m'], answer: 2, why: 'Bạn cùng Chip và các kỹ sư xây một tháp cao 828 m.' },
            { ask: 'Tháp được xây trong mấy giai đoạn?', options: ['Bốn', 'Sáu', 'Bảy', 'Tám'], answer: 1, why: 'Tháp được xây trong 6 giai đoạn.' },
            { ask: 'Công việc tốt hơn giúp gì?', options: ['Ít rung và nhiều điểm', 'Nhiều rung', 'Ít điểm', 'Không ảnh hưởng'], answer: 0, why: 'Công việc tốt hơn giúp tháp ít rung và được nhiều điểm hơn.' },
        ],
        en: [
            { ask: 'In the tallest-tower game, how tall is the tower you build?', options: ['400 m', '600 m', '828 m', '1000 m'], answer: 2, why: 'You build a tower 828 m tall with Chip and the engineers.' },
            { ask: 'How many stages is the tower built in?', options: ['Four', 'Six', 'Seven', 'Eight'], answer: 1, why: 'The tower is built in six stages.' },
            { ask: 'What does better work help with?', options: ['Less sway and more points', 'More sway', 'Less points', 'No effect'], answer: 0, why: 'Better work means less sway and more points.' },
        ],
    },
};

/** The quiz of one game, or undefined when it has none. */
export function gameQuiz(gameId: string): GameQuiz | undefined {
    return GAME_QUIZZES[gameId];
}
