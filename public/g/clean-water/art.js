/** Chip Lọc Nước Sạch · hình vẽ trên canvas: bàn ống, năm máy, bể nguồn và cốc. Mã của Game9K. */
(function (root) {
    'use strict';
    var N = 1, E = 2, S = 4, W = 8;
    var COLORS = { settle: '#b7791f', sand: '#d9a63a', carbon: '#374151', ro: '#7c3aed', disinfect: '#ea580c' };
    /** Màu nước theo số máy còn phải qua: nâu đục, rồi trong dần tới xanh. */
    var WATER = ['#28b8f5', '#46c3c9', '#74b99a', '#93a66c', '#9c8a4f', '#8d6b3b'];

    function round(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
    function end(x, y, s, side) { return [x + (side === E ? s / 2 : side === W ? -s / 2 : 0), y + (side === S ? s / 2 : side === N ? -s / 2 : 0)]; }
    /** Đường ống của một ô, từ cửa này qua tâm tới cửa kia. */
    function trail(c, x, y, s, a, b) {
        var p = end(x, y, s, a), q = end(x, y, s, b);
        c.beginPath(); c.moveTo(p[0], p[1]);
        if ((a | b) === (N | S) || (a | b) === (E | W)) c.lineTo(q[0], q[1]); else c.quadraticCurveTo(x, y, q[0], q[1]);
    }
    function sides(m) { return [N, E, S, W].filter(function (d) { return m & d; }); }
    function pipe(c, x, y, s, m) {
        var d = sides(m);
        c.lineCap = 'butt';
        trail(c, x, y, s, d[0], d[1]); c.lineWidth = s * 0.4; c.strokeStyle = '#3e6f91'; c.stroke();
        trail(c, x, y, s, d[0], d[1]); c.lineWidth = s * 0.29; c.strokeStyle = '#d5e8f4'; c.stroke();
    }
    function water(c, x, y, s, a, b, color, phase) {
        trail(c, x, y, s, a, b); c.lineCap = 'butt'; c.lineWidth = s * 0.22; c.strokeStyle = color; c.stroke();
        trail(c, x, y, s, a, b); c.setLineDash([s * 0.07, s * 0.18]); c.lineDashOffset = -phase * s; c.lineWidth = s * 0.06; c.strokeStyle = '#ffffffb0'; c.stroke(); c.setLineDash([]);
    }
    function device(c, kind, x, y, r) {
        c.save(); c.translate(x, y);
        c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = r * 0.18; c.strokeStyle = COLORS[kind]; c.stroke();
        c.fillStyle = c.strokeStyle = COLORS[kind]; c.lineWidth = r * 0.14; c.lineCap = 'round';
        var dot = function (px, py, pr) { c.beginPath(); c.arc(px * r, py * r, pr * r, 0, 7); c.fill(); };
        var line = function (pts) { c.beginPath(); pts.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](p[0] * r, p[1] * r); }); c.stroke(); };
        if (kind === 'settle') { line([[-0.5, -0.5], [-0.5, 0.55], [0.5, 0.55], [0.5, -0.5]]); line([[-0.45, -0.15], [0.45, -0.15]]); dot(-0.22, 0.34, 0.14); dot(0.16, 0.3, 0.17); }
        if (kind === 'sand') [[-0.35, -0.35], [0.1, -0.45], [0.42, -0.15], [-0.12, -0.05], [-0.45, 0.2], [0.25, 0.22], [-0.1, 0.42], [0.4, 0.4]].forEach(function (p) { dot(p[0], p[1], 0.11); });
        if (kind === 'carbon') [[0, -0.34], [-0.32, 0.22], [0.32, 0.22]].forEach(function (p) { c.beginPath(); for (var i = 0; i < 6; i++) c.lineTo((p[0] + 0.28 * Math.cos(i * 1.047)) * r, (p[1] + 0.28 * Math.sin(i * 1.047)) * r); c.fill(); });
        if (kind === 'ro') { line([[0, -0.6], [0, -0.3]]); line([[0, -0.1], [0, 0.1]]); line([[0, 0.3], [0, 0.6]]); dot(-0.4, -0.22, 0.13); dot(-0.34, 0.26, 0.13); line([[0.18, 0], [0.55, 0]]); line([[0.4, -0.16], [0.56, 0], [0.4, 0.16]]); }
        if (kind === 'disinfect') { dot(0, 0, 0.24); for (var i = 0; i < 8; i++) { var a = i * 0.785; line([[0.4 * Math.cos(a), 0.4 * Math.sin(a)], [0.6 * Math.cos(a), 0.6 * Math.sin(a)]]); } }
        c.restore();
    }
    function drop(c, x, y, r, fill) { c.beginPath(); c.moveTo(x, y - r * 1.35); c.bezierCurveTo(x + r * 0.3, y - r * 0.8, x + r, y - r * 0.3, x + r, y + r * 0.2); c.arc(x, y + r * 0.2, r, 0, Math.PI); c.bezierCurveTo(x - r, y - r * 0.3, x - r * 0.3, y - r * 0.8, x, y - r * 1.35); c.fillStyle = fill; c.fill(); }
    function layout(w, h, L) {
        var side = 0.62, s = Math.floor(Math.min(w / (L.w + side * 2), h / L.h, 124));
        return { s: s, x: (w - s * L.w) / 2, y: (h - s * L.h) / 2 };
    }
    function cellAt(A, L, x, y) {
        var cx = Math.floor((x - A.x) / A.s), cy = Math.floor((y - A.y) / A.s);
        return cx >= 0 && cy >= 0 && cx < L.w && cy < L.h ? cy * L.w + cx : -1;
    }
    /** opt: cells, trace, cursor (-1 khi không dùng bàn phím), phase, ghost (chưa chọn đủ máy), first */
    function board(c, A, L, opt) {
        var s = A.s, wet = {}, left = L.need.length, seen = 0;
        opt.trace.wet.forEach(function (w) {
            var kind = L.at[w.cell];
            if (kind && L.need[seen] === kind) { seen++; left--; }
            wet[w.cell] = { from: w.from, out: w.out, color: WATER[Math.max(0, left)] };
        });
        c.globalAlpha = opt.ghost ? 0.4 : 1;
        for (var i = 0; i < L.w * L.h; i++) {
            var x = A.x + (i % L.w + 0.5) * s, y = A.y + (Math.floor(i / L.w) + 0.5) * s;
            round(c, x - s / 2 + 2, y - s / 2 + 2, s - 4, s - 4, s * 0.18); c.fillStyle = wet[i] ? '#f2fbff' : '#dfeef8'; c.fill();
            pipe(c, x, y, s, opt.cells[i]);
            if (wet[i]) water(c, x, y, s, wet[i].from, wet[i].out, wet[i].color, opt.phase);
            if (L.at[i]) device(c, L.at[i], x, y, s * 0.27);
            if (i === opt.cursor || i === opt.first) { round(c, x - s / 2 + 3, y - s / 2 + 3, s - 6, s - 6, s * 0.16); c.lineWidth = 3; c.strokeStyle = '#ffc52e'; c.stroke(); }
        }
        var ay = A.y + (L.y0 + 0.5) * s, by = A.y + (L.y1 + 0.5) * s, ax = A.x - s * 0.31, bx = A.x + L.w * s + s * 0.31;
        round(c, ax - s * 0.27, ay - s * 0.34, s * 0.54, s * 0.68, s * 0.12); c.fillStyle = '#fff'; c.fill();
        drop(c, ax, ay + s * 0.02, s * 0.16, WATER[L.need.length]);
        c.beginPath(); c.moveTo(bx - s * 0.23, by - s * 0.3); c.lineTo(bx + s * 0.23, by - s * 0.3); c.lineTo(bx + s * 0.16, by + s * 0.3); c.lineTo(bx - s * 0.16, by + s * 0.3); c.closePath(); c.fillStyle = '#ffffffd8'; c.fill();
        if (opt.full) { c.beginPath(); c.moveTo(bx - s * 0.2, by - s * 0.14); c.lineTo(bx + s * 0.2, by - s * 0.14); c.lineTo(bx + s * 0.15, by + s * 0.27); c.lineTo(bx - s * 0.15, by + s * 0.27); c.closePath(); c.fillStyle = WATER[0]; c.fill(); }
        c.globalAlpha = 1;
    }
    /** Hình trang đầu: một giọt nước lớn và năm máy xếp vòng cung. */
    function emblem(c, w, h) {
        var r = Math.min(w / 5, h / 3.4), x = w / 2, y = h * 0.56;
        drop(c, x, y, r, '#28b8f5');
        c.beginPath(); c.arc(x - r * 0.35, y + r * 0.15, r * 0.2, 0, 7); c.fillStyle = '#ffffffb0'; c.fill();
        ['settle', 'sand', 'carbon', 'ro', 'disinfect'].forEach(function (k, i) {
            var a = Math.PI * (0.98 - i * 0.24);
            device(c, k, x + Math.cos(a) * r * 1.85, y + h * 0.16 - Math.sin(a) * h * 0.52, r * 0.4);
        });
    }
    var api = { COLORS: COLORS, WATER: WATER, layout: layout, cellAt: cellAt, board: board, device: device, drop: drop, emblem: emblem };
    root.CleanArt = api;
})(window);
