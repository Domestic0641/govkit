import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const script = resolve('.openspec-kit/bin/openspec-preflight.mjs');
const realConfig = JSON.parse(await readFile('.openspec-kit/config/openspec-compatibility.json', 'utf8'));

test('exact minimum passes only bounded bootstrap after contracts pass', async () => {
  const fixture = await createFixture('1.8.0');
  const result = invoke(fixture, ['--bootstrap']);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).status, 'bootstrap');
});

test('older runtime fails before qualification', async () => {
  const fixture = await createFixture('1.7.9');
  const result = invoke(fixture, ['--bootstrap']);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'below_minimum');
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
  const result = invoke(fixture, ['--bootstrap']);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'invalid_version');
});

test('numerically sufficient runtime with a missing command fails contract checks', async () => {
  const fixture = await createFixture('1.9.0', { missingCommand: 'doctor' });
  const result = invoke(fixture, []);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'missing_command');
});

test('compatible newer runtime requires a matching qualification record', async () => {
  const fixture = await createFixture('1.9.0');
  const result = invoke(fixture, []);
  assert.notEqual(result.status, 0);
  assert.equal(JSON.parse(result.stderr).code, 'qualification_missing');
});

test('compatible newer runtime passes with an exact local qualification record', async () => {
  const fixture = await createFixture('1.9.0');
  const executablePath = await realpath(join(fixture, 'bin', 'openspec'));
  await mkdir(join(fixture, '.openspec-kit-state'), { recursive: true });
  await writeFile(join(fixture, '.openspec-kit-state', 'openspec-runtime-qualification.json'), JSON.stringify({
    status: 'qualified', runtimeVersion: '1.9.0', executablePath,
    packageIdentity: 'unknown', platform: process.platform, architecture: process.arch,
    repositoryIdentity: fixture, contractRevision: realConfig.contractRevision,
    generatedShapeRevision: realConfig.generatedShapeRevision, selectedTools: []
  }));
  const result = invoke(fixture, []);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).qualified, true);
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
 status:{changeName:'x',schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{},actionContext:{},artifacts:[],root:{}},
 instructions:{changeName:'x',schemaName:'spec-driven',contextFiles:{},progress:{},tasks:[],state:'ready',instruction:'x',root:{}},
 show:{id:'x',deltaCount:0,deltas:[]}, doctor:{root:{path:'x',healthy:true},status:[]},
 context:{root:{path:'x',role:'openspec_root'},status:[]}, schemas:[],
 templates:{proposal:{path:'x'},specs:{path:'x'},design:{path:'x'},tasks:{path:'x'}}
}; console.log(JSON.stringify(values[command] ?? values.instructions));
`;
  await writeFile(join(root, 'bin', 'openspec'), program, { mode: 0o755 });
  return root;
}

function invoke(root, extra) {
  return spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--executable', join(root, 'bin', 'openspec'), ...extra], { encoding: 'utf8' });
}
