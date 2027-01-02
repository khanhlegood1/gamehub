/** 9 Ô Kính Nhiệm Màu · màn hình, kéo thả, lượt chơi. Bản lưu và điểm ở core.js, hình ở scenes.js, lời kể ở text.js. */
(function () {
    'use strict';
    var C = window.GlassCore, SCENES = window.GLASS_SCENES, TEXT = window.GLASS_TEXT, ARCH = window.GLASS_ARCH, T = window.T;
    var VI = document.documentElement.lang === 'vi', NS = 'http://www.w3.org/2000/svg';
    var $ = function (id) { return document.getElementById(id); };
    var home = $('home'), play = $('play'), gallery = $('gallery'), stage = $('stage'), tray = $('tray'), told = $('told'), tip = $('tip'), fx = $('fx'), ask = $('ask');
    var kept = C.clean(null), at = -1, scene = null, win = null, boxes = {}, placed = {}, slots = [], rest = [], seconds = 0, idle = 0, clock = null, inRound = false, picked = null, drag = null, clips = 0;

    /* ---------- âm thanh ---------- */
    var audio = null, muted = false;
    try { muted = localStorage.getItem('glass-muted') === '1'; } catch (e) { /* không lưu được thì thôi */ }
    function tone(freqs, type, gap) {
        if (muted) return;
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            if (audio.state === 'suspended') audio.resume();
            freqs.forEach(function (f, i) {
                var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * (gap || 0.09);
                o.type = type || 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.11, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
                o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.3);
            });
        } catch (e) { /* máy không phát được */ }
    }
    function paintSound() { $('sound').textContent = muted ? '🔇' : '🔊'; $('sound').setAttribute('aria-label', T('Âm thanh', 'Sound')); $('sound').setAttribute('aria-pressed', String(!muted)); }
    $('sound').onclick = function () { muted = !muted; try { localStorage.setItem('glass-muted', muted ? '1' : '0'); } catch (e) { /* bỏ qua */ } paintSound(); };

    /* ---------- vẽ ---------- */
    function panes(piece) { return piece.paths.map(function (q) { return '<path d="' + q[0] + '" fill="' + q[1] + '"' + (q[2] ? ' opacity="' + q[2] + '"' : '') + '/>'; }).join(''); }
    function clip() { var id = 'gc' + (++clips); return { id: id, def: '<defs><clipPath id="' + id + '"><path d="' + ARCH + '"/></clipPath></defs>' }; }
    /** One window. `open(id)` says which panes are already set. */
    function windowSvg(sc, open) {
        var svg = document.createElementNS(NS, 'svg'), c = clip();
        svg.setAttribute('viewBox', '-14 -14 328 428'); svg.setAttribute('class', 'win'); svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = c.def + '<path d="M-12 412 V150 A162 162 0 0 1 312 150 V412Z" fill="#b9a98a" stroke="#6f6350" stroke-width="3"/><g clip-path="url(#' + c.id + ')">' +
            sc.pieces.map(function (p) { return '<g class="pane' + (open(p.id) ? '' : ' empty') + '" data-id="' + p.id + '">' + panes(p) + '</g>'; }).join('') +
            '</g><path d="' + ARCH + '" fill="none" stroke="#15162b" stroke-width="7"/>';
        return svg;
    }
    function pieceOf(id) { for (var i = 0; i < scene.pieces.length; i++) if (scene.pieces[i].id === id) return scene.pieces[i]; return null; }
    /** A loose piece, drawn in its own box and cut by the arch like in the window. */
    function loose(id, cls) {
        var svg = document.createElementNS(NS, 'svg'), b = boxes[id], c = clip();
        svg.setAttribute('viewBox', (b.x - 3) + ' ' + (b.y - 3) + ' ' + (b.w + 6) + ' ' + (b.h + 6));
        if (cls) svg.setAttribute('class', cls);
        svg.innerHTML = c.def + '<g clip-path="url(#' + c.id + ')">' + panes(pieceOf(id)) + '</g>';
        return svg;
    }
    function measure() {
        boxes = {};
        win.querySelectorAll('.pane').forEach(function (g) {
            var b = g.getBBox(), x0 = Math.max(0, b.x), y0 = Math.max(0, b.y), x1 = Math.min(300, b.x + b.width), y1 = Math.min(400, b.y + b.height);
            boxes[g.dataset.id] = { x: x0, y: y0, w: Math.max(8, x1 - x0), h: Math.max(8, y1 - y0) };
        });
    }
    /** Where the drawing really is on the screen: the element may be larger than what is drawn in it. */
    function geometry() { var m = win.getScreenCTM(); return { m: m, k: m.a, near: Math.max(30, 328 * m.a * 0.16) }; }
    function homeOf(id, g) { var b = boxes[id], x = b.x + b.w / 2, y = b.y + b.h / 2; return { x: g.m.a * x + g.m.e, y: g.m.d * y + g.m.f }; }
    function burst(x, y, count) {
        for (var i = 0; i < count; i++) {
            var p = document.createElement('i'), a = Math.PI * 2 * i / count, d = 36 + Math.random() * 60;
            p.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:hsl(' + (35 + Math.floor(Math.random() * 30)) + ',100%,' + (60 + Math.floor(Math.random() * 25)) + '%);--x:' + Math.cos(a) * d + 'px;--y:' + Math.sin(a) * d + 'px';
            fx.appendChild(p);
            setTimeout(p.remove.bind(p), 850);
        }
    }

    /* ---------- khay mảnh kính ---------- */
    function fillTray() {
        tray.textContent = '';
        slots.forEach(function (id, n) {
            if (!id) { tray.appendChild(document.createElement('i')); return; }
            var b = document.createElement('button');
            b.type = 'button'; b.dataset.slot = n; b.dataset.piece = id; b.setAttribute('aria-label', T('Mảnh kính', 'Piece of glass') + ' ' + (n + 1));
            if (picked === id) b.classList.add('picked');
            b.appendChild(loose(id));
            b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', cancel);
            tray.appendChild(b);
        });
    }
    function down(e) {
        if (drag || !told.hidden) return;
        var b = e.currentTarget; b.setPointerCapture(e.pointerId); idle = 0; calm();
        drag = { id: slots[b.dataset.slot], b: b, x: e.clientX, y: e.clientY, lift: e.pointerType === 'touch' ? 46 : 0, moved: false, el: null, g: geometry() };
    }
    function move(e) {
        if (!drag) return;
        if (!drag.moved) {
            if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 9) return;
            var b = boxes[drag.id];
            drag.moved = true; drag.w = (b.w + 6) * drag.g.k; drag.h = (b.h + 6) * drag.g.k;
            drag.el = loose(drag.id, 'float'); drag.el.style.width = drag.w + 'px'; drag.el.style.height = drag.h + 'px';
            document.body.appendChild(drag.el); drag.b.classList.add('gone');
        }
        drag.cx = e.clientX; drag.cy = e.clientY - drag.lift;
        drag.el.style.transform = 'translate(' + (drag.cx - drag.w / 2) + 'px,' + (drag.cy - drag.h / 2) + 'px)';
    }
    function up() {
        if (!drag) return;
        var d = drag; drag = null;
        if (!d.moved) { picked = picked === d.id ? null : d.id; tone([520]); fillTray(); if (picked) say(T('Giờ chạm vào chỗ của mảnh này trên ô cửa', 'Now tap where this piece goes in the window')); return; }
        d.el.remove();
        var h = homeOf(d.id, d.g);
        if (Math.hypot(d.cx - h.x, d.cy - h.y) <= d.g.near) setPiece(d.id); else { d.b.classList.remove('gone'); tone([240], 'triangle'); }
    }
    function cancel() { if (!drag) return; if (drag.el) drag.el.remove(); drag.b.classList.remove('gone'); drag = null; }
    /** Tap a piece, then tap its place. */
    function tapWindow(e) {
        if (!picked || !told.hidden) return;
        var g = geometry(), h = homeOf(picked, g), pt = win.createSVGPoint(), hit = Math.hypot(e.clientX - h.x, e.clientY - h.y) <= g.near * 0.7;
        pt.x = e.clientX; pt.y = e.clientY; pt = pt.matrixTransform(win.getScreenCTM().inverse());
        win.querySelectorAll('.pane[data-id="' + picked + '"] path').forEach(function (p) { if (p.isPointInFill(pt)) hit = true; });
        if (hit) setPiece(picked); else { tone([240], 'triangle'); say(T('Chưa đúng chỗ, thử chỗ khác nhé', 'Not there, try another spot')); }
    }
    function say(text) { tip.textContent = text; }
    function calm() { win.querySelectorAll('.hint').forEach(function (g) { g.classList.remove('hint'); }); tray.querySelectorAll('.nudge').forEach(function (b) { b.classList.remove('nudge'); }); }
    function setPiece(id) {
        var g = win.querySelector('.pane[data-id="' + id + '"]'), at0 = slots.indexOf(id), geo = geometry(), h = homeOf(id, geo);
        g.classList.remove('empty', 'hint'); g.classList.add('set');
        placed[id] = true; picked = null; idle = 0;
        slots[at0] = rest.shift() || null;
        burst(h.x, h.y, 10); tone([700, 930]);
        fillTray();
        var left = scene.pieces.length - Object.keys(placed).length;
        if (!left) { finish(); return; }
        say(T('Còn ' + left + ' mảnh', left + (left === 1 ? ' piece left' : ' pieces left')));
        kept.now = { i: at, p: Object.keys(placed), t: seconds };
        save();
    }
    function save(how) { var o = how || {}; o.progress = kept.done; window.G9K.save(kept, o); }

    /* ---------- một ô kính ---------- */
    function tick() {
        if (document.hidden || !told.hidden) return;
        seconds++; idle++;
        $('clock').textContent = window.clockText(seconds);
        if (idle === 20) {
            var id = slots.filter(Boolean)[0];
            if (!id) return;
            win.querySelector('.pane[data-id="' + id + '"]').classList.add('hint');
            var b = tray.querySelector('[data-slot="' + slots.indexOf(id) + '"]'); if (b) b.classList.add('nudge');
            say(T('Gợi ý: xem chỗ đang sáng viền trên ô cửa', 'Hint: look for the glowing outline in the window'));
        }
    }
    function openWindow(i, resume) {
        at = i; scene = SCENES[i]; placed = {}; picked = null; drag = null; idle = 0; seconds = resume ? resume.t : 0;
        if (resume) resume.p.forEach(function (id) { if (pieceOf(id)) placed[id] = true; });
        home.hidden = true; play.hidden = false; told.hidden = true; tray.hidden = false; tip.hidden = false;
        $('title').textContent = (i + 1) + ' · ' + TEXT[i][VI ? 0 : 1];
        $('clock').textContent = window.clockText(seconds);
        var dots = $('dots'); dots.textContent = '';
        SCENES.forEach(function (_, n) { var li = document.createElement('li'); li.className = n === i ? 'here' : n < kept.done ? 'on' : ''; dots.appendChild(li); });
        stage.textContent = '';
        win = windowSvg(scene, function (id) { return placed[id]; });
        win.addEventListener('click', tapWindow);
        stage.appendChild(win);
        measure();
        rest = window.shuffle(scene.pieces.map(function (p) { return p.id; }).filter(function (id) { return !placed[id]; }));
        slots = [rest.shift() || null, rest.shift() || null, rest.shift() || null, rest.shift() || null];
        fillTray();
        say(T('Kéo từng mảnh kính vào đúng chỗ', 'Drag each piece of glass into place'));
        clearInterval(clock); clock = setInterval(tick, 1000);
        inRound = true; window.G9K.roundStart();
        if (!rest.length && !slots.some(Boolean)) finish();
    }
    function finish() {
        var n = scene.pieces.length, score = C.points(n, seconds);
        clearInterval(clock);
        kept.best[at] = Math.max(kept.best[at] || 0, score); kept.done = Math.max(kept.done, at + 1); kept.now = null;
        save();
        if (inRound) { inRound = false; window.G9K.roundEnd(score, { stats: { time: seconds, placed: n } }); }
        win.classList.add('lit');
        tray.hidden = true; tip.hidden = true; told.hidden = false;
        $('from').textContent = T('Theo sách Tin Mừng', 'As the Gospels tell');
        $('story').textContent = TEXT[at][VI ? 2 : 3];
        $('points').textContent = T('Điểm', 'Score') + ': ' + window.num(score) + ' · ⏱ ' + window.clockText(seconds);
        $('next').textContent = at < SCENES.length - 1 ? T('Ô kính tiếp theo', 'Next window') : T('Xem cả chín ô kính', 'See all nine windows');
        var g = geometry();
        burst(g.m.a * 150 + g.m.e, g.m.d * 200 + g.m.f, 30); tone([523, 659, 784, 1047], 'sine', 0.13);
    }
    $('next').onclick = function () { if (at < SCENES.length - 1) openWindow(at + 1); else showHome(); };
    $('back').setAttribute('aria-label', T('Về danh sách ô kính', 'Back to the windows'));
    $('back').onclick = function () {
        clearInterval(clock);
        if (inRound) { inRound = false; window.G9K.roundEnd(); }
        if (kept.now && kept.now.i === at) { kept.now.t = seconds; save(); }
        showHome();
    };

    /* ---------- chín ô kính ---------- */
    function showHome() {
        play.hidden = true; home.hidden = false; gallery.textContent = '';
        var all = kept.done >= SCENES.length;
        SCENES.forEach(function (sc, i) {
            var li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('b');
            b.type = 'button'; b.disabled = i > kept.done; if (i === kept.done) b.className = 'next';
            b.setAttribute('aria-label', (i + 1) + ' · ' + TEXT[i][VI ? 0 : 1]);
            b.appendChild(windowSvg(sc, function () { return i < kept.done; }));
            n.textContent = i > kept.done ? '🔒' : String(i + 1);
            b.appendChild(n);
            b.onclick = function () { openWindow(i, kept.now && kept.now.i === i ? kept.now : null); };
            li.appendChild(b); gallery.appendChild(li);
        });
        $('lead').textContent = all
            ? T('Bạn đã ghép xong cả chín ô kính. Chạm một ô để ghép lại.', 'You have finished all nine windows. Tap one to set it again.')
            : T('Chín ô cửa kính màu kể chuyện Đức Giêsu theo sách Tin Mừng, từ Bê-lem đến ngôi mộ trống. Ai cũng chơi được.', 'Nine stained-glass windows tell the story of Jesus as the Gospels tell it, from Bethlehem to the empty tomb. Everyone is welcome to play.');
        var go = $('start');
        go.hidden = all && !kept.now;
        go.textContent = kept.now ? T('Ghép tiếp', 'Continue') : kept.done ? T('Ghép ô kính số ' + (kept.done + 1), 'Set window ' + (kept.done + 1)) : T('Bắt đầu', 'Start');
        go.onclick = function () { if (kept.now) openWindow(kept.now.i, kept.now); else openWindow(Math.min(kept.done, SCENES.length - 1)); };
        $('restart').hidden = !kept.done && !kept.now;
        $('restart').textContent = T('Ghép lại từ đầu', 'Start over');
    }
    $('restart').onclick = function () {
        $('askText').textContent = T('Ghép lại từ đầu? Các ô đã ghép sẽ được tháo ra. Điểm cao nhất của bạn vẫn giữ.', 'Start over? The windows you set will be taken apart. Your best scores stay.');
        $('askNo').textContent = T('Không', 'No'); $('askYes').textContent = T('Có, ghép lại', 'Yes, start over');
        ask.hidden = false; $('askNo').focus();
    };
    $('askNo').onclick = function () { ask.hidden = true; };
    $('askYes').onclick = function () { ask.hidden = true; kept = C.clean({ best: kept.best }); save({ restart: true }); showHome(); };

    document.title = T('9 Ô Kính Nhiệm Màu', '9 Wondrous Glass Windows');
    home.querySelector('h1').textContent = document.title;
    paintSound();
    window.G9K.load({ progress: C.reached, show: C.label, round: ['now'] }).then(function (o) { kept = C.clean(o); showHome(); window.G9K.ready(); });
})();
