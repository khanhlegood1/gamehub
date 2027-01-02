/**
 * 9 Ô Kính Nhiệm Màu (docs/nghiep-vu/165-o-cua-kinh-mau.md): one of the two own games the owner allowed to tell this story
 * (docs/quy-tac/02, A6, 2/1/2027). What stays of A6 is checked here: points come from setting glass only, the story
 * is told in plain words without chapter and verse, and nothing asks or rewards belief.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { ownGames } from '../../src/data/own-games';

const require = createRequire(import.meta.url);
const DIR = 'public/g/glass-story/';
const read = (f: string) => readFileSync(f, 'utf8');
const C = require('../../public/g/glass-story/core.js');
const { scenes } = require('../../public/g/glass-story/scenes.js') as { scenes: { id: string; pieces: { id: string; paths: [string, string, number?][] }[] }[] };
const TEXT = require('../../public/g/glass-story/text.js') as string[][];

test('nine windows, each cut into pieces a finger can hold, with ids a save can carry', () => {
    assert.equal(scenes.length, 9);
    assert.equal(C.WINDOWS, 9);
    assert.equal(new Set(scenes.map((s) => s.id)).size, 9);
    for (const s of scenes) {
        assert.ok(s.pieces.length >= 14 && s.pieces.length <= 22, `${s.id}: ${s.pieces.length} pieces`);
        assert.equal(new Set(s.pieces.map((p) => p.id)).size, s.pieces.length, `${s.id}: piece ids`);
        for (const p of s.pieces) {
            assert.match(p.id, /^[A-Za-z0-9]{1,16}$/, `${s.id}.${p.id}`);
            assert.ok(p.paths.length >= 1);
            for (const [d, fill] of p.paths) { assert.match(d, /^M[-\d. a-zA-Z]+Z$/, `${s.id}.${p.id}`); assert.match(fill, /^#[0-9a-f]{6}$/); }
        }
    }
});

test('the story: nine parts in Vietnamese and English, plain words, no chapter and verse, no call to believe', () => {
    assert.equal(TEXT.length, 9);
    for (const [vi, en, storyVi, storyEn] of TEXT) {
        for (const s of [vi, en, storyVi, storyEn]) assert.ok(s.trim());
        assert.ok(storyVi.length >= 60 && storyVi.length <= 220, vi);
        assert.ok(storyEn.length >= 60 && storyEn.length <= 220, en);
        for (const s of [storyVi, storyEn]) {
            assert.doesNotMatch(s, /\d+\s*[,:]\s*\d+|\b(Mt|Mc|Lc|Ga|Mk|Lk|Jn)\s*\d/, 'chapter and verse');
            assert.doesNotMatch(s, /["“”«»]/, 'no quotation');
            assert.doesNotMatch(s, /hãy tin|phải tin|bạn có tin|do you believe|you must believe|cầu nguyện|pray/i);
        }
    }
});

test('points come from the glass alone: more panes and a quicker hand, never below the panes set', () => {
    assert.equal(C.points(17, 0), 2000);
    assert.equal(C.points(17, 60), 1880);
    assert.equal(C.points(17, 5000), 1700);
    const js = ['game.js', 'core.js'].map((f) => read(DIR + f)).join('\n');
    assert.doesNotMatch(js, /quiz|question|câu hỏi|đúng sai|answer/i);
    assert.equal(js.match(/G9K\.roundEnd\(score, /g)?.length, 1);
});

test('a save is checked before use, and says what "Đang chơi dở" may show', () => {
    assert.deepEqual(C.clean(null), { v: 1, done: 0, best: {}, now: null });
    assert.deepEqual(C.clean({ done: 99, best: { 0: 1500.4, 3: 'x', 12: 5 }, now: { i: 2, p: ['sky0', '<b>', 7], t: -4 } }), { v: 1, done: 9, best: { 0: 1500 }, now: { i: 2, p: ['sky0'], t: 0 } });
    assert.equal(C.clean({ done: 1, now: { i: 5, p: ['sky0'], t: 3 } }).now, null, 'a window not yet open cannot be half set');
    assert.equal(C.reached({ done: 4 }), 4);
    assert.deepEqual(C.label({ done: 2, best: { 0: 1800, 1: 1700 } }), { level: 3, score: 3500, done: true });
    assert.deepEqual(C.label({ done: 2, best: { 0: 1800 }, now: { i: 1, p: ['star'], t: 9 } }), { level: 2, score: 1800, done: false });
});

test('the page: the SDK first, nothing from outside, Vietnamese title, on the puzzle shelf', () => {
    const html = read(DIR + 'index.html'), all = ['index.html', 'game.js', 'core.js', 'scenes.js', 'text.js', 'game.css'].map((f) => read(DIR + f)).join('\n');
    assert.match(html, /<script src="\.\.\/g9k\.js"><\/script>\s*<script src="\.\.\/shell\.js">/);
    assert.doesNotMatch(all, /https?:\/\/(?!www\.w3\.org\/2000\/svg)|fetch\(|XMLHttpRequest|WebSocket|<img|url\((?!#)/);
    const game = ownGames.find((g) => g.id === 'g9k-glass-story');
    assert.equal(game?.title, '9 Ô Kính Nhiệm Màu');
    assert.equal(game?.category, 'puzzle');
    // The address carries no word of a religion (skill game9k-english-urls, rule 5).
    assert.doesNotMatch(`${game?.url} ${game?.image} ${game?.id}`, /jesus|christ|bible|gospel|church|easter|holy|god/i);
    // The rule that allows this one game names it, and keeps the rest of A6.
    assert.match(read('docs/quy-tac/02-noi-dung-an-toan.md'), /Ngoại lệ \(chủ dự án 2\/1\/2027\):\*\* được làm \*\*hai\*\* game tự làm[^|]*9 Ô Kính Nhiệm Màu/);
});
