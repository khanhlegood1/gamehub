(function () {
'use strict';
var R = window.Robot, $ = function (id) { return document.getElementById(id); };
var vi = document.documentElement.lang === 'vi';
var state = { v: 1, done: 0, best: 0, mute: false, shelf: [], run: null };
var mode = 'home', tab = 'head', build = R.clean(R.BASE), looks = 0, started = 0, spent = 0, hideTimer = 0, inRound = false, audio = null;

function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
function btn(cls, text, on) { var b = el('button', cls, text); b.type = 'button'; b.onclick = on; return b; }
function save() { G9K.save(state, { progress: state.done }); }
function tone(freq, at, len) {
  if (state.mute) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    var t = audio.currentTime + (at || 0), o = audio.createOscillator(), g = audio.createGain();
    o.type = 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + (len || .12));
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + (len || .12));
  } catch (e) { /* no sound on this device */ }
}
function sparkle() {
  var fx = $('fx'); fx.textContent = '';
  for (var i = 0; i < 14; i++) {
    var s = el('i'); s.style.setProperty('--x', (Math.random() * 240 - 120) + 'px'); s.style.setProperty('--y', (Math.random() * 240 - 150) + 'px'); fx.appendChild(s);
  }
}
function showRobot(pop) {
  var box = $('robot'); box.innerHTML = R.draw(build);
  box.setAttribute('role', 'img'); box.setAttribute('aria-label', T('Robot bạn đang lắp', 'The robot you are building'));
  if (pop) { box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop'); }
}
var CROP = { head: '80 40 240 190', top: '100 0 200 130', eyes: '120 100 160 90', neck: '110 190 180 100', body: '110 200 180 170', chest: '130 240 140 110', arms: '50 190 300 160', legs: '100 320 200 120', tail: '80 190 310 190' };
function showParts() {
  var tabs = $('tabs'), opts = $('opts');
  tabs.textContent = ''; opts.textContent = '';
  R.CATS.forEach(function (c) {
    var b = btn('tab', T(c[1], c[2]), function () { tab = c[0]; tone(520); showParts(); });
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(tab === c[0]));
    tabs.appendChild(b);
    if (tab === c[0]) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  R.list(tab).forEach(function (key) {
    var info = tab === 'color' ? R.colour(key) : null, part = info ? null : R.part(tab, key);
    var name = info ? T(info.vi, info.en) : T(part[1], part[2]);
    var b = btn('opt', '', function () {
      build[tab] = key; tone(660); showRobot(true); showParts();
      if (state.run && mode === 'order') { state.run.build = R.clean(build); save(); }
    });
    b.setAttribute('aria-pressed', String(build[tab] === key));
    var pic = el('span', 'pic');
    if (info) pic.style.background = info.main;
    else { var t = R.clean(build); t[tab] = key; pic.innerHTML = R.draw(t, CROP[tab]); }
    b.appendChild(pic); b.appendChild(el('span', 'name', name)); opts.appendChild(b);
  });
}
function actions() { var a = $('actions'); a.textContent = ''; [].slice.call(arguments).forEach(function (b) { a.appendChild(b); }); }
function cover(title, text, buttons, picture) {
  var c = $('cover'); c.textContent = ''; c.hidden = false;
  var card = el('div', 'card');
  if (picture) { var pic = el('div', 'hero'); pic.innerHTML = picture; card.appendChild(pic); }
  card.appendChild(el('h1', '', title)); card.appendChild(el('p', '', text));
  buttons.forEach(function (b) { card.appendChild(b); });
  c.appendChild(card); buttons[0].focus({ preventScroll: true });
}
function closeCover() { $('cover').hidden = true; }

function home() {
  clearTimeout(hideTimer); pause(); mode = 'home'; $('blue').hidden = true; $('home').hidden = true; $('status').textContent = '';
  build = R.clean(state.shelf[0] || R.BASE); showRobot(); showParts(); actions();
  var run = state.run;
  cover(T('Xưởng Lắp Robot', 'Robot Workshop'),
    T('Xem bản vẽ, nhớ từng bộ phận rồi lắp robot giống hệt. 5 đơn hàng, mỗi đơn khó hơn.', 'Study the blueprint, remember every part and build the same robot. 5 orders, each harder.') + (state.best ? ' ' + T('Kỷ lục: ', 'Best: ') + num(state.best) : ''),
    [btn('go', run ? T('Làm tiếp đơn ', 'Continue order ') + (run.i + 1) : T('Nhận đơn hàng', 'Take orders'), function () { run ? resume() : newRun(); }),
      btn('second', T('Lắp tự do', 'Free build'), free)],
    R.draw(build));
}
function newRun() { state.run = { i: 0, score: 0, target: R.order(0), build: R.clean(R.BASE), looks: 0, spent: 0 }; save(); resume(); }
function resume() {
  var run = state.run;
  mode = 'order'; closeCover(); $('home').hidden = false;
  if (!inRound) { inRound = true; G9K.roundStart(); }
  build = R.clean(run.build); looks = run.looks; spent = run.spent; started = performance.now(); tab = 'head';
  showRobot(); showParts(); status();
  actions(btn('second', T('Xem lại bản vẽ (−100)', 'Look again (−100)'), function () {
    if (!$('blue').hidden) return;
    looks++; state.run.looks = looks; save(); blueprint(4);
  }), btn('go', T('Giao hàng', 'Deliver'), deliver));
  $('actions').firstChild.hidden = !R.ORDERS[run.i].look;
  /* A timed blueprint is shown once: coming back or reloading does not buy a free look. */
  if (!R.ORDERS[run.i].look || !run.seen) { run.seen = true; save(); blueprint(R.ORDERS[run.i].look); }
  else { clearTimeout(hideTimer); $('blue').hidden = true; }
}
function status() { $('status').textContent = T('Đơn ', 'Order ') + (state.run.i + 1) + '/5 · ' + num(state.run.score) + T(' điểm', ' points'); }
/* seconds 0: the blueprint stays. */
function blueprint(seconds) {
  clearTimeout(hideTimer);
  var box = $('blue'); box.hidden = false; box.className = seconds ? 'big' : '';
  box.lastChild.innerHTML = R.draw(state.run.target);
  box.firstChild.textContent = seconds ? T('Ghi nhớ trong ', 'Memorise: ') + seconds + T(' giây', ' s') : T('Bản vẽ', 'Blueprint');
  if (!seconds) return;
  var left = seconds;
  (function tick() {
    hideTimer = setTimeout(function () {
      if (document.hidden) return tick();
      if (--left <= 0) { box.hidden = true; return; }
      box.firstChild.textContent = T('Ghi nhớ trong ', 'Memorise: ') + left + T(' giây', ' s'); tick();
    }, 1000);
  })();
}
function pause() {
  if (mode !== 'order' || !state.run || !started) return;
  spent += (performance.now() - started) / 1000; started = 0; state.run.spent = spent; save();
}
document.addEventListener('visibilitychange', function () {
  if (mode !== 'order' || !state.run) return;
  if (document.hidden) pause(); else if (!started && $('cover').hidden) started = performance.now();
});
function deliver() {
  var run = state.run;
  clearTimeout(hideTimer); $('blue').hidden = true;
  var res = R.score(run.target, build, spent + (performance.now() - started) / 1000, looks);
  started = 0; run.score += res.points; state.done++;
  var exact = !res.wrong.length;
  if (exact) { sparkle(); [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .09, .2); }); } else tone(220, 0, .25);
  var names = res.wrong.map(function (k) { var c = R.CATS.filter(function (x) { return x[0] === k; })[0]; return T(c[1], c[2]).toLowerCase(); });
  var text = '+' + num(res.points) + T(' điểm. ', ' points. ') + (exact ? T('Giống hệt bản vẽ!', 'An exact copy!') : T('Còn khác ở: ', 'Still different: ') + names.join(', ') + '.');
  var made = R.clean(build), target = run.target, last = run.i === R.ORDERS.length - 1;
  if (last) {
    var total = run.score, record = total > state.best;
    state.best = Math.max(state.best, total); state.run = null; keep(made); save();
    inRound = false; G9K.roundEnd(total);
    mode = 'home';
    cover(record ? T('Kỷ lục mới!', 'New record!') : T('Xong 5 đơn hàng', 'All 5 orders done'), text + ' ' + T('Tổng cộng: ', 'Total: ') + num(total) + '.',
      [btn('go', T('Chơi lại', 'Play again'), newRun), btn('second', T('Về xưởng', 'Back to the workshop'), home)], R.draw(made));
    return;
  }
  run.i++; run.target = R.order(run.i); run.build = R.clean(R.BASE); run.looks = 0; run.spent = 0; run.seen = false; save();
  cover(exact ? T('Tuyệt vời!', 'Brilliant!') : T('Đã giao hàng', 'Delivered'), text, [btn('go', T('Đơn tiếp theo', 'Next order'), resume)],
    '<div class="pair">' + R.draw(target) + R.draw(made) + '</div>');
}
/* The shelf keeps the latest 12 robots, parts only: no names, nothing personal. */
function keep(b) {
  var code = JSON.stringify(b);
  state.shelf = [b].concat(state.shelf.filter(function (x) { return JSON.stringify(x) !== code; })).slice(0, 12);
}
function free() {
  mode = 'free'; closeCover(); $('home').hidden = false; $('blue').hidden = true;
  showRobot(); showParts(); freeStatus();
  actions(btn('second', T('Trộn ngẫu nhiên', 'Mix it up'), function () {
    R.KEYS.forEach(function (k) { var l = R.list(k); build[k] = l[Math.floor(Math.random() * l.length)]; });
    tone(440); showRobot(true); showParts();
  }), btn('second', T('Kệ robot', 'Shelf'), shelf), btn('go', T('Cất lên kệ', 'Keep it'), function () {
    keep(R.clean(build)); save(); sparkle(); tone(784, 0, .2); freeStatus();
  }));
}
function freeStatus() { $('status').textContent = T('Lắp tự do · trên kệ: ', 'Free build · on the shelf: ') + state.shelf.length + '/12'; }
function shelf() {
  var c = $('cover'); c.textContent = ''; c.hidden = false;
  var card = el('div', 'card'); card.appendChild(el('h1', '', T('Kệ robot', 'Robot shelf')));
  if (!state.shelf.length) card.appendChild(el('p', '', T('Kệ còn trống. Lắp một robot rồi bấm "Cất lên kệ".', 'The shelf is empty. Build a robot and tap "Keep it".')));
  var grid = el('div', 'shelf');
  state.shelf.forEach(function (b, i) {
    var x = btn('opt', '', function () { build = R.clean(b); closeCover(); showRobot(true); showParts(); });
    x.setAttribute('aria-label', 'Robot ' + (i + 1)); x.innerHTML = R.draw(b); grid.appendChild(x);
  });
  card.appendChild(grid); card.appendChild(btn('second', T('Đóng', 'Close'), closeCover)); c.appendChild(card);
}

function soundLabel() { $('sound').textContent = state.mute ? T('Tiếng: tắt', 'Sound: off') : T('Tiếng: bật', 'Sound: on'); $('sound').setAttribute('aria-pressed', String(!state.mute)); }
$('home').textContent = T('Về xưởng', 'Workshop');
$('home').onclick = home;
$('sound').onclick = function () { state.mute = !state.mute; soundLabel(); save(); };
document.title = T('Xưởng Lắp Robot', 'Robot Workshop');

G9K.load({
  progress: function (s) { return s.done; },
  show: function (s) { return { level: s.run ? s.run.i + 1 : 1, score: s.run ? s.run.score : s.best, done: !s.run }; },
  round: ['run']
}).then(function (saved) {
  if (saved && saved.v === 1) {
    var n = function (x) { return typeof x === 'number' && x >= 0 && isFinite(x) ? Math.floor(x) : 0; }, r = saved.run;
    state.done = n(saved.done); state.best = n(saved.best); state.mute = saved.mute === true;
    state.shelf = Array.isArray(saved.shelf) ? saved.shelf.slice(0, 12).map(R.clean) : [];
    if (r && n(r.i) < R.ORDERS.length) state.run = { i: n(r.i), score: n(r.score), target: R.clean(r.target), build: R.clean(r.build), looks: n(r.looks), spent: n(r.spent), seen: r.seen === true };
  }
  soundLabel(); home(); G9K.ready();
});
})();
