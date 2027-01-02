/** Ghép Cặp Khoa Học: 3 màn, mỗi màn 5 cặp. Đúng +100, sai -20, điểm không âm. */
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var board = $('board'), stage = $('stage'), links = $('links'), status = $('status'), go = $('go');
    var steps = $('steps'), scoreBox = $('score'), soundBtn = $('sound'), intro = $('intro'), end = $('end'), topic = $('topic'), fx = $('fx');
    var draw = window.SM_draw;
    var COLORS = [['#ffe0e6', '#e8456b'], ['#d9f7df', '#1f9d55'], ['#dcecff', '#2f6fe0'], ['#ffecc7', '#e08a00'], ['#eee2ff', '#8152d9']];
    var rounds = [], round = 0, score = 0, left = 0, picked = null, misses = {}, matched = [];

    /* ---------- âm thanh ---------- */
    var audio = null, muted = false;
    try { muted = localStorage.getItem('sm-muted') === '1'; } catch (e) { /* không lưu được thì thôi */ }
    function tone(freqs, type) {
        if (muted) return;
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            if (audio.state === 'suspended') audio.resume();
            freqs.forEach(function (f, i) {
                var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.09;
                o.type = type || 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
                o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.22);
            });
        } catch (e) { /* máy không phát được */ }
    }
    function paintSound() {
        soundBtn.textContent = muted ? '🔇' : '🔊';
        soundBtn.setAttribute('aria-pressed', String(!muted));
    }
    soundBtn.onclick = function () {
        muted = !muted;
        try { localStorage.setItem('sm-muted', muted ? '1' : '0'); } catch (e) { /* bỏ qua */ }
        paintSound();
    };
    paintSound();

    /* ---------- hiệu ứng ---------- */
    function burst(x, y, count) {
        for (var i = 0; i < count; i++) {
            var p = document.createElement('i'), a = Math.PI * 2 * i / count, d = 40 + Math.random() * 60;
            p.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:hsl(' + Math.floor(Math.random() * 360) + ',95%,65%);--x:' + Math.cos(a) * d + 'px;--y:' + Math.sin(a) * d + 'px';
            fx.appendChild(p);
            setTimeout(p.remove.bind(p), 850);
        }
    }
    function float(x, y, text) {
        var b = document.createElement('b');
        b.textContent = text; b.style.left = x + 'px'; b.style.top = y + 'px';
        fx.appendChild(b);
        setTimeout(b.remove.bind(b), 950);
    }
    function setScore(value) {
        score = value;
        scoreBox.lastElementChild.textContent = score;
        scoreBox.classList.remove('bump'); void scoreBox.offsetWidth; scoreBox.classList.add('bump');
    }

    /* ---------- đường nối ---------- */
    function line(pair) {
        var box = stage.getBoundingClientRect(), a = pair.term.getBoundingClientRect(), b = pair.meaning.getBoundingClientRect();
        var x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top, x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top, m = (x1 + x2) / 2;
        return 'M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2;
    }
    function connect(pair) {
        var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('pathLength', '1'); p.setAttribute('stroke', pair.color); p.setAttribute('d', line(pair));
        links.appendChild(p);
        pair.path = p;
    }
    window.addEventListener('resize', function () { matched.forEach(function (m) { m.path.setAttribute('d', line(m)); }); });

    /* ---------- chơi ---------- */
    function shuffle(a) {
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
    }
    function tile(text, key, side, order) {
        var b = document.createElement('button'), label = document.createElement('span');
        b.type = 'button'; b.className = 'card ' + side; b.dataset.key = key;
        b.style.animationDelay = (order * 0.06) + 's';
        if (side === 'term') b.innerHTML = draw(text);
        label.textContent = text;
        b.appendChild(label);
        b.onclick = function () { choose(b, side); };
        // Hết hiệu ứng hiện ra thì gỡ độ trễ, để rung sai chạy ngay.
        b.addEventListener('animationend', function () { b.style.animationDelay = ''; });
        board.appendChild(b);
    }
    function show() {
        var r = rounds[round], keys = r.pairs.map(function (_, i) { return i; });
        board.textContent = ''; links.textContent = ''; matched = []; misses = {}; picked = null; left = keys.length;
        go.hidden = true; intro.hidden = true; end.hidden = true;
        stage.hidden = false; topic.hidden = false; steps.hidden = false; scoreBox.hidden = false;
        document.body.dataset.theme = String(round % 3);
        topic.textContent = r.name;
        for (var i = 0; i < steps.children.length; i++) steps.children[i].className = i <= round ? 'on' : '';
        status.textContent = 'Màn ' + (round + 1) + '/' + rounds.length + ': chạm một hình, rồi chạm ý khớp.';
        shuffle(keys.slice()).forEach(function (i, n) { tile(r.pairs[i][0], i, 'term', n); });
        shuffle(keys.slice()).forEach(function (i, n) { tile(r.pairs[i][1], i, 'meaning', n + 2); });
    }
    function choose(b, side) {
        if (b.classList.contains('done')) return;
        if (side === 'term') {
            if (picked) picked.classList.remove('picked');
            picked = b; b.classList.add('picked');
            tone([520]);
            return;
        }
        if (!picked) { status.textContent = 'Chọn một hình bên trái trước nhé.'; return; }
        var key = picked.dataset.key;
        if (key !== b.dataset.key) {
            setScore(Math.max(0, score - 20));
            status.textContent = 'Chưa khớp, thử lại nhé.';
            b.classList.add('wrong'); tone([220, 180], 'triangle');
            if (navigator.vibrate) navigator.vibrate(60);
            setTimeout(function () { b.classList.remove('wrong'); }, 420);
            // Sai hai lần cùng một hình: ô đúng nhấp nháy.
            misses[key] = (misses[key] || 0) + 1;
            if (misses[key] >= 2) {
                var right = board.querySelector('.meaning[data-key="' + key + '"]');
                if (right) { right.classList.add('hint'); status.textContent = 'Gợi ý: xem ô đang nhấp nháy.'; }
            }
            return;
        }
        var color = COLORS[(rounds[round].pairs.length - left) % COLORS.length], pair = { term: picked, meaning: b, color: color[1] };
        [picked, b].forEach(function (x) {
            x.classList.remove('picked', 'hint'); x.classList.add('done'); x.disabled = true;
            x.style.setProperty('--pair', color[0]); x.style.setProperty('--line', color[1]);
        });
        picked = null; left--;
        setScore(score + 100);
        connect(pair); matched.push(pair);
        var at = b.getBoundingClientRect(), x = at.left + at.width / 2, y = at.top + at.height / 2;
        burst(x, y, 14); float(x, y, '+100');
        tone([660, 880]);
        status.textContent = 'Đúng rồi!';
        if (left) return;
        round++;
        tone([523, 659, 784, 1047]);
        if (round < rounds.length) {
            status.textContent = 'Xong màn ' + round + '!';
            go.textContent = 'Màn tiếp theo';
            go.hidden = false;
        } else {
            G9K.roundEnd(score);
            go.hidden = true;
            setTimeout(finish, 900);
        }
    }
    function finish() {
        var best = rounds.reduce(function (n, r) { return n + r.pairs.length * 100; }, 0);
        var stars = score >= best - 60 ? 3 : score >= best - 300 ? 2 : 1;
        stage.hidden = true; topic.hidden = true; steps.hidden = true; scoreBox.hidden = true; end.hidden = false;
        end.querySelectorAll('.stars span').forEach(function (s, i) {
            s.className = i < stars ? 'on' : '';
            s.style.animationDelay = (i * 0.25) + 's';
        });
        end.querySelector('.total').textContent = 'Điểm của bạn: ' + score;
        end.querySelector('.found').innerHTML = rounds.map(function (r) { return r.pairs.map(function (p) { return draw(p[0]); }).join(''); }).join('');
        status.textContent = 'Bạn đã ghép đúng cả ' + best / 100 + ' cặp.';
        go.textContent = 'Chơi lại';
        go.hidden = false;
        burst(window.innerWidth / 2, window.innerHeight / 3, 36);
    }
    go.onclick = function () {
        if (round === 0 || round >= rounds.length) { round = 0; setScore(0); G9K.roundStart(); }
        show();
    };

    // Màn mở đầu: sáu hình trôi nhẹ.
    [['Tim', 4, 6, 30], ['Sao Mộc', 34, 0, 34], ['Lục lạp', 70, 10, 28], ['Não', 10, 55, 30], ['Ti thể', 43, 48, 24], ['Sao Hải Vương', 70, 58, 26]].forEach(function (h, i) {
        var el = document.createElement('i');
        el.innerHTML = draw(h[0]);
        el.style.cssText = 'left:' + h[1] + '%;top:' + h[2] + '%;width:' + h[3] + '%;animation-delay:' + (-i * 0.7) + 's';
        $('hero').appendChild(el);
    });

    go.disabled = true;
    fetch('data.json').then(function (res) {
        if (!res.ok) throw new Error('data');
        return res.json();
    }).then(function (d) { rounds = d.rounds; go.disabled = false; G9K.ready(); })
        .catch(function () { status.textContent = 'Chưa tải được câu hỏi. Bạn tải lại trang nhé.'; });
})();
