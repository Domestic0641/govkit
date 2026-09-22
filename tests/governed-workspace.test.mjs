import assert from 'node:assert/strict';
import { execFileSync, execSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import {
  classifyPrimaryWorkspaces, evaluateGitPlacement, parseWorkspaceInventory, prepareCanonicalBranch, provisionWorkspace, reconcileProvisioning,
  renderManualCommand, resolvePaseoLauncher, workspaceCreateArgs,
} from '../.openspec-kit/lib/governed-workspace.mjs';

test('launcher resolution honors validated PASEO_CLI before PATH', () => {
  const checked = [];
  const result = resolvePaseoLauncher({ env: { PASEO_CLI: '/opt/paseo', PATH: '/ignored' }, platform: 'linux', access: value => checked.push(value) });
  assert.deepEqual(result, { executable: '/opt/paseo', source: 'PASEO_CLI', invocation: 'direct' });
  assert.deepEqual(checked, ['/opt/paseo']);
});

test('Windows PATH resolution finds a cmd shim with native invocation', () => {
  const result = resolvePaseoLauncher({ env: { Path: 'C:\\npm', PATHEXT: '.EXE;.CMD' }, platform: 'win32', access: value => { if (!value.endsWith('.CMD')) throw new Error('missing'); } });
  assert.equal(result.executable, 'C:\\npm\\paseo.CMD');
  assert.equal(result.invocation, 'cmd');
});

test('workspace inventory rejects malformed public JSON', () => {
  assert.throws(() => parseWorkspaceInventory('[{"workspaceId":1}]'), /item 0 is malformed/u);
  assert.equal(parseWorkspaceInventory('[{"workspaceId":"w1","cwd":"/tmp/w","name":"change/x"}]')[0].title, 'change/x');
});

test('checkout-branch command binds repository, branch, slug and title', () => {
  assert.deepEqual(workspaceCreateArgs({ repository: '/repo', branch: 'change/x', slug: 'x', title: 'change/x' }), [
    'workspace', 'create', '--json', '--path', '/repo', '--isolation', 'worktree', '--mode', 'checkout-branch', '--branch', 'change/x', '--worktree-slug', 'x', '--title', 'change/x',
  ]);
});

test('manual commands are exact on Linux and Windows', () => {
  const args = workspaceCreateArgs({ repository: '/repo with space', branch: 'change/x', slug: 'x', title: 'change/x' });
  assert.match(renderManualCommand({ launcher: { executable: '/usr/bin/paseo', invocation: 'direct' }, args, platform: 'linux' }), /^'\/usr\/bin\/paseo' 'workspace'/u);
  assert.equal(
    renderManualCommand({ launcher: { executable: 'C:\\npm\\paseo.cmd', invocation: 'cmd' }, args: ['--version'], platform: 'win32' }),
    `"${process.env.ComSpec ?? 'cmd.exe'}" /d /s /v:off /c ""C:\\npm\\paseo.cmd" "--version""`,
  );
});

test('rendered Windows cmd command executes a harmless version request natively', { skip: process.platform !== 'win32' }, () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk paseo command '));
  const launcherPath = join(directory, 'paseo.cmd');
  try {
    writeFileSync(launcherPath, '@echo off\r\nif "%~1"=="--version" (echo 0.8.0& exit /b 0)\r\nexit /b 2\r\n');
    const command = renderManualCommand({ launcher: { executable: launcherPath, invocation: 'cmd' }, args: ['--version'], platform: 'win32' });
    assert.equal(execSync(command, { encoding: 'utf8' }).trim(), '0.8.0');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('generic placement refuses primary, wrong and ambiguous worktrees but ignores dirt', () => {
  const checkout = { root: '/repo/w', repositoryRoot: '/repo', branch: 'change/x', checkpoint: 'abc', dirty: true };
  assert.equal(evaluateGitPlacement({ checkout, worktrees: [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }], branch: 'change/x', checkpoint: 'abc' }).outcome, 'placed-here');
  assert.equal(evaluateGitPlacement({ checkout: { ...checkout, root: '/repo', repositoryRoot: '/repo' }, worktrees: [{ cwd: '/repo', branch: 'change/x', checkpoint: 'abc' }], branch: 'change/x', checkpoint: 'abc' }).reason, 'primary-checkout-mutation-refused');
  assert.equal(evaluateGitPlacement({ checkout, worktrees: [], branch: 'change/x', checkpoint: 'abc' }).reason, 'branch-worktree-missing');
  assert.deepEqual(
    evaluateGitPlacement({ checkout: { ...checkout, activeOperation: 'rebase' }, worktrees: [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }], branch: 'change/x', checkpoint: 'abc' }),
    { outcome: 'blocked', reason: 'active-git-operation', operation: 'rebase', target: { cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' } },
  );
});

test('provisioning reuses exact state and never makes an ambiguous retry eligible', () => {
  const inventory = [{ workspaceId: 'w1', cwd: '/repo/w', title: 'change/x', isolation: 'worktree' }];
  const worktrees = [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }];
  const request = { inventory, worktrees, branch: 'change/x', checkpoint: 'abc', title: 'change/x' };
  assert.equal(reconcileProvisioning(request).status, 'ready');
  assert.equal(reconcileProvisioning({ ...request, title: 'change/y' }).reason, 'title-mismatch');
  assert.equal(reconcileProvisioning({ ...request, isolation: 'local' }).reason, 'isolation-mismatch');
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [], branch: 'change/x', checkpoint: 'abc', attempted: false }).manualEligible, true);
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [], branch: 'change/x', checkpoint: 'abc', attempted: true }).manualEligible, false);
});

test('automatic provisioning calls create once and recognizes delayed success', async () => {
  let reads = 0; let creates = 0; let clock = 0;
  const result = await provisionWorkspace({
    request: { branch: 'change/x', checkpoint: 'abc', title: 'change/x' },
    readState: async () => ({ inventory: reads++ > 1 ? [{ workspaceId: 'w1', cwd: '/repo/w', title: 'change/x', isolation: 'worktree' }] : [], worktrees: reads > 2 ? [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }] : [] }),
    create: async () => { creates += 1; return { workspaceId: 'w1' }; },
    now: () => clock,
    wait: async ms => { clock += ms; },
    timeoutMs: 10,
    intervalMs: 5,
  });
  assert.equal(result.status, 'ready');
  assert.equal(result.createAttempts, 1);
  assert.equal(creates, 1);
});

test('pre-launch create failure preserves eligible manual fallback', async () => {
  const error = new Error('spawn failed'); error.beforeLaunch = true;
  const result = await provisionWorkspace({
    request: { repositoryRoot: '/repo', branch: 'change/x', checkpoint: 'abc', title: 'change/x' },
    readState: async () => ({ inventory: [], worktrees: [] }),
    create: async () => { throw error; },
  });
  assert.equal(result.manualEligible, true);
  assert.equal(result.createAttempts, 0);
  assert.equal(result.createResult.beforeLaunch, true);
});

test('canonical branch preparation is read-only unless apply is selected', () => {
  const calls = [];
  const spawn = (_command, args) => {
    calls.push(args.slice(2));
    if (args[2] === 'rev-parse' && args[3] === '--verify' && args[4] === 'abc^{commit}') return { status: 0, stdout: 'abc\n' };
    if (args[2] === 'rev-parse') return { status: 1, stdout: '' };
    return { status: 0, stdout: '' };
  };
  const request = { repositoryRoot: '/repo', change: 'x', branch: 'change/x', checkpoint: 'abc', spawn };
  assert.deepEqual(prepareCanonicalBranch(request), { status: 'absent', ref: 'refs/heads/change/x', checkpoint: 'abc', mutated: false });
  assert.equal(calls.some(args => args[0] === 'update-ref'), false);
  assert.deepEqual(prepareCanonicalBranch({ ...request, apply: true }), { status: 'created', ref: 'refs/heads/change/x', checkpoint: 'abc', mutated: true });
  assert.deepEqual(calls.at(-1), ['update-ref', 'refs/heads/change/x', 'abc', '0000000000000000000000000000000000000000']);
});

test('canonical branch preparation rejects wrong identity, tip, and checkpoint object', () => {
  assert.throws(() => prepareCanonicalBranch({ repositoryRoot: '/repo', change: 'x', branch: 'change/y', checkpoint: 'abc' }), /Canonical branch mismatch/u);
  const invalidObject = () => ({ status: 1, stdout: '' });
  assert.throws(() => prepareCanonicalBranch({ repositoryRoot: '/repo', change: 'x', branch: 'change/x', checkpoint: 'abc', spawn: invalidObject }), /exact commit object/u);
  const wrongTip = (_command, args) => args.includes('abc^{commit}') ? { status: 0, stdout: 'abc\n' } : { status: 0, stdout: 'def\n' };
  assert.throws(() => prepareCanonicalBranch({ repositoryRoot: '/repo', change: 'x', branch: 'change/x', checkpoint: 'abc', spawn: wrongTip }), /checkpoint mismatch/u);
});

test('helper prepares an absent ref once and delegates worktree creation to Paseo', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-paseo-transition-'));
  const repository = join(directory, 'repository');
  const workspace = join(directory, 'workspace');
  const launcher = join(directory, 'paseo');
  const attempts = join(directory, 'attempts');
  try {
    execFileSync('git', ['init', '-b', 'default', repository]);
    execFileSync('git', ['-C', repository, 'config', 'user.email', 'test@example.invalid']);
    execFileSync('git', ['-C', repository, 'config', 'user.name', 'OSGK Test']);
    writeFileSync(join(repository, 'README.md'), 'fixture\n');
    execFileSync('git', ['-C', repository, 'add', 'README.md']);
    execFileSync('git', ['-C', repository, 'commit', '-m', 'fixture']);
    const checkpoint = execFileSync('git', ['-C', repository, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    writeFileSync(launcher, `#!/usr/bin/env node
import { appendFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2);
if (args[0] !== 'workspace') process.exit(2);
if (args[1] === 'ls') {
  const value = existsSync(process.env.TEST_ATTEMPTS) ? [{ workspaceId: 'w1', cwd: process.env.TEST_WORKSPACE, name: 'change/x', isolation: 'worktree' }] : [];
  process.stdout.write(JSON.stringify(value));
} else if (args[1] === 'create') {
  appendFileSync(process.env.TEST_ATTEMPTS, 'create\\n');
  execFileSync('git', ['-C', process.env.TEST_REPOSITORY, 'worktree', 'add', process.env.TEST_WORKSPACE, 'change/x']);
  process.stdout.write(JSON.stringify({ workspaceId: 'w1' }));
} else process.exit(2);
`);
    chmodSync(launcher, 0o755);
    const helper = resolve('.openspec-kit/bin/paseo-workspace.mjs');
    const env = { ...process.env, PASEO_CLI: launcher, TEST_REPOSITORY: repository, TEST_WORKSPACE: workspace, TEST_ATTEMPTS: attempts };
    const baseArgs = [helper, '--repository', repository, '--change', 'x', '--branch', 'change/x', '--checkpoint', checkpoint, '--title', 'change/x'];
    const readOnly = JSON.parse(execFileSync(process.execPath, baseArgs, { encoding: 'utf8', env }));
    assert.equal(readOnly.branchPreparation.status, 'absent');
    assert.equal(execFileSync('git', ['-C', repository, 'branch', '--list', 'change/x'], { encoding: 'utf8' }).trim(), '');
    const originalHead = execFileSync('git', ['-C', repository, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
    const applied = JSON.parse(execFileSync(process.execPath, [...baseArgs, '--apply'], { encoding: 'utf8', env }));
    assert.equal(applied.branchPreparation.status, 'created');
    assert.equal(applied.result.status, 'ready');
    assert.equal(applied.result.createAttempts, 1);
    assert.equal(readFileSync(attempts, 'utf8'), 'create\n');
    assert.equal(execFileSync('git', ['-C', repository, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim(), originalHead);
    assert.equal(execFileSync('git', ['-C', repository, 'rev-parse', 'change/x'], { encoding: 'utf8' }).trim(), checkpoint);
    assert.equal(execFileSync('git', ['-C', workspace, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim(), workspace);
    assert.equal(execFileSync('git', ['-C', workspace, 'status', '--porcelain'], { encoding: 'utf8' }).trim(), '');
    assert.equal(execFileSync('git', ['-C', repository, 'ls-tree', '-r', '--name-only', 'change/x'], { encoding: 'utf8' }).includes('openspec/changes/x'), false);
    const destination = JSON.parse(execFileSync(process.execPath, baseArgs, { cwd: workspace, encoding: 'utf8', env }));
    assert.equal(destination.branchPreparation.status, 'existing');
    assert.equal(destination.result.status, 'ready');
    assert.equal(destination.result.createAttempts, 0);
    const session = JSON.parse(execFileSync(process.execPath, [...baseArgs, '--verify-session'], { cwd: workspace, encoding: 'utf8', env: { ...env, PASEO_AGENT_CWD: workspace, PASEO_CLI: '/must-not-run' } }));
    assert.equal(session.result.status, 'ready-for-scaffold');
    assert.throws(() => execFileSync(process.execPath, [...baseArgs, '--verify-session'], { cwd: workspace, encoding: 'utf8', env: { ...env, PASEO_AGENT_CWD: repository, PASEO_CLI: '/must-not-run' }, stdio: 'pipe' }));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('duplicate primary records preserve one useful record and retain active ambiguity', () => {
  const inventory = [
    { workspaceId: 'a', cwd: '/repo', title: 'Local' },
    { workspaceId: 'b', cwd: '/repo', title: 'old' },
  ];
  const ready = classifyPrimaryWorkspaces({ inventory, primaryCwd: '/repo', activeWorkspaceIds: ['a'] });
  assert.equal(ready.preserve.workspaceId, 'a');
  assert.deepEqual(ready.archive.map(item => item.workspaceId), ['b']);
  assert.deepEqual(ready.rename, { workspaceId: 'a', title: 'default' });
  assert.equal(classifyPrimaryWorkspaces({ inventory, primaryCwd: '/repo', activeWorkspaceIds: ['a', 'b'] }).status, 'ambiguous');
});
