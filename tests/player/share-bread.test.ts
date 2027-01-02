/**
 * Năm Chiếc Bánh Hai Con Cá (docs/nghiep-vu/166-nam-chiec-banh-hai-con-ca.md): the second of the two own games the
 * owner allowed to tell this story (docs/quy-tac/02, A6, 2/1/2027). What stays of A6 is checked here: points come
 * from sharing only, the story is told in plain words without chapter and verse, and nothing asks or rewards belief.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { ownGames } from '../../src/data/own-games';

const require = createRequire(import.meta.url);
const DIR = 'public/g/share-bread/';
const read = (f: string) => readFileSync(f, 'utf8');
const C = require('../../public/g/share-bread/core.js');
const A = require('../../public/g/share-bread/art.js');
const TEXT = require('../../public/g/share-bread/text.js') as { intro: string[]; after: string[][]; gather: string[]; end: string[] };

test('ten rounds of ten groups of fifty: five thousand people, and twelve places on the hill', () => {
    assert.equal(C.WAVES * C.GROUPS * C.PEOPLE, 5000);
    assert.equal(A.SPOTS.length, 12);
    assert.ok(C.pace(9).atOnce <= A.SPOTS.length - 2, 'a free place is always left for the next group');
    for (let w = 0; w < C.WAVES; w++) assert.ok(C.pace(w).every >= 450 && C.pace(w).atOnce >= 3);
});

test('what a group asks for: bread only at first, never nothing, both only from the third round', () => {
    for (let w = 0; w < C.WAVES; w++) for (let r = 0; r < 1; r += 0.01) {
        const want = C.want(w, r);
        assert.ok(want.b + want.f >= 1, `round ${w}`);
        if (w === 0) assert.deepEqual(want, { b: 1, f: 0 });
        if (w < 2) assert.ok(want.b + want.f === 1);
    }
    assert.deepEqual(C.want(5, 0), { b: 1, f: 1 });
});

test('points come from sharing alone: fifty for a group, up to fifty more the sooner', () => {
    assert.equal(C.points(0), 100);
    assert.equal(C.points(3000), 75);
    assert.equal(C.points(60000), 50);
    const js = ['game.js', 'core.js'].map((f) => read(DIR + f)).join('\n');
    assert.doesNotMatch(js, /quiz|question|câu hỏi|đúng sai|answer/i);
    assert.equal(js.match(/G9K\.roundEnd\(score, /g)?.length, 1);
});

test('the story: plain words in Vietnamese and English, no chapter and verse, no call to believe', () => {
    assert.equal(TEXT.after.length, C.WAVES);
    const all = [TEXT.intro, TEXT.gather, TEXT.end, ...TEXT.after];
    for (const pair of all) {
        assert.equal(pair.length, 2);
        for (const s of pair) {
            assert.ok(s.trim().length >= 20 && s.length <= 200, s);
            assert.doesNotMatch(s, /\d+\s*[,:]\s*\d+|\b(Mt|Mc|Lc|Ga|Mk|Lk|Jn)\s*\d/, 'chapter and verse');
            assert.doesNotMatch(s, /["“”«»]/, 'no quotation');
            assert.doesNotMatch(s, /hãy tin|phải tin|bạn có tin|do you believe|you must believe|cầu nguyện|pray/i);
        }
    }
});

test('a save is checked before use, and says what "Đang chơi dở" may show', () => {
    assert.deepEqual(C.clean(null), { v: 1, done: 0, best: {}, now: null });
    assert.deepEqual(C.clean({ done: 99, best: { 0: 990.4, 2: 5000, 12: 5, 3: 'x' }, now: { w: 4, n: 3, s: 9999 } }), { v: 1, done: 10, best: { 0: 990, 2: 1000 }, now: { w: 4, n: 3, s: 300 } });
    assert.equal(C.clean({ done: 1, now: { w: 5, n: 3, s: 100 } }).now, null, 'a round not yet open cannot be half shared');
    assert.equal(C.clean({ done: 1, now: { w: 1, n: 10, s: 100 } }).now, null, 'a finished round is not half shared');
    assert.deepEqual(C.label({ done: 2, best: { 0: 900, 1: 800 } }), { level: 3, score: 1700, done: true });
    assert.deepEqual(C.label({ done: 2, best: { 0: 900 }, now: { w: 1, n: 4, s: 350 } }), { level: 2, score: 900, done: false });
});

test('the page: the SDK first, nothing from outside, on the arcade shelf, an address without a word of a religion', () => {
    const html = read(DIR + 'index.html'), all = ['index.html', 'game.js', 'core.js', 'art.js', 'text.js', 'game.css'].map((f) => read(DIR + f)).join('\n');
    assert.match(html, /<script src="\.\.\/g9k\.js"><\/script>\s*<script src="\.\.\/shell\.js">/);
    assert.doesNotMatch(all, /https?:\/\/(?!www\.w3\.org\/2000\/svg)|fetch\(|XMLHttpRequest|WebSocket|<img|url\(/);
    const game = ownGames.find((g) => g.id === 'g9k-share-bread');
    assert.equal(game?.title, 'Năm Chiếc Bánh Hai Con Cá');
    assert.equal(game?.category, 'arcade');
    assert.doesNotMatch(`${game?.url} ${game?.image} ${game?.id}`, /jesus|christ|bible|gospel|church|easter|holy|god|loaves|miracle/i);
    assert.match(read('docs/quy-tac/02-noi-dung-an-toan.md'), /được làm \*\*hai\*\* game tự làm[^|]*Năm Chiếc Bánh Hai Con Cá/);
});
