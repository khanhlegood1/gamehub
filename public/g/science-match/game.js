/** Ghép Cặp Khoa Học: 3 màn, mỗi màn 5 cặp. Đúng +100, sai -20, điểm không âm. */
(function () {
    'use strict';
    var board = document.getElementById('board'), status = document.getElementById('status'), go = document.getElementById('go');
    var rounds = [], round = 0, score = 0, left = 0, picked = null;

    function shuffle(a) {
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
    }
    function tile(text, key, side) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = text; b.className = side; b.dataset.key = key;
        b.onclick = function () { choose(b, side); };
        board.appendChild(b);
    }
    function show() {
        var r = rounds[round], keys = r.pairs.map(function (_, i) { return i; });
        board.textContent = ''; picked = null; left = keys.length; go.hidden = true;
        status.textContent = 'Màn ' + (round + 1) + '/' + rounds.length + ': ' + r.name + '. Điểm: ' + score;
        shuffle(keys.slice()).forEach(function (i) { tile(r.pairs[i][0], i, 'term'); });
        shuffle(keys.slice()).forEach(function (i) { tile(r.pairs[i][1], i, 'meaning'); });
    }
    function choose(b, side) {
        if (b.classList.contains('done')) return;
        if (side === 'term') {
            if (picked) picked.classList.remove('picked');
            picked = b; b.classList.add('picked');
            return;
        }
        if (!picked) { status.textContent = 'Chọn một ô bên trái trước nhé.'; return; }
        if (picked.dataset.key !== b.dataset.key) {
            score = Math.max(0, score - 20);
            status.textContent = 'Chưa khớp, thử lại nhé. Điểm: ' + score;
            b.classList.add('wrong');
            setTimeout(function () { b.classList.remove('wrong'); }, 400);
            return;
        }
        score += 100; left--;
        [picked, b].forEach(function (x) { x.classList.remove('picked'); x.classList.add('done'); x.disabled = true; });
        picked = null;
        status.textContent = 'Đúng rồi! Điểm: ' + score;
        if (left) return;
        round++;
        if (round < rounds.length) { go.textContent = 'Màn tiếp theo'; }
        else { G9K.roundEnd(score); status.textContent = 'Hoàn thành! Điểm của bạn: ' + score; go.textContent = 'Chơi lại'; }
        go.hidden = false;
    }
    go.onclick = function () {
        if (round === 0 || round >= rounds.length) { round = 0; score = 0; G9K.roundStart(); }
        show();
    };

    go.disabled = true;
    fetch('data.json').then(function (res) {
        if (!res.ok) throw new Error('data');
        return res.json();
    }).then(function (d) { rounds = d.rounds; go.disabled = false; G9K.ready(); })
        .catch(function () { status.textContent = 'Chưa tải được câu hỏi. Bạn tải lại trang nhé.'; });
})();
