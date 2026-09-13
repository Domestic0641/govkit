import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import test, { after } from 'node:test';
import { loadAction, parseActionYaml, assembleContext } from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import { validateFrame, validateRecord, validateResult } from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import { compareAndSwapSession, inspectSessionRecord, retrieveSession, runtimeRoot } from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import { renderConfirmationHeader, renderControlReturnFooter } from '../.openspec-kit/lib/agent-action-runtime/render.mjs';
import { validateSnapshot, writeSnapshot } from '../.openspec-kit/lib/agent-action-runtime/snapshot.mjs';

const roots = new Set();
async function temporary(prefix) { const root = await mkdtemp(join(tmpdir(), prefix)); roots.add(root); return root; }
after(async () => Promise.all([...roots].map((root) => rm(root, { recursive: true, force: true }))));

const frame = (target = 'confirm-governed-frame') => ({
  schema: 'osgk-governed-frame/v1', target,
  currentAction: { status: 'active', id: 'change-execute' },
  authority: { permission: 'bounded-mutation', scope: ['.openspec-kit/'], sequence: [{ action: 'change-review', retainedGate: true }], provenance: ['owner prompt'] },
  relationships: [{ kind: 'roadmap', status: 'qualified', identity: 'roadmaps/cli-agent-actions#item-1' }, { kind: 'other', status: 'absent' }, { kind: 'unknown', status: 'unknown' }],
  validity: { dependencies: [{ kind: 'git-head', value: 'a'.repeat(40) }] },
});
const result = (outcome = 'requalified') => ({ schema: 'osgk-frame-confirmation-result/v1', outcome, source: 'agent', sourceRevision: 0, resultingFrame: frame(), contradictions: [] });
const observations = [{ definition: 'git.branch', value: 'change/example' }, { definition: 'git.head', value: 'a'.repeat(40) }];
const status = { outstandingDecisions: [], blockers: [], recommendedNextAction: 'change-review', controlReturnReason: 'delivery complete' };

test('all versioned public schemas are valid JSON with distinct identities', async () => {
  const names = ['authority','relationship','validity','compatibility','observation','session-status','governed-frame','confirmation-result','record'];
  const ids = [];
  for (const name of names) ids.push(JSON.parse(await readFile(`.openspec-kit/config/agent-actions/schemas/${name}.schema.json`, 'utf8')).$id);
  assert.equal(new Set(ids).size, names.length);
});

test('owner-readable action resolves exact full Governance context and explicit consumer facts', async () => {
  const loaded = await loadAction(resolve('.'));
  assert.equal(loaded.action.id, 'governance.confirm-frame');
  assert.deepEqual(loaded.catalog.consumers['frame-confirmation'], loaded.action.facts);
  assert.match(loaded.canonicalRules[0].content, /## Understand the governed frame/);
  const context = await assembleContext({ root: resolve('.'), observations, priorRecord: null });
  assert.equal(context.complete, true); assert.equal(context.sections.at(-1).value[0].content, loaded.canonicalRules[0].content);
});

test('action definition rejects executable configuration, unknown fields, references, and effects', async () => {
  assert.throws(() => parseActionYaml('schema: ok\ncommand: rm -rf x\n'), /unsafe-action-yaml/);
  const source = await readFile('.openspec-kit/config/agent-actions/governance.confirm-frame.yaml', 'utf8');
  assert.doesNotMatch(source, /command:|shell:|script:|expression:/);
  const root = await temporary('osgk-action-'); await mkdir(join(root, '.openspec-kit/config/agent-actions'), { recursive: true });
  await writeFile(join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'), source.replace('session-read', 'execute-shell'));
  await writeFile(join(root, '.openspec-kit/config/agent-actions/facts.json'), await readFile('.openspec-kit/config/agent-actions/facts.json'));
  await writeFile(join(root, '.openspec-kit/config/agent-actions/rules.json'), await readFile('.openspec-kit/config/agent-actions/rules.json'));
  await mkdir(join(root, '.openspec-kit'), { recursive: true }); await writeFile(join(root, '.openspec-kit/GOVERNANCE.md'), '# Understand the governed frame\n');
  await assert.rejects(loadAction(root), /unsupported-action-effect/);
});

test('frame contracts distinguish unknown and absence, candidate and admitted, and one sequence owner', () => {
  assert.equal(validateFrame(frame()).currentAction.status, 'active');
  const bad = structuredClone(frame()); bad.authorizedSequence = []; assert.throws(() => validateFrame(bad), /duplicate-authority-owner/);
  const missing = structuredClone(frame()); missing.relationships[2].identity = 'guess'; assert.throws(() => validateFrame(missing), /relationship-identity-forbidden/);
  const candidate = structuredClone(frame()); candidate.currentAction.status = 'candidate'; assert.equal(validateFrame(candidate).currentAction.status, 'candidate');
  const admitted = structuredClone(frame()); admitted.currentAction.status = 'admitted'; assert.equal(validateFrame(admitted).currentAction.status, 'admitted');
});

test('semantic results are explicit and renderer never infers inheritance from identical frames', () => {
  const inherited = renderConfirmationHeader({ result: result('inherited'), observations });
  const requalified = renderConfirmationHeader({ result: result('requalified'), observations });
  assert.match(inherited, /inherited/); assert.match(requalified, /requalified/); assert.notEqual(inherited, requalified);
  assert.throws(() => validateResult({ ...result(), outcome: 'inherited', contradictions: ['changed head'] }), /contradiction/);
  const footer = renderControlReturnFooter({ frame: frame(), observations, disposition: { kind: 'Approval required', reason: 'Human Acceptance remains', compatibility: { phase: 'review', lifecycleGate: 'passing review', mode: 'roadmap-driven', trustedCheckpoint: 'a'.repeat(40) }, approvalEvidence: 'owner execution direction', changeRoadmap: 'confirm-governed-frame / Item 1', recommendedNextAction: 'owner Human Acceptance' } });
  assert.match(footer, /Control returned because.*Approval required/); assert.match(footer, /Next recommended action/);
});

test('session adapter isolates identities, enforces CAS and permissions, recovers missing state, and preserves prior state', async () => {
  const base = await temporary('osgk-runtime-'); const env = { XDG_RUNTIME_DIR: base };
  const binding = { user: '1001', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread-a', paseoAgent: 'agent-a' };
  assert.equal((await retrieveSession(binding, env)).status, 'missing');
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: { authorizedSequence: frame().authority.sequence }, observations, semanticResult: result(), sessionStatus: status };
  const update = await compareAndSwapSession({ binding, expectedRevision: 0, record, env }); assert.equal(update.status, 'updated');
  assert.equal((await stat(runtimeRoot(env))).mode & 0o777, 0o700); assert.equal((await stat(update.path)).mode & 0o777, 0o600);
  assert.equal((await retrieveSession(binding, env)).status, 'candidate');
  assert.equal((await compareAndSwapSession({ binding, expectedRevision: 0, record, env })).status, 'exact-retry');
  const changed = structuredClone(record); changed.frame.target = 'overwrite'; changed.semanticResult.resultingFrame.target = 'overwrite';
  await assert.rejects(compareAndSwapSession({ binding, expectedRevision: 0, record: changed, env }), /stale-session-revision/);
  assert.equal((await retrieveSession(binding, env)).record.frame.target, frame().target);
  assert.equal((await inspectSessionRecord(update.path, { ...binding, codexThread: 'thread-b' })).status, 'wrong-session');
  assert.doesNotMatch(await readFile(update.path, 'utf8'), /rawPrompt|transcript/);
});

test('malformed state and unsafe permissions fail closed', async () => {
  const base = await temporary('osgk-unsafe-runtime-'); const env = { XDG_RUNTIME_DIR: base };
  const binding = { user: '1001', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread', paseoAgent: 'agent' };
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: { authorizedSequence: frame().authority.sequence }, observations, semanticResult: result(), sessionStatus: status };
  const update = await compareAndSwapSession({ binding, expectedRevision: 0, record, env }); await writeFile(update.path, '{bad');
  await assert.rejects(retrieveSession(binding, env), /malformed-session-state/);
  await rm(update.path); await import('node:fs/promises').then(({ chmod }) => chmod(runtimeRoot(env), 0o755));
  await assert.rejects(retrieveSession(binding, env), /unsafe-session-directory/);
});

test('snapshot excludes transient and unknown commit state and records contribution attribution', async () => {
  const snapshot = { schema: 'osgk-governed-frame-snapshot/v1', frame: frame(), contributionRecords: [{ action: 'change-initiate', path: 'openspec/changes/confirm-governed-frame/proposal.md' }, { action: 'plan-review', path: 'openspec/changes/confirm-governed-frame/plan-review.md' }] };
  validateSnapshot(snapshot); const root = await temporary('osgk-snapshot-'); const path = await writeSnapshot(root, snapshot); assert.deepEqual(JSON.parse(await readFile(path, 'utf8')), snapshot);
  assert.throws(() => validateSnapshot({ ...snapshot, containingCommit: 'unknown' }), /transient-or-unknown/);
});

test('bounded Git proof associates the exact root snapshot and failed commit does not create an association', async () => {
  const root = await temporary('osgk-git-'); execFileSync('git', ['init','-b','main'], { cwd: root }); execFileSync('git', ['config','user.name','Test'], { cwd: root }); execFileSync('git', ['config','user.email','test@example.com'], { cwd: root });
  await writeFile(join(root, 'base'), 'base\n'); execFileSync('git', ['add','base'], { cwd: root }); execFileSync('git', ['commit','-m','base'], { cwd: root });
  const snapshot = { schema: 'osgk-governed-frame-snapshot/v1', frame: frame(), contributionRecords: [{ action: 'change-execute', path: 'record.md' }] };
  await writeSnapshot(root, snapshot); execFileSync('git', ['add','.osgk/governed-frame.yaml'], { cwd: root }); execFileSync('git', ['commit','-m','execute: test frame'], { cwd: root });
  const committed = execFileSync('git', ['show','HEAD:.osgk/governed-frame.yaml'], { cwd: root, encoding: 'utf8' }); assert.equal(committed, await readFile(join(root, '.osgk/governed-frame.yaml'), 'utf8'));
  const before = execFileSync('git', ['rev-parse','HEAD'], { cwd: root, encoding: 'utf8' }).trim(); const failed = spawnSync('git', ['commit','-m','nothing'], { cwd: root }); assert.notEqual(failed.status, 0); assert.equal(execFileSync('git', ['rev-parse','HEAD'], { cwd: root, encoding: 'utf8' }).trim(), before);
  await writeFile(join(root, 'ordinary'), 'ordinary\n'); execFileSync('git', ['add','ordinary'], { cwd: root }); execFileSync('git', ['commit','-m','ordinary inherited frame'], { cwd: root }); assert.match(execFileSync('git', ['show','HEAD:.osgk/governed-frame.yaml'], { cwd: root, encoding: 'utf8' }), /snapshot\/v1/);
  const predecessor = execFileSync('git', ['rev-parse','HEAD~1'], { cwd: root, encoding: 'utf8' }).trim();
  const successor = structuredClone(snapshot); successor.frame.currentAction.id = 'change-review'; successor.contributionRecords.push({ action: 'change-review', path: 'findings.md' });
  await writeSnapshot(root, successor); execFileSync('git', ['add','.osgk/governed-frame.yaml'], { cwd: root }); execFileSync('git', ['commit','-m','review: successor attribution'], { cwd: root });
  assert.match(execFileSync('git', ['show',`${predecessor}:.osgk/governed-frame.yaml`], { cwd: root, encoding: 'utf8' }), /change-execute/);
  assert.match(execFileSync('git', ['show','HEAD:.osgk/governed-frame.yaml'], { cwd: root, encoding: 'utf8' }), /change-review/);
});

test('post-commit session bookkeeping failure preserves both commit and prior session record', async () => {
  const root = await temporary('osgk-post-commit-'); execFileSync('git', ['init','-b','main'], { cwd: root }); execFileSync('git', ['config','user.name','Test'], { cwd: root }); execFileSync('git', ['config','user.email','test@example.com'], { cwd: root });
  await writeFile(join(root, 'effect'), 'effect\n'); execFileSync('git', ['add','effect'], { cwd: root }); execFileSync('git', ['commit','-m','execute: effect'], { cwd: root }); const committed = execFileSync('git', ['rev-parse','HEAD'], { cwd: root, encoding: 'utf8' }).trim();
  const base = await temporary('osgk-post-commit-state-'); const env = { XDG_RUNTIME_DIR: base }; const binding = { user: '1001', repository: root, worktree: root, codexThread: 'thread', paseoAgent: 'agent' };
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: { authorizedSequence: frame().authority.sequence }, observations, semanticResult: result(), sessionStatus: status };
  await compareAndSwapSession({ binding, expectedRevision: 0, record, env }); const changed = structuredClone(record); changed.revision = 2; changed.frame.target = 'wrong'; changed.semanticResult.resultingFrame.target = 'wrong';
  await assert.rejects(compareAndSwapSession({ binding, expectedRevision: 0, record: changed, env }), /stale-session-revision/);
  assert.equal(execFileSync('git', ['rev-parse','HEAD'], { cwd: root, encoding: 'utf8' }).trim(), committed); assert.equal((await retrieveSession(binding, env)).record.frame.target, frame().target);
});
