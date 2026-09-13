import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { qualifyPlanReview } from '../.openspec-kit/bin/governance-qualify.mjs';

test('one catalog has explicit non-overclaiming consumer selections', async () => {
  const catalog = JSON.parse(await readFile('.openspec-kit/config/agent-actions/facts.json', 'utf8'));
  assert.equal(catalog.schema, 'osgk-fact-catalog/v1');
  assert.deepEqual(Object.keys(catalog.consumers).sort(), ['frame-confirmation','plan-review.preflight']);
  const ids = new Set(catalog.facts.map(({ id }) => id)); assert.equal(ids.size, catalog.facts.length);
  for (const facts of Object.values(catalog.consumers)) for (const id of facts) assert(ids.has(id), id);
  for (const fact of catalog.facts) { assert(fact.valueContract); assert(fact.supplier); assert(fact.source); assert(fact.limitation); assert(fact.freshness); assert(fact.failure); }
  assert.equal(catalog.facts.find(({ id }) => id === 'git.changes').source, 'git status --porcelain=v1 --untracked-files=all');
  assert.doesNotMatch(JSON.stringify(catalog), /authority\.(permission|sequence)|lifecycle\.readiness/);
});

test('Plan Review consumer preserves useful structural observations under the replacement contract', async () => {
  const report = await qualifyPlanReview('confirm-governed-frame');
  assert.equal(report.schema, 'osgk-fact-consumer-result/v1'); assert.equal(report.consumer, 'plan-review.preflight');
  assert.equal(report.results.length, 6); assert.equal(report.summary.semanticAuthority, false); assert.equal(report.summary.attentionRequired, false);
  assert.deepEqual(report.results.find(({ definition }) => definition === 'change.identity').value, { requested: 'confirm-governed-frame', status: 'confirm-governed-frame', apply: 'confirm-governed-frame' });
});

test('generated catalog is stable and check mode detects drift', async () => {
  const generator = '.openspec-kit/bin/generate-agent-action-catalog.mjs';
  assert.equal(spawnSync(process.execPath, [generator, '--check'], { encoding: 'utf8' }).status, 0);
  const path = '.openspec-kit/docs/generated/agent-action-facts.md'; const original = await readFile(path, 'utf8');
  await writeFile(path, `${original}drift\n`); try { const result = spawnSync(process.execPath, [generator, '--check'], { encoding: 'utf8' }); assert.notEqual(result.status, 0); assert.match(result.stderr, /drift/); } finally { await writeFile(path, original); }
});

test('unsupported consumer fails before supplier execution', () => {
  const result = spawnSync(process.execPath, ['.openspec-kit/bin/governance-qualify.mjs','--change','confirm-governed-frame','--action','change-review','--operation','preflight'], { encoding: 'utf8' });
  assert.notEqual(result.status, 0); assert.match(result.stderr, /unsupported-consumer/);
});
