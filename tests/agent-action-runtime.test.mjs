import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, chmod, rm, stat, cp, symlink, mkdir } from 'node:fs/promises';
import { mkdtempSync, cpSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { spawnSync, execFileSync } from 'node:child_process';
import test, { after } from 'node:test';
import { validateFrame, validateJudgment, validateRecord, validatePublicSchemaValue } from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import { loadAction, assembleContext } from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observeTargetFacts, collectSelectedFacts, factRegistry } from '../.openspec-kit/lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import { compareObservationBaseline } from '../.openspec-kit/lib/agent-action-runtime/inheritance.mjs';
import { validateSnapshot, writeSnapshot, verifyCommittedSnapshot } from '../.openspec-kit/lib/agent-action-runtime/snapshot.mjs';
import { resolveRoute } from '../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import { renderControlReturnFooter } from '../.openspec-kit/lib/agent-action-runtime/render.mjs';
import { actionRegistry, dispatchAction, finiteRegistry, frameActionContract, readStructuredInput, writeActionCliFailure } from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import { preservePacket, deliverPacket, verifyPacket } from '../.openspec-kit/lib/agent-action-runtime/packet.mjs';
import { parseReadableYaml, renderReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import { atomicPrivateWrite, privateFile } from '../.openspec-kit/lib/agent-action-runtime/safe-files.mjs';
import { resolveInstructionTemplate, renderFacts } from '../.openspec-kit/lib/agent-action-runtime/template.mjs';

const root = resolve('.');
const files = new Set();
const publicRoot = mkdtempSync(join(tmpdir(), 'osgk-public-runtime-'));
files.add(publicRoot);
cpSync(join(root, '.openspec-kit'), join(publicRoot, '.openspec-kit'), { recursive: true });
mkdirSync(join(publicRoot, '.agents', 'skills'), { recursive: true });
mkdirSync(join(publicRoot, 'openspec', 'changes', 'confirm-governed-frame'), { recursive: true });
for (const route of ['osgk-roadmap-develop','osgk-change-initiate','osgk-plan-review','osgk-change-update','osgk-change-execute','osgk-change-review','osgk-change-complete','osgk-manage-documentation','osgk-improvement-capture']) cpSync(join(root, '.agents', 'skills', route), join(publicRoot, '.agents', 'skills', route), { recursive: true });
execFileSync('git', ['init', '-b', 'main'], { cwd: publicRoot });
execFileSync('git', ['config', 'user.name', 'Test'], { cwd: publicRoot });
execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: publicRoot });
execFileSync('git', ['add', '.'], { cwd: publicRoot });
execFileSync('git', ['commit', '-m', 'Controlled public runtime'], { cwd: publicRoot });
async function temporary(prefix) { const path = await mkdtemp(join(tmpdir(), prefix)); files.add(path); return path; }
after(async () => Promise.all([...files].map((path) => rm(path, { recursive: true, force: true }))));
const frame = (grant = 'Review this change only.') => ({ schema: 'osgk-governed-frame/v3', target: { identity: 'unit-objective' }, authority: { grant, provenance: ['Current owner direction.'] } });
const observation = (definition, value) => ({ schema: 'osgk-observation/v2', definition, definitionDigest: 'a'.repeat(64), value, dependencies: {} });
function client(cwd = publicRoot) {
  const id = randomUUID(); const env = { ...process.env, CODEX_THREAD_ID: id, PASEO_AGENT_ID: id };
  return { call(args, input = undefined) {
    const result = spawnSync(process.execPath, ['.openspec-kit/bin/osgk.mjs','governance.confirm-frame',...args,'--json'], { cwd, env, input, encoding: 'utf8' });
    const parsed = JSON.parse(result.status === 0 ? result.stdout : result.stderr);
    return { status: result.status, value: parsed };
  } };
}
test('a fresh change branch binds the request but does not choose the frame target', async () => {
  const cwd = await temporary('osgk-branch-candidate-');
  await cp(join(root, '.openspec-kit'), join(cwd, '.openspec-kit'), { recursive: true });
  await cp(join(root, '.agents'), join(cwd, '.agents'), { recursive: true });
  await mkdir(join(cwd, 'openspec', 'changes', 'candidate'), { recursive: true });
  execFileSync('git', ['init', '-b', 'change/candidate'], { cwd });
  execFileSync('git', ['config', 'user.name', 'Test'], { cwd });
  execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd });
  execFileSync('git', ['add', '.'], { cwd });
  execFileSync('git', ['commit', '-m', 'Branch candidate'], { cwd });
  const api = client(cwd);
  const issued = api.call(['retrieve']);
  assert.equal(issued.status, 0);
  assert.equal(issued.value.stage, 2);
  const alternate = { ...frame(), target: { identity: 'another-objective' } };
  const refused = api.call(['submit', '--judgment', await input({ request: issued.value.delivery.request, outcome: 'qualified', frame: alternate, route: 'direct-work' })]);
  assert.equal(refused.value.code, 'frame-target-conflicts-with-request');
  assert.match(refused.value.fix, /retrieve --change 'another-objective'/u);
  const fresh = api.call(['retrieve', '--change', 'another-objective']);
  assert.equal(fresh.status, 0);
  assert.equal(api.call(['submit', '--judgment', await input({ request: fresh.value.delivery.request, outcome: 'qualified', frame: alternate, route: 'direct-work' })]).status, 0);
  const candidateApi = client(cwd);
  const candidateRequest = candidateApi.call(['retrieve']);
  assert.equal(candidateRequest.status, 0);
  assert.equal(candidateApi.call(['submit', '--judgment', await input({ request: candidateRequest.value.delivery.request, outcome: 'qualified', frame: { ...frame(), target: { identity: 'candidate' } }, route: 'direct-work' })]).status, 0);
  const operationApi = client(cwd);
  const operationRequest = operationApi.call(['retrieve']);
  assert.equal(operationApi.call(['submit', '--judgment', await input({ request: operationRequest.value.delivery.request, outcome: 'operate' })]).status, 0);
  const unresolvedRequest = operationApi.call(['retrieve']);
  assert.equal(operationApi.call(['submit', '--judgment', await input({ request: unresolvedRequest.value.delivery.request, outcome: 'unresolved', reason: 'Fixture owner direction is missing.' })]).status, 0);
  await mkdir(join(cwd, 'openspec', 'changes', 'other-change'), { recursive: true });
  const otherChangeApi = client(cwd);
  const otherChangeRequest = otherChangeApi.call(['retrieve']);
  const otherChangeFrame = { ...frame(), target: { identity: 'other-change' } };
  const otherChangeRefusal = otherChangeApi.call(['submit', '--judgment', await input({ request: otherChangeRequest.value.delivery.request, outcome: 'qualified', frame: otherChangeFrame, route: 'direct-work' })]);
  assert.equal(otherChangeRefusal.value.code, 'frame-target-conflicts-with-request');
  assert.match(otherChangeRefusal.value.fix, /retrieve --change 'other-change'/u);
  const improvementApi = client(cwd);
  const improvement = improvementApi.call(['retrieve', '--change', 'improvement/issue-1']);
  assert.equal(improvement.status, 0);
  assert.match(await readFile(improvement.value.delivery.path, 'utf8'), /Candidate target: `improvement\/issue-1`/u);
  execFileSync('git', ['checkout', '-b', 'main'], { cwd });
  const mainRequest = client(cwd).call(['retrieve']);
  assert.match(await readFile(mainRequest.value.delivery.path, 'utf8'), /Candidate target: None bound/u);
  execFileSync('git', ['checkout', '--detach'], { cwd });
  const detachedRequest = client(cwd).call(['retrieve']);
  assert.match(await readFile(detachedRequest.value.delivery.path, 'utf8'), /Candidate target: None bound/u);
  execFileSync('git', ['checkout', '-b', 'change/missing'], { cwd });
  const missingRequest = client(cwd).call(['retrieve']);
  assert.match(await readFile(missingRequest.value.delivery.path, 'utf8'), /Candidate target: None bound/u);
});
test('snapshot writes the accepted frame projection without making a commit', async () => {
  const api = client();
  const missing = api.call(['snapshot']);
  assert.equal(missing.status, 1);
  assert.equal(missing.value.code, 'accepted-frame-unavailable');
  const issued = api.call(['retrieve', '--change', 'unit-objective']).value;
  const accepted = api.call(['submit', '--judgment', await input({ request: issued.delivery.request, outcome: 'qualified', frame: frame(), route: 'direct-work' })]);
  assert.equal(accepted.status, 0);
  const before = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: publicRoot, encoding: 'utf8' });
  const projected = api.call(['snapshot']);
  assert.equal(projected.status, 0);
  assert.equal(projected.value.acceptedRevision, 1);
  assert.match(projected.value.path, /\.osgk\/governed-frame\.yaml$/u);
  const bytes = await readFile(projected.value.path);
  assert.equal(projected.value.sha256, createHash('sha256').update(bytes).digest('hex'));
  assert.deepEqual(parseReadableYaml(bytes.toString('utf8')).frame, frame());
  assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], { cwd: publicRoot, encoding: 'utf8' }), before);
});
test('unsupported-client snapshot example is a valid v1 envelope', async () => {
  const guide = await readFile(join(root, '.openspec-kit/docs/agent-action-runtime.md'), 'utf8');
  const example = guide.match(/Outside a supported client[\s\S]*?```yaml\n([\s\S]*?)\n```/u)?.[1];
  assert.ok(example);
  validateSnapshot(parseReadableYaml(example));
});
test('public help and coded failures give a root command or concrete fix', () => {
  const api = client();
  const help = api.call(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.value.renderedAgent, /\.\/osgk governance\.confirm-frame <operation>/u);
  for (const operation of ['retrieve','decide','submit','inspect','recover','render-header','render-footer','snapshot']) {
    const answer = api.call([operation, '--help']);
    assert.equal(answer.status, 0);
    assert.match(answer.value.renderedAgent, new RegExp(`\\.\\/osgk governance\\.confirm-frame ${operation}`));
  }
  const invalid = api.call(['retrieve', '--unknown']);
  assert.equal(invalid.status, 1);
  assert.ok(invalid.value.fix);
});
test('action failure presentation covers unknown coded and uncoded errors', async () => {
  const capture = async (error) => {
    let output = '';
    await writeActionCliFailure(error, root, 'governance.confirm-frame', { write(value) { output += value; } });
    return JSON.parse(output);
  };
  const coded = await capture(Object.assign(new Error('unknown state'), { code: 'unexpected-coded-state' }));
  assert.equal(coded.code, 'unexpected-coded-state');
  assert.match(coded.fix, /Report this code and stop.*Do not retry blindly/u);
  const uncoded = await capture(new Error('unexpected exception'));
  assert.equal(uncoded.code, 'internal-error');
  assert.match(uncoded.fix, /Report this failure and stop.*loosen file protections/u);
});
test('public CLI fixes and instruction pointers cover the reviewed cases', async () => {
  const api = client();
  const issued = api.call(['retrieve', '--change', 'confirm-governed-frame']);
  assert.equal(issued.status, 0);
  assert.match(issued.value.candidate, /confirm-governed-frame/u);
  const { renderAgentCliResult } = await import('../.openspec-kit/lib/agent-action-runtime/interfaces.mjs');
  const pointer = renderAgentCliResult(issued.value);
  assert.match(pointer, /Candidate change: confirm-governed-frame/u);
  assert.match(pointer, /submit --judgment <file>/u);
  const malformed = api.call(['submit', '--judgment', '-'], '{}');
  assert.equal(malformed.value.code, 'judgment-schema-invalid');
  assert.match(malformed.value.fix, /exactly the fields/u);
  const unreadable = api.call(['submit', '--judgment', '/nonexistent/judgment.json']);
  assert.equal(unreadable.value.code, 'judgment-file-unreadable');
  assert.match(unreadable.value.fix, /standard input/u);
  const missing = api.call(['submit']);
  assert.equal(missing.value.code, 'missing-judgment');
  assert.match(missing.value.fix, /--judgment/u);
});
test('standard-input judgment and malformed JSON use the public fix path', () => {
  const api = client();
  const issued = api.call(['retrieve']).value;
  const malformed = api.call(['submit', '--judgment', '-'], '{bad');
  assert.equal(malformed.status, 1);
  assert.equal(malformed.value.code, 'invalid-judgment-json');
  assert.ok(malformed.value.fix);
  const payload = { request: issued.delivery.request, outcome: 'qualified', frame: frame(), route: 'direct-work' };
  const accepted = api.call(['submit', '--judgment', '-'], JSON.stringify(payload));
  assert.equal(accepted.status, 0);
  assert.equal(accepted.value.acceptedRevision, 1);
});
async function input(value) { const directory = await temporary('osgk-v3-input-'); const path = join(directory, 'input.json'); await writeFile(path, JSON.stringify(value)); return path; }

 test('v3 frame and small judgment unions reject retired and branch-specific fields', () => {
  assert.deepEqual(validateFrame(frame()), frame());
  assert.throws(() => validateFrame({ ...frame(), currentAction: { id: 'execute', status: 'active' } }), /frame-invalid/);
  assert.throws(() => validateFrame({ ...frame(), authority: { ...frame().authority, authorizedSequence: [] } }), /frame-invalid/);
  const request = 'b'.repeat(64);
  for (const payload of [{ request, outcome: 'qualified', frame: frame(), route: 'osgk-change-review' }, { request, outcome: 'operate' }, { request, outcome: 'unresolved', reason: 'Missing authority.' }]) assert.deepEqual(validateJudgment(payload), payload);
  for (const payload of [{ request, outcome: 'qualified', frame: frame() }, { request, outcome: 'operate', route: 'direct-work' }, { request, outcome: 'unresolved', reason: 'Missing authority.', frame: frame() }, { request, outcome: 'qualified', frame: frame(), route: 'osgk-change-review', sections: [] }]) assert.throws(() => validateJudgment(payload), /judgment-schema-invalid/);
});

 test('selected facts keep typed failures and coalesce each OpenSpec supplier', async () => {
  const calls = []; const observer = async (_change, _root, operations) => { calls.push(operations); return Object.fromEntries(operations.map((key) => [key, { supplier: key, status: 1, value: null, raw: 'unavailable' }])); };
  const facts = await observeTargetFacts(root, 'confirm-governed-frame', observer);
  assert.equal(calls.length, 1); assert.equal(new Set(calls[0]).size, calls[0].length);
  assert.equal(facts.length, 6);
  for (const fact of facts) { assert.equal(fact.value, null); assert.ok(fact.failureResult?.kind); assert.ok(fact.definitionDigest); }
});

 test('actual Stage 2 qualification produces one compact record and an exact skill route', async () => {
  const before = { head:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}), status:execFileSync('git',['status','--porcelain=v1'],{cwd:root,encoding:'utf8'}) };
  const api = client(); const retrieved = api.call(['retrieve']); assert.equal(retrieved.status, 0); assert.equal(retrieved.value.stage, 2);
  const text = await readFile(retrieved.value.delivery.path, 'utf8');
  assert.match(text, /# Establish the current frame/); assert.match(text, /## Procedure[\s\S]*## Facts[\s\S]*## Rules/);
  assert.ok(text.includes(retrieved.value.delivery.request)); assert.match(text, /"outcome": "qualified"/);
  const payload = { request: retrieved.value.delivery.request, outcome: 'qualified', frame: frame(), route: 'osgk-change-review' };
  const accepted = api.call(['submit','--judgment',await input(payload)]); assert.equal(accepted.status, 0); assert.equal(accepted.value.acceptedRevision, 1);
  assert.match(accepted.value.rendered, /Read `\.agents\/skills\/osgk-change-review\/SKILL.md`/);
  const stored = JSON.parse(await readFile(accepted.value.update.path, 'utf8'));
  validateRecord(stored); assert.deepEqual(stored.frame, frame()); assert.equal(stored.observations[0].schema, 'osgk-observation/v2');
  assert.equal('currentAction' in stored.frame, false); assert.equal('semanticResult' in stored, false); assert.equal('sessionStatus' in stored, false);
  const retry = api.call(['submit','--judgment',await input(payload)]); assert.equal(retry.status, 0); assert.equal(retry.value.historical, true); assert.equal(retry.value.acceptedRevision, 1);
  const changed = api.call(['submit','--judgment',await input({ ...payload, route: 'osgk-change-execute' })]); assert.equal(changed.status, 1); assert.equal(changed.value.code, 'changed-confirmation-replay');
  assert.equal(api.call(['recover','--revision','1']).value.historical, true);
  assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}),before.head);
  assert.equal(execFileSync('git',['status','--porcelain=v1'],{cwd:root,encoding:'utf8'}),before.status);
});

 test('Stage 1 can inherit the same frame with a different route; changed payload conflicts', async () => {
  const api = client(); const stage2 = api.call(['retrieve']).value;
  const first = api.call(['submit','--judgment',await input({ request: stage2.delivery.request, outcome: 'qualified', frame: frame(), route: 'osgk-change-execute' })]); assert.equal(first.status, 0);
  const stage1 = api.call(['retrieve']); assert.equal(stage1.status, 0); assert.equal(stage1.value.stage, 1); assert.match(stage1.value.renderedAgent, /# Confirm the current request/);
  assert.ok(stage1.value.renderedAgent.includes(stage1.value.delivery.path));
  assert.match(await readFile(stage1.value.delivery.path, 'utf8'), /OSGK_CONFIRM_FRAME_PACKET_COMPLETE\s*$/u);
  assert.match(stage1.value.renderedAgent, /"decision": "inherit"/);
  const decision = { request: stage1.value.request, decision: 'inherit', route: 'osgk-change-review' };
  const accepted = api.call(['decide','--decision',await input(decision)]); assert.equal(accepted.status, 0); assert.equal(accepted.value.acceptedRevision, 2); assert.equal(accepted.value.route, 'osgk-change-review');
  const retry = api.call(['decide','--decision',await input(decision)]); assert.equal(retry.status, 0); assert.equal(retry.value.historical, true);
  const changed = api.call(['decide','--decision',await input({ ...decision, route: 'osgk-change-complete' })]); assert.equal(changed.status, 1); assert.equal(changed.value.code, 'changed-inheritance-replay');
  const next = api.call(['retrieve']).value; assert.equal(next.stage, 1); assert.deepEqual(next.previousFrame, frame());
});

 test('both operation exits leave development state untouched', async () => {
  const api = client(); const first = api.call(['retrieve']).value;
  const stage2Operation = api.call(['submit','--judgment',await input({ request: first.delivery.request, outcome: 'operate' })]); assert.equal(stage2Operation.status, 0); assert.equal(stage2Operation.value.developmentStateChanged, false);
  const next = api.call(['retrieve']).value; assert.equal(next.stage, 2); assert.equal(next.session.revision, 0);
  const qualified = api.call(['submit','--judgment',await input({ request: next.delivery.request, outcome: 'qualified', frame: frame(), route: 'direct-work' })]); assert.equal(qualified.status, 0);
  const stage1 = api.call(['retrieve']).value;
  const stage1Operation = api.call(['decide','--decision',await input({ request: stage1.request, decision: 'operate' })]); assert.equal(stage1Operation.status, 0); assert.equal(stage1Operation.value.developmentStateChanged, false);
  assert.equal(api.call(['retrieve']).value.acceptedRevision, 1);
});

 test('bootstrap and retarget hints bind the request without repeated submit flags', async () => {
  const api = client(); const first = api.call(['retrieve','--change','unit-objective']).value;
  const qualified = api.call(['submit','--judgment',await input({ request:first.delivery.request,outcome:'qualified',frame:frame(),route:'direct-work' })]);
  assert.equal(qualified.status,0);
  const retarget = api.call(['retrieve','--change','other-objective']).value;
  assert.equal(retarget.stage,2); assert.equal(retarget.reason,'explicit-target-change');
  const newFrame = { ...frame(),target:{ identity:'other-objective' } };
  const conflicting = api.call(['submit','--change','unit-objective','--judgment',await input({ request:retarget.delivery.request,outcome:'qualified',frame:newFrame,route:'direct-work' })]);
  assert.equal(conflicting.status,1); assert.equal(conflicting.value.code,'target-hint-conflicts-with-request');
  const accepted = api.call(['submit','--judgment',await input({ request:retarget.delivery.request,outcome:'qualified',frame:newFrame,route:'direct-work' })]);
  assert.equal(accepted.status,0); assert.equal(api.call(['retrieve']).value.previousFrame.target.identity,'other-objective');
});

test('public qualification refuses a frame target different from bound evidence', async () => {
  const api = client();
  const issued = api.call(['retrieve', '--change', 'unit-objective']).value;
  const wrong = { request: issued.delivery.request, outcome: 'qualified', frame: { ...frame(), target: { identity: 'other-objective' } }, route: 'direct-work' };
  const refused = api.call(['submit', '--judgment', await input(wrong)]);
  assert.equal(refused.status, 1); assert.equal(refused.value.code, 'frame-target-conflicts-with-request');
  assert.equal(api.call(['retrieve', '--change', 'unit-objective']).value.session.revision, 0);
  const fresh = api.call(['retrieve', '--change', 'other-objective']).value;
  assert.equal(api.call(['submit', '--judgment', await input({ ...wrong, request: fresh.delivery.request })]).status, 0);
  const api2 = client(); const unbound = api2.call(['retrieve']).value;
  const specific = api2.call(['submit', '--judgment', await input({ request: unbound.delivery.request, outcome: 'qualified', frame: { ...frame(), target: { identity: 'confirm-governed-frame' } }, route: 'direct-work' })]);
  assert.equal(specific.status, 1); assert.equal(specific.value.code, 'frame-target-requires-fresh-request');
});

test('public packet and instruction preserve literal anchor and fence text', async () => {
  const api = client(); const issued = api.call(['retrieve']).value;
  const literal = frame('Review literal {{submission}} and ```json examples.\nKeep both lines.');
  const accepted = api.call(['submit', '--judgment', await input({ request: issued.delivery.request, outcome: 'qualified', frame: literal, route: 'direct-work' })]);
  assert.equal(accepted.status, 0);
  const inherited = api.call(['retrieve']); assert.equal(inherited.status, 0); assert.equal(inherited.value.stage, 1);
  assert.match(inherited.value.renderedAgent, /\{\{submission\}\}/);
  const requalify = api.call(['decide', '--decision', await input({ request: inherited.value.request, decision: 'requalify', reason: 'Check literal transport.' })]);
  assert.equal(requalify.status, 0);
  const next = api.call(['submit', '--judgment', await input({ request: requalify.value.delivery.request, outcome: 'qualified', frame: literal, route: 'direct-work' })]);
  assert.equal(next.status, 0);
  assert.deepEqual(JSON.parse(await readFile(next.value.update.path, 'utf8')).frame, literal);
});

test('stage commands use the root launcher and obsolete rule options fail with fixes', async () => {
  const api = client(); const issued = api.call(['retrieve']); assert.equal(issued.status, 0);
  const instruction = await readFile(issued.value.delivery.path, 'utf8');
  assert.match(instruction, /\.\/osgk governance\.confirm-frame submit --judgment <private-file>/u);
  for (const option of ['--owner-override','--substantial-communication']) {
    const refused = api.call(['retrieve', option, 'applicable']);
    assert.equal(refused.status, 1);
    assert.equal(refused.value.code, 'obsolete-rule-option');
    assert.ok(refused.value.fix);
  }
});

test('source anchors stay validated while inserted anchor-looking data stays literal', () => {
  assert.equal(resolveInstructionTemplate({ text: '{{facts}}', anchors: ['facts'] }, { facts: '{{submission}}' }), '{{submission}}\n');
  assert.throws(() => resolveInstructionTemplate({ text: '{{facts}} {{facts}}', anchors: ['facts'] }, { facts: 'value' }), /duplicate-template-anchor/);
  assert.throws(() => resolveInstructionTemplate({ text: '{{unknown}}', anchors: ['facts'] }, { facts: 'value' }), /unknown-template-anchor/);
  assert.throws(() => resolveInstructionTemplate({ text: '{{facts}}', anchors: ['facts', 'rules'] }, { facts: 'value' }), /missing-template-anchor/);
});
test('shipped stage references resolve and broken source references fail', async () => {
  const shipped = await loadAction(root);
  assert.deepEqual(shipped.stages.stage1.facts, ['plan.progress']);
  assert.deepEqual(shipped.stages.stage2.facts, ['checkpoint.frame','plan.progress']);
  const cases = [
    ['procedures/confirm-frame-stage-1.md', (text) => text.replace('#entry-routes', '#missing-route-heading'), /canonical-rule-anchor-missing/u],
    ['procedures/confirm-frame-stage-1.md', (text) => `${text}\n\`unknown.fact\`\n`, /unknown-referenced-fact/u],
    ['procedures/confirm-frame-stage-1.md', (text) => `${text}\n\`git.head\`\n`, /mechanical-fact-referenced/u],
    ['procedures/confirm-frame-stage-2.md', (text) => text.replace('`checkpoint.frame`', 'checkpoint frame'), /shown-fact-unreferenced/u],
    ['procedures/confirm-frame-stage-2.md', (text) => text.replace('#apply-exact-owner-overrides', '#missing-owner-overrides'), /conditional-rule-anchor-missing/u],
  ];
  for (const [suffix, mutate, error] of cases) {
    const directory = await temporary('osgk-source-refs-');
    await cp(join(root, '.openspec-kit'), join(directory, '.openspec-kit'), { recursive: true });
    const path = join(directory, '.openspec-kit/config/agent-actions', suffix);
    await writeFile(path, mutate(await readFile(path, 'utf8')));
    await assert.rejects(loadAction(directory), error);
  }
  const directory = await temporary('osgk-fenced-heading-');
  await cp(join(root, '.openspec-kit'), join(directory, '.openspec-kit'), { recursive: true });
  const path = join(directory, '.openspec-kit/standards/governed-frame.md');
  await writeFile(path, `${await readFile(path, 'utf8')}\n\`\`\`md\n## Target\n\`\`\`\n`);
  await loadAction(directory);
  const duplicateRoot = await temporary('osgk-duplicate-heading-');
  await cp(join(root, '.openspec-kit'), join(duplicateRoot, '.openspec-kit'), { recursive: true });
  const routingPath = join(duplicateRoot, '.openspec-kit/standards/governed-routing.md');
  await writeFile(routingPath, `${await readFile(routingPath, 'utf8')}\n## Begin with the human request\n`);
  await assert.rejects(loadAction(duplicateRoot), /canonical-rule-anchor-missing/u);
  const effectsRoot = await temporary('osgk-effect-table-');
  await cp(join(root, '.openspec-kit'), join(effectsRoot, '.openspec-kit'), { recursive: true });
  const effectsPath = join(effectsRoot, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml');
  await writeFile(effectsPath, (await readFile(effectsPath, 'utf8')).replace('retrieve: {"options":["--change"],"effects":["session-read"]}', 'retrieve: {"options":["--change"],"effects":["session-read","checkpoint-projection-write"]}'));
  await assert.rejects(loadAction(effectsRoot), /undeclared-checkpoint-projection-write/u);
});
test('named unavailable facts and changed mechanical facts have distinct displays', () => {
  const presentations = { 'plan.progress': { label: 'Plan progress', presenter: 'fields', limitation: 'Evidence only.' }, 'git.head': { label: 'HEAD', presenter: 'scalar', limitation: 'No permission.' } };
  const before = [observation('git.head', 'a'.repeat(40))];
  const after = [observation('git.head', 'b'.repeat(40))];
  const stage1 = renderFacts(after, before, presentations, ['plan.progress'], [{ definition: 'git.head', kind: 'changed' }]);
  assert.match(stage1, /Not observable now: no change is selected/u);
  assert.match(stage1, /Before:[\s\S]*After:/u);
  assert.equal(stage1.match(/\(`git\.head`\)/gu)?.length, 1);
  const unavailable = { ...observation('plan.progress', null), failureResult: { kind: 'unknown', diagnostic: 'OpenSpec status failed' } };
  assert.match(renderFacts([unavailable], [], presentations, ['plan.progress']), /Not observable now: OpenSpec status failed/u);
});

 test('unresolved and stale requests cannot overwrite accepted authority', async () => {
  const api = client(); const initial = api.call(['retrieve']).value;
  const unresolved = api.call(['submit','--judgment',await input({ request: initial.delivery.request, outcome: 'unresolved', reason: 'Owner grant unclear.', question: 'Which result is authorized?' })]);
  assert.equal(unresolved.status, 0); assert.equal(unresolved.value.acceptedRevision, 0);
  const accepted = api.call(['submit','--judgment',await input({ request: initial.delivery.request, outcome: 'qualified', frame: frame(), route: 'osgk-change-review' })]); assert.equal(accepted.status, 0);
  const stale = api.call(['submit','--judgment',await input({ request: initial.delivery.request, outcome: 'unresolved', reason: 'Still unclear.' })]); assert.equal(stale.status, 1);
  assert.equal(JSON.parse(await readFile(accepted.value.update.path, 'utf8')).frame.authority.grant, frame().authority.grant);
});

 test('tampered, foreign, and invalid routes are refused before state update', async () => {
  const api = client(); const retrieved = api.call(['retrieve']).value;
  const invalid = api.call(['submit','--judgment',await input({ request: retrieved.delivery.request, outcome: 'qualified', frame: frame(), route: 'arbitrary-shell-command' })]); assert.equal(invalid.status, 1); assert.equal(invalid.value.code, 'route-unsupported');
  const support = api.call(['submit','--judgment',await input({ request: retrieved.delivery.request, outcome: 'qualified', frame: frame(), route: 'osgk-same-context-rewrite' })]); assert.equal(support.status, 1); assert.equal(support.value.code, 'route-unsupported'); assert.ok(support.value.fix);
  const foreign = api.call(['submit','--judgment',await input({ request: 'a'.repeat(64), outcome: 'qualified', frame: frame(), route: 'osgk-change-review' })]); assert.equal(foreign.status, 1); assert.equal(foreign.value.code, 'request-unissued');
  await chmod(retrieved.delivery.path, 0o600); await writeFile(retrieved.delivery.path, 'tampered');
  const tampered = api.call(['submit','--judgment',await input({ request: retrieved.delivery.request, outcome: 'qualified', frame: frame(), route: 'osgk-change-review' })]); assert.equal(tampered.status, 1); assert.equal(tampered.value.code, 'request-integrity-mismatch');
});

 test('obsolete flags fail before a fallback or normal effect', () => {
  const api = client();
  for (const args of [['retrieve','--safety'],['retrieve','--obsolete'],['retrieve','--judgment','x'],['retrieve','--change','a','--change','b'],['write-snapshot']]) assert.equal(api.call(args).status, 1);
});

 test('unsupported client binding stops before issuing a request', () => {
  const env = { ...process.env };
  for (const key of ['CODEX_THREAD_ID','CODEX_THREAD','PASEO_AGENT_ID','PASEO_AGENT']) delete env[key];
  const run = spawnSync(process.execPath,['.openspec-kit/bin/osgk.mjs','governance.confirm-frame','retrieve','--json'],{ cwd:root,env,encoding:'utf8' });
  assert.equal(run.status,1); assert.equal(JSON.parse(run.stderr).code,'unsupported-session-binding');
});

 test('private writes reject unsafe target and ancestor links', async () => {
  const directory = await temporary('osgk-private-');
  const target = join(directory,'record.json'); await atomicPrivateWrite(directory,target,'one');
  assert.equal(await readFile(target,'utf8'),'one'); assert.equal((await stat(target)).mode & 0o777,0o600);
  const outside = await temporary('osgk-private-outside-'); await symlink(outside,join(directory,'linked'));
  await assert.rejects(atomicPrivateWrite(directory,join(directory,'linked','record.json'),'two'),/unsafe/);
  await symlink(target,join(directory,'alias.json'));
  await assert.rejects(privateFile(join(directory,'alias.json')),/unsafe/);
});

 test('procedure and schema edits change the bound context identity', async () => {
  const directory = await temporary('osgk-context-'); await cp('.openspec-kit',join(directory,'.openspec-kit'),{ recursive:true });
  const observations = await observeFrameFacts(root);
  const before = await assembleContext({ root:directory,priorRecord:null,observations });
  const path = join(directory,'.openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md');
  await writeFile(path,(await readFile(path,'utf8')).replace('newest authentic human message','latest authentic human message'));
  const after = await assembleContext({ root:directory,priorRecord:null,observations }); assert.notEqual(before.contextDigest,after.contextDigest);
});

 test('public submission refuses changed instruction source and recovery reads committed source', async () => {
  const fixture = await temporary('osgk-v3-source-'); await cp('.openspec-kit',join(fixture,'.openspec-kit'),{ recursive:true });
  execFileSync('git',['init','-b','main'],{cwd:fixture}); execFileSync('git',['config','user.name','Test'],{cwd:fixture}); execFileSync('git',['config','user.email','test@example.com'],{cwd:fixture});
  execFileSync('git',['add','.openspec-kit'],{cwd:fixture}); execFileSync('git',['commit','-m','known source'],{cwd:fixture});
  const id = randomUUID(); const env = { ...process.env,CODEX_THREAD_ID:id,PASEO_AGENT_ID:id };
  const call = (args) => {
    const run = spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame',...args,'--json'],{cwd:fixture,env,encoding:'utf8'});
    return { status:run.status,value:JSON.parse(run.status === 0 ? run.stdout : run.stderr) };
  };
  const retrieved = call(['retrieve']).value;
  const source = join(fixture,'.openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md');
  await writeFile(source,(await readFile(source,'utf8')).replace('Start with','Begin with'));
  const judgment = { request:retrieved.delivery.request,outcome:'qualified',frame:frame(),route:'direct-work' };
  const refused = call(['submit','--judgment',await input(judgment)]);
  assert.equal(refused.status,1); assert.equal(refused.value.code,'confirmation-context-changed');
  const committed = execFileSync('git',['show','HEAD:.openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md'],{cwd:fixture,encoding:'utf8'});
  assert.match(committed,/Start with/); assert.match(await readFile(source,'utf8'),/Begin with/);
  assert.equal(call(['retrieve','--safety']).status,1);
});

 test('session CAS admits only one competing writer', async () => {
  const binding = { user: String(process.getuid()), repository: root, worktree: root, codexThread: randomUUID(), paseoAgent: randomUUID() };
  const observations = [observation('git.head','a'.repeat(40))];
  const record = { schema: 'osgk-governed-frame-record/v2', revision: 1, binding, frame: frame(), observations, qualificationDigest: 'a'.repeat(64), lastAccepted: { request: 'b'.repeat(64), payloadDigest: 'c'.repeat(64), outcome: 'qualified', route: 'osgk-change-review' } };
  const results = await Promise.allSettled([compareAndSwapSession({ binding, expectedRevision: 0, record }), compareAndSwapSession({ binding, expectedRevision: 0, record: { ...record, lastAccepted: { ...record.lastAccepted, route: 'osgk-change-execute' } } })]);
  assert.equal(results.filter((item) => item.status === 'fulfilled').length, 1);
  assert.equal((await retrieveSession(binding)).record.revision, 1);
});

 test('observation comparison preserves absence, failure, definition, and value changes', () => {
  const before = [observation('one',1), observation('two',null), observation('three',3)];
  const after = [observation('one',2), { ...observation('two',null), failureResult: { kind: 'unknown', diagnostic: 'unavailable' } }, { ...observation('three',3), definitionDigest: 'b'.repeat(64) }, observation('four',4)];
  assert.deepEqual(compareObservationBaseline(before,after).deltas.map((item) => item.kind), ['added','changed','definition-changed','newly-unavailable']);
});

 test('snapshot remains schema plus exact v3 frame and YAML round trips', async () => {
  const snapshot = { schema: 'osgk-governed-frame-snapshot/v1', frame: frame('Execute the reviewed plan; do not publish.') };
  assert.deepEqual(validateSnapshot(snapshot),snapshot);
  assert.deepEqual(parseReadableYaml(renderReadableYaml(snapshot)),snapshot);
  assert.throws(() => validateSnapshot({ ...snapshot, sessionStatus: {} }), /snapshot-history-forbidden/);
  const temp = await temporary('osgk-snapshot-'); await cp('.openspec-kit',join(temp,'.openspec-kit'),{ recursive:true });
  const path = await writeSnapshot(temp,snapshot); assert.deepEqual(parseReadableYaml(await readFile(path,'utf8')),snapshot);
  execFileSync('git',['init','-b','main'],{cwd:temp}); execFileSync('git',['config','user.name','Test'],{cwd:temp}); execFileSync('git',['config','user.email','test@example.com'],{cwd:temp});
  execFileSync('git',['add','.osgk/governed-frame.yaml'],{cwd:temp}); execFileSync('git',['commit','-m','checkpoint'],{cwd:temp});
  assert.equal(verifyCommittedSnapshot(temp,snapshot).path,'.osgk/governed-frame.yaml');
  await writeFile(path,renderReadableYaml({ ...snapshot,frame:frame('Different grant.') }));
  assert.equal(verifyCommittedSnapshot(temp,snapshot).path,'.osgk/governed-frame.yaml');
  assert.throws(() => verifyCommittedSnapshot(temp,{ ...snapshot,frame:frame('Different grant.') }),/governed-record-commit-mismatch/);
});

 test('action source owns one template per stage and route source is finite', async () => {
  const action = await loadAction(root);
  assert.equal(action.procedures.stage1.anchors.includes('submission'),true); assert.equal(action.procedures.stage2.anchors.includes('submission'),true);
  for (const stage of ['stage1','stage2']) assert.deepEqual([...action.procedures[stage].text.matchAll(/^## (.+)$/gmu)].map((match) => match[1]),['Procedure','Facts','Rules']);
  assert.equal((await resolveRoute(root,'osgk-change-review')).path,'.agents/skills/osgk-change-review/SKILL.md');
  await assert.rejects(resolveRoute(root,'bash'),/route-unsupported/);
  const current = await observeFrameFacts(root); const context = await assembleContext({ root, priorRecord:null, observations: current }); assert.ok(context.contextDigest);
});

 test('generic action registry and dispatcher remain reusable', async () => {
  const directory = await temporary('osgk-dispatch-demo-');
  await mkdir(join(directory, '.openspec-kit', 'config', 'agent-actions'), { recursive: true });
  await writeFile(join(directory, '.openspec-kit', 'config', 'agent-actions', 'demo.inspect.yaml'), 'operations:\n  inspect: {"options":[],"effects":[]}\n');
  const registry = finiteRegistry([{ id:'demo.inspect' }],'test');
  const result = await dispatchAction(['demo.inspect','inspect'],registry,new Map([['demo.inspect',async () => ({ observed: true })]]),directory);
  assert.deepEqual(result,{ observed:true });
  assert.equal(frameActionContract.id,'governance.confirm-frame');
});

 test('test-only receiving gate keeps the same frame and refuses unsupported handoffs', () => {
  const confirmed = frame('Complete Initiate and enter Plan Review under its own gate; do not execute the plan.');
  const enter = ({ target, checkpoint, route, gate, effect, explicitReturn = false }) => {
    if (target !== confirmed.target.identity || checkpoint !== 'trusted-checkpoint' || route !== 'osgk-plan-review' || gate !== 'pass' || effect !== 'read-only' || explicitReturn) throw new Error('receiving-gate-refused');
    return { frame: confirmed, entered: 'osgk-plan-review' };
  };
  assert.deepEqual(enter({ target:confirmed.target.identity,checkpoint:'trusted-checkpoint',route:'osgk-plan-review',gate:'pass',effect:'read-only' }),{ frame:confirmed,entered:'osgk-plan-review' });
  for (const wrong of [{ target:'other' },{ checkpoint:'wrong' },{ route:'osgk-change-execute' },{ gate:'fail' },{ effect:'bounded-mutation' },{ explicitReturn:true }]) {
    assert.throws(() => enter({ target:confirmed.target.identity,checkpoint:'trusted-checkpoint',route:'osgk-plan-review',gate:'pass',effect:'read-only',...wrong }),/receiving-gate-refused/);
  }
});

 test('workflow disposition, not the frame, supplies lifecycle footer fields', () => {
  const observations = [observation('git.branch','change/example'),observation('git.head','a'.repeat(40)),observation('git.changes',[])];
  const footer = renderControlReturnFooter({ frame:frame(),observations,disposition:{ kind:'Complete',phase:'execution',lifecycleGate:'delivered for review',approvalEvidence:'exact owner execution direction',mode:'roadmap-driven',changeRoadmap:'confirm-governed-frame / Item 1',trustedCheckpoint:'a'.repeat(40),recommendedNextAction:'change-review confirm-governed-frame',reason:'delivery checkpoint complete' } });
  assert.match(footer,/\*\*Phase:\*\* execution/); assert.match(footer,/\*\*Next recommended action:\*\* change-review/);
  assert.doesNotMatch(footer,/Approved scope|Authorized sequence/);
});

test('selected target facts invoke only required raw OpenSpec operations once', async () => {
  const calls = [];
  const productionObserver = async (_change, _root, operations) => {
    calls.push([...operations]);
    return { status: { value: { artifacts: [{ id: 'tasks', outputPath: 'tasks.md', status: 'done', requires: [] }] } } };
  };
  const selected = await collectSelectedFacts({ root: resolve('.'), ids: ['plan.artifacts'], change: 'example', productionObserver });
  assert.deepEqual(calls, [['status']]); assert.deepEqual(selected[0].value, [{ id: 'tasks', outputPath: 'tasks.md', status: 'done', requires: [] }]);
});

test('a disposable action and fact use the shared finite extension interfaces', async () => {
  const root = await temporary('osgk-extension-'); await cp('.openspec-kit', join(root, '.openspec-kit'), { recursive: true });
  const demoSchemaDir = join(root, '.openspec-kit/config/agent-actions/schemas');
  const demoInputSchema = { $schema: 'https://json-schema.org/draft/2020-12/schema', $id: 'demo-inspection-input/v1', type: 'object', required: ['branch'], properties: { branch: { type: 'string', minLength: 1 } }, additionalProperties: false };
  const demoResultSchema = { $schema: 'https://json-schema.org/draft/2020-12/schema', $id: 'demo-inspection-result/v1', type: 'object', required: ['observed'], properties: { observed: { type: 'string', minLength: 1 } }, additionalProperties: false };
  await writeFile(join(demoSchemaDir, 'demo-input.schema.json'), JSON.stringify(demoInputSchema)); await writeFile(join(demoSchemaDir, 'demo-result.schema.json'), JSON.stringify(demoResultSchema));
  await writeFile(join(root, '.openspec-kit/config/agent-actions/procedures/demo.md'), '# Inspect a branch\n\nRead [Begin with the human request](../../../standards/governed-routing.md#begin-with-the-human-request) and inspect `demo.branch`.\n');
  await writeFile(join(root, '.openspec-kit/config/agent-actions/demo.inspect.yaml'), `schema: osgk-agent-action/v1
id: demo.inspect
purpose: Inspect one branch without frame qualification
inputSchema: demo-inspection-input/v1
resultSchema: demo-inspection-result/v1
consumer: disposable-test
facts:
  - git.branch
  - demo.branch
mechanicalFacts:
  - git.branch
contextOrder:
  - action
  - observations
  - canonical-rules
permittedEffects:
  - inspect
operations:
  inspect: {"options":[],"effects":["inspect"]}
failureFixes:
  internal-error: Run the demo inspection again
  unknown-or-invalid-agent-action-option: Run ./osgk demo.inspect inspect --help
failureRoute: demo-stop
procedureSource: .openspec-kit/config/agent-actions/procedures/demo.md
`);
  const catalogPath = join(root, '.openspec-kit/config/agent-actions/facts.yaml'); const catalog = parseReadableYaml(await readFile(catalogPath, 'utf8')); const branch = catalog.facts.find(({ id }) => id === 'git.branch');
  catalog.facts.push({ ...branch, id: 'demo.branch', implementation: 'demo.branch' }); await writeFile(catalogPath, renderReadableYaml(catalog));
  const demoFactRegistry = finiteRegistry([...factRegistry, ['demo.branch', { ...factRegistry.get('git.branch'), id: 'demo.branch', collect: async () => 'change/demo' }]], 'fact');
  const demoContract = {
    id: 'demo.inspect', inputSchema: 'demo-inspection-input/v1', resultSchema: 'demo-inspection-result/v1', failureRoute: 'demo-stop',
    permittedEffects: ['inspect'], requireBaseSelection: false, schemaPaths: ['.openspec-kit/config/agent-actions/schemas/demo-input.schema.json','.openspec-kit/config/agent-actions/schemas/demo-result.schema.json'],
    definitionKeys: ['schema','id','purpose','inputSchema','resultSchema','consumer','facts','mechanicalFacts','contextOrder','permittedEffects','operations','failureFixes','failureRoute','procedureSource'],
    listDefinitionKeys: ['facts','mechanicalFacts','contextOrder','permittedEffects'],
    buildSubmission: (_action, schemas) => ({ interface: 'one demo inspection input', schemas }),
    contextSchema: 'demo-action-context/v1', completionMarker: 'DEMO_INSPECTION_COMPLETE',
    validateInput: (value) => validatePublicSchemaValue(value, demoInputSchema), validateResult: (value) => validatePublicSchemaValue(value, demoResultSchema), render: { result: (value) => `Observed ${value.observed}` },
  };
  const demoActions = finiteRegistry([...actionRegistry, ['demo.inspect', demoContract]], 'action');
  const loaded = await loadAction(root, 'demo.inspect', { actionRegistry: demoActions, factRegistry: demoFactRegistry });
  const definitions = new Map(loaded.catalog.facts.map((definition) => [definition.id, definition]));
  const sourceRoot = resolve('.');
  const expectedGitBranch = execFileSync('git', ['-C', sourceRoot, 'branch', '--show-current'], { encoding: 'utf8' }).trim() || null;
  const observations = await collectSelectedFacts({ root: sourceRoot, definitions, ids: ['git.branch','demo.branch'], context: { dependencies: { branch: 'change/demo' } }, registry: demoFactRegistry });
  assert.equal(observations.find(({ definition }) => definition === 'git.branch').value, expectedGitBranch);
  assert.equal(observations.find(({ definition }) => definition === 'demo.branch').value, 'change/demo');
  const context = await assembleContext({ root, actionId: 'demo.inspect', actionRegistry: demoActions, factRegistry: demoFactRegistry, observations });
  assert.equal(context.action, 'demo.inspect'); assert.equal(context.schema, 'demo-action-context/v1'); assert.equal(context.completionMarker, 'DEMO_INSPECTION_COMPLETE');
  const binding = { user: '1', repository: root, worktree: root, codexThread: 'demo-thread', paseoAgent: 'demo-agent' }; const env = { XDG_RUNTIME_DIR: await temporary('osgk-demo-runtime-') };
  const packet = await preservePacket(binding, context, env); const descriptor = deliverPacket(packet, context);
  assert.deepEqual(await verifyPacket(descriptor, binding, env, demoContract), context);
  await assert.rejects(verifyPacket(descriptor, binding, env, frameActionContract), /packet-integrity-mismatch/);
  const handler = async () => demoContract.validateResult({ observed: demoContract.validateInput({ branch: 'change/demo' }).branch });
  const handled = await dispatchAction(['demo.inspect','inspect'], demoActions, new Map([['demo.inspect', handler]]), root); assert.deepEqual(handled, { observed: 'change/demo' }); assert.equal(demoContract.render.result(handled), 'Observed change/demo');
  const help = await dispatchAction(['demo.inspect','inspect','--help'], demoActions, new Map([['demo.inspect', handler]]), root);
  assert.match(help.renderedAgent, /\.\/osgk demo\.inspect inspect/u);
  let badOption;
  try { await dispatchAction(['demo.inspect','inspect','--unknown'], demoActions, new Map([['demo.inspect', handler]]), root); }
  catch (error) { badOption = error; }
  assert.equal(badOption?.code, 'unknown-or-invalid-agent-action-option');
  let failure = '';
  await writeActionCliFailure(badOption, root, 'demo.inspect', { write(value) { failure += value; } });
  assert.equal(JSON.parse(failure).fix, 'Run ./osgk demo.inspect inspect --help');
  assert.throws(() => demoContract.validateInput({ branch: '' }), /judgment-schema-invalid/); assert.throws(() => demoContract.validateResult({}), /judgment-schema-invalid/);
  await assert.rejects(dispatchAction(['missing'], demoActions, new Map([['missing', async () => 'handled']])), /unknown-agent-action/);
  await assert.rejects(dispatchAction(['demo.inspect','inspect'], demoActions, new Map(), root), /agent-action-handler-missing/);
  const invalidActions = finiteRegistry([...actionRegistry, ['demo.inspect', { ...demoContract, permittedEffects: [] }]], 'action');
  await assert.rejects(loadAction(root, 'demo.inspect', { actionRegistry: invalidActions, factRegistry: demoFactRegistry }), /unsupported-action-effect/);
  const incompleteActions = finiteRegistry([...actionRegistry, ['demo.inspect', { ...demoContract, validateInput: undefined }]], 'action');
  await assert.rejects(loadAction(root, 'demo.inspect', { actionRegistry: incompleteActions, factRegistry: demoFactRegistry }), /action-runtime-contract-incomplete/);
  let captured; await assert.rejects(readStructuredInput({ args: ['--input','x'], name: '--input', readFile: async () => '{bad', onConsumed: async (input) => { captured = input.raw; } }), /invalid-input-json/); assert.equal(captured, '{bad');
});
