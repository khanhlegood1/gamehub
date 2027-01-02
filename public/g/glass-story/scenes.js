/** 9 Ô Kính Nhiệm Màu · chín ô cửa, mỗi ô là một danh sách mảnh kính. Hình tự vẽ cho game này, không dùng hình ngoài. */
(function (root) {
    'use strict';
    var SKIN = '#f0c39c', SKIN2 = '#d9a273', WHITE = '#fffaf0', RED = '#c0392b', WOOD = '#7a4526';
    function r(n) { return Math.round(n * 10) / 10; }
    function poly(p) { return 'M' + p.map(function (q) { return r(q[0]) + ' ' + r(q[1]); }).join(' L') + 'Z'; }
    function rect(x, y, w, h) { return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); }
    function oval(cx, cy, rx, ry) { return 'M' + r(cx - rx) + ' ' + r(cy) + ' a' + rx + ' ' + (ry || rx) + ' 0 1 0 ' + 2 * rx + ' 0 a' + rx + ' ' + (ry || rx) + ' 0 1 0 ' + (-2 * rx) + ' 0Z'; }
    /** A piece: one or more panes that are set as one. p = [path, colour, opacity]. */
    function pc(id) { return { id: id, paths: [].slice.call(arguments, 1) }; }
    /** Panes between a point of light and the points around it. */
    function fan(id, c, rim, colours, closed) {
        var out = [], n = closed ? rim.length : rim.length - 1;
        for (var i = 0; i < n; i++) out.push(pc(id + i, [poly([c, rim[i], rim[(i + 1) % rim.length]]), colours[i % colours.length]]));
        return out;
    }
    function star(cx, cy, big) {
        var p = [];
        for (var i = 0; i < 16; i++) { var rad = i % 2 ? big * 0.3 : (i % 4 ? big * 0.6 : big), a = Math.PI * i / 8 - Math.PI / 2; p.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); }
        return poly(p);
    }
    /** A robed figure without a face: robe and head. */
    function person(x, base, h, robe, skin) {
        var w = h * 0.27;
        return [[poly([[x - w, base], [x - w * 0.62, base - h * 0.7], [x, base - h * 0.84], [x + w * 0.62, base - h * 0.7], [x + w, base]]), robe], [oval(x, base - h * 0.92, r(h * 0.105)), skin || SKIN]];
    }
    function sash(x, base, h) { var w = h * 0.27; return [poly([[x - w * 0.62, base - h * 0.7], [x - w * 0.3, base - h * 0.77], [x + w * 0.8, base - h * 0.3], [x + w * 0.86, base - h * 0.16]]), RED]; }
    function people(id, list) { var paths = []; list.forEach(function (a) { paths = paths.concat(person.apply(null, a)); }); return { id: id, paths: paths }; }
    function fish(x, y, s, colour) { return [['M' + r(x) + ' ' + r(y) + ' q' + r(s * 0.5) + ' ' + r(-s * 0.42) + ' ' + s + ' 0 q' + r(-s * 0.5) + ' ' + r(s * 0.42) + ' ' + (-s) + ' 0Z', colour], [poly([[x + 2, y], [x - s * 0.32, y - s * 0.24], [x - s * 0.32, y + s * 0.24]]), colour]]; }
    function camel(x, y) { return poly([[x, y - 20], [x + 8, y - 30], [x + 16, y - 37], [x + 24, y - 28], [x + 30, y - 30], [x + 36, y - 47], [x + 45, y - 51], [x + 49, y - 44], [x + 41, y - 41], [x + 37, y - 23], [x + 35, y], [x + 30, y], [x + 29, y - 15], [x + 9, y - 15], [x + 8, y], [x + 3, y], [x + 1, y - 15]]); }
    function donkey(x, y) { return poly([[x - 4, y - 18], [x, y - 26], [x + 6, y - 33], [x + 40, y - 33], [x + 45, y - 46], [x + 48, y - 60], [x + 53, y - 48], [x + 62, y - 45], [x + 65, y - 37], [x + 55, y - 34], [x + 51, y - 21], [x + 49, y], [x + 43, y], [x + 42, y - 15], [x + 13, y - 15], [x + 12, y], [x + 6, y], [x + 4, y - 14]]); }
    function wave(y0, y1, colour) { return ['M0 ' + y0 + ' q37 -9 75 0 t75 0 t75 0 t75 0 V' + y1 + ' H0Z', colour]; }

    var S = [];

    /* 1 · Bê-lem */
    S.push({ id: 'bethlehem', pieces: fan('sky', [150, 70], [[0, 255], [0, 90], [100, 0], [200, 0], [300, 90], [300, 245]], ['#1f2f86', '#3a2a92', '#2f49b8', '#3a2a92', '#1f2f86']).concat([
        pc('skyLow', [poly([[150, 70], [300, 245], [150, 165]]), '#31288a'], [poly([[150, 70], [150, 165], [0, 255]]), '#2b3fa8']),
        pc('hillL', [poly([[0, 255], [75, 210], [150, 240], [85, 300], [0, 300]]), '#2c7a6b']),
        pc('hillR', [poly([[300, 245], [225, 205], [150, 240], [215, 300], [300, 300]]), '#25695f']),
        pc('wall', [rect(85, 215, 43, 85), '#f2a93b'], [rect(128, 215, 44, 85), '#ffd76a'], [rect(172, 215, 43, 85), '#f2a93b']),
        pc('roof', [poly([[66, 216], [150, 163], [150, 216]]), '#8a4b2a'], [poly([[150, 163], [234, 216], [150, 216]]), '#a35a30']),
        pc('groundL', [poly([[0, 300], [150, 300], [130, 400], [0, 400]]), '#3f8f4f']),
        pc('groundR', [poly([[150, 300], [300, 300], [300, 400], [130, 400]]), '#58a65a']),
        { id: 'mother', paths: person(116, 300, 74, '#3f7fe8') },
        { id: 'father', paths: person(186, 300, 84, '#b5533c', SKIN2) },
        pc('manger', [oval(150, 275, 17), '#fff3c4'], [poly([[130, 300], [170, 300], [164, 283], [136, 283]]), '#c98b4a'], ['M139 277 q11 -11 23 0 q-11 9 -23 0Z', WHITE]),
        pc('sheep', ['M36 342 q4 -16 22 -13 q20 -3 22 13 q-2 14 -22 13 q-20 1 -22 -13Z', '#f6f6f2'], [oval(84, 335, 7), '#3b3b4a']),
        pc('star', [poly([[150, 96], [141, 166], [159, 166]]), '#fff3c4'], [star(150, 70, 30), '#ffd12e'])
    ]) });

    /* 2 · Theo ngôi sao */
    S.push({ id: 'star', pieces: fan('sky', [225, 78], [[0, 250], [0, 110], [60, 0], [170, 0], [300, 40], [300, 250]], ['#1a2a7a', '#2b3fa8', '#3a2a92', '#2f49b8', '#253a9c']).concat([
        pc('skyLow', [poly([[225, 78], [300, 250], [0, 250]]), '#31288a']),
        pc('star', [poly([[225, 78], [128, 176], [146, 190]]), '#fff3c4'], [star(225, 78, 32), '#ffd12e']),
        pc('duneFar', ['M0 250 Q80 212 160 244 T300 234 V300 H0Z', '#e0b455']),
        pc('town', [rect(26, 226, 18, 20), '#f3e2b5'], [rect(46, 218, 15, 28), '#ead29a'], [rect(63, 230, 17, 16), '#f3e2b5'], [poly([[46, 218], [53.5, 208], [61, 218]]), '#c0563a']),
        pc('duneMid', ['M0 290 Q110 252 200 288 T300 278 V350 H0Z', '#c98b3a'])
    ]) });
    var two = S[1].pieces;
    [[42, 292, '#8e5bd0'], [112, 283, RED], [186, 292, '#2f9e6b']].forEach(function (c, i) {
        two.push({ id: 'rider' + (i + 1), paths: [[camel(c[0], c[1]), i === 1 ? '#c49555' : '#b07a3e']].concat(person(c[0] + 17, c[1] - 33, 30, c[2], i === 1 ? SKIN2 : SKIN)) });
    });
    two.push(pc('duneNear', ['M0 338 Q90 312 180 342 T300 332 V400 H0Z', '#a86d2a']));
    two.push(pc('palm', [poly([[262, 352], [270, 352], [273, 296], [267, 296]]), WOOD], [poly([[270, 296], [240, 284], [248, 302]]), '#2f9e6b'], [poly([[270, 296], [298, 282], [292, 302]]), '#2f9e6b'], [poly([[270, 296], [252, 268], [268, 276]]), '#3fb57d'], [poly([[270, 296], [288, 266], [276, 278]]), '#3fb57d']));

    /* 3 · Na-da-rét */
    S.push({ id: 'nazareth', pieces: [
        pc('wallL', [rect(0, 0, 100, 290), '#d9a05b']),
        pc('wallC', [rect(100, 0, 100, 290), '#e6b673']),
        pc('wallR', [rect(200, 0, 100, 290), '#d9a05b']),
        pc('beam', [rect(0, 30, 300, 16), WOOD]),
        pc('window', [rect(116, 72, 68, 84), '#8fd3ff'], [oval(166, 96, 10), '#ffd12e'], [poly([[116, 156], [116, 130], [150, 116], [184, 134], [184, 156]]), '#58a65a']),
        pc('tools', [poly([[20, 96], [66, 84], [66, 100], [20, 106]]), '#cfd6dd'], [rect(64, 80, 16, 24), WOOD], [rect(41, 132, 6, 46), WOOD], [rect(30, 124, 28, 13), '#8d8d99']),
        pc('shelf', [rect(214, 112, 72, 8), WOOD], [oval(231, 102, 10), '#c0563a'], [rect(250, 90, 15, 22), '#3f7fe8'], [oval(277, 103, 9), '#58a65a']),
        pc('lamp', [rect(98, 46, 4, 26), '#3a2a2a'], [poly([[88, 72], [112, 72], [105, 90], [95, 90]]), '#ffd76a']),
        pc('floorL', [poly([[0, 290], [150, 290], [130, 400], [0, 400]]), '#9c6b3f']),
        pc('floorR', [poly([[150, 290], [300, 290], [300, 400], [130, 400]]), '#8a5a33']),
        { id: 'carpenter', paths: person(246, 350, 150, '#b5533c', SKIN2) },
        pc('bench', [rect(100, 278, 11, 56), WOOD], [rect(214, 278, 11, 56), WOOD], [poly([[92, 262], [232, 262], [242, 278], [82, 278]]), '#b5763a']),
        pc('plank', [poly([[104, 250], [212, 243], [213, 254], [105, 261]]), '#f0c98a']),
        { id: 'boy', paths: person(62, 352, 100, WHITE) },
        pc('shavings', [oval(150, 352, 7), '#f0c98a'], [oval(172, 366, 6), '#e8b96f'], [oval(134, 372, 6), '#f0c98a'], [oval(192, 350, 5), '#e8b96f'])
    ] });

    /* 4 · Sông Gio-đan */
    S.push({ id: 'jordan', pieces: fan('sky', [150, 0], [[0, 0], [0, 200], [75, 200], [150, 200], [225, 200], [300, 200], [300, 0]], ['#3f7fe8', '#6fb1ff', '#d9efff', '#fff3c4', '#6fb1ff', '#3f7fe8']).concat([
        pc('hills', ['M0 200 Q70 158 150 194 T300 184 V240 H0Z', '#6fae6a']),
        pc('water1', wave(232, 292, '#4aa3df')),
        pc('water2', wave(288, 346, '#3a8fd0')),
        { id: 'baptist', paths: person(118, 352, 128, '#8a5a33', SKIN2) },
        { id: 'jesus', paths: person(176, 358, 132, WHITE) },
        pc('water3', wave(340, 400, '#2f7cc0')),
        pc('bankL', ['M0 226 L92 236 Q66 300 38 400 H0Z', '#3f8f4f']),
        pc('bankR', ['M300 222 L208 236 Q236 300 266 400 H300Z', '#3f8f4f']),
        pc('reeds', [poly([[22, 330], [27, 330], [30, 268], [25, 268]]), '#2c7a4b'], [rect(23, 252, 9, 20), WOOD], [poly([[40, 340], [45, 340], [50, 282], [45, 282]]), '#2c7a4b'], [rect(43, 266, 9, 20), WOOD], [poly([[8, 350], [13, 350], [12, 296], [7, 296]]), '#2c7a4b'], [rect(5, 280, 9, 20), WOOD]),
        pc('tree', [poly([[264, 300], [274, 300], [272, 228], [266, 228]]), WOOD], [oval(269, 208, 28), '#2c7a4b']),
        pc('dove', [poly([[140, 94], [116, 66], [152, 86]]), '#ffffff'], [poly([[160, 94], [184, 66], [148, 86]]), '#ffffff'], [oval(150, 96, 17, 8), '#ffffff'], [poly([[135, 97], [118, 106], [134, 101]]), '#ffffff'], [oval(168, 91, 5.5), '#ffffff'])
    ]) });

    /* 5 · Hồ Ga-li-lê */
    S.push({ id: 'galilee', pieces: fan('sky', [150, 190], [[0, 190], [0, 80], [70, 0], [150, 0], [230, 0], [300, 80], [300, 190]], ['#ff8f5c', '#ffb46b', '#ffd27a', '#ffd27a', '#ffb46b', '#ff8f5c']).concat([
        pc('sun', [oval(150, 190, 28), '#fff1a8']),
        pc('mountains', [poly([[0, 192], [38, 162], [92, 186], [138, 168], [150, 192]]), '#7b5ea7'], [poly([[160, 192], [212, 158], [258, 182], [300, 166], [300, 192]]), '#6a4f96']),
        pc('lake1', wave(192, 244, '#3aa0c8')),
        pc('lake2', wave(240, 304, '#2b86b5')),
        pc('sail', [rect(93, 176, 5, 88), '#5a3620'], [poly([[98, 182], [98, 254], [152, 254]]), WHITE]),
        { id: 'fisher1', paths: person(66, 270, 58, '#c0563a', SKIN2) },
        { id: 'fisher2', paths: person(124, 270, 58, '#2f9e6b') },
        pc('hull', [poly([[36, 262], [156, 262], [140, 292], [52, 292]]), '#8a4b2a']),
        pc('lake3', wave(300, 340, '#226f9e')),
        pc('shore', ['M0 336 Q120 308 300 350 V400 H0Z', '#d9b26a']),
        pc('rocks', [oval(40, 368, 26, 14), '#8d8d99'], [oval(76, 381, 16, 9), '#a3a3ad']),
        { id: 'jesus', paths: person(236, 378, 140, WHITE).concat([sash(236, 378, 140)]) }
    ]) });
    var five = S[4].pieces;
    five.splice(five.length - 4, 0, { id: 'net', paths: [[poly([[142, 270], [190, 300], [154, 318], [130, 294]]), '#efe2b8', 0.9]].concat(fish(146, 296, 24, '#9fb8c9')) });
    five.splice(five.length - 3, 0, { id: 'fish', paths: fish(176, 226, 26, '#c8d6e0').concat(fish(262, 222, 22, '#9fb8c9')) });

    /* 6 · Năm chiếc bánh và hai con cá */
    S.push({ id: 'loaves', pieces: fan('sky', [222, 68], [[300, 172], [0, 172], [0, 0], [300, 0]], ['#a9defa', '#6fb9f0', '#58a6e6', '#8fd3ff'], true).concat([
        pc('sun', [oval(222, 68, 21), '#ffd12e']),
        pc('clouds', [oval(70, 72, 30, 12), '#ffffff'], [oval(96, 63, 22, 11), '#ffffff']),
        pc('hillFar', ['M0 172 Q150 120 300 166 V244 H0Z', '#86c96f']),
        people('crowd1', [[28, 212, 38, '#c0563a'], [50, 208, 38, '#3f7fe8', SKIN2], [72, 210, 38, '#f2a93b'], [94, 206, 38, '#8e5bd0']]),
        people('crowd2', [[206, 206, 38, '#f2a93b', SKIN2], [228, 210, 38, '#2f9e6b'], [250, 208, 38, '#c0563a'], [272, 212, 38, '#3f7fe8']]),
        pc('hillMid', ['M0 228 Q140 192 300 234 V312 H0Z', '#58a65a']),
        people('crowd3', [[36, 292, 52, '#8e5bd0', SKIN2], [66, 286, 52, '#f2a93b'], [96, 290, 52, '#3f7fe8']]),
        people('crowd4', [[212, 290, 52, '#c0563a'], [242, 286, 52, '#2f9e6b', SKIN2], [272, 294, 52, '#8e5bd0']]),
        { id: 'jesus', paths: [[poly([[139, 202], [116, 176], [123, 171], [146, 194]]), WHITE], [poly([[161, 202], [184, 176], [177, 171], [154, 194]]), WHITE]].concat(person(150, 296, 128, WHITE), [sash(150, 296, 128)]) },
        pc('hillNear', ['M0 306 Q160 274 300 310 V400 H0Z', '#3f8f4f']),
        { id: 'boy', paths: person(108, 372, 78, '#f2a93b') },
        pc('basket', [oval(150, 342, 7), '#f0c98a'], [oval(163, 337, 7), '#e8b96f'], [oval(176, 341, 7), '#f0c98a'], [oval(189, 338, 7), '#e8b96f'], [oval(170, 330, 7), '#f0c98a'], [poly([[140, 346], [200, 346], [191, 376], [149, 376]]), '#b5763a']),
        { id: 'fish', paths: fish(214, 364, 28, '#9fb8c9').concat(fish(222, 384, 26, '#c8d6e0')) },
        pc('tree', [poly([[268, 400], [282, 400], [279, 318], [271, 318]]), WOOD], [oval(275, 296, 30), '#2c7a4b'])
    ]) });

    /* 7 · Vào Giê-ru-sa-lem */
    S.push({ id: 'jerusalem', pieces: fan('sky', [104, 64], [[0, 200], [300, 200], [300, 0], [0, 0]], ['#c7ecff', '#9fdcff', '#7cc4f5', '#9fdcff'], true).concat([
        pc('sun', [oval(104, 64, 20), '#ffd12e']),
        pc('towers', [rect(20, 72, 26, 50), '#d2b878'], [poly([[15, 72], [33, 48], [51, 72]]), '#c0563a'], [rect(250, 64, 28, 58), '#d2b878'], [poly([[245, 64], [264, 38], [283, 64]]), '#c0563a']),
        pc('wallL', [rect(0, 108, 18, 14), '#e6cf9a'], [rect(32, 108, 18, 14), '#e6cf9a'], [rect(64, 108, 18, 14), '#e6cf9a'], [rect(0, 120, 110, 172), '#e6cf9a']),
        pc('wallR', [rect(218, 108, 18, 14), '#dcc489'], [rect(250, 108, 18, 14), '#dcc489'], [rect(282, 108, 18, 14), '#dcc489'], [rect(190, 120, 110, 172), '#dcc489']),
        pc('gate', [rect(110, 78, 18, 14), '#f3e2b5'], [rect(141, 78, 18, 14), '#f3e2b5'], [rect(172, 78, 18, 14), '#f3e2b5'], [rect(110, 90, 80, 202), '#f3e2b5']),
        pc('door', ['M124 292 V192 A26 26 0 0 1 176 192 V292Z', '#6b3f22']),
        pc('groundL', [poly([[0, 290], [124, 290], [58, 400], [0, 400]]), '#7cc06a']),
        pc('groundR', [poly([[176, 290], [300, 290], [300, 400], [232, 400]]), '#6ab35e']),
        pc('road', [poly([[124, 290], [176, 290], [232, 400], [58, 400]]), '#ecd9ab']),
        pc('cloaks', [poly([[92, 378], [140, 370], [148, 390], [98, 398]]), RED], [poly([[168, 372], [214, 378], [210, 398], [164, 392]]), '#3f7fe8']),
        { id: 'peopleL', paths: [[poly([[50, 292], [66, 240], [58, 290]]), '#2f9e6b'], [poly([[88, 284], [102, 234], [96, 284]]), '#3fb57d']].concat(person(38, 362, 86, '#f2a93b'), person(76, 350, 82, '#2f9e6b', SKIN2)) },
        { id: 'peopleR', paths: [[poly([[212, 284], [198, 234], [204, 284]]), '#3fb57d'], [poly([[250, 292], [234, 240], [242, 290]]), '#2f9e6b']].concat(person(224, 350, 82, '#8e5bd0'), person(262, 362, 86, '#c0563a', SKIN2)) },
        { id: 'rider', paths: person(144, 322, 78, WHITE).concat([sash(144, 322, 78)]) },
        pc('donkey', [donkey(118, 358), '#9a9aa6'])
    ]) });

    /* 8 · Bữa tối cuối cùng */
    S.push({ id: 'supper', pieces: [
        pc('wallL', [rect(0, 0, 100, 262), '#7a3f5c']),
        pc('wallC', [rect(100, 0, 100, 262), '#8f4d6c']),
        pc('wallR', [rect(200, 0, 100, 262), '#7a3f5c']),
        pc('windowL', ['M28 168 V104 A22 22 0 0 1 72 104 V168Z', '#1f2f86'], [star(50, 112, 9), '#ffd12e']),
        pc('windowR', ['M228 168 V104 A22 22 0 0 1 272 104 V168Z', '#1f2f86'], [oval(252, 112, 9), '#fff3c4']),
        pc('lamp', [oval(150, 72, 36), '#ffe9a6', 0.4], [rect(148, 6, 4, 56), '#3a2a2a'], [poly([[128, 60], [172, 60], [163, 80], [137, 80]]), '#ffd76a']),
        people('friends1', [[16, 264, 98, '#3f7fe8'], [40, 264, 102, '#c0563a', SKIN2], [64, 264, 98, '#2f9e6b']]),
        people('friends2', [[88, 264, 102, '#f2a93b', SKIN2], [110, 264, 98, '#8e5bd0'], [128, 264, 104, '#3f8f9f']]),
        people('friends3', [[172, 264, 104, '#c98b4a'], [190, 264, 98, '#3f7fe8', SKIN2], [212, 264, 102, '#c0563a']]),
        people('friends4', [[236, 264, 98, '#2f9e6b', SKIN2], [260, 264, 102, '#f2a93b'], [284, 264, 98, '#8e5bd0']]),
        { id: 'jesus', paths: person(150, 264, 124, WHITE).concat([sash(150, 264, 124)]) },
        pc('tableFront', [rect(0, 286, 300, 62), '#e9e2d0']),
        pc('tableTop', [poly([[10, 256], [290, 256], [300, 288], [0, 288]]), WHITE]),
        pc('bread', [oval(126, 270, 17, 7), '#f0c98a'], [oval(96, 275, 11, 5), '#e8b96f']),
        pc('cup', [poly([[160, 254], [180, 254], [175, 270], [165, 270]]), '#d4a017'], [rect(168, 270, 4, 7), '#d4a017'], [oval(170, 279, 9, 3), '#d4a017']),
        pc('jug', [poly([[210, 246], [226, 246], [231, 278], [205, 278]]), '#b5533c'], [oval(56, 274, 15, 5), '#cfd6dd']),
        pc('floorL', [rect(0, 348, 150, 52), '#5a3620']),
        pc('floorR', [rect(150, 348, 150, 52), '#4a2c1a'])
    ] });

    /* 9 · Đồi Sọ và mộ trống */
    S.push({ id: 'dawn', pieces: fan('sky', [255, 205], [[100, 205], [130, 0], [215, 0], [300, 40], [300, 205]], ['#ffb46b', '#ffd27a', '#ffe9a6', '#ffd27a']).concat([
        pc('sun', [oval(255, 205, 25), '#fff1a8']),
        pc('hill', ['M95 206 Q200 184 300 200 V262 H95Z', '#86c96f']),
        pc('dusk1', [poly([[0, 0], [132, 0], [120, 130], [0, 112]]), '#4a235a']),
        pc('dusk2', [poly([[0, 112], [120, 130], [110, 240], [0, 228]]), '#8a3050']),
        pc('calvary', [poly([[0, 228], [40, 196], [110, 238], [102, 332], [0, 332]]), '#2a1f33']),
        pc('crosses', [rect(50, 146, 5, 56), '#15101c'], [rect(39, 160, 27, 5), '#15101c'], [rect(20, 170, 4, 42), '#15101c'], [rect(12, 181, 20, 4), '#15101c'], [rect(84, 176, 4, 44), '#15101c'], [rect(76, 187, 20, 4), '#15101c']),
        pc('duskGround', [poly([[0, 332], [102, 332], [96, 400], [0, 400]]), '#3a2a40']),
        pc('garden', [poly([[101, 262], [300, 262], [300, 400], [95, 400]]), '#58a65a']),
        pc('path', [poly([[194, 332], [230, 332], [256, 400], [166, 400]]), '#ecd9ab']),
        pc('rock', ['M160 334 Q146 236 204 218 Q262 206 292 252 L300 334Z', '#9a96a3']),
        pc('opening', ['M188 334 V286 A25 25 0 0 1 238 286 V334Z', '#2a2433'], [poly([[200, 326], [226, 326], [223, 316], [203, 316]]), WHITE]),
        pc('stone', [oval(146, 302, 33), '#bdb8c6']),
        pc('lilies', [rect(268, 352, 3, 30), '#2c7a4b'], [oval(269.5, 348, 7), '#ffffff'], [oval(269.5, 348, 2.5), '#ffd12e'], [rect(284, 362, 3, 26), '#2c7a4b'], [oval(285.5, 358, 6), '#ffffff'], [oval(285.5, 358, 2.2), '#ffd12e'], [rect(122, 366, 3, 26), '#2c7a4b'], [oval(123.5, 362, 6), '#ffffff'], [oval(123.5, 362, 2.2), '#ffd12e']),
        people('women', [[200, 398, 66, '#3f7fe8'], [226, 400, 70, '#8e5bd0', SKIN2]]),
        pc('beam', [poly([[132, 0], [142, 0], [105, 400], [95, 400]]), '#fff3c4'])
    ]) });

    root.GLASS_SCENES = S;
    root.GLASS_ARCH = 'M0 400 V150 A150 150 0 0 1 300 150 V400Z';
    if (typeof module !== 'undefined' && module.exports) module.exports = { scenes: S, arch: root.GLASS_ARCH };
})(typeof window !== 'undefined' ? window : globalThis);
