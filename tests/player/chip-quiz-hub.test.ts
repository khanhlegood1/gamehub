import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { nextUnsolved, parseSolved } from '../../src/lib/quiz/solved';
import { quizGames, quizSlug } from '../../src/lib/quiz/catalog';
import { coverThumb } from '../../src/lib/quiz/cover';
import { quizGameIds } from '../../src/lib/quiz/daily';

test('every quiz has a card: a game, a unique English address and a small cover', () => {
    const games = quizGames();
    assert.deepEqual(games.map((g) => g.id), [...quizGameIds]);
    assert.equal(new Set(games.map((g) => quizSlug(g.id))).size, games.length);
    for (const g of games) {
        assert.match(quizSlug(g.id), /^g9k-[a-z0-9-]+$/);
        assert.ok(existsSync(path.join('public', coverThumb(g.image))), `${g.id}: no small cover`);
    }
});

test('finished quizzes survive a broken store, and the next one is an unfinished one', () => {
    assert.deepEqual(parseSolved('not json'), []);
    assert.deepEqual(parseSolved('{"a":1}'), []);
    assert.deepEqual(parseSolved('["a","a",3]'), ['a']);
    assert.equal(nextUnsolved(['a', 'b', 'c'], 'b', ['b']), 'c');
    assert.equal(nextUnsolved(['a', 'b', 'c'], 'c', ['b', 'c']), 'a');
    assert.equal(nextUnsolved(['a', 'b'], 'a', ['a', 'b']), undefined);
});
