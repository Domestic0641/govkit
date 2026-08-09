import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const script = resolve('.openspec-kit/bin/codex-current-config.mjs');

test('reports the current effective Codex configuration and transitions', async () => {
  const fixture = await createFixture([
    turn('2026-01-01T00:00:00Z', 'gpt-5.6-terra', 'high'),
    { type: 'response_item', timestamp: '2026-01-01T00:00:01Z', payload: { prompt: 'PRIVATE_CANARY', token: 'TOKEN_CANARY' } },
    turn('2026-01-01T00:00:02Z', 'gpt-5.6-sol', 'medium'),
    turn('2026-01-01T00:00:03Z', 'gpt-5.6-sol', 'medium')
  ]);
  const result = invoke(fixture);
  assert.equal(result.status, 0, result.stderr);
  const output = JSON.parse(result.stdout);
  assert.deepEqual(output.current, { timestamp: '2026-01-01T00:00:03Z', model: 'gpt-5.6-sol', reasoningEffort: 'medium' });
  assert.equal(output.transitions.length, 2);
  assert.doesNotMatch(result.stdout, /PRIVATE_CANARY|TOKEN_CANARY|thread-1|rollout-test/);
  assert.deepEqual(Object.keys(output).sort(), ['complete', 'current', 'harness', 'ok', 'source', 'transitions']);
});

test('fails closed when thread identity or a unique rollout is unavailable', async () => {
  const fixture = await createFixture([turn('2026-01-01T00:00:00Z', 'gpt-5.6-sol', 'medium')]);
  assertFailure(spawnSync(process.execPath, [script, '--codex-home', fixture.home], { encoding: 'utf8', env: {} }), 'missing_thread_id');
  assertFailure(invoke({ ...fixture, threadId: 'missing' }), 'session_not_found');
  const unavailable = spawnSync(process.execPath, [script, '--codex-home', join(fixture.home, 'absent'), '--thread-id', fixture.threadId], { encoding: 'utf8', env: {} });
  assertFailure(unavailable, 'sessions_unavailable');
  assert.doesNotMatch(unavailable.stderr, /osgk-codex-config|absent/);

  const duplicate = join(fixture.sessions, 'duplicate-thread-1.jsonl');
  await writeFile(duplicate, JSON.stringify(turn('2026-01-01T00:00:00Z', 'gpt-5.6-sol', 'medium')) + '\n');
  assertFailure(invoke(fixture), 'ambiguous_session');
});

test('fails closed for malformed, missing-field, unsupported, and ambiguous current state', async () => {
  assertFailure(invoke(await createFixture([], { raw: '{\n' })), 'malformed_jsonl');
  assertFailure(invoke(await createFixture([{ type: 'turn_context', timestamp: 'x', payload: { model: 'gpt-5.6-sol' } }])), 'missing_context_fields');
  assertFailure(invoke(await createFixture([{ type: 'session_meta', timestamp: 'x', payload: { model_provider: 'openai' } }])), 'unsupported_record_shape');
  assertFailure(invoke(await createFixture([
    turn('2026-01-01T00:00:00Z', 'gpt-5.6-sol', 'medium'),
    turn('2026-01-01T00:00:00Z', 'gpt-5.6-terra', 'high')
  ])), 'ambiguous_current_context');
});

test('producer guidance resolves current state only for automatic isolated Preflight', async () => {
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8');
  const profiles = await readFile('.openspec-kit/standards/isolated-agent-profiles.md', 'utf8');
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const review = await readFile('.openspec-kit/standards/review-and-response.md', 'utf8');
  assert.doesNotMatch(governance, /codex-current-config\.mjs|\*\*Producer:\*\*/);
  assert.doesNotMatch(operations, /codex-current-config\.mjs|producer boundary snapshot|carried producer/);
  assert.match(profiles, /codex-current-config\.mjs/);
  assert.match(profiles, /immediately before profile mapping and packet freeze/);
  assert.match(profiles, /Earlier transitions\s+are diagnostic and do not replace the current value or create a mixed row/);
  assert.match(profiles, /explicit owner answer that identifies exactly one supported model and\s+reasoning row/);
  assert.match(profiles, /owner-provided,\s+selected-only, and non-actual/);
  assert.match(review, /Only after automatic Preflight selects isolated Stage 1/);
  assert.match(review, /Human entry and context-integrated Stage 1 perform no\s+Producer lookup and do not ask for a Producer fallback/);
  assert.match(review, /which exact supported model and reasoning row to\s+use/);
});

function turn(timestamp, model, effort) {
  return { type: 'turn_context', timestamp, payload: { model, effort, instructions: 'REASONING_CANARY' } };
}

async function createFixture(rows, options = {}) {
  const home = await mkdtemp(join(tmpdir(), 'osgk-codex-config-'));
  const sessions = join(home, 'sessions', '2026', '01', '01');
  await mkdir(sessions, { recursive: true });
  await writeFile(join(sessions, 'rollout-test-thread-1.jsonl'), options.raw ?? rows.map(row => JSON.stringify(row)).join('\n') + '\n');
  return { home, sessions, threadId: 'thread-1' };
}

function invoke(fixture) {
  return spawnSync(process.execPath, [script, '--codex-home', fixture.home, '--thread-id', fixture.threadId], { encoding: 'utf8', env: {} });
}

function assertFailure(result, code) {
  assert.notEqual(result.status, 0);
  const output = JSON.parse(result.stderr);
  assert.equal(output.ok, false);
  assert.equal(output.code, code);
  assert.doesNotMatch(result.stderr, /PRIVATE_CANARY|TOKEN_CANARY|REASONING_CANARY/);
}
