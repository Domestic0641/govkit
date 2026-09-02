import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { checkpoint, escapeTerminal, makeDisclosure, publicFailureDiagnostic, qualifySource, renderDisclosure, renderFailureDiagnostic, renderResult, runBootstrap } from '../.openspec-kit/bin/osgk.mjs';
import { acquirePrivateRelease, runSourceFreeSetup } from '../.openspec-kit/bin/private-release-acquisition.mjs';

let root; let source;
const canonicalRemote = 'https://github.com/Domestic0641/openspec-governance-kit.git';
function run(cwd, command, ...args) { return execFileSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } }).trim(); }
function commit(path, message) { run(path, 'git', 'add', '-A'); run(path, 'git', '-c', 'user.name=Bootstrap Test', '-c', 'user.email=bootstrap@example.invalid', 'commit', '--allow-empty', '-q', '-m', message); return run(path, 'git', 'rev-parse', 'HEAD'); }
async function initTarget(path, content = 'product\n') { await mkdir(path); run(path, 'git', 'init', '-q', '--initial-branch=main'); await writeFile(join(path, 'README.md'), content); commit(path, 'baseline'); }
function approving() { let count = 0; return { get count(){ return count; }, isTTY: true, async approve(){ count += 1; return 'approve'; } }; }
async function sourceClone(name) { const path = join(root, name); run(root, 'git', 'clone', '-q', '--no-hardlinks', source, path); run(path, 'git', 'remote', 'set-url', 'origin', canonicalRemote); return path; }
function acquisitionAdapter(repository) { return Object.freeze({ endpoint: canonicalRemote, async identify() { return { host: 'github.com', account: 'fixture-owner', endpoint: canonicalRemote, fingerprint: 'fixture-private-endpoint' }; }, advertise() { return run(root, 'git', 'ls-remote', '--tags', repository); }, fetch(target, refspecs) { run(target, 'git', 'fetch', '--no-write-fetch-head', '--no-tags', repository, ...refspecs); }, async cleanup() {} }); }

before(async () => {
  root = await mkdtemp(join(tmpdir(), 'osgk-bootstrap-test-'));
  source = join(root, 'source'); run(root, 'git', 'clone', '-q', '--no-hardlinks', process.cwd(), source); run(source, 'git', 'remote', 'set-url', 'origin', canonicalRemote);
  const workingPatch = execFileSync('git', ['diff', '--binary', 'HEAD'], { cwd: process.cwd() }); if (workingPatch.length) { const applied = spawnSync('git', ['apply', '--binary', '-'], { cwd: source, input: workingPatch }); assert.equal(applied.status, 0, String(applied.stderr)); }
  await cp(join(process.cwd(), 'osgk'), join(source, 'osgk')); commit(source, 'direct-source fixture');
});
after(async () => { await rm(root, { recursive: true, force: true }); });

test('direct source qualification accepts one canonical clean full clone without mutation', async () => {
  const target = join(root, 'qualification-target'); const before = run(source, 'git', 'count-objects', '-v');
  const qualified = await qualifySource(source, target); assert.equal(qualified.manifest.sourceCommit, run(source, 'git', 'rev-parse', 'HEAD')); assert.equal(qualified.manifest.sourceTree, run(source, 'git', 'rev-parse', 'HEAD^{tree}'));
  assert.equal(run(source, 'git', 'count-objects', '-v'), before); assert.equal(run(source, 'git', 'status', '--porcelain=v1'), ''); assert.equal(spawnSync('test', ['-e', target]).status, 1);
});

test('verified bounded source composes create, install, upgrade, and already-current through the incoming installer', async () => {
  const tagged = await sourceClone('bounded-release-source'); run(tagged, 'git', '-c', 'user.name=Bootstrap Test', '-c', 'user.email=bootstrap@example.invalid', 'tag', '-a', 'v99.0.0', '-m', 'bounded fixture');
  const acquired = await acquirePrivateRelease({ target: join(root, 'bounded-target'), adapter: acquisitionAdapter(tagged), temporaryParent: root });
  const qualified = await qualifySource(acquired.root, join(root, 'bounded-target')); assert.equal(qualified.manifest.acquisition.schema, 'osgk-private-release-acquisition/v1'); await acquired.cleanup();
  const target = join(root, 'source-free-target'); await initTarget(target); const interaction = approving(); const output = [];
  const result = await runSourceFreeSetup({ target, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction, output(line) { output.push(line); } });
  assert.equal(result.status, 'success'); assert.equal(result.route, 'install'); assert.equal(interaction.count, 1); assert.equal(result.cleanup, 'removed'); assert.match(output.join('\n'), /Frozen release: v99\.0\.0/u);
  const current = approving(); const currentResult = await runSourceFreeSetup({ target, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction: current, output() {} });
  assert.equal(currentResult.status, 'already-current'); assert.equal(current.count, 0); assert.equal(currentResult.cleanup, 'removed');
  await writeFile(join(tagged, 'SOURCE_FREE_UPGRADE'), 'next release\n'); commit(tagged, 'source-free upgrade fixture'); run(tagged, 'git', '-c', 'user.name=Bootstrap Test', '-c', 'user.email=bootstrap@example.invalid', 'tag', '-a', 'v99.1.0', '-m', 'bounded upgrade fixture');
  const upgrade = approving(); const upgradeResult = await runSourceFreeSetup({ target, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction: upgrade, output() {} });
  assert.equal(upgradeResult.status, 'success'); assert.equal(upgradeResult.route, 'upgrade'); assert.equal(upgrade.count, 1); assert.equal(upgradeResult.cleanup, 'removed');
  const absent = join(root, 'source-free-absent'); const create = approving(); const createResult = await runSourceFreeSetup({ target: absent, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction: create, output() {} });
  assert.equal(createResult.status, 'success'); assert.equal(createResult.route, 'create-and-install'); assert.equal(create.count, 2); assert.equal(createResult.cleanup, 'removed');
  const unsupported = join(root, 'source-free-unsupported'); await initTarget(unsupported); await writeFile(join(unsupported, 'DIRT'), 'unsupported\n'); const unsupportedResult = await runSourceFreeSetup({ target: unsupported, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction: approving(), output() {} });
  assert.equal(unsupportedResult.status, 'unsupported'); assert.equal(unsupportedResult.cleanup, 'removed');
  const cancelled = join(root, 'source-free-cancelled'); await initTarget(cancelled); const cancelledResult = await runSourceFreeSetup({ target: cancelled, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction: { isTTY: true, async approve() { return 'no'; } }, output() {} });
  assert.equal(cancelledResult.status, 'cancelled'); assert.equal(cancelledResult.cleanup, 'removed');
  const uncertain = join(root, 'source-free-cleanup-uncertain'); await initTarget(uncertain); let retained;
  await assert.rejects(() => runSourceFreeSetup({ target: uncertain, adapter: acquisitionAdapter(tagged), temporaryParent: root, interaction: { isTTY: true, async approve() { retained = (await readdir(root)).find((name) => name.startsWith('osgk-acquire-')); await writeFile(join(root, retained, 'DRIFT'), 'retain\n'); return 'no'; } }, output() {} }), (error) => error.code === 'acquisition-cleanup-uncertain' && error.retainedPath.startsWith('file:'));
  await rm(join(root, retained), { recursive: true, force: true });
});

test('detached annotated tag remains fixed as main advances and qualification trusts commit and tree', async () => {
  const tagged = await sourceClone('tagged-source'); const fixtureTag = 'fixture-candidate-v0.3.0'; const candidate = run(tagged, 'git', 'rev-parse', 'HEAD'); const tree = run(tagged, 'git', 'rev-parse', 'HEAD^{tree}');
  run(tagged, 'git', '-c', 'user.name=Bootstrap Test', '-c', 'user.email=bootstrap@example.invalid', 'tag', '-a', fixtureTag, candidate, '-m', 'candidate annotation');
  await writeFile(join(tagged, 'ADVANCE'), 'moving main\n'); commit(tagged, 'advance main'); run(tagged, 'git', 'checkout', '-q', '--detach', fixtureTag);
  assert.equal(run(tagged, 'git', 'rev-parse', 'HEAD'), candidate); assert.equal(run(tagged, 'git', 'rev-parse', 'HEAD^{tree}'), tree); assert.equal(run(tagged, 'git', 'status', '--porcelain=v1'), '');
  const qualified = await qualifySource(tagged, join(root, 'tagged-target')); assert.equal(qualified.manifest.sourceCommit, candidate); assert.equal(qualified.manifest.sourceTree, tree);
  run(tagged, 'git', 'tag', '-f', 'orientation-only', candidate); assert.equal((await qualifySource(tagged, join(root, 'tagged-target-2'))).manifest.sourceCommit, candidate);
});

test('qualification rejects dirty, untracked, wrong and ambiguous identities', async () => {
  const dirty = await sourceClone('dirty-source'); await writeFile(join(dirty, 'DIRT'), 'x'); await assert.rejects(() => qualifySource(dirty, join(root, 'dirty-target')), /source-not-clean/); const targetSentinel = join(root, 'uninspectable-target'); await mkdir(targetSentinel); await writeFile(join(targetSentinel, 'SENTINEL'), 'product'); await assert.rejects(() => runBootstrap({ target: targetSentinel, sourceRoot: dirty, interaction: approving(), output(){} }), /source-not-clean/);
  const wrong = await sourceClone('wrong-source'); run(wrong, 'git', 'remote', 'set-url', 'origin', 'https://github.com/example/wrong.git'); await assert.rejects(() => qualifySource(wrong, join(root, 'wrong-target')), /source-identity-ambiguous/);
  const ambiguous = await sourceClone('ambiguous-source'); run(ambiguous, 'git', 'remote', 'add', 'other', canonicalRemote); await assert.rejects(() => qualifySource(ambiguous, join(root, 'ambiguous-target')), /source-identity-ambiguous/);
});

test('qualification rejects shallow and recording promisor sources before object traversal', async () => {
  const shallow = join(root, 'shallow-source'); run(root, 'git', 'clone', '-q', '--depth=1', `file://${source}`, shallow); run(shallow, 'git', 'remote', 'set-url', 'origin', canonicalRemote); await assert.rejects(() => qualifySource(shallow, join(root, 'shallow-target')), /source-history-incomplete/);
  const promisor = await sourceClone('promisor-source'); const marker = join(root, 'promisor-contacted'); const recorder = join(root, 'record-uploadpack'); await writeFile(recorder, `#!/bin/sh\nprintf contacted > '${marker}'\nexit 97\n`, { mode: 0o755 }); run(promisor, 'git', 'config', 'remote.origin.promisor', 'true'); run(promisor, 'git', 'config', 'remote.origin.partialCloneFilter', 'blob:none'); run(promisor, 'git', 'config', 'remote.origin.uploadpack', recorder); const before = run(promisor, 'git', 'count-objects', '-v'); await assert.rejects(() => qualifySource(promisor, join(root, 'promisor-target')), /source-partial-clone-rejected/); assert.equal(run(promisor, 'git', 'count-objects', '-v'), before); assert.equal(spawnSync('test', ['-e', marker]).status, 1);
});

test('qualification rejects missing predecessor, submodule/callback state, equality and nesting', async () => {
  const missing = await sourceClone('missing-predecessor'); const evidencePath = join(missing, '.openspec-kit/config/toolkit-release-evidence.json'); const evidence = JSON.parse(await readFile(evidencePath)); evidence.v1[0].sourceCommit = 'f'.repeat(40); await writeFile(evidencePath, `${JSON.stringify(evidence)}\n`); commit(missing, 'missing predecessor fixture'); await assert.rejects(() => qualifySource(missing, join(root, 'missing-target')), /predecessor-object-missing/);
  const submodule = await sourceClone('submodule-source'); await writeFile(join(submodule, '.gitmodules'), '[submodule "fixture"]\n\tpath = fixture\n\turl = ./fixture\n'); commit(submodule, 'submodule fixture'); await assert.rejects(() => qualifySource(submodule, join(root, 'submodule-target')), /source-submodule-rejected/);
  const callback = await sourceClone('callback-source'); run(callback, 'git', 'config', 'filter.hostile.process', 'false'); await assert.rejects(() => qualifySource(callback, join(root, 'callback-target')), /source-callback-config-rejected/);
  await assert.rejects(() => qualifySource(source, source), /unsafe-source-target-layout/); await assert.rejects(() => qualifySource(source, join(source, 'nested-target')), /unsafe-source-target-layout/); await assert.rejects(() => qualifySource(source, root), /unsafe-source-target-layout/);
});

test('public output escapes terminals and preserves only allowlisted recovery data', () => {
  const hostile = `safe\u001b[31m\n\t\u202Eend`; assert.doesNotMatch(escapeTerminal(hostile), /\u001b/u); assert.match(makeDisclosure('apply-toolkit', { target: hostile }).planId, /^[0-9a-f]{64}$/u);
  const diagnostic = publicFailureDiagnostic({ code: 'fixture-failed', completedOperations: ['managed-block'], changedPaths: ['AGENTS.md'], missingSuccessfulCheckpoint: true, recoveryChoices: ['inspect'], retainedPath: 'file:///tmp/fixture', stack: 'secret' });
  assert.deepEqual(diagnostic, { ok: false, code: 'fixture-failed', completedOperations: ['managed-block'], changedPaths: ['AGENTS.md'], recoveryChoices: ['inspect'], missingSuccessfulCheckpoint: true, retainedPath: 'file:///tmp/fixture' });
  assert.deepEqual(publicFailureDiagnostic({ code: 'fixture-failed', changedPaths: ['AGENTS.md'] }), { ok: false, code: 'invalid-failure-ledger' });
});

test('operator output explains plans, outcomes, recovery, and cleanup before JSON', () => {
  const create = makeDisclosure('create-project', { target: '/tmp/new', stagingPath: '/tmp/.stage', branch: 'main', files: ['README.md'], commit: 'chore: initialize local project', commitIdentity: 'Kit <kit@example.invalid>', remote: 'none', finalOperation: 'atomic rename' });
  const createOutput = renderDisclosure(create); assert.match(createOutput, /What will happen: create a new Git project/u); assert.match(createOutput, /If you cancel: the target is not created/u); assert.ok(createOutput.indexOf('Cleanup ownership:') < createOutput.indexOf('Technical details (JSON):'));
  const apply = makeDisclosure('apply-toolkit', { route: 'upgrade', target: '/tmp/project', source: { identity: 'source', commit: 'a', tree: 'b' }, predecessor: {}, executionPlanId: 'e', publicPlanId: 'p', operations: [{ id: 'payload', paths: ['AGENTS.md', '.openspec-kit/GOVERNANCE.md'] }], topology: { kind: 'direct' }, validation: [], checkpoint: { message: 'chore: upgrade OpenSpec Governance Kit', identity: 'Kit' }, failure: 'retain exact changed state for inspection', recovery: ['retain-and-inspect', 'approved-exact-revert'] });
  const applyOutput = renderDisclosure(apply); assert.match(applyOutput, /changing 2 disclosed kit-managed paths/u); assert.match(applyOutput, /product files outside the disclosed kit-managed paths are not changed/u); assert.match(applyOutput, /do not rerun over it/u); assert.match(applyOutput, /perform only the changes described above/u);
  assert.match(renderResult({ status: 'cancelled' }), /no changes/u); assert.match(renderResult({ status: 'unsupported', reason: 'fixture' }), /before toolkit changes/u);
  const failure = renderFailureDiagnostic({ ok: false, code: 'fixture', completedOperations: ['payload'], changedPaths: ['AGENTS.md'], recoveryChoices: ['retain-and-inspect', 'approved-exact-revert'], missingSuccessfulCheckpoint: true, retainedPath: 'file:///tmp/retained' });
  assert.match(failure, /No successful checkpoint was created/u); assert.match(failure, /exact revert/u); assert.match(failure, /Cleanup ownership: inspect/u);
});

test('checkpoint accepts staged deletions and genuine mismatch retains the recovery ledger', async () => {
  const target = join(root, 'checkpoint-deletion'); await initTarget(target); await mkdir(join(target, '.openspec-kit')); await writeFile(join(target, '.openspec-kit/install-state.json'), '{}\n'); await writeFile(join(target, 'retired'), 'retire me\n'); commit(target, 'installed baseline'); const parent = run(target, 'git', 'rev-parse', 'HEAD'); await rm(join(target, 'retired')); await writeFile(join(target, '.openspec-kit/install-state.json'), '{"updated":true}\n'); const stateBlob = run(target, 'git', 'hash-object', '.openspec-kit/install-state.json');
  const engine = { verifyInstalledCheckpoint(input) { assert.equal(input.expectedParent, parent); assert.equal(input.expectedStateBlob, stateBlob); return { ok: true }; } }; const result = { changedPaths: ['.openspec-kit/install-state.json', 'retired'], checkpointCandidates: [{ path: '.openspec-kit/install-state.json', blob: stateBlob }, { path: 'retired', blob: null }], completedOperations: ['payload-update', 'installed-state'], publicPayload: { recovery: ['retain-and-inspect', 'approved-exact-revert'] } };
  assert.deepEqual(await checkpoint(engine, target, 'upgrade', result), { ok: true }); assert.equal(run(target, 'git', 'status', '--porcelain=v1'), ''); assert.equal(run(target, 'git', 'log', '-1', '--format=%s'), 'chore: upgrade OpenSpec Governance Kit');
  await writeFile(join(target, '.openspec-kit/install-state.json'), '{"drift":true}\n'); const mismatch = { ...result, changedPaths: ['.openspec-kit/install-state.json'], checkpointCandidates: [{ path: '.openspec-kit/install-state.json', blob: 'f'.repeat(40) }] }; await assert.rejects(() => checkpoint(engine, target, 'upgrade', mismatch), (error) => { assert.equal(error.code, 'checkpoint-candidate-mismatch'); assert.deepEqual(error.completedOperations, result.completedOperations); assert.deepEqual(error.changedPaths, mismatch.changedPaths); assert.equal(error.missingSuccessfulCheckpoint, true); assert.deepEqual(error.recoveryChoices, result.publicPayload.recovery); return true; });
});

test('actual root command requires an explicit target and rejects blanket approval', () => {
  const noTarget = spawnSync(join(source, 'osgk'), [], { encoding: 'utf8', cwd: source }); assert.notEqual(noTarget.status, 0); assert.match(noTarget.stderr, /usage/u);
  const blanket = spawnSync(join(source, 'osgk'), ['--yes', join(root, 'unused')], { encoding: 'utf8', cwd: source }); assert.notEqual(blanket.status, 0); assert.match(blanket.stderr, /blanket-approval-rejected/u);
});

test('repository-root bootstrap installs into a clean project with tracked AGENTS.md', async () => {
  const target = join(root, 'existing-agents-target'); await initTarget(target);
  const original = '# Existing project\n\nKeep café guidance.\n'; await writeFile(join(target, 'AGENTS.md'), original); commit(target, 'add project instructions');
  const interaction = approving(); const output = [];
  const result = await runBootstrap({ target, sourceRoot: source, interaction, output(line){ output.push(line); } });
  assert.equal(result.status, 'success'); assert.equal(result.route, 'install'); assert.equal(interaction.count, 1);
  const block = (await readFile(join(source, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd();
  assert.equal(await readFile(join(target, 'AGENTS.md'), 'utf8'), `${original}${block}\n`);
  assert.equal(run(target, 'git', 'status', '--porcelain=v1'), ''); assert.equal(run(target, 'git', 'rev-parse', 'HEAD'), result.checkpoint.checkpoint);
  assert.match(output.join('\n'), /Type "approve"/u);
});

test('repository-root bootstrap upgrades while preserving project-owned AGENTS content', async () => {
  const upgradeSource = await sourceClone('upgrade-source'); const target = join(root, 'upgrade-target'); await initTarget(target);
  const installInteraction = approving(); await runBootstrap({ target, sourceRoot: upgradeSource, interaction: installInteraction, output(){} }); assert.equal(installInteraction.count, 1);
  const installed = await readFile(join(target, 'AGENTS.md'), 'utf8'); const begin = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->'; const first = installed.indexOf(begin);
  const projectPrefix = '# Project infrastructure\n\nkeep this rule\n'; const projectSuffix = '\nproject suffix without newline';
  await writeFile(join(target, 'AGENTS.md'), `${projectPrefix}${installed.slice(first).trimEnd()}${projectSuffix}`); commit(target, 'project-owned instructions');
  await writeFile(join(upgradeSource, '.openspec-kit/templates/agents-block.md'), `${begin}\nupgraded fixture\n<!-- END OPENSPEC GOVERNANCE KIT -->\n`); commit(upgradeSource, 'next toolkit release');
  const beforeRemote = run(target, 'git', 'remote'); const interaction = approving(); const output = [];
  const result = await runBootstrap({ target, sourceRoot: upgradeSource, interaction, output(line){ output.push(line); } });
  assert.equal(result.status, 'success'); assert.equal(result.route, 'upgrade'); assert.equal(interaction.count, 1); assert.match(output.join('\n'), /Recommended pathway: upgrade/u);
  const incoming = (await readFile(join(upgradeSource, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd();
  assert.equal(await readFile(join(target, 'AGENTS.md'), 'utf8'), `${projectPrefix}${incoming}${projectSuffix}`);
  assert.equal(run(target, 'git', 'status', '--porcelain=v1'), ''); assert.equal(run(target, 'git', 'remote'), beforeRemote);
  const repeat = approving(); const repeatResult = await runBootstrap({ target, sourceRoot: upgradeSource, interaction: repeat, output(){} }); assert.equal(repeatResult.status, 'already-current'); assert.equal(repeat.count, 0);
});
