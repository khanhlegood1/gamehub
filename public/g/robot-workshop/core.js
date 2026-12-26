/* Xưởng Lắp Robot: drawing and scoring, no DOM. The fox head, eyes, muzzle, scarf, ears and tail are the paths of docs/brand/chip-fox. */
(function (root) {
'use strict';
var INK = '#1E1B4B', CREAM = '#FFF7ED', GOLD = '#FBBF24', BLUE = '#2563EB', GREY = '#CBD5E1';
function p(d, fill, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
function c(x, y, r, fill, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w === undefined ? 5 : w) + '"/>'; }
function box(x, y, w, h, r, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/>'; }
function limb(d, fill, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 10) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + fill + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
function star(x, y, r) { var k = r * .28; return 'M' + x + ' ' + (y - r) + 'Q' + (x + k) + ' ' + (y - k) + ' ' + (x + r) + ' ' + y + 'Q' + (x + k) + ' ' + (y + k) + ' ' + x + ' ' + (y + r) + 'Q' + (x - k) + ' ' + (y + k) + ' ' + (x - r) + ' ' + y + 'Q' + (x - k) + ' ' + (y - k) + ' ' + x + ' ' + (y - r) + 'Z'; }
function mirror(s) { return s + '<g transform="translate(400 0) scale(-1 1)">' + s + '</g>'; }
/* Chip's own drawing is on a 200-wide sheet; here it is centred on 200 at 1.4x. */
function fox(dy, s) { return '<g transform="translate(60 ' + dy + ') scale(1.4)">' + s + '</g>'; }

var COLORS = [
  { key: 'fox', vi: 'Cam Chip', en: 'Chip orange', main: '#F97316', dark: '#7C2D12' },
  { key: 'sky', vi: 'Xanh trời', en: 'Sky blue', main: '#38BDF8', dark: '#075985' },
  { key: 'leaf', vi: 'Xanh lá', en: 'Leaf green', main: '#4ADE80', dark: '#166534' },
  { key: 'plum', vi: 'Tím mận', en: 'Plum', main: '#A78BFA', dark: '#5B21B6' },
  { key: 'rose', vi: 'Hồng', en: 'Pink', main: '#F472B6', dark: '#9D174D' },
  { key: 'sun', vi: 'Vàng nắng', en: 'Sunny', main: '#FACC15', dark: '#854D0E' }
];
/* Each part: [key, Vietnamese, English, draw(mainColour, darkColour)] */
var face = 'M100 30C142 30 162 56 162 82C162 94 157 102 150 107L163 118C146 126 124 130 100 130C76 130 54 126 37 118L50 107C43 102 38 94 38 82C38 56 58 30 100 30Z';
var PARTS = {
  head: [
    ['chip', 'Cáo Chip', 'Chip fox', function (m) { return fox(30, '<path d="' + face + '" fill="' + m + '"/><path d="M48 102C58 90 80 88 100 100C120 88 142 90 152 102C149 112 150 115 160 118C144 125 123 129 100 129C77 129 56 125 40 118C50 115 51 112 48 102Z" fill="' + CREAM + '"/>' + p(face, 'none', 3.2)); }],
    ['box', 'Vuông', 'Box', function (m) { return box(122, 76, 156, 134, 24, m) + box(138, 108, 124, 88, 18, CREAM); }],
    ['dome', 'Vòm', 'Dome', function (m) { return p('M118 210V152C118 108 154 74 200 74S282 108 282 152V210Z', m) + box(138, 116, 124, 80, 36, CREAM); }],
    ['tv', 'Màn hình', 'Screen', function (m) { return box(106, 86, 188, 124, 30, m) + box(126, 104, 148, 92, 16, CREAM); }]
  ],
  top: [
    ['ears', 'Tai cáo', 'Fox ears', function (m, d) { return fox(30, ['M50 70Q46 40 42 10Q67.3 27.6 88 42Z', 'M150 70Q154 40 158 10Q132.7 27.6 112 42Z'].map(function (s) { return p(s, m, 3.2); }).join('') + p('M44.9 31.6Q43.4 20.8 42 10Q50.3 15.8 58.6 21.5Q51.7 28.6 44.9 31.6Z', d, 3.2) + p('M155.1 31.6Q156.6 20.8 158 10Q149.7 15.8 141.4 21.5Q148.3 28.6 155.1 31.6Z', d, 3.2)); }],
    ['antenna', 'Ăng-ten sao', 'Star antenna', function () { return limb('M200 90V44', GREY, 6) + p(star(200, 34, 24), GOLD); }],
    ['prop', 'Chong chóng', 'Propeller', function (m) { return limb('M200 90V48', GREY, 6) + '<g class="spin">' + p('M200 46C170 26 140 34 144 46S180 58 200 46ZM200 46C230 26 260 34 256 46S220 58 200 46Z', m) + '</g>' + c(200, 46, 9, GOLD); }],
    ['crown', 'Vương miện', 'Crown', function () { return p('M148 86V36L174 58L200 24L226 58L252 36V86Z', GOLD) + c(200, 66, 8, BLUE, 4); }]
  ],
  eyes: [
    ['chip', 'Mắt Chip', 'Chip eyes', function () { return fox(30, [78, 122].map(function (x) { return '<ellipse cx="' + x + '" cy="82" rx="9" ry="11.5" fill="' + INK + '"/><path d="' + star(x + 2.4, 78, 4.4) + '" fill="' + GOLD + '"/><circle cx="' + (x - 3.5) + '" cy="87" r="1.8" fill="#fff"/>'; }).join('')); }],
    ['happy', 'Cười tít', 'Happy', function () { return [169, 231].map(function (x) { return '<path d="M' + (x - 15) + ' 150q15 -20 30 0" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>'; }).join(''); }],
    ['glass', 'Kính tròn', 'Glasses', function () { return limb('M189 144h22', INK, 1) + [169, 231].map(function (x) { return c(x, 144, 22, '#E0F2FE', 6) + c(x, 145, 8, INK, 0); }).join(''); }],
    ['visor', 'Kính liền', 'Visor', function () { return box(146, 128, 108, 32, 16, INK) + '<rect x="160" y="140" width="80" height="8" rx="4" fill="#22D3EE"/>'; }]
  ],
  neck: [
    ['scarf', 'Khăn Chip', 'Chip scarf', function () { return fox(46, p('M124 130L138 166L124 170L114 136Z', BLUE, 3.2) + p('M58 120Q100 140 142 120L144 133Q100 154 56 133Z', BLUE, 3.2) + p(star(80, 136, 8), GOLD, 1.8)); }],
    ['bow', 'Nơ đỏ', 'Red bow', function () { return p('M200 228L162 210V248ZM200 228L238 210V248Z', '#EF4444') + c(200, 228, 10, '#B91C1C'); }],
    ['medal', 'Huy chương', 'Medal', function () { return limb('M176 214L200 250L224 214', BLUE, 8) + c(200, 262, 18, GOLD); }],
    ['none', 'Để trống', 'Nothing', function () { return ''; }]
  ],
  body: [
    ['chip', 'Thân cáo', 'Fox body', function (m) { return '<ellipse cx="200" cy="284" rx="62" ry="70" fill="' + m + '" stroke="' + INK + '" stroke-width="5"/>'; }],
    ['box', 'Thân hộp', 'Box body', function (m) { return box(136, 214, 128, 138, 22, m); }],
    ['ball', 'Thân tròn', 'Ball body', function (m) { return c(200, 284, 72, m); }],
    ['bell', 'Thân chuông', 'Bell body', function (m) { return p('M168 214H232C244 270 262 320 280 352H120C138 320 156 270 168 214Z', m); }]
  ],
  chest: [
    ['belly', 'Bụng kem', 'Cream belly', function () { return '<ellipse cx="200" cy="300" rx="36" ry="44" fill="' + CREAM + '"/>'; }],
    ['heart', 'Trái tim', 'Heart', function () { return p('M200 322C150 292 172 256 200 280C228 256 250 292 200 322Z', '#FB7185'); }],
    ['dial', 'Đồng hồ', 'Dial', function () { return c(200, 296, 30, '#fff') + limb('M200 296L216 280', '#EF4444', 2) + c(200, 296, 5, INK, 0); }],
    ['buttons', 'Ba nút', 'Buttons', function () { return c(172, 298, 11, '#EF4444') + c(200, 298, 11, GOLD) + c(228, 298, 11, '#22C55E'); }]
  ],
  arms: [
    ['paws', 'Tay cáo', 'Paws', function (m, d) { return mirror(limb('M152 254L118 306', m, 20) + c(118, 308, 15, d)); }],
    ['claws', 'Càng kẹp', 'Grippers', function () { return mirror(limb('M152 254L108 276V306', GREY, 14) + limb('M94 332C84 310 96 302 108 302S132 310 122 332', GREY, 9)); }],
    ['gloves', 'Găng bông', 'Mittens', function (m) { return mirror(limb('M152 254L112 298', m, 16) + c(106, 312, 27, '#EF4444') + c(126, 298, 10, '#EF4444')); }],
    ['wings', 'Cánh', 'Wings', function () { return mirror(p('M156 250C110 196 74 204 58 222C82 230 70 242 62 252C90 254 82 266 80 276C110 276 140 292 158 288Z', '#E0F2FE')); }]
  ],
  legs: [
    ['paws', 'Chân cáo', 'Fox feet', function (m, d) { return mirror(limb('M176 336L170 392', m, 24) + c(170, 398, 19, d)); }],
    ['wheels', 'Bánh xe', 'Wheels', function () { return limb('M200 344V386M158 386H242', GREY, 14) + mirror(c(154, 388, 31, '#475569') + c(154, 388, 12, GREY)); }],
    ['spring', 'Lò xo', 'Springs', function (m, d) { return mirror(limb('M174 340l-14 10l28 12l-28 12l28 12l-14 10', GREY, 7) + box(146, 394, 56, 22, 11, d)); }],
    ['rocket', 'Tên lửa', 'Rocket', function () { return p('M170 368Q200 454 230 368Z', GOLD) + p('M184 368Q200 420 216 368Z', '#F97316') + p('M170 340H230L244 374H156Z', GREY); }]
  ],
  tail: [
    ['fox', 'Đuôi cáo', 'Fox tail', function (m) { return fox(90, p('M118 172C150 182 186 162 186 124C186 106 176 94 166 96C158 98 158 108 162 118C166 138 150 156 122 158Z', m, 3.2) + p('M186 124C186 106 176 94 166 96C158 98 158 108 162 118C168 116 176 116 186 124Z', CREAM, 3.2)); }],
    ['plug', 'Phích cắm', 'Plug', function () { return limb('M240 326C300 350 326 320 310 300S306 262 336 268', GREY, 7) + box(328, 252, 30, 30, 8, GOLD) + limb('M358 260h14M358 274h14', INK, 1); }],
    ['pack', 'Ba lô phản lực', 'Jetpack', function () { return mirror(box(112, 220, 42, 96, 20, GREY) + p('M118 316Q133 364 148 316Z', GOLD)); }],
    ['none', 'Để trống', 'Nothing', function () { return ''; }]
  ]
};
var CATS = [['head', 'Đầu', 'Head'], ['top', 'Đỉnh đầu', 'Top'], ['eyes', 'Mắt', 'Eyes'], ['neck', 'Cổ', 'Neck'], ['body', 'Thân', 'Body'], ['chest', 'Ngực', 'Chest'], ['arms', 'Tay', 'Arms'], ['legs', 'Chân', 'Feet'], ['tail', 'Sau lưng', 'Back'], ['color', 'Màu', 'Colour']];
var KEYS = CATS.map(function (x) { return x[0]; });
var BASE = { head: 'chip', top: 'ears', eyes: 'chip', neck: 'scarf', body: 'chip', chest: 'belly', arms: 'paws', legs: 'paws', tail: 'fox', color: 'fox' };
function list(k) { return k === 'color' ? COLORS.map(function (x) { return x.key; }) : PARTS[k].map(function (x) { return x[0]; }); }
/* Anything read from a save is checked part by part. */
function clean(b) { var out = {}; KEYS.forEach(function (k) { out[k] = b && list(k).indexOf(b[k]) >= 0 ? b[k] : BASE[k]; }); return out; }
function part(k, key) { return PARTS[k].filter(function (x) { return x[0] === key; })[0]; }
function colour(key) { return COLORS.filter(function (x) { return x.key === key; })[0] || COLORS[0]; }
function draw(build, view) {
  var b = clean(build), col = colour(b.color);
  function d(k) { return part(k, b[k])[3](col.main, col.dark); }
  var muzzle = fox(30, '<ellipse cx="60" cy="100" rx="7.5" ry="4.5" fill="#FB7185"/><ellipse cx="140" cy="100" rx="7.5" ry="4.5" fill="#FB7185"/><path d="M93 96Q100 92 107 96Q104 102 100 103Q96 102 93 96Z" fill="' + INK + '"/><path d="M91 105Q95.5 111 100 105Q104.5 111 109 105" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (view || '40 0 340 450') + '" aria-hidden="true"><ellipse cx="200" cy="430" rx="100" ry="11" fill="#000" opacity=".16"/>' + d('tail') + d('arms') + d('legs') + d('body') + d('chest') + d('top') + d('head') + d('neck') + d('eyes') + muzzle + '</svg>';
}
/* Five orders. Each changes more parts than the one before and shows its blueprint for less time (0: stays). */
var ORDERS = [{ changes: 3, look: 0 }, { changes: 4, look: 12 }, { changes: 5, look: 10 }, { changes: 6, look: 8 }, { changes: 7, look: 7 }];
function order(i, random) {
  random = random || Math.random;
  var keys = KEYS.slice(), target = clean(BASE);
  for (var n = 0; n < ORDERS[i].changes; n++) {
    var k = keys.splice(Math.floor(random() * keys.length), 1)[0];
    var others = list(k).filter(function (v) { return v !== BASE[k]; });
    target[k] = others[Math.floor(random() * others.length)];
  }
  return target;
}
/* 100 for each changed part that matches; an exact copy adds 200 and a speed bonus; each extra look costs 100. */
function score(target, build, seconds, looks) {
  var asked = KEYS.filter(function (k) { return target[k] !== BASE[k]; });
  var hit = asked.filter(function (k) { return build[k] === target[k]; }).length;
  var wrong = KEYS.filter(function (k) { return build[k] !== target[k]; });
  var points = hit * 100 + (wrong.length ? 0 : 200 + Math.max(0, 200 - Math.floor(seconds) * 4));
  return { points: Math.max(0, points - (looks || 0) * 100), hit: hit, asked: asked.length, wrong: wrong };
}
var api = { PARTS: PARTS, COLORS: COLORS, CATS: CATS, KEYS: KEYS, BASE: BASE, ORDERS: ORDERS, list: list, clean: clean, part: part, colour: colour, draw: draw, order: order, score: score };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Robot = api;
})(this);
