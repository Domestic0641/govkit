#!/usr/bin/env node
// Test-only historical replay. All Git effects belong to disposable clones;
// source files, index, refs and object storage are observed before and after.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { checkTree, rehearse, rehearseFromRef, compareSynced } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';

const source = resolve(process.argv[2] || '.');
const run = (cwd, args) => {
  const output = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  if (output.status !== 0) throw new Error(output.stderr || output.stdout);
  return output.stdout.trim();
};
async function digestTree(path) {
  const hash = createHash('sha256');
  async function visit(dir, prefix = '') {
    for (const entry of (await readdir(dir, { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name))) {
      if (!prefix && (entry.name === '.git' || entry.name === 'node_modules')) continue;
      const name = prefix + entry.name;
      if (entry.isDirectory()) await visit(join(dir, entry.name), name + '/');
      else if (entry.isFile()) hash.update(name).update(await readFile(join(dir, entry.name)));
    }
  }
  await visit(path);
  return hash.digest('hex');
}
const observe = async () => ({ files: await digestTree(source), refs: run(source, ['show-ref']), status: run(source, ['status', '--porcelain=v1']), index: run(source, ['hash-object', run(source, ['rev-parse', '--git-path', 'index'])]), objects: run(source, ['count-objects', '-v']) });
const cases = [
  { id: 'archived proposal whitespace', A: '64429a01^', T: '64429a01', mode: 'whitespace' },
  { id: 'generated-only rehearsal conflict', A: 'abccc3e4', T: 'db520a3c', change: 'report-governance-reset-on-kit-source-change', expected: 'generated' },
  { id: 'generated-only integration conflict', A: 'a3ef912f', T: 'f823d683', change: 'retain-qualified-frames-within-workflows', expected: 'generated' },
  { id: 'runtime blank-line divergence', A: '5990f6bd', T: 'a94ea839', change: 'report-governance-reset-on-kit-source-change', mode: 'divergence' },
  { id: 'HTML plus spec conflicts', A: '3b7d703f', T: '64f840cf', change: 'merge-approved-changes-without-pull-requests', expected: 'judgment' },
  { id: 'same-region spec conflict', A: '1642ad44', T: '8ec8bc40', change: 'automate-roadmap-workflow-transitions', expected: 'judgment' },
  { id: 'skill wording conflict', A: 'e9d75e38', T: 'fdd14fab', change: 'offer-paseo-session-handoffs', expected: 'judgment', path: '.agents/skills/osgk-plan-review/SKILL.md' },
  { id: 'moved canonical owner', A: '6cc8c82d', T: '122166e5', change: 'clarify-governed-target-identity', expected: 'judgment' },
];
const before = await observe();
const temp = await mkdtemp(join(tmpdir(), 'osgk-historical-stops-'));
const results = [];
try {
  const copy = join(temp, 'copy');
  run(temp, ['clone', '--shared', '--no-checkout', '--quiet', source, copy]);
  run(copy, ['config', 'user.name', 'Historical replay']);
  run(copy, ['config', 'user.email', 'replay@example.invalid']);
  for (const item of cases) {
    try {
      run(copy, ['checkout', '--force', '--detach', item.A]);
      run(copy, ['clean', '-fdq']);
      let output;
      if (item.mode === 'whitespace') {
        const paths = run(copy, ['diff', '--name-only', item.A, item.T]).split('\n');
        const differences = paths.map(path => ({ path, before: run(copy, ['show', `${item.A}:${path}`]), after: run(copy, ['show', `${item.T}:${path}`]) }));
        // Historical cleanup removes two-space blank lines. Those are hard
        // breaks under D6's conservative rule, so do not relabel as mechanical.
        const eligible = differences.every(x => x.before.replace(/(?<! ) \r?$/gm, '').replace(/\n+$/, '') === x.after.replace(/\n+$/, ''));
        output = { status: 'passed', classification: eligible ? 'whitespace' : 'judgment', mechanical: eligible, paths, check: checkTree(copy, item.A, item.T) };
      } else if (item.mode === 'divergence') {
        const exported = await rehearseFromRef(copy, item.change, item.A, join(temp, 'regenerated'));
        if (exported.status !== 'passed') { results.push({ ...item, status: 'not-replayable', reason: exported }); continue; }
        run(copy, ['checkout', '--force', '--detach', item.T]);
        const compared = await compareSynced(copy, exported);
        assert.equal(compared.status, 'archive-divergence', JSON.stringify(compared));
        const path = 'openspec/specs/agent-action-runtime/spec.md';
        const bytes = await readFile(join(temp, 'regenerated', path));
        const historical = spawnSync('git', ['show', `3d0cd918:${path}`], { cwd: copy });
        assert.equal(historical.status, 0);
        assert.deepEqual(bytes, historical.stdout);
        output = { status: 'passed', classification: 'archive-divergence', comparison: compared, restoredHistoricalBytes: true };
      } else {
        output = await rehearse(copy, item.change, item.T);
        if (output.status !== 'merge-conflict') {
          results.push({ ...item, status: 'not-replayable', reason: output }); continue;
        }
        const classification = output.resolution.some(x => x.class === 'judgment') ? 'judgment' : 'generated';
        assert.equal(classification, item.expected, JSON.stringify(output));
        assert.equal(output.mechanical, item.expected === 'generated');
        if (item.path) assert.ok(output.resolution.some(x => x.path === item.path && x.class === 'judgment'));
        const resolution = output.resolution;
        let regeneration;
        if (item.expected === 'generated') {
          const archive = runRuntime(resolveRuntime({ root: copy }), ['archive', item.change, '--json', '--yes'], { cwd: copy });
          assert.equal(archive.status, 0, archive.stdout + archive.stderr);
          run(copy, ['add', '.']); run(copy, ['commit', '-qm', 'Disposable synchronized archive']);
          const final = checkTree(copy, 'HEAD', item.T);
          assert.equal(final.status, 'merge-conflict', JSON.stringify(final));
          assert.ok(final.resolution.every(x => x.class === 'generated'));
          const merge = spawnSync('git', ['merge', '--no-commit', '--no-ff', item.T], { cwd: copy, encoding: 'utf8' });
          assert.equal(merge.status, 1, merge.stdout + merge.stderr);
          const generator = join(copy, '.openspec-kit/bin/generate-agent-action-catalog.mjs');
          const generate = spawnSync(process.execPath, [generator], { cwd: copy, encoding: 'utf8' });
          assert.equal(generate.status, 0, generate.stdout + generate.stderr);
          const checked = spawnSync(process.execPath, [generator, '--check'], { cwd: copy, encoding: 'utf8' });
          assert.equal(checked.status, 0, checked.stdout + checked.stderr);
          regeneration = { status: 'passed', generatorCheck: true, finalTreeClassification: final.resolution };
          run(copy, ['merge', '--abort']);
        }
        output = { status: 'passed', classification, mechanical: output.mechanical, resolution, ...(regeneration ? { regeneration } : {}) };
      }
      results.push({ ...item, ...output });
    } catch (error) { results.push({ ...item, status: 'failed', reason: error.message }); }
  }
} finally { await rm(temp, { recursive: true, force: true }); }
const after = await observe();
assert.deepEqual(after, before, 'Historical replay changed the source repository');
console.log(JSON.stringify({ sourceUnchanged: true, results }, null, 2));
if (results.some(x => x.status === 'failed')) process.exitCode = 1;
