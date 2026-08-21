#!/usr/bin/env node
import { chmod, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { changeRoot, createFixture, fileHash, loadJson, oracleFor, projectRoot, run, sha256, stableJson, subjectPaths, writeJson } from './lib.mjs';

const fixturesDoc = await loadJson(join(changeRoot, 'fixtures/cases.json'));
const generated = join(changeRoot, 'fixtures/generated');
await rm(generated, { recursive: true, force: true });
await mkdir(generated, { recursive: true });
const fixtureManifest = [];
for (const caseDef of [...fixturesDoc.cases, ...fixturesDoc.directCases.map(value => ({ ...value, mount: '/scenario' }))]) {
  const destination = join(generated, caseDef.id);
  const identity = await createFixture(caseDef, destination);
  const oracle = oracleFor(caseDef);
  await writeJson(join(destination, 'oracle.json'), oracle);
  fixtureManifest.push({ id: caseDef.id, class: caseDef.class ?? 'direct', identity, oracleIdentity: sha256(stableJson(oracle)) });
}
await writeJson(join(changeRoot, 'fixtures/manifest.json'), { schemaVersion: 1, fixtures: fixtureManifest });

const sourceManifest = {};
for (const path of subjectPaths) sourceManifest[path] = await fileHash(join(projectRoot, path));
const git = run('git', ['rev-parse', 'HEAD'], { cwd: projectRoot }).stdout.trim();
const openspec = run('sh', ['-lc', 'command -v openspec']).stdout.trim();
const identities = {
  schemaVersion: 1,
  trustedCommit: git,
  sources: sourceManifest,
  openspec: {
    executableHash: await fileHash(openspec),
    version: run(openspec, ['--version']).stdout.trim(),
    package: '@fission-ai/openspec@1.8.0'
  },
  agent: {
    executableHash: await fileHash('/usr/lib/node_modules/@openai/codex/node_modules/@openai/codex-linux-arm64/vendor/aarch64-unknown-linux-musl/bin/codex'),
    version: run('codex', ['--version']).stdout.trim(),
    model: 'gpt-5.6-terra',
    reasoning: 'medium'
  },
  container: { tag: 'osgk-preflight-positive-control:sealed' },
  predecessors: [
    { change: 'experiment-governable-checkpoint-interpreter', archive: 'openspec/changes/archive/2026-08-18-experiment-governable-checkpoint-interpreter', completionCommit: 'c0a3c5daf9087a6846edf66d255012d162534903', terminal: 'comparative value unproved; implementation removed' },
    { change: 'experiment-exact-path-checkpoint-preview', archive: 'openspec/changes/archive/2026-08-20-experiment-exact-path-checkpoint-preview', completionCommit: 'bcfa4f01230088073105e3be3d505285f9fdb3c9', terminal: 'schedule inadmissible after timeout; implementation removed' }
  ],
  subjectWritePaths: []
};
await writeJson(join(changeRoot, 'protocol/identities.json'), identities);
await chmod(join(changeRoot, 'harness/container-entrypoint.sh'), 0o755);
process.stdout.write(stableJson({ fixtures: fixtureManifest.length, trustedCommit: git, subjectWritePaths: [] }));
