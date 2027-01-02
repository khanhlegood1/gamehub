/** Năm Chiếc Bánh Hai Con Cá · hình vẽ. Tự vẽ bằng SVG cho game này, cùng phong cách kính màu với 9 Ô Kính Nhiệm Màu. */
(function (root) {
    'use strict';
    var SKIN = '#f0c39c', SKIN2 = '#d9a273', WHITE = '#fffaf0', ROBES = ['#c0563a', '#3f7fe8', '#f2a93b', '#8e5bd0', '#2f9e6b', '#3f8f9f', '#c98b4a'];
    function r(n) { return Math.round(n * 10) / 10; }
    function poly(p) { return 'M' + p.map(function (q) { return r(q[0]) + ' ' + r(q[1]); }).join(' L') + 'Z'; }
    function oval(cx, cy, rx, ry) { rx = r(rx); ry = r(ry || rx); return 'M' + r(cx - rx) + ' ' + r(cy) + ' a' + rx + ' ' + ry + ' 0 1 0 ' + r(2 * rx) + ' 0 a' + rx + ' ' + ry + ' 0 1 0 ' + r(-2 * rx) + ' 0Z'; }
    function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
    function person(x, base, h, robe, skin) {
        var w = h * 0.3;
        return p(poly([[x - w, base], [x - w * 0.62, base - h * 0.66], [x, base - h * 0.8], [x + w * 0.62, base - h * 0.66], [x + w, base]]), robe) + p(oval(x, base - h * 0.9, h * 0.12), skin || SKIN);
    }
    function bread(x, y, s) { return p(oval(x, y, 9 * s, 5.5 * s), '#e8b96f') + '<path d="M' + r(x - 4 * s) + ' ' + r(y - 2.5 * s) + ' l' + r(2 * s) + ' ' + r(4 * s) + ' M' + r(x + 1 * s) + ' ' + r(y - 3 * s) + ' l' + r(2 * s) + ' ' + r(4 * s) + '" fill="none" stroke-width="1.6"/>'; }
    function fish(x, y, s) { var L = 20 * s; return p('M' + r(x - L / 2) + ' ' + r(y) + ' q' + r(L * 0.5) + ' ' + r(-L * 0.42) + ' ' + r(L) + ' 0 q' + r(-L * 0.5) + ' ' + r(L * 0.42) + ' ' + r(-L) + ' 0Z', '#9fc3d6') + p(poly([[x - L / 2 + 2, y], [x - L * 0.82, y - L * 0.24], [x - L * 0.82, y + L * 0.24]]), '#9fc3d6') + p(oval(x + L * 0.26, y - L * 0.04, 1.2 * s), '#15162b', ' stroke="none"'); }
    function basket(x, y, s) { return p(poly([[x - 15 * s, y - 6 * s], [x + 15 * s, y - 6 * s], [x + 11 * s, y + 9 * s], [x - 11 * s, y + 9 * s]]), '#b5763a') + '<path d="M' + r(x - 13 * s) + ' ' + r(y) + ' h' + r(26 * s) + '" fill="none" stroke-width="1.6"/>'; }
    /** Where the twelve groups sit on the hill: x, y of their feet and a size. */
    var SPOTS = [];
    [[168, 0.78], [222, 0.9], [280, 1.02], [342, 1.14]].forEach(function (row) { [54, 150, 246].forEach(function (x) { SPOTS.push({ x: x, y: row[0], s: row[1] }); }); });
    function group(i) {
        var t = SPOTS[i], s = t.s, a = ROBES[(i * 3) % ROBES.length], b = ROBES[(i * 3 + 2) % ROBES.length], c = ROBES[(i * 3 + 4) % ROBES.length];
        return person(t.x - 17 * s, t.y - 3 * s, 34 * s, a, i % 2 ? SKIN2 : SKIN) + person(t.x + 17 * s, t.y - 3 * s, 34 * s, b, SKIN) + person(t.x, t.y, 38 * s, c, i % 3 ? SKIN : SKIN2);
    }
    /** The hill, the sky, and the one who gives thanks at the top. */
    function hill() {
        var sky = [[[222, 40], [300, 130], [0, 130]], [[222, 40], [0, 130], [0, 0]], [[222, 40], [0, 0], [300, 0]], [[222, 40], [300, 0], [300, 130]]], cols = ['#a9defa', '#6fb9f0', '#58a6e6', '#8fd3ff'];
        return sky.map(function (t, i) { return p(poly(t), cols[i]); }).join('') + p(oval(222, 40, 19), '#ffd12e') + p(oval(66, 44, 28, 11), '#ffffff') + p(oval(90, 36, 20, 10), '#ffffff') +
            p('M0 128 Q150 84 300 124 V196 H0Z', '#86c96f') + p('M0 186 Q140 152 300 190 V262 H0Z', '#6ab35e') + p('M0 250 Q160 220 300 254 V318 H0Z', '#58a65a') + p('M0 306 Q150 282 300 310 V372 H0Z', '#3f8f4f') +
            p(poly([[141, 84], [122, 64], [128, 60], [147, 78]]), WHITE) + p(poly([[159, 84], [178, 64], [172, 60], [153, 78]]), WHITE) + person(150, 128, 62, WHITE, SKIN) + p(poly([[139, 92], [145, 88], [163, 110], [165, 118]]), '#c0392b');
    }
    root.BreadArt = { SPOTS: SPOTS, group: group, hill: hill, bread: bread, fish: fish, basket: basket, person: person, oval: oval, poly: poly, p: p };
    if (typeof module !== 'undefined' && module.exports) module.exports = root.BreadArt;
})(typeof window !== 'undefined' ? window : globalThis);
