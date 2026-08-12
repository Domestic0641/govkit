import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { checkpoint, escapeTerminal, makeDisclosure, publicFailureDiagnostic, qualifySource, renderDisclosure, renderFailureDiagnostic, renderResult, runBootstrap } from '../.openspec-kit/bin/osgk.mjs';

let root; let source;
const canonicalRemote = 'https://github.com/Domestic0641/openspec-governance-kit.git';
function run(cwd, command, ...args) { return execFileSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } }).trim(); }
function commit(path, message) { run(path, 'git', 'add', '-A'); run(path, 'git', '-c', 'user.name=Bootstrap Test', '-c', 'user.email=bootstrap@example.invalid', 'commit', '--allow-empty', '-q', '-m', message); return run(path, 'git', 'rev-parse', 'HEAD'); }
async function initTarget(path, content = 'product\n') { await mkdir(path); run(path, 'git', 'init', '-q', '--initial-branch=main'); await writeFile(join(path, 'README.md'), content); commit(path, 'baseline'); }
function approving() { let count = 0; return { get count(){ return count; }, isTTY: true, async approve(){ count += 1; return 'approve'; } }; }
async function sourceClone(name) { const path = join(root, name); run(root, 'git', 'clone', '-q', '--no-hardlinks', source, path); run(path, 'git', 'remote', 'set-url', 'origin', canonicalRemote); return path; }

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

test('one direct-source coordinator covers create, install, upgrade, already-current, unsupported and cancellation', async () => {
  const existing = join(root, 'existing'); await initTarget(existing); const installApproval = approving(); const installed = await runBootstrap({ target: existing, sourceRoot: source, interaction: installApproval, output(){} }); assert.equal(installed.route, 'install'); assert.equal(installApproval.count, 1); assert.equal(run(existing, 'git', 'status', '--porcelain=v1'), '');
  const createdPath = join(root, 'created'); const createApproval = approving(); const created = await runBootstrap({ target: createdPath, sourceRoot: source, interaction: createApproval, output(){} }); assert.equal(created.route, 'create-and-install'); assert.equal(createApproval.count, 2); assert.equal(run(createdPath, 'git', 'log', '--format=%s', '-2').split('\n').length, 2);
  const later = await sourceClone('later-source'); await writeFile(join(later, '.openspec-kit/docs/toolkit-upgrade.md'), `${await readFile(join(later, '.openspec-kit/docs/toolkit-upgrade.md'), 'utf8')}\nfixture update\n`); const laterCommit = commit(later, 'later source'); const upgraded = await runBootstrap({ target: existing, sourceRoot: later, interaction: approving(), output(){} }); assert.equal(upgraded.route, 'upgrade'); assert.equal(upgraded.source.commit, laterCommit);
  const beforeCurrent = run(existing, 'git', 'rev-parse', 'HEAD'); const currentApproval = approving(); const current = await runBootstrap({ target: existing, sourceRoot: later, interaction: currentApproval, output(){} }); assert.equal(current.route, 'already-current'); assert.equal(currentApproval.count, 0); assert.equal(run(existing, 'git', 'rev-parse', 'HEAD'), beforeCurrent);
  const unsupported = join(root, 'unsupported'); await initTarget(unsupported); await mkdir(join(unsupported, '.openspec-kit')); await writeFile(join(unsupported, '.openspec-kit/install-state.json'), '{"schema":"future/v9"}\n'); commit(unsupported, 'unsupported'); const refusal = await runBootstrap({ target: unsupported, sourceRoot: later, interaction: approving(), output(){} }); assert.equal(refusal.route, 'unsupported');
  const noTty = join(root, 'no-tty'); await initTarget(noTty); const cancelled = await runBootstrap({ target: noTty, sourceRoot: later, interaction: { isTTY: false, async approve(){ throw new Error('not called'); } }, output(){} }); assert.equal(cancelled.status, 'cancelled');
  const declinedPath = join(root, 'declined-creation'); let creationPrompts = 0; const declined = await runBootstrap({ target: declinedPath, sourceRoot: later, interaction: { isTTY: true, async approve(){ creationPrompts += 1; return 'decline'; } }, output(){} }); assert.equal(declined.status, 'cancelled'); assert.equal(declined.route, 'create-and-install'); assert.equal(creationPrompts, 1); assert.equal(spawnSync('test', ['-e', declinedPath]).status, 1);
});

test('actual root command requires an explicit target and rejects blanket approval', () => {
  const noTarget = spawnSync(join(source, 'osgk'), [], { encoding: 'utf8', cwd: source }); assert.notEqual(noTarget.status, 0); assert.match(noTarget.stderr, /usage/u);
  const blanket = spawnSync(join(source, 'osgk'), ['--yes', join(root, 'unused')], { encoding: 'utf8', cwd: source }); assert.notEqual(blanket.status, 0); assert.match(blanket.stderr, /blanket-approval-rejected/u);
});

test('actual root command forwards optional-worktree arguments and checkpoints that checkout', async () => {
  const target = join(root, 'root-worktree-target'); await initTarget(target); await runBootstrap({ target, sourceRoot: source, interaction: approving(), output(){} });
  const primaryHead = run(target, 'git', 'rev-parse', 'HEAD'); const later = await sourceClone('root-worktree-source'); await writeFile(join(later, '.openspec-kit/docs/toolkit-upgrade.md'), `${await readFile(join(later, '.openspec-kit/docs/toolkit-upgrade.md'), 'utf8')}\nroot worktree fixture\n`); commit(later, 'root worktree source');
  const worktree = join(root, 'upgrade-worktree'); const command = `'${join(later, 'osgk')}' '${target}' --worktree-root '${worktree}' --worktree-ref refs/heads/osgk-upgrade`; const result = spawnSync('sh', ['-c', `(sleep 15; printf 'approve\\n'; sleep 5) | script -qfec "${command}" /dev/null`], { encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
  assert.equal(result.status, 0, result.stdout + result.stderr); assert.match(result.stdout, /"status": "success"/u); assert.equal(run(target, 'git', 'rev-parse', 'HEAD'), primaryHead); assert.equal(run(worktree, 'git', 'status', '--porcelain=v1'), ''); assert.equal(run(worktree, 'git', 'log', '-1', '--format=%s'), 'chore: upgrade OpenSpec Governance Kit'); assert.match(run(target, 'git', 'worktree', 'list', '--porcelain'), new RegExp(worktree.replaceAll('/', '\\/'), 'u'));
});

test('actual direct-source root command preserves an after-write recovery ledger', async () => {
  const failureSource = await sourceClone('after-write-source'); const enginePath = join(failureSource, '.openspec-kit/bin/toolkit-sync.mjs'); const engine = await readFile(enginePath, 'utf8'); const needle = "await writeFile(resolve(mutationRoot, STATE_PATH), stateBytes, { flag: operation === 'install' ? 'wx' : 'w' }); changedPaths.push(STATE_PATH); completedOperations.push('installed-state');"; assert.ok(engine.includes(needle)); await writeFile(enginePath, engine.replace(needle, `${needle} throw coded('fixture-after-write');`)); commit(failureSource, 'after-write direct source');
  const target = join(root, 'after-write-target'); await initTarget(target); const command = `'${join(failureSource, 'osgk')}' '${target}'`; const result = spawnSync('sh', ['-c', `(sleep 15; printf 'approve\\n'; sleep 5) | script -qfec "${command}" /dev/null`], { encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
  assert.notEqual(result.status, 0); assert.match(result.stdout, /"code":"fixture-after-write"/u); assert.match(result.stdout, /"completedOperations":\[/u); assert.match(result.stdout, /"changedPaths":\[/u); assert.match(result.stdout, /"missingSuccessfulCheckpoint":true/u); assert.match(result.stdout, /"recoveryChoices":\[/u); assert.doesNotMatch(result.stdout, /stack|environment|credential/iu); assert.notEqual(run(target, 'git', 'status', '--porcelain=v1'), '');
});

test('post-approval drift fails without toolkit writes', async () => {
  const target = join(root, 'post-approval-drift'); await initTarget(target); const baseline = run(target, 'git', 'rev-parse', 'HEAD'); const interaction = { isTTY: true, async approve(){ await writeFile(join(target, 'DRIFT.md'), 'concurrent drift\n'); return 'approve'; } };
  await assert.rejects(() => runBootstrap({ target, sourceRoot: source, interaction, output(){} }), /repository-not-clean/); assert.equal(run(target, 'git', 'rev-parse', 'HEAD'), baseline); assert.equal(run(target, 'git', 'status', '--porcelain=v1'), '?? DRIFT.md');
});
