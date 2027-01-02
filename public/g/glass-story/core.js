/** 9 Ô Kính Nhiệm Màu · bản lưu và điểm. Không có gì ở đây hỏi hay chấm hiểu biết: điểm chỉ từ việc ghép kính. */
(function (root) {
    'use strict';
    var WINDOWS = 9;
    /** What comes back from a save is checked before use. */
    function clean(o) {
        o = o && typeof o === 'object' ? o : {};
        var best = {}, i, n;
        for (i = 0; i < WINDOWS; i++) { n = o.best && o.best[i]; if (typeof n === 'number' && isFinite(n) && n > 0) best[i] = Math.min(99999, Math.round(n)); }
        var done = Math.max(0, Math.min(WINDOWS, Math.floor(Number(o.done) || 0))), now = null, w = o.now;
        if (w && typeof w === 'object' && Number.isInteger(w.i) && w.i >= 0 && w.i <= Math.min(done, WINDOWS - 1) && Array.isArray(w.p) && w.p.length) {
            now = { i: w.i, p: w.p.filter(function (id) { return typeof id === 'string' && /^[A-Za-z0-9]{1,16}$/.test(id); }).slice(0, 40), t: Math.max(0, Math.min(86400, Math.floor(Number(w.t) || 0))) };
            if (!now.p.length) now = null;
        }
        return { v: 1, done: done, best: best, now: now };
    }
    /** How far: windows finished. */
    function reached(o) { return clean(o).done; }
    function total(o) { var s = clean(o), sum = 0; Object.keys(s.best).forEach(function (k) { sum += s.best[k]; }); return sum; }
    /** The line of "Đang chơi dở". */
    function label(o) { var s = clean(o); return { level: Math.min(WINDOWS, (s.now ? s.now.i : s.done) + 1), score: total(s), done: !s.now }; }
    /** 100 for each pane set, and up to 300 more for a quick hand. Higher is better. */
    function points(pieces, seconds) { return pieces * 100 + Math.max(0, 300 - 2 * Math.max(0, Math.floor(seconds))); }
    var api = { WINDOWS: WINDOWS, clean: clean, reached: reached, total: total, label: label, points: points };
    root.GlassCore = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
