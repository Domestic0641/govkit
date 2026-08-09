import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const script = resolve('.openspec-kit/bin/openspec-preflight.mjs');
const realConfig = JSON.parse(await readFile('.openspec-kit/config/openspec-compatibility.json', 'utf8'));

test('exact required version passes after contracts pass', async () => {
  const fixture = await createFixture('1.8.0');
  const result = invoke(fixture);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).status, 'ready');
  assert.equal(JSON.parse(result.stdout).context.invoked, false);
  assert.deepEqual(JSON.parse(result.stdout).doctor.status, []);
  assert.equal(JSON.parse(result.stdout).schema.name, 'spec-driven');
  assert.equal(JSON.parse(result.stdout).templates.tasks.source, 'package');
});

test('bootstrap admission accepts an unused change without change-dependent probes', async () => {
  const callLog = join(await mkdtemp(join(tmpdir(), 'osgk-preflight-log-')), 'calls.log');
  const fixture = await createFixture('1.8.0', { callLog });
  const result = invokeBootstrap(fixture);
  assert.equal(result.status, 0, result.stderr);
  const admission = JSON.parse(result.stdout);
  assert.equal(admission.admissionMode, 'bootstrap');
  assert.equal(admission.schema.name, 'spec-driven');
  assert.equal(admission.changeDependentChecks.status, 'skipped: target change does not yet exist');
  const calls = await readFile(callLog, 'utf8');
  assert.doesNotMatch(calls, /^status$/m);
  assert.doesNotMatch(calls, /^instructions$/m);
});

test('bootstrap admission fails for wrong runtime, malformed contracts, and existing names', async () => {
  const wrongVersion = invokeBootstrap(await createFixture('1.7.9'));
  assert.notEqual(wrongVersion.status, 0);
  assertFailure(wrongVersion, 'version_mismatch');

  const malformed = invokeBootstrap(await createFixture('1.8.0', { malformedContract: 'list' }));
  assert.notEqual(malformed.status, 0);
  assertFailure(malformed, 'contract_mismatch', { failedContract: 'list:changes' });

  const existing = invokeBootstrap(await createFixture('1.8.0', { existingChange: 'x' }));
  assert.notEqual(existing.status, 0);
  assertFailure(existing, 'change_already_exists', { failedContract: 'list.changes' });

  const missingSchema = invokeBootstrap(await createFixture('1.8.0'), { schema: false });
  assert.notEqual(missingSchema.status, 0);
  assertFailure(missingSchema, 'missing_schema');

  const wrongRoot = invokeBootstrap(await createFixture('1.8.0', { doctorRoot: '/different-root' }));
  assert.notEqual(wrongRoot.status, 0);
  assertFailure(wrongRoot, 'doctor_root_mismatch', { failedContract: 'doctor.root' });
});

test('wrong-typed structured values fail at their exact contract paths', async () => {
  const cases = [
    ['doctor', 'doctor:status'],
    ['list', 'list:changes'],
    ['schemas', 'schemas:$'],
    ['schema-artifacts', 'schemas:0.artifacts'],
    ['templates', 'templates:proposal'],
  ];
  for (const [wrongTypeContract, failedContract] of cases) {
    const result = invokeBootstrap(await createFixture('1.8.0', { wrongTypeContract }));
    assert.notEqual(result.status, 0, `${wrongTypeContract} unexpectedly passed`);
    assertFailure(result, 'contract_mismatch', { failedContract });
    assert.equal(JSON.parse(result.stderr).path, failedContract.split(':')[1]);
  }
});

test('upstream scaffold remains the name authority and ordinary admission follows it', async () => {
  const fixture = await createFixture('1.8.0');
  const bootstrap = invokeBootstrap(fixture);
  assert.equal(bootstrap.status, 0, bootstrap.stderr);

  const invalid = spawnSync(join(fixture, 'bin', 'openspec'), ['new', 'change', 'invalid!'], { encoding: 'utf8' });
  assert.notEqual(invalid.status, 0);
  assert.doesNotMatch(invalid.stderr, /renamed/i);
  await assert.rejects(readFile(join(fixture, 'scaffold-name')), { code: 'ENOENT' });

  const scaffold = spawnSync(join(fixture, 'bin', 'openspec'), ['new', 'change', 'x'], { encoding: 'utf8' });
  assert.equal(scaffold.status, 0, scaffold.stderr);
  const ordinary = invoke(fixture);
  assert.equal(ordinary.status, 0, ordinary.stderr);
  assert.equal(JSON.parse(ordinary.stdout).admissionMode, 'existing-change');
});

test('explicit unhealthy Doctor result blocks before mutation contracts', async () => {
  const fixture = await createFixture('1.8.0', { doctorHealthy: false });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'doctor_unhealthy', { failedContract: 'doctor.health' });
});

test('explicit Doctor error blocks and unknown warnings are preserved', async () => {
  const errorFixture = await createFixture('1.8.0', { doctorStatus: [{ severity: 'error', code: 'broken' }] });
  const errorResult = invoke(errorFixture);
  assert.notEqual(errorResult.status, 0);
  assertFailure(errorResult, 'doctor_unhealthy', { failedContract: 'doctor.health' });

  const warning = { severity: 'warning', code: 'future-warning', detail: { unfamiliar: true } };
  const warningFixture = await createFixture('1.8.0', { doctorStatus: [warning] });
  const warningResult = invoke(warningFixture);
  assert.equal(warningResult.status, 0, warningResult.stderr);
  assert.deepEqual(JSON.parse(warningResult.stdout).doctor.status, [warning]);
});

test('Context runs only when Status root facts are incomplete', async () => {
  const fixture = await createFixture('1.8.0', { incompleteStatusRoot: true });
  const result = invoke(fixture);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).context.invoked, true);
});

test('unresolved Context ambiguity blocks', async () => {
  const fixture = await createFixture('1.8.0', { incompleteStatusRoot: true, contextRoot: '/different-root' });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'context_unresolved', { failedContract: 'context.root' });
});

test('schema and template provenance mismatch fails requalification', async () => {
  const schemaFixture = await createFixture('1.8.0', { schemaSource: 'project' });
  const schemaResult = invoke(schemaFixture);
  assert.notEqual(schemaResult.status, 0);
  assertFailure(schemaResult, 'schema_provenance_mismatch', { failedContract: 'schemas.provenance' });

  const templateFixture = await createFixture('1.8.0', { templateSource: 'project' });
  const templateResult = invoke(templateFixture);
  assert.notEqual(templateResult.status, 0);
  assertFailure(templateResult, 'template_provenance_mismatch', { failedContract: 'templates.proposal.provenance' });
});

test('older runtime fails exact-version admission', async () => {
  const fixture = await createFixture('1.7.9');
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'version_mismatch');
});

test('newer runtime also fails exact-version admission', async () => {
  const fixture = await createFixture('1.9.0');
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'version_mismatch');
});

test('missing executable fails with path facts', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-preflight-'));
  await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(root, '.openspec-kit', 'config', 'openspec-compatibility.json'), JSON.stringify(realConfig));
  const result = spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--executable', join(root, 'missing')], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assertFailure(result, 'command_missing', { executable: false, detectedVersion: false });
});

test('unverifiable version fails before command probes', async () => {
  const fixture = await createFixture('not-semver');
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'invalid_version');
});

test('exact runtime with a missing command fails command checks', async () => {
  const fixture = await createFixture('1.8.0', { missingCommand: 'doctor' });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'missing_command', { failedContract: 'command:doctor' });
});

test('exact runtime with incompatible structured output fails contract checks', async () => {
  const fixture = await createFixture('1.8.0', { malformedContract: 'doctor' });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'contract_mismatch', { failedContract: 'doctor:root.healthy' });
});

test('invalid JSON and failed probes retain complete runtime diagnostics', async () => {
  const jsonFixture = await createFixture('1.8.0', { invalidJsonCommand: 'doctor' });
  const jsonResult = invoke(jsonFixture);
  assert.notEqual(jsonResult.status, 0);
  assertFailure(jsonResult, 'contract_mismatch', { failedContract: 'doctor:json' });

  const commandFixture = await createFixture('1.8.0', { failingCommand: 'doctor' });
  const commandResult = invoke(commandFixture);
  assert.notEqual(commandResult.status, 0);
  assertFailure(commandResult, 'command_failed', { failedContract: 'command:doctor --json' });
});

test('unexpected preflight errors remain one structured diagnostic', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-preflight-'));
  await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(root, '.openspec-kit', 'config', 'openspec-compatibility.json'), '{');
  const result = spawnSync(process.execPath, [script, '--root', root, '--change', 'x'], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  const failure = JSON.parse(result.stderr);
  assert.equal(failure.code, 'preflight_error');
  assert.equal(typeof failure.remediation.action, 'string');
});

test('executable identity drift during preflight fails with complete facts', async () => {
  const fixture = await createFixture('1.8.0', { driftExecutable: true });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assertFailure(result, 'executable_changed', { failedContract: 'executable.identity' });
  const failure = JSON.parse(result.stderr);
  assert.notEqual(failure.before, failure.after);
});

test('every OpenSpec mutation owner requires fresh shared admission', async () => {
  const standard = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  assert.match(standard, /fresh kit compatibility preflight/);
  assert.match(standard, /admits only that mutation boundary/);
  for (const name of ['change-initiate', 'change-update', 'plan-review', 'change-execute', 'change-review', 'change-complete']) {
    const skill = await readFile(`.agents/skills/osgk-${name}/SKILL.md`, 'utf8');
    assert.match(skill, /structured\s+OpenSpec diagnostics/i, `${name} bypasses shared admission`);
  }
});

async function createFixture(version, options = {}) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-preflight-'));
  await mkdir(join(root, 'bin'), { recursive: true });
  await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(root, '.openspec-kit', 'config', 'openspec-compatibility.json'), JSON.stringify(realConfig));
  spawnSync('git', ['init', '-q'], { cwd: root });
  const program = `#!/usr/bin/env node
const args = process.argv.slice(2); const command = args[0];
const fs = require('node:fs');
${options.callLog ? `if (args[1] !== '--help' && command !== '--version') fs.appendFileSync(${JSON.stringify(options.callLog)}, command + '\\n');` : ''}
if (args[0] === '--version') { console.log(${JSON.stringify(version)}); process.exit(0); }
const commands = ${JSON.stringify(realConfig.commands)};
if (args[1] === '--help') { if (command === ${JSON.stringify(options.missingCommand ?? '')}) { console.log('Usage: openspec'); } else { console.log('Usage: openspec ' + command); } process.exit(0); }
if (command === 'new' && args[1] === 'change') {
  if (!/^[a-z][a-z0-9-]*$/.test(args[2] ?? '')) { console.error('invalid change name'); process.exit(2); }
  fs.writeFileSync(${JSON.stringify(join(root, 'scaffold-name'))}, args[2]); console.log('scaffolded'); process.exit(0);
}
if (command === ${JSON.stringify(options.failingCommand ?? '')}) { console.error('probe failed'); process.exit(2); }
if (command === ${JSON.stringify(options.invalidJsonCommand ?? '')}) { console.log('{'); process.exit(0); }
const values = {
 status:{changeName:'x',schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{},actionContext:{},artifacts:[],root:${options.incompleteStatusRoot ? "{}" : `{path:${JSON.stringify(root)},source:'nearest'}`}},
 instructions:{changeName:'x',schemaName:'spec-driven',contextFiles:{},progress:{},tasks:[],state:'ready',instruction:'x',root:{}},
 show:{id:'x',deltaCount:0,deltas:[]}, doctor:${options.malformedContract === 'doctor' ? "{root:{path:'x'},status:[]}" : `{root:{path:${JSON.stringify(options.doctorRoot ?? root)},healthy:${JSON.stringify(options.doctorHealthy ?? true)}},status:${options.wrongTypeContract === 'doctor' ? '{}' : JSON.stringify(options.doctorStatus ?? [])}}`},
 context:{root:{path:${JSON.stringify(options.contextRoot ?? root)},role:'openspec_root'},status:[]},
 list:${options.malformedContract === 'list' ? '{}' : options.wrongTypeContract === 'list' ? '{changes:{}}' : `{changes:${JSON.stringify((options.existingChange ? [{ name: options.existingChange }] : []))}}`},
 schemas:${options.wrongTypeContract === 'schemas' ? '{}' : `[{name:'spec-driven',artifacts:${options.wrongTypeContract === 'schema-artifacts' ? '{}' : "['proposal','specs','design','tasks']"},source:${JSON.stringify(options.schemaSource ?? 'package')}}]`},
 templates:{proposal:${options.wrongTypeContract === 'templates' ? '[]' : `{path:'proposal.md',source:${JSON.stringify(options.templateSource ?? 'package')}}`},specs:{path:'spec.md',source:${JSON.stringify(options.templateSource ?? 'package')}},design:{path:'design.md',source:${JSON.stringify(options.templateSource ?? 'package')}},tasks:{path:'tasks.md',source:${JSON.stringify(options.templateSource ?? 'package')}}}
};
if (command === 'templates' && ${JSON.stringify(options.driftExecutable ?? false)}) {
  const fs = require('node:fs');
  fs.unlinkSync(${JSON.stringify(join(root, 'bin', 'openspec'))});
  fs.symlinkSync('openspec-b', ${JSON.stringify(join(root, 'bin', 'openspec'))});
}
console.log(JSON.stringify(values[command] ?? values.instructions));
`;
  if (options.driftExecutable) {
    await writeFile(join(root, 'bin', 'openspec-a'), program, { mode: 0o755 });
    await writeFile(join(root, 'bin', 'openspec-b'), program, { mode: 0o755 });
    await symlink('openspec-a', join(root, 'bin', 'openspec'));
  } else {
    await writeFile(join(root, 'bin', 'openspec'), program, { mode: 0o755 });
  }
  return root;
}

function invoke(root) {
  return spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--executable', join(root, 'bin', 'openspec')], { encoding: 'utf8' });
}

function invokeBootstrap(root, options = {}) {
  const schema = options.schema === false ? [] : ['--schema', 'spec-driven'];
  return spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--bootstrap', ...schema, '--executable', join(root, 'bin', 'openspec')], { encoding: 'utf8' });
}

function assertFailure(result, code, options = {}) {
  const failure = JSON.parse(result.stderr);
  assert.equal(failure.code, code);
  assert.equal(failure.requiredVersion, '1.8.0');
  if (options.executable !== false) assert.equal(typeof failure.executable, 'string');
  if (options.detectedVersion !== false) assert.equal(typeof failure.detectedVersion, 'string');
  if (options.failedContract) assert.equal(failure.failedContract, options.failedContract);
  assert.equal(typeof failure.remediation.action, 'string');
  assert.match(failure.remediation.rerun, /openspec-preflight\.mjs --change x/);
}
