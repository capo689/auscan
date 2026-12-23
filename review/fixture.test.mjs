import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validate} from './validate.mjs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const image = read('./terrain.svg');
const results = JSON.parse(read('./observations.json'));
test('both comparisons require a person', () => {
  assert.deepEqual(results.map(r => validate(image,r).status), ['review','review']);
});
test('missing image stops comparison', () => {
  for (const value of [null, '', 'missing']) assert.throws(() => validate(value, results[0]), /Missing/);
});
test('malformed comparisons are distinct from a low score', () => {
  for (const change of [{score: -1}, {score: 101}, {score: '66'}, {grade: 'CERTAIN'},
    {matchedFeatures: null}, {missingFeatures: [42]}]) {
    assert.throws(() => validate(image, {...results[0], ...change}), /Malformed/);
  }
});
