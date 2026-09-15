import assert from 'node:assert/strict';
import { chmod, cp, lstat, mkdtemp, mkdir, readFile, readlink, readdir, rm, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import test, { after } from 'node:test';
import { loadAction, parseActionYaml, assembleContext } from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import { validateFrame, validateJudgment, validatePublicSchemaValue, validateRecord, validateResult } from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import { bindingKey, compareAndSwapSession, inspectSessionRecord, retrieveSession, runtimeRoot, sessionPath } from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import { renderConfirmationHeader, renderControlReturnFooter, renderUnresolvedHeader } from '../.openspec-kit/lib/agent-action-runtime/render.mjs';
import { validateSnapshot, writeSnapshot } from '../.openspec-kit/lib/agent-action-runtime/snapshot.mjs';
import { collectRegisteredFacts, collectSelectedFacts, factExecutionTrace, factRegistry, factValueIsFresh, observeFrameFacts, observeTargetFacts, validateFactDefinition, validateFactValue } from '../.openspec-kit/lib/agent-action-runtime/facts.mjs';
import { run as runConfirmFrame } from '../.openspec-kit/bin/governance-confirm-frame.mjs';
import { auditEvent, deliverPacket, preservePacket, verifyPacket } from '../.openspec-kit/lib/agent-action-runtime/packet.mjs';
import { loadGovernanceSafety } from '../.openspec-kit/lib/agent-action-runtime/config.mjs';
import { parseReadableYaml, renderReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import { atomicPrivateWrite, privateDirectory, privateFile } from '../.openspec-kit/lib/agent-action-runtime/safe-files.mjs';
import { actionRegistry, dispatchAction, finiteRegistry, frameActionContract, readStructuredInput } from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import { verifyCommittedGovernedRecord, writeGovernedRecord } from '../.openspec-kit/lib/agent-action-runtime/records.mjs';

const require = createRequire(import.meta.url);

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
const result = (outcome = 'requalified') => ({ schema: 'osgk-frame-confirmation-result/v1', outcome, source: 'agent', sourceRevision: 0, contextDigest: 'b'.repeat(64), resultingFrame: frame(), contradictions: [] });
const observation = (definition, value) => ({ schema: 'osgk-observation/v1', definition, value, supplier: 'test', source: 'fixture', freshness: 'invocation', failure: 'unknown', applicability: 'always', observedAt: '2026-09-13T00:00:00.000Z', dependencies: {}, limitation: 'fixture only' });
const observations = [observation('git.branch', 'change/example'), observation('git.head', 'a'.repeat(40)), observation('git.changes', [])];
async function deliveredContext(retrieval) { const text = await readFile(retrieval.delivery.path, 'utf8'); return JSON.parse(text.slice(0, text.lastIndexOf('\nOSGK_CONFIRM_FRAME_PACKET_COMPLETE'))); }
function sectionDecisions(next, prior = false) { return ['target','currentAction','authority','relationships','validity'].map((section) => prior ? { section, decision: 'retain', rationale: `${section} remains applicable to the current input.` } : { section, decision: 'replace', value: next[section] }); }
function packetDescriptor(retrieval) { const { action, packet, path, bytes, sha256, manifest, expectedMarker } = retrieval.delivery; return { action, packet, path, bytes, sha256, manifest, expectedMarker }; }
const status = { outstandingDecisions: [], blockers: [], recommendedNextAction: 'change-review', controlReturnReason: 'delivery complete' };
const compatibility = () => ({ lifecycleGate: 'active execution', phase: 'execution', mode: 'roadmap-driven', approvedScope: '.openspec-kit/', trustedCheckpoint: 'a'.repeat(40), authorizedSequence: frame().authority.sequence });

test('all versioned public schemas are valid JSON with distinct identities', async () => {
  const names = ['authority','relationship','validity','compatibility','observation','session-status','governed-frame','confirmation-result','judgment','record'];
  const ids = [];
  for (const name of names) ids.push(JSON.parse(await readFile(`.openspec-kit/config/agent-actions/schemas/${name}.schema.json`, 'utf8')).$id);
  assert.equal(new Set(ids).size, names.length);
});

test('readable YAML preserves supported scalar and collection meaning', () => {
  const value = { emptyArray: [], emptyObject: {}, nothing: null, colon: 'a: b', escape: 'line\nnext', unicode: '雪', colonList: ['owner direction: execute'], nested: { values: [null, {}, [], 'x:y'] } };
  assert.deepEqual(parseReadableYaml(renderReadableYaml(value)), value);
  assert.throws(() => parseReadableYaml('unsafe: !include file\n'), /unsupported-yaml-syntax/);
  assert.deepEqual(parseReadableYaml('enabled: true # temporary inspection\r\nlabel: "keep # value" # note\r\n'), { enabled: true, label: 'keep # value' });
});

test('governance safety defaults closed and current owner direction takes precedence', async () => {
  const root = await temporary('osgk-safety-');
  assert.deepEqual((await loadGovernanceSafety(root)).mode, 'full-governance');
  await import('node:fs/promises').then(({ mkdir, writeFile }) => mkdir(join(root, '.osgk')).then(() => writeFile(join(root, '.osgk/config.yaml'), 'governanceSafety: broken\n')));
  assert.equal((await loadGovernanceSafety(root)).mode, 'full-governance');
  assert.deepEqual(await loadGovernanceSafety(root, 'confirmed-frame'), { mode: 'confirmed-frame', source: 'current-owner-direction', diagnostic: null });
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8'); const kernel = await readFile('.openspec-kit/templates/agents-block.md', 'utf8');
  for (const text of [governance, kernel]) { assert.match(text, /full-governance/); assert.match(text, /malformed/); assert.match(text, /owner.*precedence/s); assert.match(text, /across turns and handoffs/); assert.match(text, /approve (?:their|itself)/); assert.match(text, /explicit scoped owner decision/); }
});

test('Git porcelain observations preserve both status columns', async () => {
  const root = await temporary('osgk-porcelain-'); execFileSync('git', ['init','-b','main'], { cwd: root }); execFileSync('git', ['config','user.name','Test'], { cwd: root }); execFileSync('git', ['config','user.email','test@example.com'], { cwd: root });
  await writeFile(join(root, 'tracked'), 'one\n'); execFileSync('git', ['add','tracked'], { cwd: root }); execFileSync('git', ['commit','-m','base'], { cwd: root }); await writeFile(join(root, 'tracked'), 'two\n');
  await mkdir(join(root, '.openspec-kit/config/agent-actions'), { recursive: true }); await writeFile(join(root, '.openspec-kit/config/agent-actions/facts.yaml'), await readFile('.openspec-kit/config/agent-actions/facts.yaml'));
  const changes = (await observeFrameFacts(root, { CODEX_THREAD_ID: 'thread', PASEO_AGENT_ID: 'agent' })).find(({ definition }) => definition === 'git.changes').value;
  assert.equal(changes[0], ' M tracked');
});

test('registered fact value contracts reject incompatible supplier output', () => {
  assert.equal(validateFactValue('git.head', 'a'.repeat(40)), 'a'.repeat(40));
  assert.throws(() => validateFactValue('git.head', 'HEAD'), /fact-value-invalid:git.head/);
  assert.throws(() => validateFactValue('git.changes', ['M']), /fact-value-invalid:git.changes/);
  assert.throws(() => validateFactValue('unknown.fact', null), /fact-value-invalid:unknown.fact/);
  assert.throws(() => validateFactValue('openspec.health', {}), /fact-value-invalid:openspec.health/);
  assert.throws(() => validateFactValue('runtime.codex-paseo', { status: 'supported' }), /fact-value-invalid:runtime.codex-paseo/);
  assert.throws(() => validateFactValue('session.binding', { repository: '/r', worktree: '/w', codexThread: 1, paseoAgent: null }), /fact-value-invalid:session.binding/);
  assert.throws(() => validateFactValue('plan.artifacts', [{ id: 'tasks', outputPath: 'tasks.md', status: 'done', requires: [1] }]), /fact-value-invalid:plan.artifacts/);
});

test('successful OpenSpec projections retain their declared useful structure', async () => {
  const success = (supplier, value) => ({ supplier, status: 0, value, raw: '' });
  const observations = await observeTargetFacts(resolve('.'), 'example', () => ({
    preflight: success('osgk-preflight', { ok: true, status: 'ready', executable: '/bin/openspec', version: '1.8.0', requiredVersion: '1.8.0', doctor: { healthy: true, status: [] }, schema: { name: 'spec-driven', source: 'package' } }),
    status: success('openspec-status', { changeName: 'example', changeRoot: '/example', schemaName: 'spec-driven', artifacts: [{ id: 'tasks', outputPath: 'tasks.md', status: 'done', requires: [] }] }),
    apply: success('openspec-apply-instructions', { changeName: 'example', schemaName: 'spec-driven', progress: { total: 1, complete: 1, remaining: 0 }, state: 'all_done' }),
  }));
  const value = (id) => observations.find(({ definition }) => definition === id).value;
  assert.deepEqual(value('openspec.runtime'), { executable: '/bin/openspec', version: '1.8.0', requiredVersion: '1.8.0', status: 'ready', compatible: true });
  assert.deepEqual(value('openspec.health'), { healthy: true, status: [] });
  assert.deepEqual(value('plan.progress'), { total: 1, complete: 1, remaining: 0, state: 'all_done' });
});

test('every fact declaration binds to its executable registry contract', async () => {
  const catalog = parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml', 'utf8'));
  for (const definition of catalog.facts) {
    const trace = factExecutionTrace(definition);
    assert.match(trace.collector, /^\.openspec-kit\/lib\/.*#/);
    for (const key of ['implementation','selector','projector','validator','provenance','failure','freshness','applicability']) assert.ok(trace[key]);
    for (const field of ['implementation','supplier','source','limitation','valueContract','freshness','failure','applicability']) {
      const changed = { ...definition, [field]: `invalid-${field}` };
      assert.throws(() => validateFactDefinition(changed), /fact-implementation-invalid/);
    }
    for (const [field, values] of Object.entries({ valueContract: catalog.facts.map(({ valueContract }) => valueContract), freshness: catalog.facts.map(({ freshness }) => freshness), failure: catalog.facts.map(({ failure }) => failure), applicability: catalog.facts.map(({ applicability }) => applicability) })) {
      const supportedWrong = values.find((value) => value !== definition[field]);
      if (supportedWrong) assert.throws(() => validateFactDefinition({ ...definition, [field]: supportedWrong }), /fact-implementation-invalid/);
    }
  }
  const root = await temporary('osgk-supplier-binding-'); await cp('.openspec-kit', join(root, '.openspec-kit'), { recursive: true });
  const catalogPath = join(root, '.openspec-kit/config/agent-actions/facts.yaml');
  await writeFile(catalogPath, (await readFile(catalogPath, 'utf8')).replace('.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts', '.openspec-kit/lib/agent-action-runtime/facts.mjs#wrongCollector'));
  await assert.rejects(loadAction(root), /unknown-fact-supplier/);
});

test('unsuccessful OpenSpec suppliers produce each fact declared typed failure', async () => {
  const failed = (supplier) => ({ supplier, status: 1, value: null, raw: `${supplier} unavailable` });
  const observations = await observeTargetFacts(resolve('.'), 'confirm-governed-frame', () => ({ preflight: failed('osgk-preflight'), status: failed('openspec-status'), apply: failed('openspec-apply-instructions') }));
  assert.equal(observations.length, 6);
  for (const observation of observations) { assert.equal(observation.value, null); assert.equal(observation.failureResult.kind, observation.failure); assert.ok(observation.failureResult.diagnostic.length); }
});

test('successful conflicting or malformed OpenSpec results use declared typed failures', async () => {
  const success = (supplier, value) => ({ supplier, status: 0, value, raw: JSON.stringify(value) });
  const observations = await observeTargetFacts(resolve('.'), 'change-a', () => ({
    preflight: success('osgk-preflight', { executable: 'openspec', version: '1.8.0', doctor: {}, schema: { name: 'schema-a', source: 'package' } }),
    status: success('openspec-status', { changeName: 'change-a', changeRoot: '/change-a', schemaName: 'schema-b', artifacts: [] }),
    apply: success('openspec-apply-instructions', { changeName: 'change-b', schemaName: 'schema-c', progress: {} }),
  }));
  for (const id of ['openspec.schema','change.identity']) {
    const observation = observations.find(({ definition }) => definition === id);
    assert.equal(observation.value, null); assert.equal(observation.failureResult.kind, 'conflict');
  }
  const progress = observations.find(({ definition }) => definition === 'plan.progress');
  assert.equal(progress.value, null); assert.equal(progress.failureResult.kind, 'unknown');
});

test('base supplier failures retain declared behavior and freshness governs reuse', async () => {
  await assert.rejects(
    observeFrameFacts(resolve('.'), process.env, { 'git.head': () => { throw Object.assign(new Error('unavailable'), { code: 'EIO' }); } }),
    (error) => error.code === 'fact-supplier-failed' && error.failureResult.kind === 'blocker',
  );
  assert.equal(factValueIsFresh('checkpoint.frame', { head: 'a' }, { head: 'a' }), true);
  assert.equal(factValueIsFresh('checkpoint.frame', { head: 'a' }, { head: 'b' }), false);
  assert.equal(factValueIsFresh('git.head', { head: 'a' }, { head: 'a' }), false);
  const current = await observeFrameFacts(resolve('.'));
  await assert.rejects(assembleContext({ root: resolve('.'), observations: current, priorRecord: { revision: 1, observations: current } }), /stale-fact-observation:git.branch/);
});

test('owner-readable action resolves exact full Governance context and explicit consumer facts', async () => {
  const loaded = await loadAction(resolve('.'));
  assert.equal(loaded.action.id, 'governance.confirm-frame');
  assert.deepEqual(loaded.catalog.baseSelection, loaded.action.facts);
  assert.deepEqual(loaded.canonicalRules.map(({ id }) => id), ['governance.frame-definition','governance.frame-and-route','governance.owner-overrides','governance.clear-communication']);
  assert.match(loaded.canonicalRules[0].text, /Understand the governed frame/);
  assert.match(loaded.canonicalRules[1].text, /### 6\. Determine what authority permits/);
  assert.match(loaded.canonicalRules[1].text, /### 9\. Continue or stop/);
  const requiredCoreUnits = Array.from({ length: 10 }, (_, index) => `### ${index + 1}.`);
  for (const unit of requiredCoreUnits) assert.equal(loaded.canonicalRules[1].text.split(unit).length - 1, 1);
  assert.match(loaded.canonicalRules[2].text, /Apply exact owner overrides/);
  assert.match(loaded.canonicalRules[3].text, /Clear communication/);
  assert.deepEqual(loaded.canonicalRules.map(({ applicability }) => applicability), ['always','always','owner-override-triggered','substantial-communication-triggered']);
  const context = await assembleContext({ root: resolve('.'), observations: await observeFrameFacts(resolve('.')), priorRecord: null });
  assert.equal(context.complete, true); assert.deepEqual(context.sections.find(({ id }) => id === 'canonical-rules').value, loaded.canonicalRules);
  const independentPacketOrder = ['procedure','action','prior-record','observations','canonical-rules','submission'];
  assert.deepEqual(loaded.action.contextOrder, independentPacketOrder); assert.deepEqual(context.order, independentPacketOrder);
  for (const duty of ['Retrieval has already occurred', 'recover the accepted revision', 'Render the returned header']) assert.ok(loaded.action.procedure.some((line) => line.includes(duty)), duty);
  assert.equal((await import('node:crypto')).createHash('sha256').update(loaded.canonicalRules[0].text).digest('hex'), loaded.canonicalRules[0].sha256);
});

test('canonical instruction inventory refuses missing and duplicate units', async () => {
  const missingRoot = await temporary('osgk-rule-missing-'); await cp('.openspec-kit', join(missingRoot, '.openspec-kit'), { recursive: true });
  const governancePath = join(missingRoot, '.openspec-kit/GOVERNANCE.md');
  await writeFile(governancePath, (await readFile(governancePath, 'utf8')).replace('### 6. Determine what authority permits', '### Six. Determine what authority permits'));
  await assert.rejects(loadAction(missingRoot), /canonical-rule-inventory-invalid/);
  const duplicateRoot = await temporary('osgk-rule-duplicate-'); await cp('.openspec-kit', join(duplicateRoot, '.openspec-kit'), { recursive: true });
  const actionPath = join(duplicateRoot, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml');
  await writeFile(actionPath, (await readFile(actionPath, 'utf8')).replace('  - governance.owner-overrides', '  - governance.frame-and-route\n  - governance.owner-overrides'));
  await assert.rejects(loadAction(duplicateRoot), /canonical-rule-inventory-invalid/);
  const applicabilityRoot = await temporary('osgk-rule-applicability-'); await cp('.openspec-kit', join(applicabilityRoot, '.openspec-kit'), { recursive: true });
  const rulesPath = join(applicabilityRoot, '.openspec-kit/config/agent-actions/rules.yaml');
  await writeFile(rulesPath, (await readFile(rulesPath, 'utf8')).replace('applicability: owner-override-triggered', 'applicability: unsupported-trigger'));
  await assert.rejects(loadAction(applicabilityRoot), /unsupported-rule-applicability/);
});

test('context identity changes when procedure or schema semantics change', async () => {
  const root = await temporary('osgk-contract-binding-');
  await cp('.openspec-kit', join(root, '.openspec-kit'), { recursive: true });
  const completeObservations = await observeFrameFacts(resolve('.'));
  const baseline = await assembleContext({ root, observations: completeObservations, priorRecord: null });
  const actionPath = join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml');
  await writeFile(actionPath, (await readFile(actionPath, 'utf8')).replace('Interpret the newest owner message', 'Interpret the current owner message'));
  const changedAction = await assembleContext({ root, observations: completeObservations, priorRecord: null });
  assert.notEqual(changedAction.contextDigest, baseline.contextDigest);
  await writeFile(actionPath, await readFile('.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'));
  const schemaPath = join(root, '.openspec-kit/config/agent-actions/schemas/judgment.schema.json');
  const schema = JSON.parse(await readFile(schemaPath, 'utf8')); schema.description = 'semantic revision'; await writeFile(schemaPath, JSON.stringify(schema));
  const changedSchema = await assembleContext({ root, observations: completeObservations, priorRecord: null });
  assert.notEqual(changedSchema.contextDigest, baseline.contextDigest);
  await writeFile(schemaPath, await readFile('.openspec-kit/config/agent-actions/schemas/judgment.schema.json'));
  const referencedPath = join(root, '.openspec-kit/config/agent-actions/schemas/authority.schema.json');
  const referenced = JSON.parse(await readFile(referencedPath, 'utf8')); referenced.description = 'referenced semantic revision'; await writeFile(referencedPath, JSON.stringify(referenced));
  assert.notEqual((await assembleContext({ root, observations: completeObservations, priorRecord: null })).contextDigest, baseline.contextDigest);
  await writeFile(referencedPath, await readFile('.openspec-kit/config/agent-actions/schemas/authority.schema.json'));
  const rulesPath = join(root, '.openspec-kit/config/agent-actions/rules.yaml');
  await writeFile(rulesPath, (await readFile(rulesPath, 'utf8')).replace('applicability: owner-override-triggered', 'applicability: always'));
  const changedApplicability = await assembleContext({ root, observations: completeObservations, priorRecord: null });
  assert.notEqual(changedApplicability.contextDigest, baseline.contextDigest);
  assert.equal(changedApplicability.sections.find(({ id }) => id === 'canonical-rules').value[2].applicability, 'always');
});

test('public judgment schema rejects forbidden fields and incorrect types', () => {
  const valid = { classification: 'build-change', packet: { action: 'governance.confirm-frame', packet: 'p', path: '/p', bytes: 1, sha256: 'a', manifest: [], expectedMarker: 'm' }, sections: sectionDecisions(frame()), outcome: 'requalified', sourceRevision: 0, contextDigest: 'a'.repeat(64), rationale: 'complete judgment', compatibility: compatibility(), sessionStatus: status, contradictions: [] };
  assert.equal(validateJudgment(valid), valid);
  const extra = structuredClone(valid); extra.sections[0].schemaForbiddenExtra = true; assert.throws(() => validateJudgment(extra), /judgment-schema-invalid/);
  const typed = structuredClone(valid); typed.sections[0].rationale = 42; assert.throws(() => validateJudgment(typed), /judgment-schema-invalid/);
  assert.throws(() => validateJudgment({ ...valid, rootExtra: true }), /judgment-schema-invalid/);
  const emptyAction = structuredClone(valid); emptyAction.sections.find(({ section }) => section === 'currentAction').value.id = ''; assert.throws(() => validateJudgment(emptyAction), /judgment-schema-invalid/);
  const numericSequence = structuredClone(valid); numericSequence.compatibility.authorizedSequence = [1]; assert.throws(() => validateJudgment(numericSequence), /judgment-schema-invalid/);
  const duplicate = structuredClone(valid); duplicate.sections[4].section = 'target'; assert.throws(() => validateJudgment(duplicate), /judgment-schema-invalid/);
  const noCompatibility = structuredClone(valid); delete noCompatibility.compatibility; assert.throws(() => validateJudgment(noCompatibility), /judgment-schema-invalid/);
  const invalidPacket = structuredClone(valid); invalidPacket.packet.bytes = '1'; assert.throws(() => validateJudgment(invalidPacket), /judgment-schema-invalid/);
  const inheritedName = structuredClone(valid); inheritedName.packet.toString = 'undeclared own field'; assert.throws(() => validateJudgment(inheritedName), /judgment-schema-invalid/);
  const emptyKind = frame(); emptyKind.relationships[0].kind = ''; assert.throws(() => validatePublicSchemaValue(emptyKind, require('../.openspec-kit/config/agent-actions/schemas/governed-frame.schema.json')), /judgment-schema-invalid/);
});

test('persistent audit config accepts inline comments and environment override precedence', async () => {
  const root = await temporary('osgk-audit-config-'); await mkdir(join(root, '.osgk'), { recursive: true });
  await writeFile(join(root, '.osgk/config.yaml'), 'confirmFrameAudit: true # temporary inspection\r\n');
  const env = { XDG_RUNTIME_DIR: await temporary('osgk-audit-runtime-') };
  const binding = { user: '1', repository: root, worktree: root, codexThread: 't', paseoAgent: 'a' };
  assert.ok(await auditEvent(binding, { event: 'input-consumed', correlation: 'one', projectRoot: root, source: 'one.json', raw: '{"one":1}' }, env));
  assert.equal(await auditEvent(binding, { event: 'input-consumed', correlation: 'two', projectRoot: root, source: 'two.json', raw: '{"two":2}' }, { ...env, OSGK_CONFIRM_FRAME_AUDIT: '0' }), null);
  await writeFile(join(root, '.osgk/config.yaml'), 'confirmFrameAudit: false\n');
  assert.ok(await auditEvent(binding, { event: 'input-consumed', correlation: 'three', projectRoot: root, source: 'three.json', raw: '{"three":3}' }, { ...env, OSGK_CONFIRM_FRAME_AUDIT: '1' }));
  assert.equal(await auditEvent(binding, { event: 'input-consumed', correlation: 'stdin', projectRoot: root, source: 'stdin', raw: '{"private":true}' }, { ...env, OSGK_CONFIRM_FRAME_AUDIT: '1' }), null);
});

test('action definition rejects executable configuration, unknown fields, references, and effects', async () => {
  assert.throws(() => parseActionYaml('schema: ok\ncommand: rm -rf x\n'), /unsafe-action-yaml/);
  const source = await readFile('.openspec-kit/config/agent-actions/governance.confirm-frame.yaml', 'utf8');
  assert.doesNotMatch(source, /command:|shell:|script:|expression:/);
  const root = await temporary('osgk-action-'); await mkdir(join(root, '.openspec-kit/config/agent-actions'), { recursive: true });
  await writeFile(join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'), source.replace('session-read', 'execute-shell'));
  await writeFile(join(root, '.openspec-kit/config/agent-actions/facts.yaml'), await readFile('.openspec-kit/config/agent-actions/facts.yaml'));
  await writeFile(join(root, '.openspec-kit/config/agent-actions/rules.yaml'), await readFile('.openspec-kit/config/agent-actions/rules.yaml'));
  await mkdir(join(root, '.openspec-kit'), { recursive: true }); await writeFile(join(root, '.openspec-kit/GOVERNANCE.md'), '# Understand the governed frame\n');
  await assert.rejects(loadAction(root), /unsupported-action-effect/);
});

test('a disposable action and fact use the shared finite extension interfaces', async () => {
  const root = await temporary('osgk-extension-'); await cp('.openspec-kit', join(root, '.openspec-kit'), { recursive: true });
  const demoSchemaDir = join(root, '.openspec-kit/config/agent-actions/schemas');
  const demoInputSchema = { $schema: 'https://json-schema.org/draft/2020-12/schema', $id: 'demo-inspection-input/v1', type: 'object', required: ['branch'], properties: { branch: { type: 'string', minLength: 1 } }, additionalProperties: false };
  const demoResultSchema = { $schema: 'https://json-schema.org/draft/2020-12/schema', $id: 'demo-inspection-result/v1', type: 'object', required: ['observed'], properties: { observed: { type: 'string', minLength: 1 } }, additionalProperties: false };
  await writeFile(join(demoSchemaDir, 'demo-input.schema.json'), JSON.stringify(demoInputSchema)); await writeFile(join(demoSchemaDir, 'demo-result.schema.json'), JSON.stringify(demoResultSchema));
  await writeFile(join(root, '.openspec-kit/config/agent-actions/demo.inspect.yaml'), `schema: osgk-agent-action/v1
id: demo.inspect
purpose: Inspect one branch without frame qualification
inputSchema: demo-inspection-input/v1
resultSchema: demo-inspection-result/v1
consumer: disposable-test
facts:
  - git.branch
  - demo.branch
rules:
  - governance.clear-communication
contextOrder:
  - action
  - observations
  - canonical-rules
permittedEffects:
  - inspect
failureRoute: demo-stop
procedure:
  - Inspect the collected branch and return a result
`);
  const catalogPath = join(root, '.openspec-kit/config/agent-actions/facts.yaml'); const catalog = parseReadableYaml(await readFile(catalogPath, 'utf8')); const branch = catalog.facts.find(({ id }) => id === 'git.branch');
  catalog.facts.push({ ...branch, id: 'demo.branch', implementation: 'demo.branch' }); await writeFile(catalogPath, renderReadableYaml(catalog));
  const demoFactRegistry = finiteRegistry([...factRegistry, ['demo.branch', { ...factRegistry.get('git.branch'), id: 'demo.branch', collect: async () => 'change/demo' }]], 'fact');
  const demoContract = {
    id: 'demo.inspect', inputSchema: 'demo-inspection-input/v1', resultSchema: 'demo-inspection-result/v1', failureRoute: 'demo-stop',
    permittedEffects: ['inspect'], requiredRules: ['governance.clear-communication'], requireBaseSelection: false, schemaPaths: ['.openspec-kit/config/agent-actions/schemas/demo-input.schema.json','.openspec-kit/config/agent-actions/schemas/demo-result.schema.json'],
    definitionKeys: ['schema','id','purpose','inputSchema','resultSchema','consumer','facts','rules','contextOrder','permittedEffects','failureRoute','procedure'],
    listDefinitionKeys: ['facts','rules','contextOrder','permittedEffects','procedure'],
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
  const handled = await dispatchAction(['demo.inspect'], demoActions, new Map([['demo.inspect', handler]])); assert.deepEqual(handled, { observed: 'change/demo' }); assert.equal(demoContract.render.result(handled), 'Observed change/demo');
  assert.throws(() => demoContract.validateInput({ branch: '' }), /judgment-schema-invalid/); assert.throws(() => demoContract.validateResult({}), /judgment-schema-invalid/);
  await assert.rejects(dispatchAction(['missing'], demoActions, new Map([['missing', async () => 'handled']])), /unknown-agent-action/);
  await assert.rejects(dispatchAction(['demo.inspect'], demoActions, new Map()), /agent-action-handler-missing/);
  const invalidActions = finiteRegistry([...actionRegistry, ['demo.inspect', { ...demoContract, permittedEffects: [] }]], 'action');
  await assert.rejects(loadAction(root, 'demo.inspect', { actionRegistry: invalidActions, factRegistry: demoFactRegistry }), /unsupported-action-effect/);
  const incompleteActions = finiteRegistry([...actionRegistry, ['demo.inspect', { ...demoContract, validateInput: undefined }]], 'action');
  await assert.rejects(loadAction(root, 'demo.inspect', { actionRegistry: incompleteActions, factRegistry: demoFactRegistry }), /action-runtime-contract-incomplete/);
  let captured; await assert.rejects(readStructuredInput({ args: ['--input','x'], name: '--input', readFile: async () => '{bad', onConsumed: async (input) => { captured = input.raw; } }), /JSON/); assert.equal(captured, '{bad');
});

test('governed record writer is reusable and verifies the committed blob', async () => {
  const root = await temporary('osgk-record-'); execFileSync('git', ['init','-b','main'], { cwd: root }); execFileSync('git', ['config','user.name','Test'], { cwd: root }); execFileSync('git', ['config','user.email','test@example.com'], { cwd: root });
  const declaration = { schema: 'demo-receipt/v1', path: '.osgk/demo-receipt.json', errorCode: 'unsafe-demo-record', validate: (bytes) => { if (JSON.parse(String(bytes)).schema !== 'demo-receipt/v1') throw new Error('demo-record-invalid'); } }; const content = '{"schema":"demo-receipt/v1"}\n';
  await writeGovernedRecord(root, declaration, content); execFileSync('git', ['add','.osgk/demo-receipt.json'], { cwd: root }); execFileSync('git', ['commit','-m','test: governed record'], { cwd: root });
  assert.deepEqual(verifyCommittedGovernedRecord(root, declaration, content), { path: '.osgk/demo-receipt.json', bytes: Buffer.byteLength(content) });
  await assert.rejects(writeGovernedRecord(root, { ...declaration, validate: undefined }, content), /governed-record-validator-required/);
  await assert.rejects(writeGovernedRecord(root, declaration, '{"schema":"wrong"}\n'), /demo-record-invalid/);
  assert.equal(await readFile(join(root, '.osgk/demo-receipt.json'), 'utf8'), content);
});

test('judgment validation fails closed when an admitted schema uses an unsupported keyword', () => {
  assert.throws(() => validatePublicSchemaValue({}, { type: 'object', unsupportedFutureKeyword: true }), /unsupported-judgment-schema-keyword/);
  assert.throws(() => validatePublicSchemaValue({}, { type: 'object', properties: { optional: { unsupportedFutureKeyword: true } } }), /unsupported-judgment-schema-keyword/);
  assert.throws(() => validatePublicSchemaValue({}, false), /judgment-schema-invalid/);
  assert.throws(() => validatePublicSchemaValue([1], { type: 'array', items: false }), /judgment-schema-invalid/);
  assert.throws(() => validatePublicSchemaValue([1], { type: 'array', contains: false }), /judgment-schema-invalid/);
  assert.throws(() => validatePublicSchemaValue({}, { if: true, then: false }), /judgment-schema-invalid/);
  assert.throws(() => validatePublicSchemaValue(frame().authority, { $ref: 'authority.schema.json', type: 'string' }), /judgment-schema-invalid/);
  assert.throws(() => validatePublicSchemaValue({}, { type: 'object', additionalProperties: 'yes' }), /unsupported-judgment-schema/);
  assert.throws(() => validatePublicSchemaValue({}, { type: 'object', properties: [] }), /unsupported-judgment-schema/);
  assert.throws(() => validatePublicSchemaValue('x', { type: 'string', pattern: '[' }), /unsupported-judgment-schema/);
  assert.equal(validatePublicSchemaValue(1, { type: 'number' }), 1);
  assert.deepEqual(validatePublicSchemaValue({ key: 'value' }, { const: { key: 'value' } }), { key: 'value' });
  assert.deepEqual(validatePublicSchemaValue({ nested: { b: 2, a: 1 } }, { const: { nested: { a: 1, b: 2 } } }), { nested: { b: 2, a: 1 } });
  assert.deepEqual(validatePublicSchemaValue({ b: 2, a: 1 }, { enum: [{ a: 1, b: 2 }] }), { b: 2, a: 1 });
  assert.throws(() => validatePublicSchemaValue([2, 1], { const: [1, 2] }), /judgment-schema-invalid/);
  assert.throws(() => validatePublicSchemaValue('😀', { type: 'string', minLength: 2 }), /judgment-schema-invalid/);
  assert.equal(validatePublicSchemaValue('e\u0301', { type: 'string', minLength: 2 }), 'e\u0301');
  assert.throws(() => validatePublicSchemaValue({}, { allOf: [] }), /unsupported-judgment-schema/);
  assert.throws(() => validatePublicSchemaValue({}, { oneOf: [] }), /unsupported-judgment-schema/);
  assert.throws(() => validatePublicSchemaValue({}, { enum: [{ a: 1, b: 2 }, { b: 2, a: 1 }] }), /unsupported-judgment-schema/);
  assert.throws(() => validatePublicSchemaValue({}, { $schema: 'https://example.com/unknown-dialect', type: 'object' }), /unsupported-judgment-schema/);
  assert.equal(validatePublicSchemaValue('not numeric', { minimum: 2 }), 'not numeric');
  assert.equal(validatePublicSchemaValue(1, { minLength: 2 }), 1);
  assert.equal(validatePublicSchemaValue([1, 2], { contains: { type: 'integer' }, minContains: 2, maxContains: 2 }).length, 2);
});

test('frame contracts distinguish unknown and absence, candidate and admitted, and one sequence owner', () => {
  assert.equal(validateFrame(frame()).currentAction.status, 'active');
  const bad = structuredClone(frame()); bad.authorizedSequence = []; assert.throws(() => validateFrame(bad), /duplicate-authority-owner/);
  const missing = structuredClone(frame()); missing.relationships[2].identity = 'guess'; assert.throws(() => validateFrame(missing), /relationship-identity-forbidden/);
  const candidate = structuredClone(frame()); candidate.currentAction.status = 'candidate'; assert.equal(validateFrame(candidate).currentAction.status, 'candidate');
  const admitted = structuredClone(frame()); admitted.currentAction.status = 'admitted'; assert.equal(validateFrame(admitted).currentAction.status, 'admitted');
  for (const actionStatus of ['admitted','active']) for (const permission of ['none','unresolved']) { const contradiction = structuredClone(frame()); contradiction.currentAction.status = actionStatus; contradiction.authority.permission = permission; assert.throws(() => validateFrame(contradiction), /action-permission-contradiction/); }
});

test('semantic results are explicit and renderer never infers inheritance from identical frames', () => {
  const inherited = renderConfirmationHeader({ result: result('inherited'), observations });
  const requalified = renderConfirmationHeader({ result: result('requalified'), observations });
  assert.match(inherited, /inherited/); assert.match(requalified, /requalified/); assert.notEqual(inherited, requalified);
  assert.throws(() => validateResult({ ...result(), outcome: 'inherited', contradictions: ['changed head'] }), /contradiction/);
  const footerCompatibility = compatibility(); footerCompatibility.phase = 'review'; footerCompatibility.lifecycleGate = 'passing review';
  const footer = renderControlReturnFooter({ frame: frame(), observations, disposition: { kind: 'Approval required', reason: 'Human Acceptance remains', compatibility: footerCompatibility, approvalEvidence: 'owner execution direction', changeRoadmap: 'confirm-governed-frame / Item 1', recommendedNextAction: 'owner Human Acceptance' } });
  assert.match(footer, /Control returned because.*Approval required/); assert.match(footer, /Next recommended action/);
  assert.match(inherited, /retainedGate=true/);
  assert.throws(() => renderControlReturnFooter({ frame: frame(), observations, disposition: { kind: 'Complete', reason: 'done', compatibility: {}, approvalEvidence: 'owner', changeRoadmap: 'change', recommendedNextAction: 'None' } }), /compatibility-invalid/);
  assert.throws(() => validateRecord({ schema: 'osgk-governed-frame-record/v1', revision: 1, binding: { user: '1', repository: '/r', worktree: '/w', codexThread: 't', paseoAgent: 'a' }, frame: frame(), compatibility: { ...compatibility(), mode: 'wrong' }, observations, semanticResult: result(), sessionStatus: status }), /compatibility-invalid/);
  const unresolved = renderUnresolvedHeader({ acceptedRevision: 2, unresolved: [{ section: 'authority', reason: 'Owner permission is unclear.', ownerDecision: 'Confirm permission.' }], permittedContinuation: 'Read-only work.', observations, historicalRecord: { revision: 2 } });
  assert.match(unresolved, /Current action:\*\* Not currently qualified/);
  assert.match(unresolved, /Applicable authority:\*\* Not currently qualified/);
  assert.match(unresolved, /Authorized sequence:\*\* Not currently qualified/);
  assert.match(unresolved, /Historical accepted frame:\*\* revision 2; not current qualification/);
});

test('filesystem containment rejects symlink ancestors before creation or chmod', async () => {
  const root = await temporary('osgk-containment-'); const outside = join(root, 'outside'); await mkdir(outside, { mode: 0o700 });
  const link = join(root, 'link'); await symlink(outside, link);
  await assert.rejects(privateDirectory(join(link, 'child')), /unsafe-directory-path/);
  assert.deepEqual(await readdir(outside), []);
  const existing = join(outside, 'existing'); await mkdir(existing, { mode: 0o500 });
  await assert.rejects(privateDirectory(join(link, 'existing')), /unsafe-directory-path/);
  assert.equal((await stat(existing)).mode & 0o777, 0o500);
  const file = join(outside, 'file'); await writeFile(file, 'unchanged', { mode: 0o400 });
  await assert.rejects(privateFile(join(link, 'file')), /unsafe-file-path/);
  assert.equal(await readFile(file, 'utf8'), 'unchanged'); assert.equal((await stat(file)).mode & 0o777, 0o400);
  const missingParent = join(root, 'missing-parent'); await assert.rejects(privateFile(join(missingParent, 'file')), /ENOENT/);
  await assert.rejects(stat(missingParent), /ENOENT/);
  await assert.rejects(atomicPrivateWrite(join(link, 'private'), join(link, 'private', 'value'), 'changed'), /unsafe-directory-path/);
  assert.deepEqual((await readdir(outside)).sort(), ['existing','file']);

  const runtimeOutside = join(root, 'runtime-outside'); await mkdir(runtimeOutside, { mode: 0o700 }); const runtimeLink = join(root, 'runtime-link'); await symlink(runtimeOutside, runtimeLink);
  const binding = { user: '1001', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread', paseoAgent: 'agent' };
  await assert.rejects(retrieveSession(binding, { XDG_RUNTIME_DIR: runtimeLink }), /unsafe-session-directory/);
  await assert.rejects(auditEvent(binding, { event: 'input-consumed', correlation: 'containment', source: 'input.json', raw: '{}' }, { XDG_RUNTIME_DIR: runtimeLink, OSGK_CONFIRM_FRAME_AUDIT: '1' }), /unsafe-directory-path/);
  assert.deepEqual(await readdir(runtimeOutside), []);

  const project = join(root, 'project'); const snapshotOutside = join(root, 'snapshot-outside'); await mkdir(project, { mode: 0o700 }); await mkdir(snapshotOutside, { mode: 0o700 }); await symlink(snapshotOutside, join(project, '.osgk'));
  const snapshot = { schema: 'osgk-governed-frame-snapshot/v1', frame: frame(), contributionRecords: [] };
  await assert.rejects(writeSnapshot(project, snapshot), /unsafe-snapshot-path/);
  assert.deepEqual(await readdir(snapshotOutside), []);
});

test('private storage ignores unrelated ancestor modes and never normalizes existing modes', async () => {
  const root = await temporary('osgk-boundary-policy-');
  const groupWritable = join(root, 'group-writable'); await mkdir(groupWritable); await chmod(groupWritable, 0o720);
  await privateDirectory(join(groupWritable, 'child'));
  const otherWritable = join(root, 'other-writable'); await mkdir(otherWritable); await chmod(otherWritable, 0o702);
  await privateDirectory(join(otherWritable, 'child'));
  const shared = join(root, 'shared'); await mkdir(shared); await chmod(shared, 0o1777);
  assert.equal((await privateDirectory(join(shared, 'private'))), join(shared, 'private'));
  const narrowDirectory = join(root, 'narrow-directory'); await mkdir(narrowDirectory, { mode: 0o700 });
  const narrowFile = join(narrowDirectory, 'narrow-file'); await writeFile(narrowFile, 'safe', { mode: 0o400 }); await chmod(narrowDirectory, 0o500);
  await privateDirectory(narrowDirectory); assert.equal((await stat(narrowDirectory)).mode & 0o777, 0o500);
  await privateFile(narrowFile); assert.equal((await stat(narrowFile)).mode & 0o777, 0o400);
  await chmod(narrowDirectory, 0o700); const exposedFile = join(narrowDirectory, 'exposed-file'); await writeFile(exposedFile, 'unchanged', { mode: 0o640 });
  await assert.rejects(privateFile(exposedFile), /unsafe-file/);
  assert.equal((await stat(exposedFile)).mode & 0o777, 0o640); assert.equal(await readFile(exposedFile, 'utf8'), 'unchanged');
  const wrongType = join(narrowDirectory, 'wrong-type'); await mkdir(wrongType, { mode: 0o700 });
  await assert.rejects(privateFile(wrongType), /unsafe-file/);
});

test('private atomic replacement preserves foreign temporary entries', async () => {
  const root = await temporary('osgk-private-temporary-'); await privateDirectory(root);
  const target = join(root, 'record'); const originalNow = Date.now; const stamp = 1700000000000; Date.now = () => stamp;
  const tempPath = `${target}.${process.pid}.${stamp}.tmp`;
  try {
    await writeFile(tempPath, 'foreign', { mode: 0o600 }); const before = await lstat(tempPath);
    await assert.rejects(atomicPrivateWrite(root, target, 'new'), /EEXIST/);
    assert.equal(await readFile(tempPath, 'utf8'), 'foreign'); assert.equal((await lstat(tempPath)).ino, before.ino);
    await rm(tempPath); const outside = join(root, 'outside'); await writeFile(outside, 'outside', { mode: 0o600 }); await symlink(outside, tempPath);
    await assert.rejects(atomicPrivateWrite(root, target, 'new'), /EEXIST/);
    assert.equal(await readlink(tempPath), outside); assert.equal(await readFile(outside, 'utf8'), 'outside');
    await rm(tempPath); await atomicPrivateWrite(root, target, 'new');
    assert.equal(await readFile(target, 'utf8'), 'new'); await assert.rejects(stat(tempPath), /ENOENT/);
  } finally { Date.now = originalNow; }
});

test('packet verification is read-only for missing storage and rejects unsafe final targets', async () => {
  const base = await temporary('osgk-packet-boundary-'); const env = { XDG_RUNTIME_DIR: base };
  const binding = { user: '1', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread', paseoAgent: 'agent' };
  const identity = 'a'.repeat(64); const packetRoot = join(runtimeRoot(env), 'packets', bindingKey(binding)); const path = join(packetRoot, `${identity}.packet`);
  const descriptor = { packet: identity, path, bytes: 1, sha256: identity, manifest: [], expectedMarker: 'END' };
  await assert.rejects(verifyPacket(descriptor, binding, env), /ENOENT/);
  await assert.rejects(stat(runtimeRoot(env)), /ENOENT/);
  await privateDirectory(packetRoot); const outside = join(base, 'outside'); await writeFile(outside, 'outside', { mode: 0o600 }); await symlink(outside, path);
  await assert.rejects(verifyPacket(descriptor, binding, env), /unsafe-file/);
  assert.equal(await readlink(path), outside); assert.equal(await readFile(outside, 'utf8'), 'outside');
  await rm(path); await mkdir(path, { mode: 0o700 }); await assert.rejects(verifyPacket(descriptor, binding, env), /unsafe-file/);
});

test('session lock ownership preserves foreign entries and cleans acquired locks', async () => {
  const base = await temporary('osgk-lock-boundary-'); const env = { XDG_RUNTIME_DIR: base };
  const binding = { user: '1', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread', paseoAgent: 'agent' };
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: compatibility(), observations, semanticResult: result(), sessionStatus: status };
  const path = sessionPath(binding, env); await privateDirectory(resolve(path, '..')); const lock = `${path}.lock`;
  await writeFile(lock, 'foreign', { mode: 0o600 }); await assert.rejects(compareAndSwapSession({ binding, expectedRevision: 0, record, env }), /session-update-in-progress/); assert.equal(await readFile(lock, 'utf8'), 'foreign');
  await rm(lock); const outside = join(base, 'outside'); await writeFile(outside, 'outside', { mode: 0o600 }); await symlink(outside, lock);
  await assert.rejects(compareAndSwapSession({ binding, expectedRevision: 0, record, env }), /session-update-in-progress/); assert.equal(await readlink(lock), outside); assert.equal(await readFile(outside, 'utf8'), 'outside');
  await rm(lock); await compareAndSwapSession({ binding, expectedRevision: 0, record, env }); await assert.rejects(stat(lock), /ENOENT/);
  const next = structuredClone(record); next.revision = 2; next.semanticResult.sourceRevision = 1; await assert.rejects(compareAndSwapSession({ binding, expectedRevision: 0, record: next, env }), /stale-session-revision/);
  await assert.rejects(stat(lock), /ENOENT/); assert.equal((await retrieveSession(binding, env)).record.revision, 1);
});

test('packet and audit consumers preserve final-target safety contracts', async () => {
  const base = await temporary('osgk-consumer-boundary-'); const env = { XDG_RUNTIME_DIR: base, OSGK_CONFIRM_FRAME_AUDIT: '1' };
  const binding = { user: '1', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread', paseoAgent: 'agent' };
  const context = { schema: 'osgk-agent-context/v1', action: 'governance.confirm-frame', order: [], completionMarker: 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE' };
  const created = await preservePacket(binding, context, env); assert.equal((await stat(created.path)).mode & 0o777, 0o600);
  assert.equal((await preservePacket(binding, context, env)).path, created.path);
  await writeFile(created.path, 'conflict', { mode: 0o600 }); await assert.rejects(preservePacket(binding, context, env), /packet-content-conflict/); assert.equal(await readFile(created.path, 'utf8'), 'conflict');
  await chmod(created.path, 0o640); await assert.rejects(preservePacket(binding, context, env), /unsafe-file/); assert.equal(await readFile(created.path, 'utf8'), 'conflict'); assert.equal((await stat(created.path)).mode & 0o777, 0o640);
  const auditPath = await auditEvent(binding, { event: 'input-consumed', correlation: 'first', source: 'first.json', raw: '{"first":1}' }, env); const prefix = await readFile(auditPath, 'utf8');
  await auditEvent(binding, { event: 'input-consumed', correlation: 'second', source: 'second.json', raw: '{"second":2}' }, env); assert.ok((await readFile(auditPath, 'utf8')).startsWith(prefix));
  await rm(auditPath); const outside = join(base, 'audit-outside'); await writeFile(outside, 'outside', { mode: 0o600 }); await symlink(outside, auditPath);
  await assert.rejects(auditEvent(binding, { event: 'input-consumed', correlation: 'link', source: 'input.json', raw: '{}' }, env), /unsafe-file/); assert.equal(await readlink(auditPath), outside); assert.equal(await readFile(outside, 'utf8'), 'outside');
  await rm(auditPath); await writeFile(auditPath, 'exposed', { mode: 0o640 }); await assert.rejects(auditEvent(binding, { event: 'input-consumed', correlation: 'mode', source: 'input.json', raw: '{}' }, env), /unsafe-file/); assert.equal(await readFile(auditPath, 'utf8'), 'exposed'); assert.equal((await stat(auditPath)).mode & 0o777, 0o640);
});

test('snapshot replacement accepts collaborative project modes and preserves boundary controls', async () => {
  const root = await temporary('osgk-snapshot-boundary-'); const project = join(root, 'project'); const directory = join(project, '.osgk'); await mkdir(project, { mode: 0o775 }); await mkdir(directory, { mode: 0o775 });
  const target = join(directory, 'governed-frame.yaml'); const tempPath = `${target}.${process.pid}.tmp`; const snapshot = { schema: 'osgk-governed-frame-snapshot/v1', frame: frame(), contributionRecords: [] };
  const outside = join(root, 'outside'); await writeFile(outside, 'outside', { mode: 0o600 }); await symlink(outside, target);
  await assert.rejects(writeSnapshot(project, snapshot), /unsafe-snapshot-path/); assert.equal(await readlink(target), outside); assert.equal(await readFile(outside, 'utf8'), 'outside'); await assert.rejects(stat(tempPath), /ENOENT/);
  await rm(target); await symlink(join(root, 'missing'), target); await assert.rejects(writeSnapshot(project, snapshot), /unsafe-snapshot-path/); assert.equal(await readlink(target), join(root, 'missing'));
  await rm(target); await mkdir(target); await assert.rejects(writeSnapshot(project, snapshot), /unsafe-snapshot-path/); await rm(target, { recursive: true });
  await writeFile(target, 'prior', { mode: 0o664 }); await writeSnapshot(project, snapshot); assert.match(await readFile(target, 'utf8'), /osgk-governed-frame-snapshot\/v1/); await assert.rejects(stat(tempPath), /ENOENT/);
  await rm(target); await writeFile(tempPath, 'foreign', { mode: 0o600 }); const before = await lstat(tempPath); await assert.rejects(writeSnapshot(project, snapshot), /EEXIST/); assert.equal(await readFile(tempPath, 'utf8'), 'foreign'); assert.equal((await lstat(tempPath)).ino, before.ino);
  await rm(tempPath); await symlink(outside, tempPath); await assert.rejects(writeSnapshot(project, snapshot), /EEXIST/); assert.equal(await readlink(tempPath), outside); assert.equal(await readFile(outside, 'utf8'), 'outside');
});

test('canonical Governance describes one authority sequence owner and a separate session status', async () => {
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8');
  assert.match(governance, /Authority is the sole owner/);
  assert.match(governance, /live session record separately owns outstanding owner decisions/);
  assert.doesNotMatch(governance.slice(governance.indexOf('The governed frame contains'), governance.indexOf('Roadmaps, OpenSpec')), /\*\*Authorized sequence:\*\*/);
  const canonical = frame(); assert.equal(validateFrame(canonical), canonical);
});

test('session adapter isolates identities, enforces CAS and permissions, recovers missing state, and preserves prior state', async () => {
  const base = await temporary('osgk-runtime-'); const env = { XDG_RUNTIME_DIR: base };
  const binding = { user: '1001', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread-a', paseoAgent: 'agent-a' };
  assert.equal((await retrieveSession(binding, env)).status, 'missing');
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: compatibility(), observations, semanticResult: result(), sessionStatus: status };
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
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: compatibility(), observations, semanticResult: result(), sessionStatus: status };
  const update = await compareAndSwapSession({ binding, expectedRevision: 0, record, env }); await writeFile(update.path, '{bad');
  await assert.rejects(retrieveSession(binding, env), /malformed-session-state/);
  await rm(update.path); await import('node:fs/promises').then(({ chmod }) => chmod(runtimeRoot(env), 0o755));
  await assert.rejects(retrieveSession(binding, env), /unsafe-session-directory/);
});

test('same-revision concurrent writers admit only one update', async () => {
  const base = await temporary('osgk-concurrent-runtime-'); const env = { XDG_RUNTIME_DIR: base };
  const binding = { user: '1001', repository: '/repo', worktree: '/repo/wt', codexThread: 'thread', paseoAgent: 'agent' };
  const first = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame('first'), compatibility: compatibility(), observations, semanticResult: { ...result(), resultingFrame: frame('first') }, sessionStatus: status };
  first.compatibility.authorizedSequence = first.frame.authority.sequence;
  const second = structuredClone(first); second.frame.target = 'second'; second.semanticResult.resultingFrame.target = 'second';
  const outcomes = await Promise.allSettled([compareAndSwapSession({ binding, expectedRevision: 0, record: first, env }), compareAndSwapSession({ binding, expectedRevision: 0, record: second, env })]);
  assert.equal(outcomes.filter(({ status: state }) => state === 'fulfilled').length, 1);
  assert.equal((await retrieveSession(binding, env)).record.revision, 1);
});

test('public submit binds context and preserves exact retry', async () => {
  const base = await temporary('osgk-public-runtime-');
  const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'public-thread', PASEO_AGENT_ID: 'public-agent' });
  try {
    const retrieval = await runConfirmFrame(['retrieve'], resolve('.'));
    const context = await deliveredContext(retrieval);
    const semantic = { outcome: 'requalified', classification: 'build-change', packet: packetDescriptor(retrieval), sections: sectionDecisions(frame()), sourceRevision: 0, contextDigest: context.contextDigest, rationale: 'No prior frame exists; reconstruct the complete frame.', compatibility: compatibility(), sessionStatus: status, contradictions: [] };
    const resultPath = join(base, 'judgment.json'); await writeFile(resultPath, JSON.stringify(semantic));
    const args = ['submit','--expected-revision','0','--judgment',resultPath];
    const accepted = await runConfirmFrame(args, resolve('.')); assert.equal(accepted.update.status, 'updated');
    assert.equal(accepted.record.compatibility.trustedCheckpoint, 'a'.repeat(40));
    assert.notEqual(accepted.record.compatibility.trustedCheckpoint, accepted.record.observations.find(({ definition }) => definition === 'git.head').value);
    assert.equal((await runConfirmFrame(args, resolve('.'))).update.status, 'exact-retry');
    semantic.sourceRevision = 1; semantic.contextDigest = context.contextDigest; await writeFile(resultPath, JSON.stringify(semantic));
    await assert.rejects(runConfirmFrame(['submit', ...args.slice(1).map((item) => item === '0' ? '1' : item)], resolve('.')), /confirmation-context-changed/);
  } finally {
    for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value;
  }
});

test('packet delivery is always an exact private file and audit is persistent', async () => {
  const base = await temporary('osgk-packet-runtime-');
  const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID, OSGK_CONFIRM_FRAME_AUDIT: process.env.OSGK_CONFIRM_FRAME_AUDIT };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'packet-thread', PASEO_AGENT_ID: 'packet-agent', OSGK_CONFIRM_FRAME_AUDIT: '1' });
  try {
    const direct = await runConfirmFrame(['retrieve'], resolve('.'));
    assert.equal(direct.delivery.mode, 'file'); assert.equal('content' in direct.delivery, false); assert.match(await readFile(direct.delivery.path, 'utf8'), /OSGK_CONFIRM_FRAME_PACKET_COMPLETE\n$/); assert.deepEqual(direct.delivery.manifest, ['procedure','action','prior-record','observations','canonical-rules','submission']);
    assert.equal('observations' in direct, false); assert.equal('binding' in direct, false);
    const context = await deliveredContext(direct); const common = { packet: packetDescriptor(direct), sourceRevision: 0, contextDigest: context.contextDigest, rationale: 'Current classification and sections were considered.', sessionStatus: status };
    const judgmentPath = join(base, 'journey.json');
    await writeFile(judgmentPath, JSON.stringify({ ...common, classification: 'operate' }));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /judgment-schema-invalid/);
    const emptyAction = { ...common, classification: 'build-change', outcome: 'requalified', sections: sectionDecisions(frame()), compatibility: compatibility() };
    emptyAction.sections.find(({ section }) => section === 'currentAction').value.id = '';
    await writeFile(judgmentPath, JSON.stringify(emptyAction));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /judgment-schema-invalid/);
    const numericSequence = { ...common, classification: 'build-change', outcome: 'requalified', sections: sectionDecisions(frame()), compatibility: { ...compatibility(), authorizedSequence: [1] } };
    await writeFile(judgmentPath, JSON.stringify(numericSequence));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /judgment-schema-invalid/);
    const unresolvedSections = sectionDecisions(frame()).map((item, index) => index === 2 ? { section: 'authority', decision: 'unresolved' } : item);
    await writeFile(judgmentPath, JSON.stringify({ ...common, classification: 'build-change', outcome: 'unresolved', sections: unresolvedSections, compatibility: compatibility() }));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /judgment-schema-invalid/);
    await writeFile(judgmentPath, JSON.stringify({ ...common, classification: 'build-change', outcome: 'unresolved', sections: sectionDecisions(frame()).map((item, index) => index === 2 ? { section: 'authority', decision: 'unresolved', rationale: 'Owner permission is unclear.', ownerDecision: 'Confirm whether execution is authorized.' } : item), compatibility: compatibility() }));
    const unresolved = await runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.'));
    assert.equal(unresolved.status, 'unresolved'); assert.equal(unresolved.admitted, false); assert.equal(unresolved.acceptedRevision, 0); assert.equal(unresolved.unresolved[0].section, 'authority');
    assert.match(unresolved.rendered, /^Governed Frame\n/); assert.match(unresolved.rendered, /unresolved; non-admitted/); assert.match(unresolved.rendered, /Historical accepted frame:\*\* None/);
    assert.match(unresolved.rendered, /Current action:\*\* Not currently qualified/); assert.match(unresolved.rendered, /Applicable authority:\*\* Not currently qualified/); assert.match(unresolved.rendered, /Authorized sequence:\*\* Not currently qualified/);
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','99','--judgment',judgmentPath], resolve('.')), /confirmation-source-revision-mismatch/);
    await writeFile(join(resolve('.'), '.wcr-currentness-probe'), 'changed observation');
    try { await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /confirmation-context-changed/); }
    finally { await rm(join(resolve('.'), '.wcr-currentness-probe')); }
    await writeFile(judgmentPath, JSON.stringify({ ...common, classification: 'build-change', outcome: 'requalified', sections: sectionDecisions(frame()) }));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /judgment-schema-invalid/);
    const complete = { ...common, classification: 'build-change', outcome: 'requalified', sections: sectionDecisions(frame()), compatibility: compatibility(), contradictions: [] };
    const bad = { ...complete, packet: { ...packetDescriptor(direct), bytes: direct.delivery.bytes + 1 } }; await writeFile(judgmentPath, JSON.stringify(bad));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /packet-integrity-mismatch/);
    const foreign = { ...complete, packet: { ...packetDescriptor(direct), path: join(base, `${direct.delivery.packet}.packet`) } }; await writeFile(judgmentPath, JSON.stringify(foreign));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',judgmentPath], resolve('.')), /foreign-or-unissued-packet/);
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',join(base, 'missing.json')], resolve('.')), /ENOENT/);
    const auditRoot = join(base, `osgk-${process.getuid()}`, 'sessions', 'audit'); const files = await import('node:fs/promises').then(({ readdir }) => readdir(auditRoot)); assert.equal(files.length, 1); assert.doesNotMatch(await readFile(join(auditRoot, files[0]), 'utf8'), /rawPrompt|transcript/);
    assert.match(await readFile(join(auditRoot, files[0]), 'utf8'), /"event":"input-consumed"/);
  } finally { for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; }
});

test('audit launch override has explicit precedence and malformed values fail closed', async () => {
  const base = await temporary('osgk-audit-config-'); const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID, OSGK_CONFIRM_FRAME_AUDIT: process.env.OSGK_CONFIRM_FRAME_AUDIT };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'audit-thread', PASEO_AGENT_ID: 'audit-agent', OSGK_CONFIRM_FRAME_AUDIT: 'bad' });
  try { await assert.rejects(auditEvent({ user: '1', repository: '/', worktree: '/', codexThread: 'audit-thread', paseoAgent: 'audit-agent' }, { event: 'input-consumed', correlation: 'bad', source: 'input.json', raw: '{}' }, process.env), /audit-override-invalid/); }
  finally { for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; }
});

test('public snapshot write supplements only exact referenced-file input bytes', async () => {
  const root = await temporary('osgk-snapshot-command-'); await cp('.openspec-kit', join(root, '.openspec-kit'), { recursive: true });
  execFileSync('git', ['init','-b','main'], { cwd: root }); execFileSync('git', ['config','user.name','Test'], { cwd: root }); execFileSync('git', ['config','user.email','test@example.com'], { cwd: root });
  execFileSync('git', ['add','.openspec-kit'], { cwd: root }); execFileSync('git', ['commit','-m','fixture'], { cwd: root });
  const base = await temporary('osgk-snapshot-audit-'); const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID, OSGK_CONFIRM_FRAME_AUDIT: process.env.OSGK_CONFIRM_FRAME_AUDIT };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'snapshot-thread', PASEO_AGENT_ID: 'snapshot-agent', OSGK_CONFIRM_FRAME_AUDIT: '1' });
  try {
    const input = join(base, 'snapshot.json'); await writeFile(input, JSON.stringify({ schema: 'osgk-governed-frame-snapshot/v1', frame: frame(), contributionRecords: [] }));
    const response = await runConfirmFrame(['write-snapshot','--snapshot',input], root); assert.equal(response.path, join(root, '.osgk/governed-frame.yaml'));
    const auditRoot = join(base, `osgk-${process.getuid()}`, 'sessions', 'audit'); const files = await readdir(auditRoot); const trace = await readFile(join(auditRoot, files[0]), 'utf8');
    assert.match(trace, /"event":"input-consumed"/); assert.match(trace, /"operation":"write-snapshot"/); assert.match(trace, /"name":"--snapshot"/);
  } finally { for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; }
});

test('unresolved submissions reject changed schema, applicability, and accepted revision', async () => {
  const root = await temporary('osgk-unresolved-currentness-'); await cp('.openspec-kit', join(root, '.openspec-kit'), { recursive: true });
  execFileSync('git', ['init','-b','main'], { cwd: root }); execFileSync('git', ['config','user.name','Test'], { cwd: root }); execFileSync('git', ['config','user.email','test@example.com'], { cwd: root });
  execFileSync('git', ['add','.openspec-kit'], { cwd: root }); execFileSync('git', ['commit','-m','fixture'], { cwd: root });
  const base = await temporary('osgk-unresolved-session-'); const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'unresolved-thread', PASEO_AGENT_ID: 'unresolved-agent' });
  try {
    const retrieval = await runConfirmFrame(['retrieve'], root); const context = await deliveredContext(retrieval);
    const unresolved = { classification: 'build-change', packet: packetDescriptor(retrieval), sections: sectionDecisions(frame()).map((item, index) => index === 2 ? { section: 'authority', decision: 'unresolved', rationale: 'Permission needs confirmation.', ownerDecision: 'Confirm permission.' } : item), outcome: 'unresolved', sourceRevision: 0, contextDigest: context.contextDigest, rationale: 'Current unresolved test.', compatibility: compatibility(), sessionStatus: status };
    const input = join(base, 'unresolved.json'); await writeFile(input, JSON.stringify(unresolved));
    const authorityPath = join(root, '.openspec-kit/config/agent-actions/schemas/authority.schema.json'); const authority = await readFile(authorityPath, 'utf8'); await writeFile(authorityPath, `${authority}\n`);
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',input], root), /confirmation-context-changed/); await writeFile(authorityPath, authority);
    const rulesPath = join(root, '.openspec-kit/config/agent-actions/rules.yaml'); const rules = await readFile(rulesPath, 'utf8'); await writeFile(rulesPath, rules.replace('applicability: owner-override-triggered', 'applicability: always'));
    await assert.rejects(runConfirmFrame(['submit','--expected-revision','0','--judgment',input], root), /confirmation-context-changed/); await writeFile(rulesPath, rules);
    const accepted = { ...unresolved, sections: sectionDecisions(frame()), outcome: 'requalified', rationale: 'Accept current synthetic frame.' }; await writeFile(input, JSON.stringify(accepted)); await runConfirmFrame(['submit','--expected-revision','0','--judgment',input], root);
    const nextRetrieval = await runConfirmFrame(['retrieve'], root); const nextContext = await deliveredContext(nextRetrieval); const nextAccepted = { ...accepted, packet: packetDescriptor(nextRetrieval), sourceRevision: 1, contextDigest: nextContext.contextDigest, rationale: 'Advance the synthetic frame.' };
    const staleUnresolved = { ...unresolved, packet: packetDescriptor(nextRetrieval), sourceRevision: 1, contextDigest: nextContext.contextDigest }; await writeFile(input, JSON.stringify(nextAccepted)); await runConfirmFrame(['submit','--expected-revision','1','--judgment',input], root);
    await writeFile(input, JSON.stringify(staleUnresolved)); await assert.rejects(runConfirmFrame(['submit','--expected-revision','1','--judgment',input], root), /confirmation-source-revision-mismatch/);
  } finally { for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; }
});

test('public exact replay preserves an accepted nonzero predecessor revision', async () => {
  const base = await temporary('osgk-nonzero-retry-'); const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'retry-thread', PASEO_AGENT_ID: 'retry-agent' });
  try {
    const firstRetrieval = await runConfirmFrame(['retrieve'], resolve('.')); const firstContext = await deliveredContext(firstRetrieval);
    const first = { outcome: 'requalified', classification: 'build-change', packet: packetDescriptor(firstRetrieval), sections: sectionDecisions(frame()), sourceRevision: 0, contextDigest: firstContext.contextDigest, rationale: 'Establish the complete frame.', compatibility: compatibility(), sessionStatus: status };
    const path = join(base, 'judgment.json'); await writeFile(path, JSON.stringify(first)); await runConfirmFrame(['submit','--expected-revision','0','--judgment',path], resolve('.'));
    const secondRetrieval = await runConfirmFrame(['retrieve'], resolve('.')); const secondContext = await deliveredContext(secondRetrieval);
    const second = { outcome: 'inherited', classification: 'build-change', packet: packetDescriptor(secondRetrieval), sections: sectionDecisions(frame(), true), sourceRevision: 1, contextDigest: secondContext.contextDigest, rationale: 'Every section remains applicable.', compatibility: compatibility(), sessionStatus: status };
    await writeFile(path, JSON.stringify(second)); const accepted = await runConfirmFrame(['submit','--expected-revision','1','--judgment',path], resolve('.')); assert.equal(accepted.acceptedRevision, 2);
    const replay = await runConfirmFrame(['submit','--expected-revision','1','--judgment',path], resolve('.')); assert.equal(replay.update.status, 'exact-retry'); assert.equal(replay.acceptedRevision, 2);
    assert.equal((await runConfirmFrame(['recover','--revision','2'], resolve('.'))).acceptedRevision, 2);
  } finally { for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; }
});

test('public submit atomically reconstructs an unusable legacy session record', async () => {
  const base = await temporary('osgk-public-recovery-');
  const previous = { XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, CODEX_THREAD_ID: process.env.CODEX_THREAD_ID, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID };
  Object.assign(process.env, { XDG_RUNTIME_DIR: base, CODEX_THREAD_ID: 'recovery-thread', PASEO_AGENT_ID: 'recovery-agent' });
  try {
    const initial = await runConfirmFrame(['retrieve'], resolve('.'));
    const initialContext = await deliveredContext(initial);
    const semantic = { outcome: 'requalified', classification: 'build-change', packet: packetDescriptor(initial), sections: sectionDecisions(frame()), sourceRevision: 0, contextDigest: initialContext.contextDigest, rationale: 'Reconstruct complete state.', compatibility: compatibility(), sessionStatus: status, contradictions: [] };
    const resultPath = join(base, 'judgment.json'); await writeFile(resultPath, JSON.stringify(semantic));
    const args = ['submit','--expected-revision','0','--judgment',resultPath];
    const first = await runConfirmFrame(args, resolve('.'));
    const legacy = structuredClone(first.record); delete legacy.semanticResult.contextDigest;
    await writeFile(first.update.path, `${JSON.stringify(legacy, null, 2)}\n`, { mode: 0o600 });

    const recovery = await runConfirmFrame(['retrieve'], resolve('.'));
    assert.equal(recovery.session.status, 'unusable'); assert.equal(recovery.session.revision, 0);
    const recoveryContext = await deliveredContext(recovery);
    semantic.contextDigest = recoveryContext.contextDigest; semantic.packet = packetDescriptor(recovery); await writeFile(resultPath, JSON.stringify(semantic));
    const reconstructed = await runConfirmFrame(args, resolve('.'));
    assert.equal(reconstructed.update.status, 'updated'); assert.equal(reconstructed.update.revision, 1);
    assert.equal((await runConfirmFrame(['retrieve'], resolve('.'))).session.status, 'candidate');
  } finally {
    for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value;
  }
});

test('snapshot excludes transient and unknown commit state and records contribution attribution', async () => {
  const snapshot = { schema: 'osgk-governed-frame-snapshot/v1', frame: frame(), contributionRecords: [{ action: 'change-initiate', path: 'openspec/changes/confirm-governed-frame/proposal.md' }, { action: 'plan-review', path: 'openspec/changes/confirm-governed-frame/plan-review.md' }] };
  validateSnapshot(snapshot); const root = await temporary('osgk-snapshot-'); const path = await writeSnapshot(root, snapshot); assert.deepEqual(parseReadableYaml(await readFile(path, 'utf8')), snapshot);
  assert.throws(() => validateSnapshot({ ...snapshot, containingCommit: 'unknown' }), /transient-or-unknown/);
  assert.throws(() => validateSnapshot({ ...snapshot, contributionRecords: [{ action: 'execute', path: '../foreign' }] }), /checkpoint-attribution-required/);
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
  const record = { schema: 'osgk-governed-frame-record/v1', revision: 1, binding, frame: frame(), compatibility: compatibility(), observations, semanticResult: result(), sessionStatus: status };
  await compareAndSwapSession({ binding, expectedRevision: 0, record, env }); const changed = structuredClone(record); changed.revision = 2; changed.semanticResult.sourceRevision = 1; changed.frame.target = 'wrong'; changed.semanticResult.resultingFrame.target = 'wrong';
  await assert.rejects(compareAndSwapSession({ binding, expectedRevision: 0, record: changed, env }), /stale-session-revision/);
  assert.equal(execFileSync('git', ['rev-parse','HEAD'], { cwd: root, encoding: 'utf8' }).trim(), committed); assert.equal((await retrieveSession(binding, env)).record.frame.target, frame().target);
});
