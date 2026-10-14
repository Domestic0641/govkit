import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';

test('one catalog has explicit non-overclaiming consumer selections', async () => {
  const catalog = parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml', 'utf8'));
  assert.equal(catalog.schema, 'osgk-fact-catalog/v1');
  assert.equal(catalog.baseSelection.length, 9);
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

test('branch target checks only safe active markers and shares the branch observation', async () => {
  const {mkdtemp, mkdir, rm, symlink, rename} = await import('node:fs/promises');
  const {tmpdir} = await import('node:os');
  const {join} = await import('node:path');
  const {collectSelectedFacts, observeFrameFacts} = await import('../.openspec-kit/lib/agent-action-runtime/facts.mjs');
  const {branchTarget} = await import('../.openspec-kit/lib/agent-action-runtime/targets.mjs');
  const repo = await mkdtemp(join(tmpdir(), 'branch-target-'));
  try {
    await mkdir(join(repo,'openspec/changes/active'),{recursive:true});
    await writeFile(join(repo,'openspec/changes/active/.openspec.yaml'),'schema: spec-driven\n');
    await mkdir(join(repo,'openspec/changes/markerless'));
    await mkdir(join(repo,'openspec/changes/archive/old'),{recursive:true});
    await writeFile(join(repo,'openspec/changes/archive/old/.openspec.yaml'),'schema: spec-driven\n');
    await symlink(join(repo,'openspec/changes/active'),join(repo,'openspec/changes/unsafe'),process.platform==='win32'?'junction':'dir');
    for (const [branch, expected] of [
      ['change/active',{kind:'change',identity:'active'}], ['main',null], [null,null],
      ['change/archive',null], ['change/old',null], ['change/markerless',null], ['change/unsafe',null],
    ]) assert.deepEqual(await branchTarget(repo,branch),expected,branch);
    let calls=0;
    const selected=await observeFrameFacts(process.cwd(),{}, {'git.branch':()=>{calls++;return 'main';}}, ['git.branch-target']);
    assert.equal(calls,1);assert.equal(selected[0].value,null);calls=0;
    const facts=await collectSelectedFacts({root:repo,ids:['git.branch','git.branch-target'],
      definitions:new Map(parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml','utf8')).facts.map(f=>[f.id,f])),
      native:{verified:false},context:{native:{verified:false}},collectors:{'git.branch':()=>{calls++;return 'change/active';}}});
    assert.equal(calls,1);assert.deepEqual(facts[1].value,{kind:'change',identity:'active'});
    assert.equal(facts[1].dependencies.branch,'change/active');
    const unknown=await collectSelectedFacts({root:repo,ids:['git.branch-target'],
      definitions:new Map(parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml','utf8')).facts.map(f=>[f.id,f])),
      context:{native:{verified:false}},collectors:{'git.branch':()=> 'change/active','git.branch-target':()=>{throw Object.assign(new Error('unavailable'),{code:'EACCES'});}}});
    assert.equal(unknown[0].failureResult.kind,'unknown');
    for (const parent of [join(repo,'openspec'),join(repo,'openspec/changes')]) {
      const original=parent+'.real';
      await rename(parent,original);
      try {
        await symlink(original,parent,process.platform==='win32'?'junction':'dir');
        assert.equal(await branchTarget(repo,'change/active'),null,parent);
      } finally {
        await rm(parent,{recursive:true,force:true});
        await rename(original,parent);
      }
    }
  } finally {await rm(repo,{recursive:true,force:true});}
});
