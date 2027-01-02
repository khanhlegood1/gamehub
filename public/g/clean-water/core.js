/**
 * Chip Lọc Nước Sạch · luật chơi (docs/nghiep-vu/164-chip-loc-nuoc-sach.md). Mã của Game9K.
 * Mỗi chặng: chọn đúng máy theo thứ tự cho nguồn nước, rồi xoay ống để nước chảy qua các máy đó tới cốc.
 * Bản đồ sinh từ hạt giống cố định nên ai cũng gặp cùng một bàn.
 */
(function (root) {
    'use strict';
    var N = 1, E = 2, S = 4, W = 8;
    var STEP = { 1: [0, -1, S], 2: [1, 0, W], 4: [0, 1, N], 8: [-1, 0, E] };
    /** Thứ tự xử lý: cặn to trước, cặn nhỏ, mùi màu, chất hoà tan, khử trùng sau cùng. */
    var DEVICES = ['settle', 'sand', 'carbon', 'ro', 'disinfect'];
    var LEVELS = [
        { w: 4, h: 3, seed: 11, need: ['disinfect'] },
        { w: 4, h: 4, seed: 23, need: ['sand', 'disinfect'] },
        { w: 4, h: 4, seed: 37, need: ['settle', 'sand', 'disinfect'] },
        { w: 5, h: 4, seed: 41, need: ['sand', 'carbon', 'disinfect'] },
        { w: 5, h: 4, seed: 53, need: ['carbon'] },
        { w: 5, h: 5, seed: 67, need: ['settle', 'sand', 'carbon', 'disinfect'] },
        { w: 5, h: 5, seed: 71, need: ['sand', 'ro', 'disinfect'] },
        { w: 5, h: 5, seed: 83, need: ['settle', 'sand', 'carbon', 'disinfect'] },
        { w: 6, h: 5, seed: 97, need: ['sand', 'ro', 'disinfect'] },
        { w: 6, h: 5, seed: 101, need: ['settle', 'sand', 'ro', 'disinfect'] },
        { w: 6, h: 6, seed: 113, need: ['settle', 'sand', 'carbon', 'disinfect'] },
        { w: 6, h: 6, seed: 127, need: DEVICES.slice() },
    ];

    function random(seed) {
        var a = seed >>> 0;
        return function () {
            a = (a + 0x6d2b79f5) >>> 0;
            var t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    function rotate(m) { return ((m << 1) | (m >> 3)) & 15; }
    function turnsTo(from, to) { for (var k = 0, m = from; k < 4; k++, m = rotate(m)) if (m === to) return k; return 0; }

    /** Đường đi không tự cắt từ mép trái sang mép phải, đủ dài để đặt máy. */
    function route(w, h, rnd, min) {
        for (var tries = 0; tries < 500; tries++) {
            var y0 = Math.floor(rnd() * h), x = 0, y = y0, from = W, seen = {}, path = [];
            for (;;) {
                seen[y * w + x] = true;
                var outs = [N, E, S].concat(W).filter(function (d) {
                    if (d === from) return false;
                    var nx = x + STEP[d][0], ny = y + STEP[d][1];
                    if (d === E && x === w - 1) return path.length + 1 >= min;
                    return nx >= 0 && ny >= 0 && nx < w && ny < h && !seen[ny * w + nx];
                });
                if (!outs.length) break;
                var out = x === w - 1 && outs.indexOf(E) >= 0 ? E : outs[Math.floor(rnd() * outs.length)];
                path.push({ cell: y * w + x, mask: from | out });
                if (out === E && x === w - 1) return { y0: y0, y1: y, path: path };
                from = STEP[out][2]; x += STEP[out][0]; y += STEP[out][1];
            }
        }
        throw new Error('no route');
    }

    function level(i) {
        var spec = LEVELS[i], w = spec.w, h = spec.h, rnd = random(spec.seed), n = spec.need.length;
        var r = route(w, h, rnd, Math.max(w + 1, n * 2 + 1)), solved = [], at = {};
        for (var c = 0; c < w * h; c++) solved.push(rnd() < 0.5 ? N | S : N | E);
        r.path.forEach(function (p) { solved[p.cell] = p.mask; });
        spec.need.forEach(function (d, k) { at[r.path[Math.floor((k + 1) * r.path.length / (n + 1))].cell] = d; });
        var start = solved.map(function (m) { for (var k = Math.floor(rnd() * 4); k > 0; k--) m = rotate(m); return m; });
        var L = { i: i, w: w, h: h, y0: r.y0, y1: r.y1, need: spec.need.slice(), at: at, solved: solved, start: start, route: r.path.map(function (p) { return p.cell; }) };
        // Không bao giờ mở ra đã giải sẵn.
        if (trace(L, start).reached) { var first = L.route[0]; start[first] = rotate(start[first]); if (trace(L, start).reached) start[first] = rotate(start[first]); }
        return L;
    }

    /** Nước đi từ mép trái: các ô ướt theo thứ tự, các máy đã qua, và đã tới cốc chưa. */
    function trace(L, cells) {
        var x = 0, y = L.y0, from = W, wet = [], got = [], seen = {};
        for (;;) {
            var c = y * L.w + x, m = cells[c];
            if (!(m & from) || seen[c]) return { wet: wet, got: got, reached: false };
            seen[c] = true;
            var out = m & ~from;
            wet.push({ cell: c, from: from, out: out });
            if (L.at[c]) got.push(L.at[c]);
            if (out === E && x === L.w - 1 && y === L.y1) return { wet: wet, got: got, reached: true };
            x += STEP[out][0]; y += STEP[out][1]; from = STEP[out][2];
            if (x < 0 || y < 0 || x >= L.w || y >= L.h) return { wet: wet, got: got, reached: false };
        }
    }
    function win(L, cells) { var t = trace(L, cells); return t.reached && t.got.join() === L.need.join(); }

    function create(i) { var L = level(i); return { i: i, L: L, cells: L.start.slice(), turns: 0, picked: 0, slips: 0, over: '', score: 0 }; }
    function par(L) { return L.route.reduce(function (n, c) { return n + turnsTo(L.start[c], L.solved[c]); }, 0); }
    /** Chọn máy kế tiếp: 'ok', 'later' (cần máy khác trước) hoặc 'no' (nước này không cần). */
    function pick(g, device) {
        if (g.picked >= g.L.need.length) return '';
        if (g.L.need[g.picked] === device) { g.picked++; return 'ok'; }
        if (g.L.need.indexOf(device) >= 0 && g.L.need.indexOf(device) < g.picked) return '';
        g.slips++;
        return g.L.need.indexOf(device) >= 0 ? 'later' : 'no';
    }
    function turn(g, c) {
        if (g.over || g.picked < g.L.need.length || !(c >= 0 && c < g.cells.length)) return false;
        g.cells[c] = rotate(g.cells[c]); g.turns++;
        if (win(g.L, g.cells)) { g.over = 'win'; g.score = score(g); }
        return true;
    }
    function score(g) {
        return 500 + 100 * g.L.need.length + Math.max(0, 300 - 15 * Math.max(0, g.turns - par(g.L))) + Math.max(0, 200 - 50 * g.slips);
    }

    function pack(g) { return { i: g.i, cells: g.cells.slice(), turns: g.turns, picked: g.picked, slips: g.slips }; }
    function count(n, max) { return typeof n === 'number' && n >= 0 && n <= max && Math.floor(n) === n; }
    function resume(o) {
        if (!o || !count(o.i, LEVELS.length - 1) || !Array.isArray(o.cells) || !count(o.turns, 1e6) || !count(o.slips, 1e6)) return null;
        var g = create(o.i);
        if (!count(o.picked, g.L.need.length) || o.cells.length !== g.cells.length) return null;
        // Mỗi ô phải là chính mảnh ống đó, chỉ khác góc xoay.
        if (!o.cells.every(function (m, c) { var s = g.L.start[c]; return m === s || m === rotate(s) || m === rotate(rotate(s)) || m === rotate(rotate(rotate(s))); })) return null;
        g.cells = o.cells.slice(); g.turns = o.turns; g.picked = o.picked; g.slips = o.slips;
        return win(g.L, g.cells) ? null : g;
    }
    function clean(o) {
        o = o || {};
        var now = resume(o.now);
        return { done: count(o.done, LEVELS.length) ? o.done : 0, best: count(o.best, 1e7) ? o.best : 0, now: now ? pack(now) : null };
    }
    function reached(o) { return clean(o).done; }
    function label(o) { var k = clean(o); return { level: Math.min(LEVELS.length, k.done + 1), score: k.best, done: k.done === LEVELS.length }; }

    var api = { DEVICES: DEVICES, LEVELS: LEVELS, level: level, create: create, pick: pick, turn: turn, trace: trace, win: win, par: par, rotate: rotate, pack: pack, resume: resume, clean: clean, reached: reached, label: label };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CleanCore = api;
})(typeof window !== 'undefined' ? window : this);
