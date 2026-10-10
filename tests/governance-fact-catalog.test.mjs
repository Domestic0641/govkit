import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';

test('one catalog has explicit non-overclaiming consumer selections', async () => {
  const catalog = parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml', 'utf8'));
  assert.equal(catalog.schema, 'osgk-fact-catalog/v1');
  assert.equal(catalog.baseSelection.length, 8);
  assert(catalog.baseSelection.includes('target.catalog'));
  const ids = new Set(catalog.facts.map(({ id }) => id)); assert.equal(ids.size, catalog.facts.length);
  for (const id of catalog.baseSelection) assert(ids.has(id), id);
  for (const fact of catalog.facts) { assert(fact.valueContract); assert(fact.supplier); assert(fact.source); assert(fact.limitation); assert(fact.freshness); assert(fact.failure); }
  assert.equal(catalog.facts.find(({ id }) => id === 'git.changes').source, 'git status --porcelain=v1 --untracked-files=all');
  assert.doesNotMatch(JSON.stringify(catalog), /authority\.(permission|sequence)|lifecycle\.readiness/);
});

test('target-dependent facts remain catalogued without a separate Plan Review consumer', async () => {
  const catalog = parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml', 'utf8'));
  assert.equal(catalog.facts.find(({ id }) => id === 'change.identity').applicability, 'openspec-change');
  await assert.rejects(readFile('.openspec-kit/bin/governance-qualify.mjs'), /ENOENT/);
});

test('generated catalog is stable and check mode detects drift', async () => {
  const generator = '.openspec-kit/bin/generate-agent-action-catalog.mjs';
  assert.equal(spawnSync(process.execPath, [generator, '--check'], { encoding: 'utf8' }).status, 0);
  for (const path of ['.openspec-kit/docs/generated/agent-action-facts.md', '.openspec-kit/docs/action-families/governance.confirm-frame/agent-journey.review.md']) {
    const original = await readFile(path, 'utf8');
    try {
      for (const ending of ['\n', '\r\n']) {
        await writeFile(path, original.replaceAll('\r\n', '\n').replaceAll('\n', ending));
        const result = spawnSync(process.execPath, [generator, '--check'], { encoding: 'utf8' });
        assert.equal(result.status, 0, result.stderr);
      }
      await writeFile(path, `${original}drift\n`);
      const result = spawnSync(process.execPath, [generator, '--check'], { encoding: 'utf8' });
      assert.notEqual(result.status, 0); assert.ok(result.stderr.includes(path+' drift'));
    } finally { await writeFile(path, original); }
  }
});
