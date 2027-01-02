/** Năm Chiếc Bánh Hai Con Cá · bản lưu và điểm. Điểm chỉ từ việc chia bánh và cá; không có gì ở đây hỏi hay chấm hiểu biết. */
(function (root) {
    'use strict';
    var WAVES = 10, GROUPS = 10, PEOPLE = 50, WAIT = 6000;
    /** What comes back from a save is checked before use. */
    function clean(o) {
        o = o && typeof o === 'object' ? o : {};
        var best = {}, i, n;
        for (i = 0; i < WAVES; i++) { n = o.best && o.best[i]; if (typeof n === 'number' && isFinite(n) && n > 0) best[i] = Math.min(GROUPS * 100, Math.round(n)); }
        var done = Math.max(0, Math.min(WAVES, Math.floor(Number(o.done) || 0))), now = null, w = o.now;
        if (w && typeof w === 'object' && Number.isInteger(w.w) && w.w >= 0 && w.w <= Math.min(done, WAVES - 1) && Number.isInteger(w.n) && w.n > 0 && w.n < GROUPS) {
            now = { w: w.w, n: w.n, s: Math.max(0, Math.min(w.n * 100, Math.round(Number(w.s) || 0))) };
        }
        return { v: 1, done: done, best: best, now: now };
    }
    /** How far: rounds of sharing finished. */
    function reached(o) { return clean(o).done; }
    function total(o) { var s = clean(o), sum = 0; Object.keys(s.best).forEach(function (k) { sum += s.best[k]; }); return sum; }
    /** The line of "Đang chơi dở". */
    function label(o) { var s = clean(o); return { level: Math.min(WAVES, (s.now ? s.now.w : s.done) + 1), score: total(s), done: !s.now }; }
    /** A group that has eaten: 50, and up to 50 more the sooner it was served. Higher is better. */
    function points(waitedMs) { return 50 + Math.round(50 * Math.max(0, 1 - Math.max(0, waitedMs) / WAIT)); }
    /** What a group asks for, by round: bread only at first, then fish, then both more and more often. `r` is a number in [0, 1). */
    function want(wave, r) {
        if (wave <= 0) return { b: 1, f: 0 };
        var both = wave < 2 ? 0 : Math.min(0.5, 0.15 + 0.05 * wave);
        if (r < both) return { b: 1, f: 1 };
        return (r - both) / (1 - both) < 0.5 ? { b: 1, f: 0 } : { b: 0, f: 1 };
    }
    /** How many groups wait at once, and how soon the next one asks. */
    function pace(wave) { return { atOnce: Math.min(7, 3 + Math.floor(wave / 2)), every: Math.max(450, 1100 - 70 * wave) }; }
    var api = { WAVES: WAVES, GROUPS: GROUPS, PEOPLE: PEOPLE, WAIT: WAIT, clean: clean, reached: reached, total: total, label: label, points: points, want: want, pace: pace };
    root.BreadCore = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
