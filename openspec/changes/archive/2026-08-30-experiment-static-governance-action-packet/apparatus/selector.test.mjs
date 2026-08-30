import assert from 'node:assert/strict';
import { test } from 'node:test';
import { select } from './selector.mjs';

const checkpoint = (digit) => digit.repeat(40);
const candidate = (archive, stratum, digit) => ({ archive, stratum, checkpoint: checkpoint(digit) });

test('requires four distinct archives and a 2+2 assignment', () => {
  assert.equal(select([
    candidate('a', 'Execute', '1'), candidate('a', 'Review', '2'),
    candidate('b', 'Execute', '3'), candidate('b', 'Review', '4'),
    candidate('c', 'Execute', '5'), candidate('c', 'Review', '6'),
  ]), null);
  const result = select([
    candidate('a', 'Execute', '1'), candidate('b', 'Execute', '2'),
    candidate('c', 'Review', '3'), candidate('d', 'Review', '4'),
  ]);
  assert.equal(result.length, 4);
});

test('rejects duplicate checkpoints across archives', () => {
  assert.equal(select([
    candidate('a', 'Execute', '1'), candidate('b', 'Execute', '2'),
    candidate('c', 'Review', '3'), candidate('d', 'Review', '1'),
  ]), null);
});

test('global enumeration can use dual-stratum candidates without reusing an archive', () => {
  const result = select([
    candidate('a', 'Review', '1'), candidate('a', 'Execute', '2'),
    candidate('b', 'Execute', '3'), candidate('c', 'Review', '4'),
    candidate('d', 'Execute', '5'),
  ]);
  assert.equal(new Set(result.map((item) => item.archive)).size, 4);
  assert.equal(result.filter((item) => item.stratum === 'Execute').length, 2);
  assert.equal(result.filter((item) => item.stratum === 'Review').length, 2);
});

test('deterministic selection is independent of input ordering', () => {
  const candidates = [
    candidate('a', 'Execute', '1'), candidate('b', 'Execute', '2'),
    candidate('c', 'Review', '3'), candidate('d', 'Review', '4'),
    candidate('e', 'Review', '5'),
  ];
  assert.deepEqual(select(candidates), select([...candidates].reverse()));
});
