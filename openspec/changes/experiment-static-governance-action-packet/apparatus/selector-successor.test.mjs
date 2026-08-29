import assert from 'node:assert/strict';
import test from 'node:test';
import {
  EXCLUSION_CODES, FROZEN_SEED, FROZEN_SNAPSHOT, aggregate, allowedMetadata,
  archiveCandidates, candidateKey, firstAssignment, select, tasksComplete,
} from './selector-successor.mjs';

const commit = (char, subject = 'execute: fixture') => ({ type: 'commit', full: char.repeat(40), subject });
const objects = {
  aaaaaaa: [commit('a')], bbbbbbb: [commit('b')], ccccccc: [commit('c', 'review: fixture')],
  ddddddd: [commit('d', 'review: fixture')], eeeeeee: [commit('e')],
  fffffff: [{ type: 'tree', full: 'f'.repeat(40), subject: '' }],
  '1111111': [commit('1'), commit('2')],
};
const resolve = (token) => objects[token] || [];
const complete = { exists: true, content: '- [x] done\n- [X] also done' };
const artifact = (content) => ({ exists: true, name: 'design.md', content });
const archive = (identity, content, extra = {}) => ({ identity, tasks: complete, artifacts: [artifact(content)], ...extra });
const input = (archives) => ({ seed: FROZEN_SEED, snapshot: FROZEN_SNAPSHOT, archives });

test('metadata parser admits only allowlisted headings and bold fields', () => {
  const records = allowedMetadata('# Story\naaaaaaa secret\n## Change Review\nparagraph bbbbbbb\n**Checkpoint:** ccccccc\n**Owner:** ddddddd');
  assert.deepEqual(records.map((r) => r.text), ['Change Review', 'Checkpoint: ccccccc']);
});

test('tasks are universally required, nonempty, and wholly complete', () => {
  assert.equal(tasksComplete(''), false);
  assert.equal(tasksComplete('- [ ] no'), false);
  assert.equal(tasksComplete('- [x] yes\n- [X] yes'), true);
  assert.equal(archiveCandidates({ identity: 'x', tasks: { exists: false }, artifacts: [] }, resolve).reason, 'TASKS_INCOMPLETE');
});

test('execute requires explicit label and execute subject or explicit working/final checkpoint', () => {
  assert.equal(archiveCandidates(archive('x', '**Execution checkpoint:** aaaaaaa'), resolve).candidates.length, 1);
  assert.equal(archiveCandidates(archive('x', '**Execution checkpoint:** ccccccc'), resolve).candidates.length, 0);
  assert.equal(archiveCandidates(archive('x', '**Delivery final checkpoint:** ccccccc'), resolve).candidates.length, 1);
  assert.equal(archiveCandidates(archive('x', '**Checkpoint:** aaaaaaa'), resolve).candidates.length, 0);
  assert.equal(archiveCandidates(archive('x', '**Lifecycle:** execution aaaaaaa'), resolve).candidates.length, 0);
  assert.equal(archiveCandidates(archive('x', '**Lifecycle:** Plan Review / execution checkpoint aaaaaaa'), resolve).candidates.length, 0);
});

test('review requires an explicit Change Review heading and checkpoint metadata beneath it', () => {
  assert.equal(archiveCandidates(archive('x', '## Change Review\n**Checkpoint:** ccccccc'), resolve).candidates[0].stratum, 'Change Review');
  assert.equal(archiveCandidates(archive('x', '## Plan Review\n**Checkpoint:** ccccccc'), resolve).candidates.length, 0);
  assert.equal(archiveCandidates(archive('x', '## Review\n**Checkpoint:** ccccccc'), resolve).candidates.length, 0);
  for (const field of ['Authority', 'Privacy', 'Admission', 'Lifecycle', 'Terminal']) {
    assert.equal(archiveCandidates(archive('x', `## Change Review\n**${field}:** ccccccc`), resolve).candidates.length, 0);
  }
  assert.equal(archiveCandidates(archive('x', '## Change Review ccccccc'), resolve).candidates.length, 0);
});

test('ambiguous identifiers, non-commits, and narrative identifiers fail closed', () => {
  const content = '## Change Review\n**Checkpoint:** 1111111\n**Checkpoint:** fffffff\nparagraph ccccccc';
  assert.deepEqual(archiveCandidates(archive('x', content), resolve), { candidates: [], reason: 'NO_QUALIFYING_CHECKPOINT' });
});

test('missing optional artifacts do not exclude and duplicate checkpoints deduplicate', () => {
  const a = archive('x', '**Execution checkpoint:** aaaaaaa\n**Execution checkpoint:** aaaaaaa');
  a.artifacts.push({ name: 'evidence.md', exists: false, content: '' });
  assert.equal(archiveCandidates(a, resolve).candidates.length, 1);
});

test('dual-stratum archives remain candidates', () => {
  const result = archiveCandidates(archive('x', '**Execution checkpoint:** aaaaaaa\n## Change Review\n**Checkpoint:** ccccccc'), resolve);
  assert.deepEqual(new Set(result.candidates.map((c) => c.stratum)), new Set(['Execute', 'Change Review']));
});

test('tuple begins with exact concatenated seeded hash and has deterministic tie breakers', () => {
  const c = { archive: 'arc', stratum: 'Execute', checkpoint: 'a'.repeat(40) };
  const key = candidateKey(c);
  assert.equal(key.length, 4);
  assert.deepEqual(key.slice(1), ['arc', 'Execute', 'a'.repeat(40)]);
  assert.equal(key[0], candidateKey(c)[0]);
});

test('global assignment enforces four archives, unique checkpoints, and exact 2+2', () => {
  const candidates = [
    { archive: 'a', stratum: 'Execute', checkpoint: 'a'.repeat(40) },
    { archive: 'a', stratum: 'Change Review', checkpoint: 'c'.repeat(40) },
    { archive: 'b', stratum: 'Execute', checkpoint: 'b'.repeat(40) },
    { archive: 'c', stratum: 'Change Review', checkpoint: 'c'.repeat(40) },
    { archive: 'd', stratum: 'Change Review', checkpoint: 'd'.repeat(40) },
  ];
  const chosen = firstAssignment(candidates);
  assert.equal(chosen.length, 4);
  assert.equal(new Set(chosen.map((c) => c.archive)).size, 4);
  assert.equal(new Set(chosen.map((c) => c.checkpoint)).size, 4);
  assert.equal(chosen.filter((c) => c.stratum === 'Execute').length, 2);
});

test('assignment is independent of input enumeration order', () => {
  const candidates = [
    { archive: 'a', stratum: 'Execute', checkpoint: 'a'.repeat(40) },
    { archive: 'b', stratum: 'Execute', checkpoint: 'b'.repeat(40) },
    { archive: 'c', stratum: 'Change Review', checkpoint: 'c'.repeat(40) },
    { archive: 'd', stratum: 'Change Review', checkpoint: 'd'.repeat(40) },
    { archive: 'e', stratum: 'Execute', checkpoint: 'e'.repeat(40) },
  ];
  assert.deepEqual(firstAssignment(candidates), firstAssignment([...candidates].reverse()));
});

test('no feasible balance returns null', () => {
  assert.equal(firstAssignment([
    { archive: 'a', stratum: 'Execute', checkpoint: 'a'.repeat(40) },
    { archive: 'b', stratum: 'Execute', checkpoint: 'b'.repeat(40) },
    { archive: 'c', stratum: 'Execute', checkpoint: 'c'.repeat(40) },
    { archive: 'd', stratum: 'Change Review', checkpoint: 'd'.repeat(40) },
  ]), null);
});

test('frozen seed and snapshot mismatch fail closed', () => {
  assert.throws(() => select({ ...input([]), seed: '0' }, resolve), /FROZEN_SEED_MISMATCH/);
  assert.throws(() => select({ ...input([]), snapshot: '0' }, resolve), /FROZEN_SNAPSHOT_MISMATCH/);
});

test('all frozen admission exclusions reject after assignment without substitution', () => {
  for (const code of EXCLUSION_CODES) {
    const archives = [
      archive('a', '**Execution checkpoint:** aaaaaaa', { admission: { [code]: true } }),
      archive('b', '**Execution checkpoint:** bbbbbbb'),
      archive('c', '## Change Review\n**Checkpoint:** ccccccc'),
      archive('d', '## Change Review\n**Checkpoint:** ddddddd'),
      archive('e', '**Execution checkpoint:** eeeeeee'),
    ];
    const result = select(input(archives), resolve);
    assert.equal(result.feasible, false);
    assert.equal(result.admission[0].code, code);
    assert.equal(result.assignment.some((c) => c.archive === 'e'), false);
  }
});

test('aggregate output contains counts and rule results but no identities or checkpoints', () => {
  const result = select(input([
    archive('a', '**Execution checkpoint:** aaaaaaa'), archive('b', '**Execution checkpoint:** bbbbbbb'),
    archive('c', '## Change Review\n**Checkpoint:** ccccccc'), archive('d', '## Change Review\n**Checkpoint:** ddddddd'),
  ]), resolve);
  const output = JSON.stringify(aggregate(result));
  assert.equal(result.feasible, true);
  assert.equal(output.includes('aaaaaaa'), false);
  assert.equal(output.includes('"archive"'), false);
  assert.deepEqual(aggregate(result).eligibleCounts, { Execute: 2, 'Change Review': 2 });
});
