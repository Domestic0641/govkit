import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, mkdirSync, chmodSync } from 'node:fs';
import { readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import test, { after } from 'node:test';
import { validateFrame, validateJudgment, validateRecord } from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import { loadAction } from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import { collectSelectedFacts, factRegistry } from '../.openspec-kit/lib/agent-action-runtime/facts.mjs';
import { retrieveSession, compareAndSwapSession } from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import { resolveRoute } from '../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import { renderControlReturnFooter } from '../.openspec-kit/lib/agent-action-runtime/render.mjs';

const source = resolve('.');
const fixture = mkdtempSync(join(tmpdir(), 'osgk-frame-v3-'));
const runtime = mkdtempSync(join(tmpdir(), 'osgk-frame-private-'));
cpSync(join(source, '.openspec-kit'), join(fixture, '.openspec-kit'), { recursive: true });
mkdirSync(join(fixture, '.agents', 'skills'), { recursive: true });
for (const route of ['osgk-roadmap-develop','osgk-change-initiate','osgk-plan-review','osgk-change-update','osgk-change-execute','osgk-change-review','osgk-change-complete','osgk-manage-documentation','osgk-improvement-capture']) cpSync(join(source, '.agents', 'skills', route), join(fixture, '.agents', 'skills', route), { recursive: true });
mkdirSync(join(fixture, 'openspec', 'changes', 'confirm-governed-frame'), { recursive: true });
execFileSync('git', ['init', '-b', 'change/confirm-governed-frame'], { cwd: fixture });
execFileSync('git', ['config', 'user.name', 'Test'], { cwd: fixture });
execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: fixture });
execFileSync('git', ['add', '.'], { cwd: fixture });
execFileSync('git', ['commit', '-m', 'Fixture'], { cwd: fixture });
after(async () => { await Promise.all([rm(fixture, { recursive: true, force: true }), rm(runtime, { recursive: true, force: true })]); });
const frame = (grant = 'Review only.', target = 'confirm-governed-frame') => ({ schema: 'osgk-governed-frame/v3', target: { identity: target }, authority: { grant, provenance: ['Current owner direction.'] } });
function client() {
  const id = randomUUID();
  const env = { ...process.env, CODEX_THREAD_ID: id, PASEO_AGENT_ID: id, XDG_RUNTIME_DIR: runtime };
  return { env, call(args, input) {
    const result = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', ...args, '--json'], { cwd: fixture, env, input, encoding: 'utf8' });
    return { status: result.status, value: JSON.parse(result.stdout || result.stderr), output: result.stdout || result.stderr };
  } };
}
function qualify(api, nextFrame = frame(), route = 'direct-work') {
  const packet = api.call(['requalify']);
  assert.equal(packet.status, 0);
  assert.equal(packet.value.stage, 2);
  const payload = { request: packet.value.delivery.request, outcome: 'qualified', frame: nextFrame, route };
  const accepted = api.call(['submit', '--judgment', '-'], JSON.stringify(payload));
  assert.equal(accepted.status, 0, accepted.output);
  return { packet: packet.value, payload, accepted: accepted.value };
}
function amend(api, expectedRevision, authority) { return api.call(['amend-authority','--amendment','-'], JSON.stringify({ expectedRevision, expectedContractRevision: 2, authority })); }
function asyncAmend(api, expectedRevision, authority) { return new Promise((done) => {
  const child=spawn(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame','amend-authority','--amendment','-','--json'],{cwd:fixture,env:api.env});
  let stdout='',stderr=''; child.stdout.on('data',(chunk)=>stdout+=chunk); child.stderr.on('data',(chunk)=>stderr+=chunk);
  child.on('close',(status)=>done({status,value:JSON.parse(stdout||stderr)}));
  child.stdin.end(JSON.stringify({expectedRevision,expectedContractRevision:2,authority}));
}); }

test('missing retrieval is read only and gives a candidate without creating state', async () => {
  const api = client();
  const before = await readFile(join(fixture, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'));
  const first = api.call(['retrieve']);
  assert.equal(first.status, 0);
  assert.equal(first.value.result, 'requalify');
  assert.equal(first.value.candidate, 'confirm-governed-frame');
  assert.equal(first.value.contractRevision, 2);
  assert.equal((await stat(join(runtime, `osgk-${process.getuid()}/sessions`)).catch(() => null)), null);
  assert.deepEqual(await readFile(join(fixture, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml')), before);
});

test('no-argument entry matches explicit retrieval', () => {
  const api = client();
  const implicit = api.call([]);
  const explicit = api.call(['retrieve']);
  assert.equal(implicit.status, 0);
  assert.equal(explicit.status, 0);
  assert.equal(implicit.value.result, explicit.value.result);
  assert.equal(implicit.value.candidate, explicit.value.candidate);
});

test('missing-state entry requires qualification before governed discussion', () => {
  const api = client();
  const missing = api.call(['retrieve']);
  assert.equal(missing.value.reason, 'missing');
  assert.match(missing.value.instruction, /baseline read-only.*requalifying/iu);
  assert.doesNotMatch(missing.value.instruction, /Frame: unconfirmed/u);
  assert.match(missing.value.instruction, /pure accepted operation/iu);
  assert.match(missing.value.instruction, /historical evidence/iu);
  const human = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', 'retrieve'], { cwd: fixture, env: api.env, encoding: 'utf8' });
  assert.equal(human.status, 0);
  assert.doesNotMatch(human.stdout, /Frame: unconfirmed/u);
  assert.match(human.stdout, /requalify/iu);
  const help = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', 'requalify', '--help'], { cwd: fixture, env: api.env, encoding: 'utf8' });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /\[--change <value>\] \[--reason <value>\]/u);
});

test('wrong-session public guidance retains the typed reason and bounded choices', async () => {
  const api = client(); const { accepted } = qualify(api);
  const stored = JSON.parse(await readFile(accepted.update.path, 'utf8'));
  stored.binding.codexThread = 'another-thread';
  await writeFile(accepted.update.path, `${JSON.stringify(stored)}\n`);
  const result = api.call(['retrieve']);
  assert.equal(result.status, 0);
  assert.equal(result.value.reason, 'wrong-session');
  assert.match(result.value.instruction, /Requalify for changed target, missing or incompatible state/iu);
  assert.doesNotMatch(result.value.instruction, /Frame: unconfirmed/u);
});

test('full qualification stores a small v3 record and healthy retrieval makes no write', async () => {
  const api = client(); const { accepted, payload } = qualify(api);
  const path = accepted.update.path; const bytes = await readFile(path);
  const stored = validateRecord(JSON.parse(bytes));
  assert.equal(stored.schema, 'osgk-governed-frame-record/v3');
  assert.equal(stored.contractRevision, 2);
  assert.equal('route' in stored, false);
  assert.equal('observations' in stored, false);
  assert.equal('qualificationDigest' in stored, false);
  const inherited = api.call(['retrieve']);
  assert.equal(inherited.status, 0);
  assert.equal(inherited.value.result, 'core-passed');
  assert.deepEqual(inherited.value.frame, payload.frame);
  assert.match(inherited.value.instruction, /newest authentic human request/u);
  assert.deepEqual(await readFile(path), bytes);
  const retry = api.call(['submit','--judgment','-'], JSON.stringify(payload));
  assert.equal(retry.status, 0);
  assert.equal(retry.value.historical, true);
  const changed = api.call(['submit','--judgment','-'], JSON.stringify({ ...payload, route: 'osgk-change-execute' }));
  assert.equal(changed.value.code, 'changed-confirmation-replay');
});

test('HEAD and task progress do not block inheritance; branch mismatch does', () => {
  const api = client(); qualify(api);
  execFileSync('git', ['commit', '--allow-empty', '-m', 'New HEAD'], { cwd: fixture });
  assert.equal(api.call(['retrieve']).value.result, 'core-passed');
  execFileSync('git', ['checkout', '-b', 'another-branch'], { cwd: fixture });
  const changed = api.call(['retrieve']).value;
  assert.equal(changed.result, 'requalify');
  assert.equal(changed.reason, 'core-context-mismatch');
  execFileSync('git', ['checkout', 'change/confirm-governed-frame'], { cwd: fixture });
});

test('same-target amendment replaces complete authority with exact revision and retry checks', async () => {
  const api = client(); const { accepted } = qualify(api);
  const authority = { grant: 'Read only, with a new limit.', provenance: ['Later owner direction.'] };
  const updated = amend(api, 1, authority);
  assert.equal(updated.status, 0, updated.output);
  assert.equal(updated.value.acceptedRevision, 2);
  assert.deepEqual(api.call(['retrieve']).value.frame.authority, authority);
  const exact = amend(api, 1, authority);
  assert.equal(exact.status, 0); assert.equal(exact.value.status, 'exact-retry');
  const changed = amend(api, 1, { ...authority, grant: 'Another grant.' });
  assert.equal(changed.status, 1); assert.equal(changed.value.code, 'stale-session-revision');
  const staleContract = api.call(['amend-authority','--amendment','-'], JSON.stringify({ expectedRevision: 2, expectedContractRevision: 1, authority }));
  assert.equal(staleContract.status, 1); assert.equal(staleContract.value.code, 'stale-contract-revision');
  const extra = api.call(['amend-authority','--amendment','-'], JSON.stringify({ expectedRevision: 2, expectedContractRevision: 2, authority, route: 'direct-work' }));
  assert.equal(extra.status, 1); assert.equal(extra.value.code, 'judgment-schema-invalid');
  const malformed = api.call(['amend-authority','--amendment','-'], '{bad');
  assert.equal(malformed.status, 1); assert.equal(malformed.value.code, 'invalid-amendment-json');
  const contenders=await Promise.all([
    asyncAmend(api,2,{grant:'Concurrent A.',provenance:['Fixture A.']}),
    asyncAmend(api,2,{grant:'Concurrent B.',provenance:['Fixture B.']}),
  ]);
  assert.deepEqual(contenders.map((result)=>result.status).sort(),[0,1]);
  assert.equal(JSON.parse(await readFile(accepted.update.path)).revision, 3);
});

test('material semantic requalification remains available after a core pass', async () => {
  const api = client(); qualify(api);
  assert.equal(api.call(['retrieve']).value.result, 'core-passed');
  const packet = api.call(['requalify','--reason','Owner direction contradicts prior authority.']);
  assert.equal(packet.status, 0); assert.equal(packet.value.stage, 2);
  const text = await readFile(packet.value.delivery.path, 'utf8');
  assert.match(text, /OSGK_CONFIRM_FRAME_PACKET_COMPLETE\s*$/u);
  const unresolved = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, outcome: 'unresolved', reason: 'Owner decision missing.' }));
  assert.equal(unresolved.status, 0);
  assert.equal(api.call(['retrieve']).value.acceptedRevision, 1);
});

test('candidate target, packet integrity, and transient route stay distinct', async () => {
  const api = client(); const packet = api.call(['requalify']);
  const wrong = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, outcome: 'qualified', frame: frame('Review only.','different-target'), route: 'direct-work' }));
  assert.equal(wrong.value.code, 'frame-target-conflicts-with-request');
  const accepted = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, outcome: 'qualified', frame: frame(), route: 'osgk-change-review' }));
  assert.equal(accepted.status, 0);
  assert.match(accepted.value.rendered, /osgk-change-review/u);
  const record = JSON.parse(await readFile(accepted.value.update.path));
  assert.equal('route' in record, false);
  const explicit = api.call(['requalify','--change','different-target']);
  assert.equal(explicit.status, 0);
  assert.match(explicit.value.candidate, /different-target/u);
  const tampered = explicit.value.delivery.path;
  await writeFile(tampered, `${await readFile(tampered, 'utf8')}tamper`);
  const refused = api.call(['submit','--judgment','-'], JSON.stringify({ request: explicit.value.delivery.request, outcome: 'qualified', frame: frame('Review only.','different-target'), route: 'direct-work' }));
  assert.equal(refused.status, 1); assert.ok(refused.value.code);
});

test('discussion can establish a frame without resolving or storing a route', async () => {
  const api = client();
  const packet = api.call(['requalify']);
  assert.equal(packet.status, 0);
  const accepted = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, outcome: 'qualified', frame: frame('Read-only inspection and discussion.') }));
  assert.equal(accepted.status, 0, accepted.output);
  assert.equal('route' in accepted.value, false);
  assert.match(accepted.value.rendered, /None; continue the authorized discussion/u);
  const stored = JSON.parse(await readFile(accepted.value.update.path));
  assert.equal('route' in stored, false);
});

test('fresh submission and amendment print the accepted concise frame', () => {
  const api = client();
  const packet = api.call(['requalify']);
  const submit = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', 'submit', '--judgment', '-'], { cwd: fixture, env: api.env, input: JSON.stringify({ request: packet.value.delivery.request, outcome: 'qualified', frame: frame('Read-only discussion.') }), encoding: 'utf8' });
  assert.equal(submit.status, 0, submit.stderr);
  assert.match(submit.stdout, /\*\*Target:\*\* confirm-governed-frame/u);
  assert.match(submit.stdout, /\*\*Authority:\*\* Read-only discussion\./u);
  assert.match(submit.stdout, /\*\*Next:\*\* None;/u);
  assert.doesNotMatch(submit.stdout, /Accepted revision|Observed workspace/u);
  const structured = api.call([]);
  assert.equal(structured.status, 0);
  assert.equal(structured.value.acceptedRevision, 1);
  assert.equal(structured.value.contractRevision, 2);
  assert.match(structured.value.instruction, /\.\/osgk governance\.confirm-frame --json/u);
  assert.match(structured.value.instruction, /amend-authority --amendment -/u);
  assert.match(structured.value.instruction, /snapshot.*writes .*\.osgk\/governed-frame\.yaml/u);
  const snapshotHelp = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', 'snapshot', '--help'], { cwd: fixture, env: api.env, encoding: 'utf8' });
  assert.equal(snapshotHelp.status, 0);
  assert.match(snapshotHelp.stdout, /Writes \.osgk\/governed-frame\.yaml for an authorized workflow checkpoint/u);
  assert.match(snapshotHelp.stdout, /--json to look up amendment revisions/u);
  const amended = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'), 'governance.confirm-frame', 'amend-authority', '--amendment', '-'], { cwd: fixture, env: api.env, input: JSON.stringify({ expectedRevision: structured.value.acceptedRevision, expectedContractRevision: structured.value.contractRevision, authority: { grant: 'Still read only.', provenance: ['Later owner direction.'] } }), encoding: 'utf8' });
  assert.equal(amended.status, 0, amended.stderr);
  assert.match(amended.stdout, /\*\*Authority:\*\* Still read only\./u);
  assert.doesNotMatch(amended.stdout, /Accepted revision|Observed workspace/u);
});

test('an invalid real route is rejected before the frame is stored', () => {
  const api = client();
  const packet = api.call(['requalify']);
  const attempt = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, outcome: 'qualified', frame: frame(), route: 'not-a-route' }));
  assert.equal(attempt.status, 1);
  assert.equal(attempt.value.code, 'route-unsupported');
  assert.equal(api.call(['retrieve']).value.result, 'requalify');
});

test('qualification and submission do not invoke OpenSpec suppliers', async () => {
  const api = client();
  const bin = join(runtime, 'fake-bin'); mkdirSync(bin, { recursive: true });
  const marker = join(runtime, 'openspec-called');
  const fake = join(bin, 'openspec');
  await writeFile(fake, `#!/bin/sh\nprintf called > '${marker}'\nexit 77\n`);
  chmodSync(fake, 0o755);
  api.env.PATH = `${bin}:${api.env.PATH}`;
  qualify(api, frame('Read-only inspection and discussion.'), undefined);
  assert.equal(await stat(marker).catch(() => null), null);
});

test('a changed checkpoint invalidates an issued qualification request', () => {
  const api = client();
  const packet = api.call(['requalify']);
  assert.equal(packet.status, 0);
  execFileSync('git', ['commit', '--allow-empty', '-m', 'Changed checkpoint'], { cwd: fixture });
  const attempted = api.call(['submit','--judgment','-'], JSON.stringify({ request: packet.value.delivery.request, outcome: 'qualified', frame: frame() }));
  assert.equal(attempted.status, 1);
  assert.equal(attempted.value.code, 'confirmation-context-changed');
  assert.equal(api.call(['retrieve']).value.result, 'requalify');
});

test('pure control-return rendering uses supplied branch and the common frame text', () => {
  const disposition = { kind: 'Complete', phase: 'None', lifecycleGate: 'Discussion complete', approvalEvidence: 'Current owner request', mode: 'change-driven', changeRoadmap: 'confirm-governed-frame', branch: 'change/confirm-governed-frame', trustedCheckpoint: '7c7c1240', recommendedNextAction: 'None', reason: 'Question answered.' };
  const output = renderControlReturnFooter({ frame: frame('Read-only inspection and discussion.'), disposition });
  assert.match(output, /\*\*Authority:\*\* Read-only inspection and discussion\./u);
  assert.match(output, /\*\*Branch:\*\* change\/confirm-governed-frame/u);
  assert.match(output, /\*\*Mode:\*\* change-driven/u);
});

test('snapshot remains the v1 envelope with the exact v3 frame', async () => {
  const api = client(); const missing = api.call(['snapshot']); assert.equal(missing.value.code, 'accepted-frame-unavailable');
  const { accepted } = qualify(api);
  const snapshot = api.call(['snapshot']); assert.equal(snapshot.status, 0);
  const bytes = await readFile(snapshot.value.path);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), snapshot.value.sha256);
  assert.deepEqual(parseReadableYaml(bytes.toString('utf8')), { schema: 'osgk-governed-frame-snapshot/v1', frame: frame() });
  assert.equal(snapshot.value.acceptedRevision, accepted.acceptedRevision);
});

test('an older private contract cannot authorize retrieval or snapshot projection', async () => {
  const api = client(); const { accepted } = qualify(api);
  const stored = JSON.parse(await readFile(accepted.update.path, 'utf8'));
  stored.contractRevision = 1;
  stored.lastMutation.contractRevision = 1;
  await writeFile(accepted.update.path, `${JSON.stringify(stored)}\n`);
  const candidate = api.call(['retrieve']);
  assert.equal(candidate.value.result, 'requalify');
  assert.equal(candidate.value.reason, 'contract-revision-mismatch');
  const snapshot = api.call(['snapshot']);
  assert.equal(snapshot.status, 1);
  assert.equal(snapshot.value.code, 'accepted-frame-unavailable');
});

test('old decide operation gives migration guidance and unsupported binding fails safely', () => {
  const api = client(); const obsolete = api.call(['decide','--decision','-'], '{}');
  assert.equal(obsolete.value.code, 'obsolete-confirm-frame-operation');
  assert.match(obsolete.value.fix, /amend-authority/u);
  const env = { ...api.env }; delete env.PASEO_AGENT_ID; delete env.PASEO_AGENT;
  const command = spawnSync(process.execPath, [join(fixture, '.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame','retrieve','--json'], { cwd: fixture, env, encoding: 'utf8' });
  assert.equal(command.status, 1);
  assert.equal(JSON.parse(command.stderr).code, 'unsupported-session-binding');
});

test('frame, judgment, action, catalog, and route contracts remain finite', async () => {
  assert.deepEqual(validateFrame(frame()), frame());
  assert.throws(() => validateFrame({ ...frame(), status: 'active' }), /frame-invalid/u);
  assert.deepEqual(validateJudgment({ request: 'a'.repeat(64), outcome: 'operate' }).outcome, 'operate');
  const loaded = await loadAction(source);
  assert.equal(loaded.action.contractRevision, 2);
  assert.equal(loaded.action.operations.retrieve.facts.length, 5);
  assert.equal(loaded.catalog.facts.length, 14);
  assert.equal(loaded.stages.stage2.facts.includes('checkpoint.frame'), true);
  assert.ok((await resolveRoute(source,'osgk-change-execute')).instruction);
  await assert.rejects(resolveRoute(source,'unknown-route'));
  assert.equal(factRegistry.size, 14);
  const ids = ['repository.identity','worktree.identity','git.branch','runtime.codex-paseo','session.binding'];
  const selected = await collectSelectedFacts({ root: fixture, ids, env: { CODEX_THREAD_ID: 'x', PASEO_AGENT_ID: 'y' } });
  assert.deepEqual(selected.map((item) => item.definition), ids);
});
