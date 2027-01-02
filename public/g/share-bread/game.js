/** Năm Chiếc Bánh Hai Con Cá · màn hình và lượt chơi. Bản lưu và điểm ở core.js, hình ở art.js, lời kể ở text.js. */
(function () {
    'use strict';
    var C = window.BreadCore, A = window.BreadArt, TEXT = window.BREAD_TEXT, T = window.T, NS = 'http://www.w3.org/2000/svg';
    var VI = document.documentElement.lang === 'vi', L = VI ? 0 : 1;
    var $ = function (id) { return document.getElementById(id); };
    var stage = $('stage'), tip = $('tip'), hands = $('hands'), card = $('card'), fx = $('fx'), ask = $('ask'), fedBox = $('fed'), dots = $('dots');
    var kept = C.clean(null), svg = null, groups = [], wave = 0, left = 0, served = 0, score = 0, held = 'b', spawner = null, inRound = false, crumbs = 0;

    /* ---------- âm thanh ---------- */
    var audio = null, muted = false;
    try { muted = localStorage.getItem('bread-muted') === '1'; } catch (e) { /* không lưu được thì thôi */ }
    function tone(freqs, type, gap) {
        if (muted) return;
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            if (audio.state === 'suspended') audio.resume();
            freqs.forEach(function (f, i) {
                var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * (gap || 0.08);
                o.type = type || 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
                o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.27);
            });
        } catch (e) { /* máy không phát được */ }
    }
    function paintSound() { $('sound').textContent = muted ? '🔇' : '🔊'; $('sound').setAttribute('aria-label', T('Âm thanh', 'Sound')); $('sound').setAttribute('aria-pressed', String(!muted)); }
    $('sound').onclick = function () { muted = !muted; try { localStorage.setItem('bread-muted', muted ? '1' : '0'); } catch (e) { /* bỏ qua */ } paintSound(); };

    /* ---------- cảnh ---------- */
    function askBubble(t, w) {
        var two = w.b && w.f, bw = two ? 64 : 38, y = t.y - 56 * t.s, out = '<g class="ask"><rect x="' + (t.x - bw / 2) + '" y="' + (y - 14) + '" width="' + bw + '" height="28" rx="14"/>';
        if (w.b) out += A.bread(t.x - (two ? 14 : 0), y, 1.2);
        if (w.f) out += A.fish(t.x + (two ? 15 : 0), y, 1.1);
        return out + '</g>';
    }
    function build() {
        svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '0 0 300 372'); svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = A.hill() + A.SPOTS.map(function (t, i) {
            return '<g class="grp" data-i="' + i + '"><g class="folk">' + A.group(i) + '</g><g class="had">' + A.bread(t.x - 8 * t.s, t.y - 16 * t.s, 0.7 * t.s) + A.fish(t.x + 10 * t.s, t.y - 15 * t.s, 0.6 * t.s) + '</g><g class="slot"></g><rect class="hit" x="' + (t.x - 42) + '" y="' + (t.y - 66 * t.s) + '" width="84" height="' + (70 * t.s) + '"/></g>';
        }).join('') + '<g id="left"></g>';
        stage.textContent = ''; stage.appendChild(svg);
        groups = A.SPOTS.map(function (_, i) { return { el: svg.querySelector('.grp[data-i="' + i + '"]'), want: null, at: 0 }; });
        groups.forEach(function (g, i) { g.el.addEventListener('pointerdown', function () { serve(i); }); });
    }
    function centre(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function burst(x, y, count) {
        for (var i = 0; i < count; i++) {
            var p = document.createElement('i'), a = Math.PI * 2 * i / count, d = 30 + Math.random() * 50;
            p.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:hsl(' + (35 + Math.floor(Math.random() * 30)) + ',100%,' + (60 + Math.floor(Math.random() * 25)) + '%);--x:' + Math.cos(a) * d + 'px;--y:' + Math.sin(a) * d + 'px';
            fx.appendChild(p); setTimeout(p.remove.bind(p), 850);
        }
    }
    function rise(x, y, text) { var b = document.createElement('b'); b.textContent = text; b.style.left = x + 'px'; b.style.top = y + 'px'; fx.appendChild(b); setTimeout(b.remove.bind(b), 950); }
    /** A loaf or a fish goes from the basket to the group. */
    function fly(kind, from, to) {
        var s = document.createElementNS(NS, 'svg');
        s.setAttribute('viewBox', '-17 -12 34 24'); s.innerHTML = kind === 'b' ? A.bread(0, 0, 1.4) : A.fish(0, 0, 1.3);
        s.style.transform = 'translate(' + (from.x - 17) + 'px,' + (from.y - 12) + 'px)';
        fx.appendChild(s);
        requestAnimationFrame(function () { requestAnimationFrame(function () { s.style.transform = 'translate(' + (to.x - 17) + 'px,' + (to.y - 12) + 'px) scale(.7)'; }); });
        setTimeout(s.remove.bind(s), 360);
    }
    function paintHands() {
        $('giveBread').innerHTML = '<svg viewBox="0 0 120 70">' + A.basket(60, 48, 2.6) + [[30, 30], [48, 22], [66, 28], [84, 21], [96, 32]].map(function (q) { return A.bread(q[0], q[1], 1.25); }).join('') + '</svg>';
        $('giveFish').innerHTML = '<svg viewBox="0 0 120 70">' + A.basket(60, 48, 2.6) + A.fish(44, 26, 1.7) + A.fish(78, 22, 1.7) + '</svg>';
        $('giveBread').setAttribute('aria-label', T('Năm chiếc bánh', 'Five loaves')); $('giveFish').setAttribute('aria-label', T('Hai con cá', 'Two fish'));
        $('giveBread').classList.toggle('held', held === 'b'); $('giveFish').classList.toggle('held', held === 'f');
    }
    function hold(kind) { held = kind; tone([520]); paintHands(); }
    $('giveBread').addEventListener('pointerdown', function () { hold('b'); });
    $('giveFish').addEventListener('pointerdown', function () { hold('f'); });
    function say(text) { tip.textContent = text; }
    function people() { return (wave * C.GROUPS + served) * C.PEOPLE; }
    function paintFed() {
        fedBox.textContent = '🍞 ' + window.num(people()) + ' / ' + window.num(C.WAVES * C.GROUPS * C.PEOPLE);
        fedBox.classList.remove('bump'); void fedBox.offsetWidth; fedBox.classList.add('bump');
    }
    function paintDots() {
        dots.textContent = '';
        for (var n = 0; n < C.WAVES; n++) { var li = document.createElement('li'); li.className = n === wave ? 'here' : n < kept.done ? 'on' : ''; dots.appendChild(li); }
    }
    function save(how) { var o = how || {}; o.progress = kept.done; window.G9K.save(kept, o); }

    /* ---------- một đợt chia ---------- */
    function spawn() {
        if (document.hidden || !left) return;
        var waiting = groups.filter(function (g) { return g.want; }).length, free = [];
        if (waiting >= C.pace(wave).atOnce || waiting >= left) return;
        groups.forEach(function (g, i) { if (!g.want && !g.el.classList.contains('fed')) free.push(i); });
        if (!free.length) return;
        var i = free[Math.floor(Math.random() * free.length)], g = groups[i];
        g.want = C.want(wave, Math.random()); g.at = performance.now();
        g.el.querySelector('.slot').innerHTML = askBubble(A.SPOTS[i], g.want);
        g.el.classList.add('want');
    }
    function serve(i) {
        var g = groups[i];
        if (!g.want || !card.hidden) return;
        if (!g.want[held]) {
            g.el.classList.remove('no'); void g.el.getBBox(); g.el.classList.add('no');
            tone([230], 'triangle');
            say(held === 'b' ? T('Nhóm này đang chờ cá. Chạm giỏ cá trước nhé.', 'This group is waiting for fish. Tap the fish basket first.') : T('Nhóm này đang chờ bánh. Chạm giỏ bánh trước nhé.', 'This group is waiting for bread. Tap the bread basket first.'));
            return;
        }
        var btn = held === 'b' ? $('giveBread') : $('giveFish'), to = centre(g.el.querySelector('.folk'));
        fly(held, centre(btn), to);
        btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
        g.want[held] = 0; tone([640, 820]);
        if (g.want.b || g.want.f) { g.el.querySelector('.slot').innerHTML = askBubble(A.SPOTS[i], g.want); return; }
        var got = C.points(performance.now() - g.at);
        g.want = null; g.el.classList.remove('want', 'no'); g.el.classList.add('fed'); g.el.querySelector('.slot').textContent = '';
        score += got; served++; left--;
        burst(to.x, to.y, 8); rise(to.x, to.y - 20, '+' + got);
        paintFed();
        say(T('Còn ' + left + ' nhóm', left + (left === 1 ? ' group left' : ' groups left')));
        if (!left) { setTimeout(endWave, 700); return; }
        setTimeout(function () { g.el.classList.remove('fed'); }, 1400);
        kept.now = { w: wave, n: served, s: score }; save();
    }
    function startWave(w, resume) {
        wave = w; served = resume ? resume.n : 0; score = resume ? resume.s : 0; left = C.GROUPS - served; held = 'b';
        card.hidden = true; hands.hidden = false; fedBox.hidden = false; dots.hidden = false; $('back').hidden = false;
        build(); paintHands(); paintFed(); paintDots();
        say(w === 0 ? T('Chạm nhóm đang giơ tay xin bánh', 'Tap a group that asks for bread') : T('Chạm giỏ bánh hoặc giỏ cá, rồi chạm nhóm đang chờ', 'Tap the bread or the fish basket, then a group that waits'));
        clearInterval(spawner); spawner = setInterval(spawn, C.pace(w).every); spawn();
        inRound = true; window.G9K.roundStart();
    }
    function endWave() {
        clearInterval(spawner);
        kept.best[wave] = Math.max(kept.best[wave] || 0, score); kept.done = Math.max(kept.done, wave + 1); kept.now = null;
        save();
        if (inRound) { inRound = false; window.G9K.roundEnd(score, { stats: { wave: wave + 1, groups: C.GROUPS } }); }
        tone([523, 659, 784, 1047], 'sine', 0.12);
        if (wave === C.WAVES - 1) { gather(); return; }
        hands.hidden = true;
        show(T('Đợt ' + (wave + 1) + ' xong', 'Round ' + (wave + 1) + ' done'), TEXT.after[wave][L], T('Điểm', 'Score') + ': ' + window.num(score) + ' · ' + window.num((wave + 1) * C.GROUPS * C.PEOPLE) + T(' người đã có phần', ' people have eaten'), T('Chia tiếp', 'Keep sharing'), function () { startWave(wave + 1); });
    }
    /** After the last round: twelve baskets of what is left. */
    function gather() {
        hands.hidden = true; crumbs = 0;
        groups.forEach(function (g) { g.el.classList.add('fed'); });
        say(TEXT.gather[L]);
        var box = svg.querySelector('#left'), html = '';
        window.shuffle(A.SPOTS.slice()).forEach(function (t, n) { html += '<g class="crumb" data-n="' + n + '" style="animation-delay:' + (n * 0.05) + 's">' + A.bread(t.x + (n % 2 ? 30 : -30), t.y + 8, 1.5) + '<rect class="hit" x="' + (t.x + (n % 2 ? 30 : -30) - 22) + '" y="' + (t.y - 14) + '" width="44" height="44" fill="transparent" stroke="none"/></g>'; });
        box.innerHTML = html;
        box.querySelectorAll('.crumb').forEach(function (c) {
            c.addEventListener('pointerdown', function () {
                var at = centre(c); c.remove(); crumbs++; tone([700 + crumbs * 30]); burst(at.x, at.y, 6);
                say('🧺 ' + crumbs + ' / 12');
                if (crumbs === 12) setTimeout(function () {
                    show(T('Mọi người đều được ăn no', 'Everyone ate and had enough'), TEXT.end[L], T('Tổng điểm', 'Total score') + ': ' + window.num(C.total(kept)), T('Xong', 'Done'), home);
                    burst(window.innerWidth / 2, window.innerHeight / 3, 30);
                }, 500);
            });
        });
    }

    /* ---------- thẻ lời kể ---------- */
    function show(head, story, points, button, then, from) {
        card.hidden = false;
        $('from').textContent = from || T('Theo sách Tin Mừng', 'As the Gospels tell');
        $('head').textContent = head; $('story').textContent = story; $('points').textContent = points; $('points').hidden = !points;
        $('go').textContent = button; $('go').onclick = then; $('restart').hidden = true;
        say('');
    }
    function home() {
        clearInterval(spawner);
        wave = Math.min(kept.now ? kept.now.w : kept.done, C.WAVES - 1); served = kept.now ? kept.now.n : 0;
        build(); hands.hidden = true; fedBox.hidden = true; dots.hidden = true; $('back').hidden = true;
        var all = kept.done >= C.WAVES && !kept.now;
        show(T('Năm Chiếc Bánh Hai Con Cá', 'Five Loaves and Two Fish'), TEXT.intro[L],
            all ? T('Bạn đã chia đủ mười đợt. Tổng điểm: ', 'You have shared all ten rounds. Total score: ') + window.num(C.total(kept)) : kept.done || kept.now ? T('Đợt ', 'Round ') + (wave + 1) + ' / ' + C.WAVES : '',
            kept.now ? T('Chia tiếp', 'Continue') : all ? T('Chia lại', 'Share again') : kept.done ? T('Chia đợt ' + (wave + 1), 'Share round ' + (wave + 1)) : T('Bắt đầu', 'Start'),
            function () { if (kept.now) startWave(kept.now.w, kept.now); else startWave(all ? 0 : wave); });
        $('restart').hidden = !kept.done && !kept.now; $('restart').textContent = T('Chia lại từ đầu', 'Start over');
    }
    $('back').setAttribute('aria-label', T('Về màn đầu', 'Back to the start'));
    $('back').onclick = function () { if (inRound) { inRound = false; window.G9K.roundEnd(); } home(); };
    $('restart').onclick = function () {
        $('askText').textContent = T('Chia lại từ đầu? Các đợt đã xong sẽ về không. Điểm cao nhất của bạn vẫn giữ.', 'Start over? The rounds you finished go back to zero. Your best scores stay.');
        $('askNo').textContent = T('Không', 'No'); $('askYes').textContent = T('Có, chia lại', 'Yes, start over');
        ask.hidden = false; $('askNo').focus();
    };
    $('askNo').onclick = function () { ask.hidden = true; };
    $('askYes').onclick = function () { ask.hidden = true; kept = C.clean({ best: kept.best }); save({ restart: true }); home(); };

    document.title = T('Năm Chiếc Bánh Hai Con Cá', 'Five Loaves and Two Fish');
    paintSound();
    window.G9K.load({ progress: C.reached, show: C.label, round: ['now'] }).then(function (o) { kept = C.clean(o); home(); window.G9K.ready(); });
})();
