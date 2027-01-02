/**
 * Năm Chiếc Bánh Hai Con Cá · lời kể, tiếng Việt và tiếng Anh. Kể theo bốn sách Tin Mừng bằng lời thường:
 * không trích nguyên văn, không ghi chương câu (docs/quy-tac/02, A6). Lời do AI soạn, chờ người am hiểu đọc kiểm.
 */
(function (root) {
    'use strict';
    var TEXT = {
        intro: ['Một đám đông rất lớn theo nghe Đức Giêsu tới chiều mà chưa có gì ăn. Một em bé mang tới năm chiếc bánh và hai con cá. Bạn hãy giúp chia cho mọi người.',
            'A great crowd listened to Jesus until evening and had nothing to eat. A boy brought five loaves and two fish. Help share them with everyone.'],
        /** One line after each round of sharing. */
        after: [
            ['Mọi người ngồi xuống thành từng nhóm trên bãi cỏ xanh.', 'Everyone sat down in groups on the green grass.'],
            ['Bánh của em bé làm bằng lúa mạch.', 'The boy’s loaves were made of barley.'],
            ['Một môn đệ đã nhẩm tính: hai trăm ngày công cũng không mua đủ bánh cho chừng ấy người.', 'One disciple had worked it out: two hundred days’ wages would not buy enough bread for so many.'],
            ['Đức Giêsu cầm lấy bánh, dâng lời tạ ơn, rồi trao cho các môn đệ đem chia.', 'Jesus took the loaves, gave thanks, and handed them to the disciples to share out.'],
            ['Cá cũng được chia như vậy, ai muốn bao nhiêu tuỳ ý.', 'The fish were shared the same way, as much as anyone wanted.'],
            ['Các môn đệ đi từng nhóm mà trao bánh.', 'The disciples went from group to group with the bread.'],
            ['Chia tới đâu, mọi người có phần tới đó.', 'Wherever the sharing went, people had their part.'],
            ['Sách kể rằng hôm ấy có khoảng năm nghìn người đàn ông, chưa kể phụ nữ và trẻ em.', 'The Gospels tell of about five thousand men that day, besides women and children.'],
            ['Trời đã về chiều, và vẫn còn bánh để chia.', 'Evening was falling, and there was still bread to share.'],
            ['Mọi người đều được ăn no.', 'Everyone ate and had enough.']
        ],
        gather: ['Hãy thu những miếng còn thừa cho khỏi phí.', 'Now gather what is left over, so nothing is wasted.'],
        end: ['Những miếng còn thừa thu lại được mười hai giỏ đầy.', 'The pieces left over filled twelve baskets.']
    };
    root.BREAD_TEXT = TEXT;
    if (typeof module !== 'undefined' && module.exports) module.exports = TEXT;
})(typeof window !== 'undefined' ? window : globalThis);
