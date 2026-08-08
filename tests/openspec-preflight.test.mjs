import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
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
  assert.equal(JSON.parse(result.stderr).code, 'doctor_unhealthy');
});

test('explicit Doctor error blocks and unknown warnings are preserved', async () => {
  const errorFixture = await createFixture('1.8.0', { doctorStatus: [{ severity: 'error', code: 'broken' }] });
  const errorResult = invoke(errorFixture);
  assert.notEqual(errorResult.status, 0);
  assert.equal(JSON.parse(errorResult.stderr).code, 'doctor_unhealthy');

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
  assert.equal(JSON.parse(result.stderr).code, 'context_unresolved');
});

test('schema and template provenance mismatch fails requalification', async () => {
  const schemaFixture = await createFixture('1.8.0', { schemaSource: 'project' });
  const schemaResult = invoke(schemaFixture);
  assert.notEqual(schemaResult.status, 0);
  assert.equal(JSON.parse(schemaResult.stderr).code, 'schema_provenance_mismatch');

  const templateFixture = await createFixture('1.8.0', { templateSource: 'project' });
  const templateResult = invoke(templateFixture);
  assert.notEqual(templateResult.status, 0);
  assert.equal(JSON.parse(templateResult.stderr).code, 'template_provenance_mismatch');
});

test('older runtime fails exact-version admission', async () => {
  const fixture = await createFixture('1.7.9');
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'version_mismatch');
  assert.equal(JSON.parse(result.stderr).requiredVersion, '1.8.0');
});

test('newer runtime also fails exact-version admission', async () => {
  const fixture = await createFixture('1.9.0');
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'version_mismatch');
});

test('missing executable fails with path facts', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-preflight-'));
  await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(root, '.openspec-kit', 'config', 'openspec-compatibility.json'), JSON.stringify(realConfig));
  const result = spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--executable', join(root, 'missing')], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'command_missing');
});

test('unverifiable version fails before command probes', async () => {
  const fixture = await createFixture('not-semver');
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'invalid_version');
});

test('exact runtime with a missing command fails command checks', async () => {
  const fixture = await createFixture('1.8.0', { missingCommand: 'doctor' });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'missing_command');
});

test('exact runtime with incompatible structured output fails contract checks', async () => {
  const fixture = await createFixture('1.8.0', { malformedContract: 'doctor' });
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'contract_mismatch');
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
const values = {
 status:{changeName:'x',schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{},actionContext:{},artifacts:[],root:${options.incompleteStatusRoot ? "{}" : `{path:${JSON.stringify(root)},source:'nearest'}`}},
 instructions:{changeName:'x',schemaName:'spec-driven',contextFiles:{},progress:{},tasks:[],state:'ready',instruction:'x',root:{}},
 show:{id:'x',deltaCount:0,deltas:[]}, doctor:${options.malformedContract === 'doctor' ? "{root:{path:'x'},status:[]}" : `{root:{path:${JSON.stringify(root)},healthy:${JSON.stringify(options.doctorHealthy ?? true)}},status:${JSON.stringify(options.doctorStatus ?? [])}}`},
 context:{root:{path:${JSON.stringify(options.contextRoot ?? root)},role:'openspec_root'},status:[]},
 schemas:[{name:'spec-driven',artifacts:['proposal','specs','design','tasks'],source:${JSON.stringify(options.schemaSource ?? 'package')}}],
 templates:{proposal:{path:'proposal.md',source:${JSON.stringify(options.templateSource ?? 'package')}},specs:{path:'spec.md',source:${JSON.stringify(options.templateSource ?? 'package')}},design:{path:'design.md',source:${JSON.stringify(options.templateSource ?? 'package')}},tasks:{path:'tasks.md',source:${JSON.stringify(options.templateSource ?? 'package')}}}
}; console.log(JSON.stringify(values[command] ?? values.instructions));
`;
  await writeFile(join(root, 'bin', 'openspec'), program, { mode: 0o755 });
  return root;
}

function invoke(root) {
  return spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--executable', join(root, 'bin', 'openspec')], { encoding: 'utf8' });
}
