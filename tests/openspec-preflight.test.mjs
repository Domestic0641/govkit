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
if (args[0] === '--version') { console.log(${JSON.stringify(version)}); process.exit(0); }
const commands = ${JSON.stringify(realConfig.commands)};
if (args[1] === '--help') { if (command === ${JSON.stringify(options.missingCommand ?? '')}) { console.log('Usage: openspec'); } else { console.log('Usage: openspec ' + command); } process.exit(0); }
if (command === ${JSON.stringify(options.failingCommand ?? '')}) { console.error('probe failed'); process.exit(2); }
if (command === ${JSON.stringify(options.invalidJsonCommand ?? '')}) { console.log('{'); process.exit(0); }
const values = {
 status:{changeName:'x',schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{},actionContext:{},artifacts:[],root:${options.incompleteStatusRoot ? "{}" : `{path:${JSON.stringify(root)},source:'nearest'}`}},
 instructions:{changeName:'x',schemaName:'spec-driven',contextFiles:{},progress:{},tasks:[],state:'ready',instruction:'x',root:{}},
 show:{id:'x',deltaCount:0,deltas:[]}, doctor:${options.malformedContract === 'doctor' ? "{root:{path:'x'},status:[]}" : `{root:{path:${JSON.stringify(root)},healthy:${JSON.stringify(options.doctorHealthy ?? true)}},status:${JSON.stringify(options.doctorStatus ?? [])}}`},
 context:{root:{path:${JSON.stringify(options.contextRoot ?? root)},role:'openspec_root'},status:[]},
 schemas:[{name:'spec-driven',artifacts:['proposal','specs','design','tasks'],source:${JSON.stringify(options.schemaSource ?? 'package')}}],
 templates:{proposal:{path:'proposal.md',source:${JSON.stringify(options.templateSource ?? 'package')}},specs:{path:'spec.md',source:${JSON.stringify(options.templateSource ?? 'package')}},design:{path:'design.md',source:${JSON.stringify(options.templateSource ?? 'package')}},tasks:{path:'tasks.md',source:${JSON.stringify(options.templateSource ?? 'package')}}}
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
