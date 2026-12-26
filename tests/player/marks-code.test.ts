import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { codeHashFor, nextCodeWindowEnd, normalizeCode, SLUG_RE } from '../../src/lib/marks/code';

test('codeHashFor matches sha256("<slug>:<code>")', () => {
    const expected = createHash('sha256').update('offline-clb-2601:482913', 'utf8').digest('hex');
    assert.equal(codeHashFor('offline-clb-2601', '482913'), expected);
    assert.match(codeHashFor('offline-clb-2601', '482913'), /^[0-9a-f]{64}$/);
    assert.notEqual(codeHashFor('offline-clb-2601', '482913'), codeHashFor('offline-clb-2601', '482914'));
    assert.notEqual(codeHashFor('offline-clb-2601', '482913'), codeHashFor('dot-khac', '482913'));
});

test('nextCodeWindowEnd is the next UTC hour boundary (60-minute rotation)', () => {
    assert.equal(nextCodeWindowEnd(new Date('2026-12-26T10:00:00Z')).toISOString(), '2026-12-26T11:00:00.000Z');
    assert.equal(nextCodeWindowEnd(new Date('2026-12-26T10:59:59.999Z')).toISOString(), '2026-12-26T11:00:00.000Z');
    assert.equal(nextCodeWindowEnd(new Date('2026-12-26T23:30:00Z')).toISOString(), '2026-12-27T00:00:00.000Z');
});

test('normalizeCode keeps exactly six digits', () => {
    assert.equal(normalizeCode('482913'), '482913');
    assert.equal(normalizeCode('482 913'), '482913');
    assert.equal(normalizeCode(' 482-913 '), '482913');
    assert.equal(normalizeCode('048291'), '048291');
    assert.equal(normalizeCode('48291'), null);
    assert.equal(normalizeCode('4829130'), null);
    assert.equal(normalizeCode(''), null);
    assert.equal(normalizeCode('abcdef'), null);
});

test('SLUG_RE accepts url-safe slugs only', () => {
    assert.ok(SLUG_RE.test('offline-clb-2601'));
    assert.ok(SLUG_RE.test('a'));
    assert.ok(!SLUG_RE.test('Offline'));
    assert.ok(!SLUG_RE.test('-offline'));
    assert.ok(!SLUG_RE.test('off line'));
    assert.ok(!SLUG_RE.test(''));
});
