import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { mkdtemp as makeTemp, mkdir, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test, { after } from 'node:test';

const tempRoots = new Set();
const fixturePrimaries = new Map();
const mkdtemp = async (...args) => {
  const root = await makeTemp(...args);
  tempRoots.add(root);
  return root;
};
after(async () => Promise.all([...tempRoots].map((root) => rm(root, { recursive: true, force: true }))));
import { completePreflight, resolveExecutable, run, serializeWindowsCommand } from '../.openspec-kit/bin/openspec-preflight.mjs';

test('shared complete reports require exact package identity while legacy remains compatible', () => {
  const report = {
    ok: true, status: 'ready', executable: '/runtime/openspec.js',
    version: '1.8.0', requiredVersion: '1.8.0', repositoryIdentity: '/project',
    packageIdentity: '@fission-ai/openspec@1.8.0', doctor: { healthy: true },
    schema: { name: 'spec-driven', source: 'package', artifacts: ['tasks'] },
    templates: { tasks: { path: '/runtime/tasks.md', source: 'package' } },
    admissionMode: 'existing-change',
    changeDependentChecks: { status: 'passed', instructionsApply: 'passed', instructionsArchive: 'passed' },
    runtime: {
      cli: '/runtime/openspec.js', packagePath: '/runtime/package.json', node: '/node',
      generation: 'generation', directory: '/runtime', projectRoot: '/project', cwd: '/project',
      version: '1.8.0', descriptorDigest: 'a'.repeat(64), packageDigest: 'b'.repeat(64), cliDigest: 'c'.repeat(64),
    },
  };
  assert.equal(completePreflight(report, true), true);
  for (const packageIdentity of ['unknown', 'other@1.8.0', '@fission-ai/openspec@1.14.1', '']) {
    assert.equal(completePreflight({ ...report, packageIdentity }, true), false, packageIdentity);
  }
  const { runtime, ...legacy } = report;
  assert.equal(completePreflight({ ...legacy, packageIdentity: 'unknown' }, false), true);
});

const script = resolve('.openspec-kit/bin/openspec-preflight.mjs');
const realConfig = JSON.parse(await readFile('.openspec-kit/config/openspec-compatibility.json', 'utf8'));

// Keep this suite hermetic: the Paseo placement gate must not depend on the host
// that happens to run the tests. New Paseo cases supply their evidence explicitly.
delete process.env.PASEO_AGENT_ID;
delete process.env.PASEO_AGENT_CWD;

test('Windows PATH lookup uses PATHEXT candidates and selects the npm cmd launcher', async () => {
  const attempts = [];
  const resolved = await resolveExecutable('openspec', {
    platform: 'win32',
    env: { Path: 'C:\\npm;D:\\tools', PATHEXT: '.EXE;.CMD' },
    accessFn: async candidate => {
      attempts.push(candidate);
      if (candidate.toLowerCase() !== 'c:\\npm\\openspec.cmd') throw Object.assign(new Error('missing'), { code: 'ENOENT' });
    },
  });
  assert.equal(resolved, 'C:\\npm\\openspec.CMD');
  assert.deepEqual(attempts, ['C:\\npm\\openspec.EXE', 'C:\\npm\\openspec.CMD']);
  assert.doesNotMatch(attempts.join('\n'), /\\openspec$/m);
});

test('Windows absolute and backslash paths are explicit, including spaces', async () => {
  for (const requested of ['C:\\Program Files\\npm\\openspec.cmd', '.\\local tools\\openspec.cmd']) {
    const attempts = [];
    const resolved = await resolveExecutable(requested, {
      platform: 'win32',
      env: { PATH: 'Z:\\ignored', PATHEXT: '.CMD;.EXE' },
      accessFn: async candidate => { attempts.push(candidate); },
    });
    assert.equal(resolved, requested);
    assert.deepEqual(attempts, [requested]);
  }
});

test('missing Windows targets fail after ordered native candidates', async () => {
  const attempts = [];
  const failure = await captureReportedFailureAsync(() => resolveExecutable('openspec', {
    platform: 'win32',
    env: { PATH: 'C:\\npm', PATHEXT: '.EXE;.CMD' },
    accessFn: async candidate => {
      attempts.push(candidate);
      throw Object.assign(new Error('missing'), { code: 'ENOENT' });
    },
  }));
  assert.equal(failure.code, 'command_missing');
  assert.deepEqual(attempts, ['C:\\npm\\openspec.EXE', 'C:\\npm\\openspec.CMD']);
});

test('Windows cmd invocation uses the restricted deterministic command contract', () => {
  let observed;
  const result = run('C:\\Program Files\\npm\\openspec.cmd', ['status', '--change', 'valid-name', '--json'], true, {
    platform: 'win32',
    env: { ComSpec: 'C:\\Windows\\System32\\cmd.exe' },
    cwd: 'C:\\project',
    spawnSyncFn: (command, args, options) => {
      observed = { command, args, options };
      return { status: 0, signal: null, stdout: '{}', stderr: '' };
    },
  });
  assert.equal(result.status, 0);
  assert.equal(observed.command, 'C:\\Windows\\System32\\cmd.exe');
  assert.deepEqual(observed.args, [
    '/d', '/s', '/v:off', '/c',
    '""C:\\Program Files\\npm\\openspec.cmd" status --change valid-name --json"',
  ]);
  assert.equal(observed.options.env.ComSpec, 'C:\\Windows\\System32\\cmd.exe');
  assert.equal(observed.options.windowsVerbatimArguments, true);
});

test('Windows cmd serialization rejects unsupported paths and dynamic tokens', () => {
  const pathFailure = captureReportedFailure(() => serializeWindowsCommand('C:\\bad%path\\openspec.cmd', ['--version']));
  assert.equal(pathFailure.code, 'unsafe_command_path');
  const tokenFailure = captureReportedFailure(() => serializeWindowsCommand('C:\\npm\\openspec.cmd', ['status', '--change', 'bad&name']));
  assert.equal(tokenFailure.code, 'unsafe_command_argument');
  assert.equal(tokenFailure.token, 'bad&name');
});

test('launch failures without output retain process facts in one diagnostic', () => {
  const failure = captureReportedFailure(() => run('C:\\npm\\openspec.cmd', ['--version'], true, {
    platform: 'win32',
    env: {},
    spawnSyncFn: () => ({
      status: null,
      signal: null,
      error: Object.assign(new Error('spawn failed'), { code: 'ENOENT' }),
      stdout: undefined,
      stderr: undefined,
    }),
  }));
  assert.equal(failure.code, 'command_failed');
  assert.equal(failure.errorCode, 'ENOENT');
  assert.equal(failure.status, null);
  assert.equal(failure.commandType, 'cmd');
  assert.equal('stdout' in failure, false);
  assert.equal('stderr' in failure, false);
});

test('non-Windows execution stays on the direct path', () => {
  let observed;
  run('/usr/bin/openspec', ['--version'], true, {
    platform: 'linux',
    env: {},
    spawnSyncFn: (command, args, options) => {
      observed = { command, args, options };
      return { status: 0, signal: null, stdout: '1.8.0\n', stderr: '' };
    },
  });
  assert.equal(observed.command, '/usr/bin/openspec');
  assert.deepEqual(observed.args, ['--version']);
  assert.equal('windowsVerbatimArguments' in observed.options, false);
});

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
  const fixture = await createFixture('1.8.0', { callLog, primaryOnly: true });
  const result = invokeBootstrap(fixture);
  assert.equal(result.status, 0, result.stderr);
  const admission = JSON.parse(result.stdout);
  assert.equal(admission.admissionMode, 'bootstrap');
  assert.equal(admission.schema.name, 'spec-driven');
  assert.equal(admission.placement.placement.outcome, 'bootstrap-source-only');
  assert.equal(admission.placement.placement.mutationAuthorized, false);
  assert.notEqual(spawnSync('git', ['show-ref', '--verify', '--quiet', 'refs/heads/change/x'], { cwd: fixture }).status, 0);
  await assert.rejects(readFile(join(fixture, 'scaffold-name')), { code: 'ENOENT' });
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

});

test('direct root reports its real repository identity', async () => {
  const fixture = await createFixture('1.8.0');
  const result = invoke(fixture);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).repositoryIdentity, await realpath(fixture));
});

test('aliased root agrees with direct upstream roots in ordinary and bootstrap modes', async t => {
  const fixture = await createFixture('1.8.0');
  const alias = join(await mkdtemp(join(tmpdir(), 'osgk-alias-')), 'checkout');
  try { await symlink(fixture, alias, 'dir'); }
  catch (error) {
    if (['EPERM', 'EACCES', 'ENOSYS', 'ENOTSUP'].includes(error.code)) {
      t.skip(`Symbolic links unavailable: ${error.code}`);
      return;
    }
    throw error;
  }
  for (const result of [invoke(alias), invokeBootstrap(alias)]) {
    assert.equal(result.status, 0, result.stderr);
    assert.equal(JSON.parse(result.stdout).repositoryIdentity, await realpath(fixture));
  }
});

test('real separate Doctor root keeps the mismatch failure', async () => {
  const doctorRoot = await mkdtemp(join(tmpdir(), 'osgk-other-root-'));
  const result = invokeBootstrap(await createFixture('1.8.0', { doctorRoot }));
  assert.notEqual(result.status, 0);
  assertFailure(result, 'doctor_root_mismatch', { failedContract: 'doctor.root' });
  assert.equal(JSON.parse(result.stderr).doctorRoot, doctorRoot);
});

test('nonexistent Doctor root fails closed with its role and path', async () => {
  const doctorRoot = join(await mkdtemp(join(tmpdir(), 'osgk-missing-root-')), 'missing');
  const result = invokeBootstrap(await createFixture('1.8.0', { doctorRoot }));
  assert.notEqual(result.status, 0);
  assertFailure(result, 'root_unresolvable', { failedContract: 'root.doctor' });
  const failure = JSON.parse(result.stderr);
  assert.equal(failure.role, 'doctor');
  assert.equal(failure.path, doctorRoot);
  assert.equal(failure.reason, 'ENOENT');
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

  const invalid = spawnFixture(fixture, ['new', 'change', 'invalid!']);
  assert.notEqual(invalid.status, 0);
  assert.doesNotMatch(invalid.stderr, /renamed/i);
  await assert.rejects(readFile(join(fixture, 'scaffold-name')), { code: 'ENOENT' });

  const scaffold = spawnFixture(fixture, ['new', 'change', 'x']);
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
  const contextRoot = await mkdtemp(join(tmpdir(), 'osgk-other-root-'));
  const fixture = await createFixture('1.8.0', { incompleteStatusRoot: true, contextRoot });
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
  // These synthetic executables exercise retained legacy admission, not shared packages.
  const legacyConfig = { ...realConfig, contractRevision: 'openspec-1.8-v1', requiredOpenSpecVersion: '1.8.0' }; // Explicit older-kit fixture, independent of the source pin.
  delete legacyConfig.runtimeDescriptor;
  await writeFile(join(root, '.openspec-kit', 'config', 'openspec-compatibility.json'), JSON.stringify(legacyConfig));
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

test('generic Git placement admits the exact change worktree without consulting Paseo', async () => {
  const fixture = await createFixture('1.8.0');
  const result = invoke(fixture);
  assert.equal(result.status, 0, result.stderr);
  const admission = JSON.parse(result.stdout);
  assert.equal(admission.placement.placement.outcome, 'placed-here');
  assert.equal('paseo' in admission, false);
});

test('generic Git placement refuses mutation from the primary checkout', async () => {
  const fixture = await createFixture('1.8.0');
  const result = invoke(fixture, { cwd: fixturePrimaries.get(fixture) });
  assert.notEqual(result.status, 0);
  const failure = JSON.parse(result.stderr);
  assert.equal(failure.code, 'governed_placement_missing');
  assert.equal(failure.placement.reason, 'wrong-worktree');
});

test('Paseo environment and launcher failures are neutral to generic Git placement', async () => {
  const fixture = await createFixture('1.8.0');
  const result = invoke(fixture, { env: { PASEO_AGENT_ID: 'stale', PASEO_AGENT_CWD: '/wrong', PASEO_CLI: '/missing' } });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).placement.placement.outcome, 'placed-here');
});

test('generic Git placement stops when the canonical branch checkpoint moves', async () => {
  const fixture = await createFixture('1.8.0');
  gitRun(fixture, ['checkout', '--detach']);
  const primary = fixturePrimaries.get(fixture);
  gitRun(primary, ['checkout', 'change/x']);
  await writeFile(join(primary, 'advanced.txt'), 'advanced\n');
  gitRun(primary, ['add', 'advanced.txt']);
  gitRun(primary, ['commit', '-m', 'advance']);
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  const failure = JSON.parse(result.stderr);
  assert.equal(failure.code, 'governed_placement_missing');
  assert.equal(failure.placement.reason, 'primary-checkout-mutation-refused');
});

test('generic Git placement stops during an active Git operation', async () => {
  const fixture = await createFixture('1.8.0');
  const marker = gitRun(fixture, ['rev-parse', '--git-path', 'MERGE_HEAD']);
  await writeFile(resolve(fixture, marker), `${gitRun(fixture, ['rev-parse', 'HEAD'])}\n`);
  const result = invoke(fixture);
  assert.notEqual(result.status, 0);
  const failure = JSON.parse(result.stderr);
  assert.equal(failure.code, 'governed_placement_missing');
  assert.equal(failure.placement.reason, 'active-git-operation');
  assert.equal(failure.placement.operation, 'merge');
});

async function createFixture(version, options = {}) {
  const primary = await mkdtemp(join(tmpdir(), 'osgk-preflight-primary-'));
  const root = options.primaryOnly ? primary : `${primary}-wt`;
  if (!options.primaryOnly) tempRoots.add(root);
  fixturePrimaries.set(root, primary);
  spawnSync('git', ['init', '-q'], { cwd: primary });
  spawnSync('git', ['commit', '--allow-empty', '-m', 'base'], { cwd: primary });
  spawnSync('git', ['branch', '-M', 'main'], { cwd: primary });
  if (!options.primaryOnly) spawnSync('git', ['worktree', 'add', '-b', 'change/x', root, 'main'], { cwd: primary });
  await mkdir(join(root, 'bin'), { recursive: true });
  await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
  // These synthetic executables exercise retained legacy admission, not shared packages.
  const legacyConfig = { ...realConfig, contractRevision: 'openspec-1.8-v1', requiredOpenSpecVersion: '1.8.0' }; // Explicit older-kit fixture, independent of the source pin.
  delete legacyConfig.runtimeDescriptor;
  await writeFile(join(root, '.openspec-kit', 'config', 'openspec-compatibility.json'), JSON.stringify(legacyConfig));
  const nodeProgram = `#!/usr/bin/env node
const args = process.argv.slice(2); const command = args[0];
const fs = require('node:fs');
const fixtureRoot = process.env.OSGK_FIXTURE_ROOT || ${JSON.stringify(root)};
${options.callLog ? `if (args[1] !== '--help' && command !== '--version') fs.appendFileSync(${JSON.stringify(options.callLog)}, command + '\\n');` : ''}
if (args[0] === '--version') { console.log(${JSON.stringify(version)}); process.exit(0); }
const commands = ${JSON.stringify(realConfig.commands)};
if (args[1] === '--help') { if (command === ${JSON.stringify(options.missingCommand ?? '')}) { console.log('Usage: openspec'); } else { console.log('Usage: openspec ' + command); } process.exit(0); }
if (command === 'new' && args[1] === 'change') {
  if (!/^[a-z][a-z0-9-]*$/.test(args[2] ?? '')) { console.error('invalid change name'); process.exit(2); }
  fs.writeFileSync(require('node:path').join(fixtureRoot, 'scaffold-name'), args[2]); console.log('scaffolded'); process.exit(0);
}
if (command === ${JSON.stringify(options.failingCommand ?? '')}) { console.error('probe failed'); process.exit(2); }
if (command === ${JSON.stringify(options.invalidJsonCommand ?? '')}) { console.log('{'); process.exit(0); }
const values = {
 status:{changeName:'x',schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{},actionContext:{},artifacts:[],root:${options.incompleteStatusRoot ? "{}" : `{path:fixtureRoot,source:'nearest'}`}},
 instructions:{changeName:'x',schemaName:'spec-driven',contextFiles:{},progress:{},tasks:[],state:'ready',instruction:'x',root:{}},
 show:{id:'x',deltaCount:0,deltas:[]}, doctor:${options.malformedContract === 'doctor' ? "{root:{path:'x'},status:[]}" : `{root:{path:${options.doctorRoot ? JSON.stringify(options.doctorRoot) : 'fixtureRoot'},healthy:${JSON.stringify(options.doctorHealthy ?? true)}},status:${options.wrongTypeContract === 'doctor' ? '{}' : JSON.stringify(options.doctorStatus ?? [])}}`},
 context:{root:{path:${options.contextRoot ? JSON.stringify(options.contextRoot) : 'fixtureRoot'},role:'openspec_root'},status:[]},
 list:${options.malformedContract === 'list' ? '{}' : options.wrongTypeContract === 'list' ? '{changes:{}}' : `{changes:${JSON.stringify((options.existingChange ? [{ name: options.existingChange }] : []))}}`},
 schemas:${options.wrongTypeContract === 'schemas' ? '{}' : `[{name:'spec-driven',artifacts:${options.wrongTypeContract === 'schema-artifacts' ? '{}' : "['proposal','specs','design','tasks']"},source:${JSON.stringify(options.schemaSource ?? 'package')}}]`},
 templates:{proposal:${options.wrongTypeContract === 'templates' ? '[]' : `{path:'proposal.md',source:${JSON.stringify(options.templateSource ?? 'package')}}`},specs:{path:'spec.md',source:${JSON.stringify(options.templateSource ?? 'package')}},design:{path:'design.md',source:${JSON.stringify(options.templateSource ?? 'package')}},tasks:{path:'tasks.md',source:${JSON.stringify(options.templateSource ?? 'package')}}}
};
if (command === 'templates' && ${JSON.stringify(options.driftExecutable ?? false)}) {
  const fs = require('node:fs');
  const active = ${JSON.stringify(join(root, 'bin', 'openspec'))};
  fs.rmSync(active, { recursive: true, force: true });
  fs.symlinkSync(${JSON.stringify(process.platform === 'win32' ? join(root, 'bin', 'openspec-b') : 'openspec-b')}, active, ${JSON.stringify(process.platform === 'win32' ? 'junction' : 'file')});
}
console.log(JSON.stringify(values[command] ?? values.instructions));
`;
  // Off Windows the fake is a shell script: the Node form paid a Node start for each of the
  // 10 to 20 probes of every preflight run. Both print the same responses.
  const program = process.platform === 'win32' ? nodeProgram : shellProgram(root, version, options);
  if (process.platform === 'win32') {
    const names = options.driftExecutable ? ['openspec-a', 'openspec-b'] : ['openspec-a'];
    for (const name of names) {
      const directory = join(root, 'bin', name); await mkdir(directory);
      await writeFile(join(directory, 'openspec.cjs'), program);
      await writeFile(join(directory, 'openspec.cmd'), '@echo off\r\nnode "%~dp0openspec.cjs" %*\r\n');
    }
    await symlink(join(root, 'bin', 'openspec-a'), join(root, 'bin', 'openspec'), 'junction');
  } else if (options.driftExecutable) {
    await writeFile(join(root, 'bin', 'openspec-a'), program, { mode: 0o755 });
    await writeFile(join(root, 'bin', 'openspec-b'), program, { mode: 0o755 });
    await symlink('openspec-a', join(root, 'bin', 'openspec'));
  } else {
    await writeFile(join(root, 'bin', 'openspec'), program, { mode: 0o755 });
  }
  return root;
}

// Shell form of the fake `openspec` for non-Windows hosts. The responses are computed here as
// the same JSON the Node form prints; the fixture root is read from OSGK_FIXTURE_ROOT at run time.
function shellProgram(root, version, options) {
  const ROOT = '\u0000ROOT\u0000';
  const templateSource = options.templateSource ?? 'package';
  const values = {
    status: { changeName: 'x', schemaName: 'spec-driven', isPlanningComplete: true, artifactPaths: {}, actionContext: {}, artifacts: [], root: options.incompleteStatusRoot ? {} : { path: ROOT, source: 'nearest' } },
    instructions: { changeName: 'x', schemaName: 'spec-driven', contextFiles: {}, progress: {}, tasks: [], state: 'ready', instruction: 'x', root: {} },
    show: { id: 'x', deltaCount: 0, deltas: [] },
    doctor: options.malformedContract === 'doctor' ? { root: { path: 'x' }, status: [] }
      : { root: { path: options.doctorRoot ?? ROOT, healthy: options.doctorHealthy ?? true }, status: options.wrongTypeContract === 'doctor' ? {} : options.doctorStatus ?? [] },
    context: { root: { path: options.contextRoot ?? ROOT, role: 'openspec_root' }, status: [] },
    list: options.malformedContract === 'list' ? {} : options.wrongTypeContract === 'list' ? { changes: {} }
      : { changes: options.existingChange ? [{ name: options.existingChange }] : [] },
    schemas: options.wrongTypeContract === 'schemas' ? {}
      : [{ name: 'spec-driven', artifacts: options.wrongTypeContract === 'schema-artifacts' ? {} : ['proposal', 'specs', 'design', 'tasks'], source: options.schemaSource ?? 'package' }],
    templates: {
      proposal: options.wrongTypeContract === 'templates' ? [] : { path: 'proposal.md', source: templateSource },
      specs: { path: 'spec.md', source: templateSource }, design: { path: 'design.md', source: templateSource }, tasks: { path: 'tasks.md', source: templateSource },
    },
  };
  const quote = (text) => `'${text.replaceAll("'", "'\\''")}'`;
  // A shell word that prints the JSON, with the fixture root spliced in from "$R".
  const word = (json) => json.split(JSON.stringify(ROOT).slice(1, -1)).map(quote).join('"$R"');
  const cases = Object.entries(values).map(([name, value]) => `  ${name}) printf '%s\\n' ${word(JSON.stringify(value))};;`).join('\n');
  const active = join(root, 'bin', 'openspec');
  const invalid = options.invalidJsonCommand ? `if [ "$c" = ${quote(options.invalidJsonCommand)} ]; then echo '{'; exit 0; fi\n` : '';
  const failing = options.failingCommand ? `if [ "$c" = ${quote(options.failingCommand)} ]; then echo 'probe failed' >&2; exit 2; fi\n` : '';
  const drift = options.driftExecutable ? `if [ "$c" = templates ]; then rm -rf ${quote(active)}; ln -s openspec-b ${quote(active)}; fi\n` : '';
  const log = options.callLog ? `if [ "$2" != --help ] && [ "$c" != --version ]; then echo "$c" >> ${quote(options.callLog)}; fi\n` : '';
  return `#!/bin/sh
c="$1"
R="\${OSGK_FIXTURE_ROOT:-${root}}"
${log}if [ "$c" = --version ]; then echo ${quote(version)}; exit 0; fi
if [ "$2" = --help ]; then
  if [ "$c" = ${quote(options.missingCommand ?? '')} ]; then echo 'Usage: openspec'; else echo "Usage: openspec $c"; fi
  exit 0
fi
if [ "$c" = new ] && [ "$2" = change ]; then
  case "$3" in ''|[!a-z]*|*[!a-z0-9-]*) echo 'invalid change name' >&2; exit 2;; esac
  printf '%s' "$3" > "$R/scaffold-name"; echo scaffolded; exit 0
fi
${failing}${invalid}${drift}case "$c" in
${cases}
  *) printf '%s\\n' ${word(JSON.stringify(values.instructions))};;
esac
`;
}

function invoke(fixture, options = {}) {
  const root = String(fixture);
  const cwd = options.cwd ?? root;
  const executable = process.platform === 'win32' ? join(root, 'bin', 'openspec', 'openspec.cmd') : join(root, 'bin', 'openspec');
  return spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--executable', executable], { encoding: 'utf8', cwd, env: { ...process.env, ...options.env } });
}

function spawnFixture(root, args) {
  const executable = process.platform === 'win32' ? join(root, 'bin', 'openspec', 'openspec.cmd') : join(root, 'bin', 'openspec');
  if (process.platform !== 'win32') return spawnSync(executable, args, { encoding: 'utf8' });
  return spawnSync(process.env.COMSPEC ?? 'cmd.exe', ['/d', '/s', '/v:off', '/c', `""${executable}" ${args.join(' ')}"`], { encoding: 'utf8', windowsVerbatimArguments: true });
}

function invokeBootstrap(root, options = {}) {
  root = String(root);
  const schema = options.schema === false ? [] : ['--schema', 'spec-driven'];
  const executable = process.platform === 'win32' ? join(root, 'bin', 'openspec', 'openspec.cmd') : join(root, 'bin', 'openspec');
  return spawnSync(process.execPath, [script, '--root', root, '--change', 'x', '--bootstrap', ...schema, '--executable', executable], { encoding: 'utf8', cwd: root });
}

const gitRun = (cwd, args) => {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
};

async function createPaseoFixture({ branch = true, change = 'x', duplicateWorkspaces = false, listBehavior = 'ok', publishedRemote = null } = {}) {
  const root = await createFixture('1.8.0');
  await writeFile(join(root, 'base.txt'), 'base\n');
  gitRun(root, ['add', '-A']);
  gitRun(root, ['commit', '-m', 'base']);
  gitRun(root, ['branch', '-M', 'main']);
  let worktree = null;
  const workspaces = [{ workspaceId: 'wks_local', project: 'fixture', name: 'Local', isolation: 'local', cwd: root }];
  if (branch) {
    worktree = `${root}-wt`;
    tempRoots.add(worktree);
    gitRun(root, ['worktree', 'add', '-b', `change/${change}`, worktree, 'main']);
    workspaces.push({ workspaceId: 'wks_change', project: 'fixture', name: 'Change', isolation: 'worktree', cwd: worktree });
  }
  if (duplicateWorkspaces) {
    const second = `${root}-wt2`;
    tempRoots.add(second);
    gitRun(root, ['worktree', 'add', '--force', second, `change/${change}`]);
    workspaces.push({ workspaceId: 'wks_change_2', project: 'fixture', name: 'Change duplicate', isolation: 'worktree', cwd: second });
  }
  if (publishedRemote) {
    const { name = 'upstream' } = publishedRemote;
    gitRun(root, ['remote', 'add', name, `https://example.invalid/${name}.git`]);
    gitRun(root, ['update-ref', `refs/remotes/${name}/change/${change}`, gitRun(root, ['rev-parse', 'HEAD'])]);
  }
  const listBody = listBehavior === 'fail'
    ? `process.stderr.write('paseo workspace ls failed\\n'); process.exit(1);`
    : listBehavior === 'malformed'
      ? `process.stdout.write('not json'); process.exit(0);`
      : `process.stdout.write(JSON.stringify(${JSON.stringify(workspaces)})); process.exit(0);`;
  await writeFile(join(root, 'bin', 'paseo'), `#!/usr/bin/env node
const rawArgs = process.argv.slice(2);
const args = rawArgs[0] === '--host' ? rawArgs.slice(2) : rawArgs;
if (args[0] === 'workspace' && args[1] === 'ls') { ${listBody} }
if (args[0] === 'project' && args[1] === 'ls') { console.log('[]'); process.exit(0); }
if (args[0] === 'provider' && args[1] === 'ls') { console.log('[{"provider":"pi","enabled":"Enabled","status":"available"},{"provider":"codex","enabled":"Enabled","status":"available"}]'); process.exit(0); }
if (args[0] === 'ls') { console.log('[]'); process.exit(0); }
if (args[0] === '--version') { console.log('0.8.0'); process.exit(0); }
console.log('{}'); process.exit(0);
`, { mode: 0o755 });
  if (process.platform === 'win32') await writeFile(join(root, 'bin', 'paseo.cmd'), `@echo off\r\n"${process.execPath}" "%~dp0paseo" %*\r\n`);
  return { root, worktree, workspaces, change };
}

function invokePaseo(fixture, { cwd = fixture.root, change = fixture.change ?? 'x', bootstrap = false, env: overrides = {} } = {}) {
  const executable = process.platform === 'win32' ? join(fixture.root, 'bin', 'openspec', 'openspec.cmd') : join(fixture.root, 'bin', 'openspec');
  const args = [script, '--root', cwd, '--change', change, ...(bootstrap ? ['--bootstrap', '--schema', 'spec-driven'] : []), '--executable', executable];
  const env = {
    ...process.env,
    PATH: `${join(fixture.root, 'bin')}${delimiter}${process.env.PATH ?? ''}`,
    OSGK_FIXTURE_ROOT: cwd,
    PASEO_AGENT_ID: 'agent-fixture',
    PASEO_AGENT_CWD: cwd,
    PASEO_CLI: process.platform === 'win32' ? join(fixture.root, 'bin', 'paseo.cmd') : '',
    ...overrides,
  };
  return spawnSync(process.execPath, args, { encoding: 'utf8', cwd, env });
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

function captureReportedFailure(callback) {
  const originalWrite = process.stderr.write;
  let output = '';
  process.stderr.write = chunk => { output += String(chunk); return true; };
  try {
    assert.throws(callback, error => error?.osgkReported === true);
  } finally {
    process.stderr.write = originalWrite;
  }
  return JSON.parse(output);
}

async function captureReportedFailureAsync(callback) {
  const originalWrite = process.stderr.write;
  let output = '';
  process.stderr.write = chunk => { output += String(chunk); return true; };
  try {
    await assert.rejects(callback, error => error?.osgkReported === true);
  } finally {
    process.stderr.write = originalWrite;
  }
  return JSON.parse(output);
}
