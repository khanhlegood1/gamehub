/**
 * 9 Ô Kính Nhiệm Màu · lời kể, tiếng Việt và tiếng Anh. Kể theo bốn sách Tin Mừng bằng lời thường:
 * không trích nguyên văn, không ghi chương câu (docs/quy-tac/02, A6). Lời do AI soạn, chờ người am hiểu đọc kiểm.
 */
(function (root) {
    'use strict';
    var TEXT = [
        ['Bê-lem', 'Bethlehem',
            'Đức Giêsu chào đời ở Bê-lem, trong một chuồng gia súc, và được đặt nằm trong máng cỏ vì quán trọ đã hết chỗ.',
            'Jesus was born in Bethlehem, in a stable, and laid in a manger because there was no room at the inn.'],
        ['Theo ngôi sao', 'Following the star',
            'Những nhà chiêm tinh từ phương Đông thấy một ngôi sao lạ và lên đường đi tìm. Ngôi sao dẫn họ tới nơi hài nhi ở; họ dâng tặng vàng, nhũ hương và mộc dược.',
            'Wise men from the East saw a new star and set out to follow it. It led them to the child, and they gave him gold, frankincense and myrrh.'],
        ['Na-da-rét', 'Nazareth',
            'Đức Giêsu lớn lên ở Na-da-rét, một làng nhỏ miền Ga-li-lê. Người trong làng gọi Người là con bác thợ mộc.',
            'Jesus grew up in Nazareth, a small village in Galilee. People there knew him as the carpenter’s son.'],
        ['Sông Gio-đan', 'The River Jordan',
            'Khoảng ba mươi tuổi, Đức Giêsu đến sông Gio-đan để ông Gio-an làm phép rửa. Sách kể rằng khi ấy Thần Khí ngự xuống như một con chim bồ câu.',
            'At about thirty, Jesus came to the River Jordan to be baptised by John. The Gospels tell that the Spirit came down like a dove.'],
        ['Hồ Ga-li-lê', 'The Sea of Galilee',
            'Bên hồ Ga-li-lê, Đức Giêsu gặp những người đánh cá đang thả lưới. Người mời họ đi theo, và họ bỏ lưới mà đi.',
            'By the Sea of Galilee, Jesus met fishermen casting their nets. He asked them to follow him, and they left their nets and went.'],
        ['Năm chiếc bánh, hai con cá', 'Five loaves and two fish',
            'Một đám đông rất lớn theo nghe Đức Giêsu tới chiều mà chưa có gì ăn. Một em bé có năm chiếc bánh và hai con cá; sách kể rằng từ chừng ấy, mọi người đều được ăn no.',
            'A great crowd listened to Jesus until evening and had nothing to eat. A boy had five loaves and two fish; the Gospels tell that from these, everyone ate their fill.'],
        ['Vào Giê-ru-sa-lem', 'Entering Jerusalem',
            'Đức Giêsu cưỡi một con lừa con vào thành Giê-ru-sa-lem. Dân chúng trải áo và cành lá trên đường để đón Người.',
            'Jesus rode into Jerusalem on a young donkey. People spread their cloaks and branches on the road to welcome him.'],
        ['Bữa tối cuối cùng', 'The Last Supper',
            'Trong bữa tối cuối cùng với mười hai môn đệ, Đức Giêsu bẻ bánh và trao chén cho các ông. Người dặn họ hãy thương yêu nhau.',
            'At his last supper with the twelve disciples, Jesus broke bread and shared the cup with them. He told them to love one another.'],
        ['Đồi Sọ và mộ trống', 'Calvary and the empty tomb',
            'Đức Giêsu bị đóng đinh trên thập giá ở đồi Sọ và được an táng trong một ngôi mộ đá. Sáng sớm ngày thứ ba, những người phụ nữ ra mộ thì thấy tảng đá đã lăn ra và ngôi mộ trống.',
            'Jesus was crucified at Calvary and buried in a rock tomb. Early on the third day, the women came to the tomb and found the stone rolled away and the tomb empty.']
    ];
    root.GLASS_TEXT = TEXT;
    if (typeof module !== 'undefined' && module.exports) module.exports = TEXT;
})(typeof window !== 'undefined' ? window : globalThis);
