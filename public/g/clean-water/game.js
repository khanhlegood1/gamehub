/** Chip Lọc Nước Sạch · màn hình và lượt chơi. Luật ở core.js, hình ở art.js, chữ ở locales/. Mã của Game9K. */
(function () {
    'use strict';
    var C = window.CleanCore, A = window.CleanArt, S = window.Sheet, el = S.el, put = S.put, button = S.button, LANG = window.G9K_LANG || 'en', U = null;
    var still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var g = null, kept = null, inRound = false, cursor = -1, L = null, raf = 0, phase = 0, ending = 0, coach = null;
    var canvas = document.getElementById('scene'), ctx = canvas.getContext('2d'), area = document.getElementById('area'), size = { w: 0, h: 0 };
    var PROBLEM = { settle: 'mud', sand: 'grit', carbon: 'smell', ro: 'dissolved', disinfect: 'germs' };
    function $(id) { return document.getElementById(id); }
    function say(k, a, b) { return U[k].replace('{0}', a).replace('{1}', b); }
    function n0(n) { return n.toLocaleString(LANG === 'ar' ? 'ar-u-nu-latn' : LANG === 'hi' ? 'hi-u-nu-latn' : LANG); }
    function save(options) { G9K.save(kept, options || { progress: kept.done }); }
    function keepBoard() { kept.now = g && !g.over ? C.pack(g) : null; save(); }
    function picking() { return g.picked < g.L.need.length; }

    // ─── Lượt chơi ───
    function start(game) {
        leave(); clearTimeout(ending); S.close(); g = game; cursor = -1; inRound = true; G9K.roundStart();
        $('play').hidden = false; keepBoard(); cards(); paint(); resize(); animate(); canvas.focus({ preventScroll: true });
    }
    /** Rời chặng giữa chừng: lượt kết thúc không có điểm, bàn vẫn được lưu. */
    function leave() { if (inRound) { inRound = false; G9K.roundEnd(); } if (coach) { coach.still(); coach.hide(); } }
    function cards() {
        var tray = $('tray'); tray.textContent = ''; tray.hidden = !picking();
        C.DEVICES.forEach(function (kind) {
            var n = g.L.need.indexOf(kind), used = n >= 0 && n < g.picked;
            var b = el('button', 'card' + (used ? ' used' : '')), pic = el('canvas');
            b.type = 'button'; b.dataset.kind = kind; if (used) b.dataset.n = n + 1;
            pic.width = pic.height = 104; pic.setAttribute('aria-hidden', 'true'); A.device(pic.getContext('2d'), kind, 52, 52, 44);
            put(b, pic, el('span', '', U.devices[kind])); b.onclick = function () { choose(kind, b); }; tray.appendChild(b);
        });
    }
    function choose(kind, card) {
        var result = C.pick(g, kind);
        if (!result) return;
        if (result === 'ok') {
            FX.sound(picking() ? 'good' : 'win'); if (coach) { coach.good(); coach.hide(); }
            keepBoard(); cards(); paint(); resize(); animate();
            if (!picking()) canvas.focus({ preventScroll: true });
            return;
        }
        FX.sound('bad'); keepBoard(); card.classList.remove('no'); void card.offsetWidth; card.classList.add('no');
        var text = say(result === 'later' ? 'later' : 'notNeeded', U.devices[kind]);
        $('tip').textContent = text;
        if (coach) { var note = g.L.need[g.picked]; // Gợi để tự nghĩ: nhắc vấn đề của nước, không nói tên máy.
            coach.miss('pick', { note: note, say: function () { return T('Nước này có ' + U.problems[PROBLEM[note]] + '. Máy nào lo việc đó?', 'This water has ' + U.problems[PROBLEM[note]] + '. Which device deals with that?'); } }); }
    }
    function turn(c) {
        if (!g || S.isOpen() || g.over || picking() || !C.turn(g, c)) return;
        FX.sound('tap');
        var now = C.trace(g.L, g.cells);
        if (g.over) {
            inRound = false; G9K.roundEnd(g.score);
            var record = g.score > kept.best;
            if (record) kept.best = g.score;
            kept.done = Math.max(kept.done, g.i + 1);
            FX.sound('win'); var box = canvas.getBoundingClientRect();
            FX.float(box.left + box.width / 2, box.top + box.height / 2, '+' + n0(g.score), '#ffe08a', 34); FX.confetti();
            var mine = g; ending = setTimeout(function () { if (g === mine && !$('play').hidden) finish(record); }, still ? 150 : 1200);
        }
        keepBoard(); paint();
        if (!g.over && now.reached) { $('tip').textContent = U.missed; FX.sound('bad'); }
        draw();
    }

    // ─── Vẽ ───
    function resize() {
        var box = area.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2.5);
        if (!box.width || !g) return;
        size = { w: box.width, h: box.height };
        canvas.width = Math.round(box.width * d); canvas.height = Math.round(box.height * d); ctx.setTransform(d, 0, 0, d, 0, 0);
        draw();
    }
    function draw() {
        if (!g || !size.w) return;
        L = A.layout(size.w, size.h, g.L);
        ctx.clearRect(0, 0, size.w, size.h);
        var first = -1;
        // Nước đi đầu tiên của chặng một: ô cần xoay sáng lên.
        if (g.i === 0 && !picking() && g.turns === 0) first = g.L.route.filter(function (c) { return g.cells[c] !== g.L.solved[c]; })[0];
        A.board(ctx, L, g.L, { cells: g.cells, trace: C.trace(g.L, g.cells), cursor: cursor, phase: phase, ghost: picking(), first: first, full: g.over === 'win' });
    }
    function tick(t) { raf = 0; phase = still ? 0 : (t / 1800) % 1; draw(); if (!still && !$('play').hidden && !document.hidden) animate(); }
    function animate() { if (!raf) raf = requestAnimationFrame(tick); }
    function paint() {
        $('stage').textContent = say('stageOf', g.i + 1, C.LEVELS.length);
        $('source').textContent = U.names[g.i];
        $('problems').textContent = U.has + ' ' + g.L.need.map(function (k) { return U.problems[PROBLEM[k]]; }).sort().join(' · ');
        $('tip').textContent = picking() ? U.pickTip : g.over ? U.win : g.i === 0 && g.turns === 0 ? U.pipeFirst : U.pipeTip;
    }

    // ─── Thao tác ───
    canvas.addEventListener('pointerdown', function (e) {
        if (!g || !L || e.button !== 0) return;
        var box = canvas.getBoundingClientRect(); cursor = -1; turn(A.cellAt(L, g.L, e.clientX - box.left, e.clientY - box.top));
    });
    var ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    addEventListener('keydown', function (e) {
        if (!g || S.isOpen() || $('play').hidden) return;
        if (e.key === 'Escape') home();
        else if (picking()) { var card = $('tray').children[Number(e.key) - 1]; if (!card) return; card.click(); }
        else if (ARROWS[e.key]) {
            var at = cursor < 0 ? g.L.y0 * g.L.w : cursor, x = at % g.L.w, y = Math.floor(at / g.L.w);
            if (cursor >= 0) { x = Math.max(0, Math.min(g.L.w - 1, x + ARROWS[e.key][0])); y = Math.max(0, Math.min(g.L.h - 1, y + ARROWS[e.key][1])); }
            cursor = y * g.L.w + x; draw();
        } else if ((e.key === 'Enter' || e.key === ' ') && cursor >= 0 && e.target.tagName !== 'BUTTON') turn(cursor);
        else return;
        e.preventDefault();
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && g) animate(); });

    // ─── Các trang ───
    function chip(b) { var i = el('img', 'mate'); i.src = 'chip.svg'; i.alt = ''; put(b, i); }
    function home() {
        leave(); clearTimeout(ending); $('play').hidden = true;
        var b = S.open('home'), now = kept.now, next = Math.min(C.LEVELS.length - 1, kept.done);
        var pic = el('canvas', 'pic'), d = Math.min(window.devicePixelRatio || 1, 2.5);
        put(b, pic, el('h1', '', U.title), el('p', 'sub', U.sub));
        if (pic.clientHeight) { pic.width = pic.clientWidth * d; pic.height = pic.clientHeight * d; var c = pic.getContext('2d'); c.scale(d, d); A.emblem(c, pic.clientWidth, pic.clientHeight); }
        var go = button('cta b-start', now ? U.resume : kept.done ? say('stage', next + 1) : U.start, function () { start((now && C.resume(now)) || C.create(next)); });
        if (now) put(go, el('small', '', say('stage', now.i + 1) + ' · ' + U.names[now.i]));
        var grid = el('div', 'stages');
        C.LEVELS.forEach(function (level, i) {
            var one = button((i < kept.done ? 'done' : '') + (i === next && kept.done < C.LEVELS.length ? ' next' : ''), n0(i + 1), function () { start(C.create(i)); });
            one.disabled = i > kept.done; one.setAttribute('aria-label', say('stage', i + 1) + ', ' + U.names[i] + (one.disabled ? ', ' + U.locked : ''));
            grid.appendChild(one);
        });
        put(b, go, grid);
        if (kept.best) put(b, el('p', 'fine b-best', say('best', n0(kept.best))));
        put(b, el('p', 'fine', U.safety), button('plain wide b-options', U.options, options));
        FX.soundButton(b);
    }
    function options() {
        var b = S.open('options'); S.head(b, U.options, home);
        put(b, button('plain wide b-restart', U.restart, function () {
            var q = S.open('options'); S.head(q, U.restart, options);
            put(q, el('p', 'sub', U.sure), button('cta b-no', U.no, options), button('plain wide b-yes', U.yes, function () { kept = C.clean({ best: kept.best }); save({ restart: true }); home(); }));
        }));
        if (G9K.canRestore()) put(b, button('plain wide b-restore', U.restore, function () { G9K.restore().then(function (o) { if (o) { var best = kept.best; kept = C.clean(o); kept.best = Math.max(best, kept.best); save(); } home(); }); }));
        if (coach) put(b, coach.toggle('plain wide'));
    }
    function finish(record) {
        var i = g.i, last = i === C.LEVELS.length - 1, b = S.open('end');
        G9K.learn('stage-' + (i + 1));
        if (coach) coach.learn(g.L.need[g.L.need.length - 1]);
        chip(b);
        put(b, el('h1', '', last && kept.done === C.LEVELS.length ? U.allDone : U.win), el('b', 'big', n0(g.score)), el('p', 'sub', say('turns', n0(g.turns), n0(C.par(g.L)))));
        var fact = el('div', 'fact'); put(fact, el('p', '', U.facts[i])); put(b, fact, el('p', 'fine', record ? U.record : say('best', n0(kept.best))));
        if (!last) put(b, button('cta b-next', U.next, function () { start(C.create(i + 1)); }));
        var two = el('div', 'two'); put(two, button('plain b-again', U.again, function () { start(C.create(i)); }), button('plain b-map', U.map, home)); put(b, two);
    }

    // ─── Khởi động ───
    function words(code, then) { var e = document.createElement('script'); e.src = 'locales/' + code + '.js'; e.onload = then; e.onerror = function () { if (code !== 'en') { LANG = 'en'; words('en', then); } }; document.head.appendChild(e); }
    window.CleanText = function (t) { U = t; };
    words(LANG, function () {
        document.documentElement.lang = LANG; document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr'; document.title = U.title;
        $('bHome').innerHTML = S.ICON.home; $('bHome').setAttribute('aria-label', U.home); $('bHome').onclick = function () { FX.sound('tap'); home(); };
        canvas.setAttribute('aria-label', U.board); FX.soundButton($('soundSlot'));
        // Câu của Chip chỉ có tiếng Việt và tiếng Anh, như sổ học tập.
        if ((LANG === 'vi' || LANG === 'en') && window.ChipCoach) coach = ChipCoach({ game: 'clean-water', notes: window.GameNotes.tips, slot: $('coach'), quiet: function () { return S.isOpen(); }, onShow: resize, onHide: resize });
        new ResizeObserver(resize).observe(area);
        G9K.load({ progress: C.reached, show: C.label, round: ['now'] }).then(function (o) {
            kept = C.clean(o); home(); G9K.ready();
            window.CleanNow = { state: function () { return g; }, kept: function () { return kept; }, words: function () { return U; }, layout: function () { return L; } };
        });
    });
})();
