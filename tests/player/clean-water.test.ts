import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { OWN_GAME_SKILLS, OWN_GAMES_LOWER_IS_BETTER, ownGames } from '../../src/data/own-games';
import { getPlayComboGame } from '../../src/data/playcombo-games';

// Chip Lọc Nước Sạch: 12 chặng, thứ tự máy, bản lưu, chữ, không gọi mạng. docs/nghiep-vu/164-chip-loc-nuoc-sach.md
const read = (f: string) => readFileSync(f, 'utf8');
const ID = 'g9k-clean-water', DIR = 'public/g/clean-water/';
const CODES = ['vi', 'en', 'zh', 'es', 'hi', 'ar', 'fr', 'pt', 'ru', 'ja', 'ko', 'it'];
const C = createRequire(import.meta.url)('../../' + DIR + 'core.js');
type Words = Record<string, string> & { names: string[]; facts: string[]; devices: Record<string, string>; problems: Record<string, string> };
const words = Object.fromEntries(CODES.map((c) => { let t!: Words; new Function('CleanText', read(`${DIR}locales/${c}.js`))((x: Words) => { t = x; }); return [c, t]; }));

test('the game is in the catalogue with its files, cover and skill', () => {
    assert.equal(getPlayComboGame(ID)?.url, '/g/clean-water/index.html');
    assert.equal(ownGames.find((g) => g.id === ID)!.title, words.vi.title);
    for (const f of ['index.html', 'game.css', 'core.js', 'art.js', 'game.js', 'notes.js', 'chip.svg', 'licenses.txt']) assert.ok(existsSync(DIR + f), f);
    for (const f of ['.png', '.webp', '-320.webp']) assert.ok(existsSync(`public/g/covers/clean-water${f}`), f);
    assert.deepEqual(OWN_GAME_SKILLS[ID], ['LOGIC']);
    assert.equal(OWN_GAMES_LOWER_IS_BETTER.has(ID), false);
});

test('every language has every word', () => {
    for (const c of CODES) {
        assert.deepEqual(Object.keys(words[c]), Object.keys(words.vi), c);
        assert.equal(words[c].names.length, C.LEVELS.length, c);
        assert.equal(words[c].facts.length, C.LEVELS.length, c);
        assert.deepEqual(Object.keys(words[c].devices), C.DEVICES, c);
    }
});

test('every stage opens unsolved, can be solved, and treats in the right order', () => {
    for (let i = 0; i < C.LEVELS.length; i++) {
        const g = C.create(i);
        assert.equal(C.trace(g.L, g.cells).reached, false, `stage ${i + 1}`);
        assert.ok(C.win(g.L, g.L.solved), `stage ${i + 1}`);
        assert.deepEqual(g.L.need, C.DEVICES.filter((d: string) => g.L.need.includes(d)), `order of stage ${i + 1}`);
        assert.equal(Object.keys(g.L.at).length, g.L.need.length, `one tile per device, stage ${i + 1}`);
    }
});

test('pipes turn only after the devices are picked; a wrong pick costs points, never the stage', () => {
    const g = C.create(2);
    assert.equal(C.turn(g, g.L.route[0]), false);
    assert.equal(C.pick(g, 'ro'), 'no');
    assert.equal(C.pick(g, 'disinfect'), 'later');
    for (const d of g.L.need) assert.equal(C.pick(g, d), 'ok');
    for (const c of g.L.route) while (g.cells[c] !== g.L.solved[c] && !g.over) assert.ok(C.turn(g, c));
    assert.equal(g.over, 'win');
    assert.equal(g.score, 500 + 300 + 300 + 100);
});

test('a save is checked: another piece of pipe is refused', () => {
    const g = C.create(0);
    C.pick(g, 'disinfect'); C.turn(g, g.L.route[0]);
    assert.deepEqual(C.pack(C.resume(C.pack(g))), C.pack(g));
    for (const bad of [null, {}, { ...C.pack(g), i: 99 }, { ...C.pack(g), cells: [1] }, { ...C.pack(g), cells: g.cells.map(() => 15) }]) assert.equal(C.resume(bad), null);
    assert.deepEqual(C.clean({ done: 'x', best: -1 }), { done: 0, best: 0, now: null });
});

test('one round, one score; no network and no storage of its own', () => {
    const js = read(DIR + 'game.js');
    assert.equal(js.match(/G9K\.roundStart\(\)/g)?.length, 1);
    assert.equal(js.match(/G9K\.roundEnd\(g\.score\)/g)?.length, 1);
    for (const f of ['core.js', 'art.js', 'game.js']) for (const banned of [/WebSocket/, /\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /(?:https?:|wss?:)\/\//i, /localStorage/]) assert.doesNotMatch(read(DIR + f), banned, `${f} ${banned}`);
});
