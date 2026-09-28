import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, mkdirSync } from 'node:fs';
import { readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import test, { after } from 'node:test';
import { validateFrame, validateJudgment, validateRecord } from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import { loadAction } from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import { retrieveSession } from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import { renderControlReturnFooter } from '../.openspec-kit/lib/agent-action-runtime/render.mjs';

const source = resolve('.');
const fixture = mkdtempSync(join(tmpdir(), 'osgk-frame-v4-'));
const runtime = mkdtempSync(join(tmpdir(), 'osgk-frame-private-'));
cpSync(join(source, '.openspec-kit'), join(fixture, '.openspec-kit'), { recursive: true });
mkdirSync(join(fixture, '.agents', 'skills'), { recursive: true });
for (const route of ['osgk-change-execute','osgk-change-review']) cpSync(join(source, '.agents', 'skills', route), join(fixture, '.agents', 'skills', route), { recursive: true });
mkdirSync(join(fixture, 'openspec', 'changes', 'confirm-governed-frame'), { recursive: true });
execFileSync('git', ['init', '-b', 'change/confirm-governed-frame'], { cwd: fixture });
execFileSync('git', ['config', 'user.name', 'Test'], { cwd: fixture });
execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: fixture });
execFileSync('git', ['add', '.'], { cwd: fixture });
execFileSync('git', ['commit', '-m', 'Fixture'], { cwd: fixture });
after(async () => { await Promise.all([rm(fixture, { recursive: true, force: true }), rm(runtime, { recursive: true, force: true })]); });
const frame = (authorizedEntry = 'osgk-change-review', target = 'confirm-governed-frame') => ({ schema: 'osgk-governed-frame/v4', target: { identity: target }, authority: { authorizedEntry, provenance: ['Owner.'] } });
const semantic = (next = frame()) => ({ outcome: 'qualified', target: next.target, authority: next.authority });
function client() {
  const id = randomUUID();
  const env = { ...process.env, CODEX_THREAD_ID: id, PASEO_AGENT_ID: id, XDG_RUNTIME_DIR: runtime };
  return { env, call(args, input) {
    const result = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', ...args, '--json'], { cwd: fixture, env, input, encoding: 'utf8' });
    return { status: result.status, value: JSON.parse(result.stdout || result.stderr), output: result.stdout || result.stderr };
  } };
}
function concurrentCall(api, args, input) {
  return new Promise((resolveResult) => {
    const child = spawn(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', ...args, '--json'], { cwd: fixture, env: api.env });
    let stdout = ''; let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('close', (status) => resolveResult({ status, value: JSON.parse(stdout || stderr) }));
    child.stdin.end(input);
  });
}
function qualify(api, next = frame()) {
  const packet = api.call(['requalify','--change','confirm-governed-frame']); assert.equal(packet.status, 0, packet.output);
  const accepted = api.call(['submit', '--judgment', '-'], JSON.stringify(semantic(next)));
  assert.equal(accepted.status, 0, accepted.output);
  return { packet: packet.value, accepted: accepted.value };
}
async function stored(api) {
  const binding = { user: String(process.getuid()), repository: fixture, worktree: fixture, codexThread: api.env.CODEX_THREAD_ID, paseoAgent: api.env.PASEO_AGENT_ID };
  return retrieveSession(binding, api.env);
}

test('D1 entry is read only, compact, and bound to core facts', async () => {
  const api = client(); const first = api.call([]);
  assert.equal(first.status, 0); assert.equal(first.value.result, 'requalify');
  assert.equal(first.value.candidate, 'confirm-governed-frame');
  assert.equal(api.call(['retrieve','--change','confirm-governed-frame']).value.code, 'unknown-or-invalid-agent-action-option');
  const noHint = api.call(['requalify']);
  assert.equal(noHint.value.code, 'target-hint-required');
  assert.match(noHint.value.fix, /requalify --change 'confirm-governed-frame'/u);
  assert.equal(await stat(join(runtime, `osgk-${process.getuid()}/sessions`)).catch(() => null), null);
  qualify(api);
  const before = (await stored(api)).record;
  const retrieved = api.call([]); assert.equal(retrieved.value.result, 'candidate');
  assert.equal(retrieved.value.generation, 1); assert.equal(retrieved.value.instruction, undefined);
  assert.deepEqual((await stored(api)).record, before);
  assert.equal(execFileSync('git', ['status', '--porcelain=v1'], { cwd: fixture, encoding: 'utf8' }), '');
  execFileSync('git', ['checkout', '-b', 'other-branch'], { cwd: fixture });
  assert.equal(api.call([]).value.reason, 'core-context-mismatch');
  execFileSync('git', ['checkout', 'change/confirm-governed-frame'], { cwd: fixture });
});

test('D2 semantic qualification writes one current packet, then consumes it', async () => {
  const api = client(); const packet = api.call(['requalify','--change','confirm-governed-frame']);
  assert.equal(packet.status, 0); assert.equal((await stored(api)).record.currentPacket.identity, packet.value.delivery.request);
  const oldShape = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, ...semantic() }));
  assert.equal(oldShape.status, 1); assert.equal(oldShape.value.code, 'judgment-schema-invalid');
  assert.ok((await stored(api)).record.currentPacket);
  const accepted = api.call(['submit','--judgment','-'], JSON.stringify(semantic()));
  assert.equal(accepted.status, 0, accepted.output); assert.equal(accepted.value.frame.schema, 'osgk-governed-frame/v4');
  const record = validateRecord((await stored(api)).record);
  assert.equal(record.schema, 'osgk-governed-frame-record/v5'); assert.equal(record.generation, 1);
  assert.equal(record.currentPacket, null); assert.equal('lastMutation' in record, false);
  const replay = api.call(['submit','--judgment','-'], JSON.stringify(semantic()));
  assert.equal(replay.status, 1); assert.equal(replay.value.code, 'current-qualification-unavailable');
});

test('D3 replacing A with B refuses A meaning and accepts B', async () => {
  const api = client(); const a = api.call(['requalify','--change','target-a']);
  const b = api.call(['requalify','--change','target-b']);
  assert.notEqual(a.value.delivery.request, b.value.delivery.request);
  const wrong = api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame('osgk-change-review','target-a'))));
  assert.equal(wrong.status, 1); assert.equal(wrong.value.code, 'frame-target-conflicts-with-request');
  assert.match(wrong.value.fix, /requalify --change 'target-a'/u);
  const accepted = api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame('osgk-change-review','target-b'))));
  assert.equal(accepted.status, 0, accepted.output); assert.equal(accepted.value.frame.target.identity, 'target-b');
});

test('S4 returning to a target requires a fresh semantic entry decision', () => {
  const api = client();
  const first = api.call(['requalify','--change','target-a']); assert.equal(first.status, 0);
  assert.equal(api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame('osgk-change-review','target-a')))).status, 0);
  const away = api.call(['requalify','--change','target-b']); assert.equal(away.status, 0);
  assert.equal(api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame(null,'target-b')))).status, 0);
  const back = api.call(['requalify','--change','target-a']); assert.equal(back.status, 0);
  const unresolved = api.call(['submit','--judgment','-'], JSON.stringify({ outcome: 'unresolved', reason: 'Earlier entry was revoked.' }));
  assert.equal(unresolved.status, 0);
  assert.equal(api.call([]).value.frame.target.identity, 'target-b');
  assert.equal(api.call([]).value.frame.authority.authorizedEntry, null);
  assert.equal(api.call(['requalify','--change','target-a']).status, 0);
  const noRevival = api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame(null,'target-a'))));
  assert.equal(noRevival.status, 0);
  assert.equal(noRevival.value.frame.authority.authorizedEntry, null);
});

test('D4 malformed JSON retains current packet; changed checkpoint and tamper refuse submission', async () => {
  const api = client(); const packet = api.call(['requalify','--change','confirm-governed-frame']);
  assert.equal(api.call(['submit','--judgment','-'], '{bad').value.code, 'invalid-judgment-json');
  assert.ok((await stored(api)).record.currentPacket);
  const path = packet.value.delivery.path; await writeFile(path, `${await readFile(path,'utf8')}tamper`);
  const tampered = api.call(['submit','--judgment','-'], JSON.stringify(semantic()));
  assert.equal(tampered.status, 1); assert.equal(tampered.value.code, 'request-integrity-mismatch');
  const fresh = api.call(['requalify','--change','confirm-governed-frame']); assert.equal(fresh.status, 0);
  execFileSync('git', ['commit','--allow-empty','-m','New checkpoint'], { cwd: fixture });
  assert.equal(api.call(['submit','--judgment','-'], JSON.stringify(semantic())).value.code, 'confirmation-context-changed');
});

test('D5 guarded authority amendment rejects stale generation and mechanical payloads', () => {
  const api = client(); qualify(api);
  const authority = { authorizedEntry: 'osgk-change-execute', provenance: ['Later owner direction.'] };
  const amended = api.call(['amend-authority','--if-generation','1','--amendment','-'], JSON.stringify(authority));
  assert.equal(amended.status, 0, amended.output);
  assert.deepEqual(amended.value.frame.authority, authority);
  assert.equal(api.call([]).value.generation, 2);
  const stale = api.call(['amend-authority','--if-generation','1','--amendment','-'], JSON.stringify(authority));
  assert.equal(stale.value.code, 'stale-frame-generation');
  const mechanical = api.call(['amend-authority','--if-generation','2','--amendment','-'], JSON.stringify({ ...authority, expectedRevision: 2 }));
  assert.equal(mechanical.value.code, 'judgment-schema-invalid');
});

test('session lock admits at most one concurrent amendment at one generation', async () => {
  const api = client(); qualify(api);
  const results = await Promise.all([
    concurrentCall(api, ['amend-authority','--if-generation','1','--amendment','-'], JSON.stringify({ authorizedEntry: 'osgk-change-execute', provenance: ['Owner A.'] })),
    concurrentCall(api, ['amend-authority','--if-generation','1','--amendment','-'], JSON.stringify({ authorizedEntry: null, provenance: ['Owner B.'] })),
  ]);
  assert.deepEqual(results.map(({ status }) => status).sort(), [0, 1]);
  assert.equal((await stored(api)).record.generation, 2);
});

test('D6 ambiguous success is recovered by ordinary entry only', () => {
  const api = client(); qualify(api);
  const authority = { authorizedEntry: null, provenance: ['Owner.'] };
  assert.equal(api.call(['amend-authority','--if-generation','1','--amendment','-'], JSON.stringify(authority)).status, 0);
  const entry = api.call([]); assert.equal(entry.value.generation, 2); assert.deepEqual(entry.value.frame.authority, authority);
  assert.equal(api.call(['recover','--revision','2']).value.code, 'unsupported-agent-action-operation');
});

test('D7 operate and unresolved consume current packet without changing frame', async () => {
  const api = client(); qualify(api); const before = api.call([]).value.frame;
  api.call(['requalify','--change','confirm-governed-frame']); const operate = api.call(['submit','--judgment','-'], JSON.stringify({ outcome: 'operate' }));
  assert.equal(operate.status, 0); assert.deepEqual(api.call([]).value.frame, before);
  assert.equal((await stored(api)).record.currentPacket, null);
  api.call(['requalify','--change','confirm-governed-frame']); const unresolved = api.call(['submit','--judgment','-'], JSON.stringify({ outcome: 'unresolved', reason: 'Target unclear.' }));
  assert.equal(unresolved.status, 0); assert.deepEqual(api.call([]).value.frame, before);
});

test('S1 and S11 current frame shows authorized workflow without confirmation Next', () => {
  const api = client(); const { accepted } = qualify(api, frame(null));
  assert.equal(accepted.route, undefined); assert.match(accepted.rendered, /\*\*Target:\*\* confirm-governed-frame/u);
  assert.match(accepted.rendered, /\*\*Authorized workflow:\*\* None/u);
  assert.doesNotMatch(accepted.rendered, /\*\*Next:/u);
  assert.deepEqual(accepted.frame, api.call([]).value.frame);
  const packet = api.call(['requalify','--change','confirm-governed-frame']); assert.equal(packet.status, 0);
  const routed = api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame('osgk-change-review'))));
  assert.equal(routed.status, 0); assert.match(routed.value.rendered, /osgk-change-review/u);
  assert.equal(routed.value.route, undefined);
  assert.equal(api.call(['requalify','--change','confirm-governed-frame']).status, 0);
  const direct = api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame('direct-work'))));
  assert.equal(direct.status, 0); assert.equal(direct.value.frame.authority.authorizedEntry, 'direct-work');
  const oldRoute = api.call(['requalify','--change','confirm-governed-frame']); assert.equal(oldRoute.status, 0);
  assert.equal(api.call(['submit','--judgment','-'], JSON.stringify({ ...semantic(), route: 'osgk-change-review' })).value.code, 'judgment-schema-invalid');
  assert.equal(api.call(['submit','--judgment','-'], JSON.stringify(semantic(frame('unknown-workflow')))).value.code, 'route-unsupported');
});

test('D9 old private record is unusable; snapshot returns path and hash only', async () => {
  const historical = execFileSync('git', ['show', 'HEAD:.osgk/governed-frame.yaml'], { cwd: source });
  const api = client(); qualify(api); const state = await stored(api); const path = state.path;
  const snapshot = api.call(['snapshot']); assert.equal(snapshot.status, 0);
  assert.deepEqual(Object.keys(snapshot.value).sort(), ['path','schema','sha256']);
  const bytes = await readFile(snapshot.value.path); assert.equal(createHash('sha256').update(bytes).digest('hex'), snapshot.value.sha256);
  assert.deepEqual(parseReadableYaml(bytes.toString()), { schema: 'osgk-governed-frame-snapshot/v2', frame: frame() });
  execFileSync('git', ['add', '.osgk/governed-frame.yaml'], { cwd: fixture });
  execFileSync('git', ['commit', '-m', 'Current snapshot'], { cwd: fixture });
  assert.deepEqual(execFileSync('git', ['show', 'HEAD:.osgk/governed-frame.yaml'], { cwd: fixture }), bytes);
  assert.deepEqual(execFileSync('git', ['show', 'HEAD:.osgk/governed-frame.yaml'], { cwd: source }), historical);
  const grantRecord = { ...state.record, frame: { ...state.record.frame, authority: { grant: 'Old grant.', provenance: ['Old owner.'] } } };
  await writeFile(path, `${JSON.stringify(grantRecord)}\n`);
  assert.equal(api.call([]).value.reason, 'unusable');
  const old = { ...state.record, schema: 'osgk-governed-frame-record/v3' };
  await writeFile(path, `${JSON.stringify(old)}\n`);
  assert.equal(api.call([]).value.reason, 'unusable');
  assert.equal(api.call(['snapshot']).value.code, 'accepted-frame-unavailable');
  assert.equal(api.call(['amend-authority','--if-generation','1','--amendment','-'], JSON.stringify(frame().authority)).value.code, 'authority-amendment-requires-requalification');
});

test('D10 frame and footer distinguish continuing authority from current Next', () => {
  const api = client(); qualify(api, frame('osgk-change-execute'));
  const before = api.call([]); assert.equal(before.value.frame.authority.authorizedEntry, 'osgk-change-execute');
  const disposition = { kind: 'Complete', phase: 'None', lifecycleGate: 'Discussion complete', approvalEvidence: 'Owner request', mode: 'change-driven', changeRoadmap: 'confirm-governed-frame', branch: 'change/confirm-governed-frame', trustedCheckpoint: 'fixture', recommendedNextAction: 'Answer the question', reason: 'Question answered.' };
  assert.match(renderControlReturnFooter({ frame: before.value.frame, disposition }), /\*\*Next recommended action:\*\* Answer the question/u);
  assert.equal(api.call([]).value.generation, before.value.generation);
});

test('public contracts and source references are valid', async () => {
  assert.deepEqual(validateFrame(frame()), frame());
  assert.deepEqual(validateJudgment({ outcome: 'operate' }), { outcome: 'operate' });
  assert.throws(() => validateJudgment({ outcome: 'operate', request: 'a'.repeat(64) }), /judgment-schema-invalid/u);
  const loaded = await loadAction(source); assert.equal(loaded.action.operations.retrieve.facts.length, 5);
  const api = client(); const help = spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame','snapshot','--help'],{cwd:fixture,env:api.env,encoding:'utf8'});
  assert.match(help.stdout,/only for an authorized workflow checkpoint/u);
});
