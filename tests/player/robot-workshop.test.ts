import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const R = require('../../public/g/robot-workshop/core.js');

test('every order changes as many parts as it says, and every part can be drawn', () => {
    for (let i = 0; i < R.ORDERS.length; i++) {
        const t = R.order(i, () => 0.99);
        assert.equal(R.KEYS.filter((k: string) => t[k] !== R.BASE[k]).length, R.ORDERS[i].changes);
    }
    for (const k of R.KEYS) for (const v of R.list(k)) assert.doesNotMatch(R.draw({ ...R.BASE, [k]: v }), /undefined|NaN/, `${k}=${v}`);
});

test('an exact copy earns the bonus, a wrong one only its matching parts, never below zero', () => {
    const t = R.order(0, () => 0.5), exact = R.score(t, t, 10, 0);
    assert.equal(exact.points, 300 + 200 + 160);
    assert.equal(R.score(t, R.BASE, 10, 0).points, 0);
    assert.equal(R.score(t, R.BASE, 10, 3).points, 0);
    assert.equal(R.score(t, t, 999, 1).points, 400);
});

test('a broken save cannot put an unknown part on a robot', () => {
    assert.deepEqual(R.clean({ head: '<img>', color: 5 }), R.BASE);
});

test('the game fetches nothing from other sites', () => {
    for (const f of ['index.html', 'game.css', 'game.js', 'core.js'])
        assert.doesNotMatch(readFileSync(`public/g/robot-workshop/${f}`, 'utf8').replaceAll('http://www.w3.org/2000/svg', ''), /https?:\/\//, f);
});
