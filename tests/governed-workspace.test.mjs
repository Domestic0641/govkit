import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { execFileSync, execSync, spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import {
  classifyPrimaryWorkspaces, evaluateGitPlacement, inspectGitCheckout, inspectPaseoComparison, inspectPaseoCreationState, inspectRegisteredWorktrees, parseWorkspaceInventory, prepareCanonicalBranch, provisionWorkspace, reconcileProvisioning,
  renderManualCommand, resolvePaseoLauncher, workspaceCreateArgs, parseProjectInventory, resolveProjectWorkspace, resolveOrCreateProject, validateBranchPrefix,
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

test('branch-off command binds repository, base, new branch, slug and title', () => {
  assert.deepEqual(workspaceCreateArgs({ repository: '/repo', branch: 'change/x', baseRef: 'refs/heads/default', slug: 'x', title: 'change/x' }), [
    'workspace', 'create', '--json', '--path', '/repo', '--isolation', 'worktree', '--mode', 'branch-off', '--base', 'refs/heads/default', '--new-branch', 'change/x', '--worktree-slug', 'x', '--title', 'change/x',
  ]);
});

test('unoccupied existing-branch checkout omits comparison arguments and attachment is unsupported', () => {
  assert.deepEqual(workspaceCreateArgs({ route: 'checkout-branch', repository: '/repo', branch: 'change/x', slug: 'x', title: 'change/x' }), [
    'workspace', 'create', '--json', '--path', '/repo', '--isolation', 'worktree', '--mode', 'checkout-branch', '--branch', 'change/x', '--worktree-slug', 'x', '--title', 'change/x',
  ]);
  assert.throws(() => workspaceCreateArgs({ route: 'attach', repository: '/repo', branch: 'change/x', slug: 'x', title: 'change/x' }), /Unsupported workspace creation route/u);
});

test('manual commands are exact on Linux and Windows', () => {
  const args = workspaceCreateArgs({ repository: '/repo with space', branch: 'change/x', baseRef: 'refs/heads/default', slug: 'x', title: 'change/x' });
  assert.match(renderManualCommand({ launcher: { executable: '/usr/bin/paseo', invocation: 'direct' }, args, platform: 'linux' }), /^'\/usr\/bin\/paseo' 'workspace'/u);
  assert.equal(
    renderManualCommand({ launcher: { executable: 'C:\\npm\\paseo.cmd', invocation: 'cmd' }, args: ['--version'], platform: 'win32' }),
    `"${process.env.ComSpec ?? 'cmd.exe'}" /d /s /v:off /c ""C:\\npm\\paseo.cmd" "--version""`,
  );
});

test('rendered Windows cmd command transports branch-off arguments and spaced paths natively', { skip: process.platform !== 'win32' }, () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk paseo command '));
  const launcherPath = join(directory, 'paseo.cmd');
  const capturePath = join(directory, 'capture.mjs');
  try {
    writeFileSync(capturePath, 'process.stdout.write(JSON.stringify(process.argv.slice(2)));\n');
    writeFileSync(launcherPath, '@echo off\r\nnode "%~dp0capture.mjs" %*\r\n');
    const args = workspaceCreateArgs({ repository: 'C:\\source repo', branch: 'change/x', baseRef: 'refs/heads/trunk', slug: 'x', title: 'change/x' });
    const command = renderManualCommand({ launcher: { executable: launcherPath, invocation: 'cmd' }, args, platform: 'win32' });
    assert.deepEqual(JSON.parse(execSync(command, { encoding: 'utf8' })), args);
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

test('provisioning reuses exact state and admits qualified existing-branch routes', () => {
  const inventory = [{ workspaceId: 'w1', cwd: '/repo/w', title: 'change/x', isolation: 'worktree' }];
  const worktrees = [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }];
  const request = { inventory, worktrees, branch: 'change/x', checkpoint: 'abc', title: 'change/x' };
  assert.equal(reconcileProvisioning(request).status, 'ready');
  assert.equal(reconcileProvisioning({ ...request, title: 'change/y' }).reason, 'title-mismatch');
  assert.equal(reconcileProvisioning({ ...request, route: 'occupied' }).status, 'ready');
  const foreign = { ...request, inventory: [], route: 'occupied' };
  assert.deepEqual([reconcileProvisioning(foreign).status, reconcileProvisioning(foreign).reason, reconcileProvisioning(foreign).manualEligible], ['conflict', 'existing-checkout-without-workspace', false]);
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [], branch: 'change/x', checkpoint: 'abc', defaultCheckpoint: 'abc', attempted: false }).manualEligible, true);
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [], branch: 'change/x', checkpoint: 'abc', branchCheckpoint: 'abc', route: 'checkout-branch', attempted: false }).status, 'absent');
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [{ cwd: '/repo/existing', branch: 'change/x', checkpoint: 'abc' }], branch: 'change/x', checkpoint: 'abc', branchCheckpoint: 'abc', route: 'occupied', attempted: false }).reason, 'existing-checkout-without-workspace');
  assert.equal(reconcileProvisioning({ inventory: [{ workspaceId: 'old', cwd: '/repo/old', title: 'change/x' }], worktrees: [], branch: 'change/x', checkpoint: 'abc', defaultCheckpoint: 'abc', title: 'change/x', attempted: false }).reason, 'target-workspace-occupied');
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [{ cwd: '/managed/x', branch: 'change/other', checkpoint: 'abc' }], branch: 'change/x', checkpoint: 'abc', defaultCheckpoint: 'abc', title: 'change/x', slug: 'x', attempted: false }).reason, 'target-path-occupied');
  assert.equal(reconcileProvisioning({ inventory: [], worktrees: [], branch: 'change/x', checkpoint: 'abc', attempted: true }).manualEligible, false);
});

test('automatic provisioning calls create once and recognizes delayed success', async () => {
  let reads = 0; let creates = 0; let clock = 0;
  const result = await provisionWorkspace({
    request: { branch: 'change/x', checkpoint: 'abc', title: 'change/x', baseRef: 'refs/heads/default', baseName: 'default' },
    readState: async () => ({ inventory: reads++ > 2 ? [{ workspaceId: 'w1', cwd: '/repo/w', title: 'change/x', isolation: 'worktree' }] : [], worktrees: reads > 3 ? [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }] : [], defaultCheckpoint: 'abc', comparison: reads > 3 ? { status: 'observed', baseRef: 'refs/heads/default', baseRefName: 'default' } : null }),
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
    readState: async () => ({ inventory: [], worktrees: [], defaultCheckpoint: 'abc' }),
    create: async () => { throw error; },
  });
  assert.equal(result.manualEligible, true);
  assert.equal(result.createAttempts, 0);
  assert.equal(result.createResult.beforeLaunch, true);
});

test('fresh precheck stops when the default advances before creation', async () => {
  let reads = 0; let creates = 0;
  const result = await provisionWorkspace({
    request: { branch: 'change/x', checkpoint: 'abc', title: 'change/x' },
    readState: async () => ({ inventory: [], worktrees: [], defaultCheckpoint: reads++ === 0 ? 'abc' : 'def' }),
    create: async () => { creates += 1; },
  });
  assert.equal(result.reason, 'default-checkpoint-mismatch');
  assert.equal(result.createAttempts, 0);
  assert.equal(creates, 0);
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

test('caller branch prefix is accepted, mismatched or defaulted by both library functions', () => {
  const spawn = (_command, args) => {
    const gitArgs = args.slice(2);
    if (gitArgs.at(-1) === 'abc^{commit}') return { status: 0, stdout: 'abc\n' };
    if (gitArgs[0] === 'symbolic-ref') return { status: 0, stdout: 'trunk\n' };
    if (gitArgs.at(-1) === 'refs/heads/trunk') return { status: 0, stdout: 'abc\n' };
    return { status: 1, stdout: '' };
  };
  const request = { repositoryRoot: '/repo', change: 'x', checkpoint: 'abc', spawn };
  assert.equal(prepareCanonicalBranch({ ...request, branch: 'job/x', branchPrefix: 'job' }).ref, 'refs/heads/job/x');
  assert.equal(inspectPaseoCreationState({ ...request, branch: 'job/x', branchPrefix: 'job' }).branchRef, 'refs/heads/job/x');
  for (const fn of [prepareCanonicalBranch, inspectPaseoCreationState]) {
    assert.throws(() => fn({ ...request, branch: 'change/x', branchPrefix: 'job' }), /Canonical branch mismatch: expected job\/x/u);
    assert.throws(() => fn({ ...request, branch: 'job/x' }), /Canonical branch mismatch: expected change\/x/u);
  }
});

test('branch prefix validation refuses unsafe segments', () => {
  assert.equal(validateBranchPrefix('job'), 'job');
  for (const bad of ['', 'a/b', 'a..b', 'a@{b', 'a b', 'a\tb', 'a~', 'a^', 'a:', 'a?', 'a*', 'a[', 'a]', 'a\\b', '-a', '.a', 'a.lock', 'a.', undefined]) {
    assert.throws(() => validateBranchPrefix(bad), /Unsafe --branch-prefix/u, JSON.stringify(bad));
  }
});

test('CLI --branch-prefix verifies a prefixed checkout and refuses unsafe prefixes before any effect', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-branch-prefix-'));
  const repository = join(directory, 'repository');
  const workspace = join(directory, 'workspace');
  try {
    execFileSync('git', ['init', '-b', 'default', repository]);
    execFileSync('git', ['-C', repository, 'commit', '--allow-empty', '-m', 'fixture']);
    const checkpoint = execFileSync('git', ['-C', repository, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    execFileSync('git', ['-C', repository, 'worktree', 'add', '-b', 'job/x', workspace]);
    const helper = resolve('.openspec-kit/bin/paseo-workspace.mjs');
    const env = { ...process.env, PI_CODING_AGENT_DIR: join(directory, 'pi-agent'), PASEO_CLI: '/must-not-run', PASEO_AGENT_CWD: workspace };
    const args = [helper, '--repository', repository, '--change', 'x', '--checkpoint', checkpoint];
    const verified = JSON.parse(execFileSync(process.execPath, [...args, '--verify-session', '--branch-prefix', 'job'], { cwd: workspace, encoding: 'utf8', env }));
    assert.equal(verified.branch, 'job/x');
    assert.equal(verified.result.status, 'ready-for-scaffold');
    const before = execFileSync('git', ['-C', repository, 'for-each-ref'], { encoding: 'utf8' });
    const unsafe = spawnSync(process.execPath, [...args, '--apply', '--branch-prefix', 'a/b'], { cwd: workspace, encoding: 'utf8', env });
    assert.equal(unsafe.status, 1);
    assert.match(unsafe.stderr, /Unsafe --branch-prefix/u);
    assert.equal(execFileSync('git', ['-C', repository, 'for-each-ref'], { encoding: 'utf8' }), before);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('native Git preparation and placement require no Paseo launcher', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-native-workspace-'));
  const repository = join(directory, 'repository');
  const workspace = join(directory, 'workspace');
  try {
    execFileSync('git', ['init', '-b', 'default', repository]);
    execFileSync('git', ['-C', repository, 'commit', '--allow-empty', '-m', 'fixture']);
    const checkpoint = execFileSync('git', ['-C', repository, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    assert.equal(prepareCanonicalBranch({ repositoryRoot: repository, change: 'x', branch: 'change/x', checkpoint, apply: true }).status, 'created');
    execFileSync('git', ['-C', repository, 'worktree', 'add', workspace, 'change/x']);
    const checkout = inspectGitCheckout(workspace);
    const placement = evaluateGitPlacement({ checkout, worktrees: inspectRegisteredWorktrees(repository), branch: 'change/x', checkpoint });
    assert.equal(placement.outcome, 'placed-here');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('creation inspection qualifies an alternate local default and preserves an existing branch', () => {
  const calls = [];
  const spawn = (_command, args) => {
    const gitArgs = args.slice(2);
    calls.push(gitArgs);
    if (gitArgs.at(-1) === 'abc^{commit}') return { status: 0, stdout: 'abc\n' };
    if (gitArgs[0] === 'symbolic-ref') return { status: 0, stdout: 'trunk\n' };
    if (gitArgs.at(-1) === 'refs/heads/trunk') return { status: 0, stdout: 'abc\n' };
    if (gitArgs.at(-1) === 'refs/heads/change/x') return { status: 0, stdout: 'abc\n' };
    return { status: 2, stdout: '' };
  };
  assert.deepEqual(inspectPaseoCreationState({ repositoryRoot: '/repo', change: 'x', branch: 'change/x', checkpoint: 'abc', spawn }), {
    defaultBranch: 'trunk', defaultRef: 'refs/heads/trunk', defaultCheckpoint: 'abc', branchRef: 'refs/heads/change/x', branchCheckpoint: 'abc',
  });
  assert.throws(() => inspectPaseoCreationState({ repositoryRoot: '/repo', change: 'x', branch: 'change/y', checkpoint: 'abc', spawn }), /Canonical branch mismatch/u);
  assert.equal(calls.some(args => args[0] === 'update-ref'), false);
});

test('comparison inspection accepts recognized metadata and rejects a redirected path', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-paseo-metadata-'));
  const gitDir = join(directory, '.git');
  const metadataPath = join(gitDir, 'paseo', 'worktree.json');
  try {
    const spawn = (_command, args) => args.includes('--absolute-git-dir')
      ? { status: 0, stdout: `${gitDir}\n` }
      : { status: 0, stdout: `${metadataPath}\n` };
    mkdirSync(join(gitDir, 'paseo'), { recursive: true });
    writeFileSync(metadataPath, JSON.stringify({ version: 2, baseRefName: 'trunk', baseRef: 'refs/heads/trunk', runtime: { worktreePort: 1234 } }));
    assert.deepEqual(inspectPaseoComparison(directory, { spawn }), {
      status: 'observed', baseRefName: 'trunk', baseRef: 'refs/heads/trunk', version: 2, metadataPath,
    });
    const redirected = (_command, args) => args.includes('--absolute-git-dir')
      ? { status: 0, stdout: `${gitDir}\n` }
      : { status: 0, stdout: `${join(directory, 'other.json')}\n` };
    assert.equal(inspectPaseoComparison(directory, { spawn: redirected }).reason, 'unsafe-metadata-path');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('new creation requires the exact comparison while legacy reuse does not', () => {
  const inventory = [{ workspaceId: 'w1', cwd: '/repo/w', title: 'change/x', isolation: 'worktree' }];
  const worktrees = [{ cwd: '/repo/w', branch: 'change/x', checkpoint: 'abc' }];
  const request = { inventory, worktrees, branch: 'change/x', checkpoint: 'abc', title: 'change/x', baseRef: 'refs/heads/trunk', baseName: 'trunk' };
  assert.equal(reconcileProvisioning(request).status, 'ready');
  assert.equal(reconcileProvisioning({ ...request, attempted: true, comparison: { status: 'observed', baseRefName: 'change/x', baseRef: 'refs/heads/change/x' } }).reason, 'comparison-mismatch');
  assert.equal(reconcileProvisioning({ ...request, attempted: true, comparison: { status: 'unavailable', reason: 'metadata-shape-unsupported' } }).reason, 'metadata-shape-unsupported');
  assert.equal(reconcileProvisioning({ ...request, route: 'checkout-branch', attempted: true, comparison: { status: 'unavailable', reason: 'metadata-unreadable' } }).status, 'ready');
});

test('exact handoff push and fetch preserve the referenced checkpoint under a later remote tip', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-handoff-'));
  const remote = join(directory, 'remote.git');
  const sender = join(directory, 'sender');
  const receiver = join(directory, 'receiver');
  try {
    execFileSync('git', ['init', '--bare', remote]);
    execFileSync('git', ['init', '-b', 'main', sender]);
    writeFileSync(join(sender, 'f.txt'), 'base\n');
    execFileSync('git', ['-C', sender, 'add', 'f.txt']);
    execFileSync('git', ['-C', sender, 'commit', '-m', 'base']);
    execFileSync('git', ['-C', sender, 'switch', '-c', 'change/x']);
    writeFileSync(join(sender, 'f.txt'), 'change\n');
    execFileSync('git', ['-C', sender, 'commit', '-am', 'change']);
    const checkpoint = execFileSync('git', ['-C', sender, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    execFileSync('git', ['-C', sender, 'remote', 'add', 'origin', remote]);
    execFileSync('git', ['-C', sender, 'push', 'origin', `${checkpoint}:refs/heads/change/x`]);
    const remoteTip = execFileSync('git', ['-C', sender, 'ls-remote', '--heads', 'origin', 'refs/heads/change/x'], { encoding: 'utf8' }).split(/\s/u)[0];
    assert.equal(remoteTip, checkpoint);
    execFileSync('git', ['init', receiver]);
    execFileSync('git', ['-C', receiver, 'remote', 'add', 'origin', remote]);
    execFileSync('git', ['-C', receiver, 'fetch', 'origin', 'refs/heads/change/x:refs/remotes/origin/change/x']);
    execFileSync('git', ['-C', receiver, 'cat-file', '-e', `${checkpoint}^{commit}`]);
    execFileSync('git', ['-C', receiver, 'merge-base', '--is-ancestor', checkpoint, 'refs/remotes/origin/change/x']);
    writeFileSync(join(sender, 'f.txt'), 'descendant\n');
    execFileSync('git', ['-C', sender, 'commit', '-am', 'descendant']);
    execFileSync('git', ['-C', sender, 'push', 'origin', 'HEAD:refs/heads/change/x']);
    execFileSync('git', ['-C', receiver, 'fetch', 'origin', 'refs/heads/change/x:refs/remotes/origin/change/x']);
    execFileSync('git', ['-C', receiver, 'merge-base', '--is-ancestor', checkpoint, 'refs/remotes/origin/change/x']);
    assert.notEqual(execFileSync('git', ['-C', receiver, 'rev-parse', 'refs/remotes/origin/change/x'], { encoding: 'utf8' }).trim(), checkpoint);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('helper leaves the branch absent and delegates branch-off creation to Paseo', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-paseo-transition-'));
  const repository = join(directory, 'repository');
  const workspace = join(directory, 'workspace');
  const launcherScript = join(directory, 'paseo.mjs');
  const launcher = process.platform === 'win32' ? join(directory, 'paseo.cmd') : join(directory, 'paseo');
  const attempts = join(directory, 'attempts');
  try {
    execFileSync('git', ['init', '-b', 'default', repository]);
    writeFileSync(join(repository, 'README.md'), 'fixture\n');
    execFileSync('git', ['-C', repository, 'add', 'README.md']);
    execFileSync('git', ['-C', repository, 'commit', '-m', 'fixture']);
    const checkpoint = execFileSync('git', ['-C', repository, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    writeFileSync(launcherScript, `#!/usr/bin/env node
import { appendFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2);
if (args[0] === 'project' && args[1] === 'ls') {
  process.stdout.write(JSON.stringify([{ projectId: 'p1', name: 'repository', path: process.env.TEST_REPOSITORY }]));
  process.exit(0);
}
if (args[0] !== 'workspace') process.exit(2);
if (args[1] === 'ls') {
  const value = existsSync(process.env.TEST_ATTEMPTS) ? [{ workspaceId: 'w1', cwd: process.env.TEST_WORKSPACE, name: 'change/x', project: 'repository', isolation: 'worktree' }] : [];
  process.stdout.write(JSON.stringify(value));
} else if (args[1] === 'create') {
  appendFileSync(process.env.TEST_ATTEMPTS, 'create\\n');
  if (args[args.indexOf('--project') + 1] !== 'p1') process.exit(4);
  if (args[args.indexOf('--mode') + 1] !== 'branch-off' || args[args.indexOf('--base') + 1] !== 'refs/heads/default' || args[args.indexOf('--new-branch') + 1] !== 'change/x') process.exit(3);
  execFileSync('git', ['-C', process.env.TEST_REPOSITORY, 'worktree', 'add', '-b', 'change/x', process.env.TEST_WORKSPACE, 'refs/heads/default']);
  const gitDir = execFileSync('git', ['-C', process.env.TEST_WORKSPACE, 'rev-parse', '--absolute-git-dir'], { encoding: 'utf8' }).trim();
  const { mkdirSync, writeFileSync } = await import('node:fs');
  mkdirSync(gitDir + '/paseo', { recursive: true });
  writeFileSync(gitDir + '/paseo/worktree.json', JSON.stringify({ version: 1, baseRefName: 'default', baseRef: 'refs/heads/default' }));
  process.stdout.write(JSON.stringify({ workspaceId: 'w1' }));
} else process.exit(2);
`);
    if (process.platform === 'win32') writeFileSync(launcher, '@echo off\r\nnode "%~dp0paseo.mjs" %*\r\n');
    else writeFileSync(launcher, `#!/bin/sh\nexec node "${launcherScript}" "$@"\n`);
    chmodSync(launcherScript, 0o755);
    chmodSync(launcher, 0o755);
    const helper = resolve('.openspec-kit/bin/paseo-workspace.mjs');
    const agentDir = join(directory, 'pi-agent'); mkdirSync(agentDir);
    const env = { ...process.env, PI_CODING_AGENT_DIR: agentDir, PASEO_CLI: launcher, TEST_REPOSITORY: repository, TEST_WORKSPACE: workspace, TEST_ATTEMPTS: attempts };
    const baseArgs = [helper, '--repository', repository, '--change', 'x', '--branch', 'change/x', '--checkpoint', checkpoint, '--title', 'change/x'];
    assert.throws(() => execFileSync(process.execPath, [...baseArgs.slice(0, -1), 'Readable title', '--apply'], { encoding: 'utf8', env, stdio: 'pipe' }), /--title must equal the branch/);
    assert.equal(existsSync(attempts) ? readFileSync(attempts, 'utf8') : '', '');
    const readOnly = JSON.parse(execFileSync(process.execPath, baseArgs, { encoding: 'utf8', env }));
    assert.equal(readOnly.creationState.branchCheckpoint, null);
    assert.equal(execFileSync('git', ['-C', repository, 'branch', '--list', 'change/x'], { encoding: 'utf8' }).trim(), '');
    const originalHead = execFileSync('git', ['-C', repository, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
    const applied = JSON.parse(execFileSync(process.execPath, [...baseArgs, '--apply'], { encoding: 'utf8', env }));
    assert.equal(applied.creationState.branchCheckpoint, null);
    assert.equal(applied.result.status, 'ready');
    assert.equal(applied.result.piTrust.status, 'no-saved-decision');
    assert.equal(existsSync(join(agentDir, 'trust.json')), false);
    assert.equal(existsSync(join(agentDir, 'settings.json')), false);
    assert.equal(applied.result.createAttempts, 1);
    assert.equal(readFileSync(attempts, 'utf8'), 'create\n');
    assert.equal(execFileSync('git', ['-C', repository, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim(), originalHead);
    assert.equal(execFileSync('git', ['-C', repository, 'rev-parse', 'change/x'], { encoding: 'utf8' }).trim(), checkpoint);
    assert.equal(resolve(execFileSync('git', ['-C', workspace, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()), resolve(workspace));
    assert.equal(execFileSync('git', ['-C', workspace, 'status', '--porcelain'], { encoding: 'utf8' }).trim(), '');
    assert.equal(execFileSync('git', ['-C', repository, 'ls-tree', '-r', '--name-only', 'change/x'], { encoding: 'utf8' }).includes('openspec/changes/x'), false);
    const destination = JSON.parse(execFileSync(process.execPath, baseArgs, { cwd: workspace, encoding: 'utf8', env }));
    assert.equal(destination.creationState.branchCheckpoint, checkpoint);
    assert.equal(destination.result.status, 'ready');
    assert.equal(destination.result.createAttempts, 0);
    const trustPath = join(agentDir, 'trust.json');
    const trustedBytes = JSON.stringify({ [workspace]: true }); writeFileSync(trustPath, trustedBytes);
    const session = JSON.parse(execFileSync(process.execPath, [...baseArgs, '--verify-session'], { cwd: workspace, encoding: 'utf8', env: { ...env, PASEO_AGENT_CWD: workspace, PASEO_CLI: '/must-not-run' } }));
    assert.equal(session.result.status, 'ready-for-scaffold');
    assert.equal(session.result.piTrust.status, 'trusted');
    assert.equal(readFileSync(trustPath, 'utf8'), trustedBytes);
    writeFileSync(trustPath, '{');
    const unknown = JSON.parse(execFileSync(process.execPath, [...baseArgs, '--verify-session'], { cwd: workspace, encoding: 'utf8', env: { ...env, PASEO_AGENT_CWD: workspace, PASEO_CLI: '/must-not-run' } }));
    assert.equal(unknown.result.status, 'ready-for-scaffold');
    assert.equal(unknown.result.piTrust.status, 'unknown');
    assert.equal(readFileSync(trustPath, 'utf8'), '{');
    assert.throws(() => execFileSync(process.execPath, [...baseArgs, '--verify-session'], { cwd: workspace, encoding: 'utf8', env: { ...env, PASEO_AGENT_CWD: repository, PASEO_CLI: '/must-not-run' }, stdio: 'pipe' }));
    const selfCheck = (cwd, hosted) => {
      const run = spawnSync(process.execPath, [...baseArgs, '--verify-session'], { cwd, encoding: 'utf8', env: { ...env, PASEO_AGENT_CWD: hosted, PASEO_CLI: '/must-not-run' } });
      return JSON.parse(run.stdout).result;
    };
    // An Initiate session started in the source checkout, or with no hosted cwd, must not continue in place (HA-P14).
    assert.equal(selfCheck(repository, repository).status, 'blocked');
    assert.equal(selfCheck(workspace, '').reason, 'hosted-session-cwd-mismatch');
    // A command-only cwd in the workspace does not count as session placement.
    assert.equal(selfCheck(workspace, repository).reason, 'hosted-session-cwd-mismatch');
    const foreign = join(directory, 'foreign checkout');
    execFileSync('git', ['-C', repository, 'worktree', 'add', '-b', 'change/y', foreign, 'refs/heads/default']);
    const occupiedArgs = [helper, '--repository', repository, '--change', 'y', '--branch', 'change/y', '--checkpoint', checkpoint, '--title', 'change/y', '--apply'];
    const occupied = JSON.parse(execFileSync(process.execPath, occupiedArgs, { encoding: 'utf8', env }));
    assert.equal(occupied.route, 'occupied');
    assert.equal(occupied.result.reason, 'existing-checkout-without-workspace');
    assert.equal(occupied.result.createAttempts, 0);
    assert.equal(occupied.manual.command, null);
    assert.equal(readFileSync(attempts, 'utf8'), 'create\n');
    assert.equal(execFileSync('git', ['-C', foreign, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), checkpoint);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('default-checkout entry delegates an existing unoccupied branch to Paseo before any ordinary worktree', () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-paseo-existing-transfer-'));
  const repository = join(directory, 'repository');
  const workspace = join(directory, 'workspace');
  const launcherScript = join(directory, 'paseo.mjs');
  const launcher = process.platform === 'win32' ? join(directory, 'paseo.cmd') : join(directory, 'paseo');
  const attempts = join(directory, 'attempts');
  try {
    execFileSync('git', ['init', '-b', 'default', repository]);
    writeFileSync(join(repository, 'README.md'), 'fixture\n');
    execFileSync('git', ['-C', repository, 'add', 'README.md']);
    execFileSync('git', ['-C', repository, 'commit', '-m', 'fixture']);
    const checkpoint = execFileSync('git', ['-C', repository, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    execFileSync('git', ['-C', repository, 'branch', 'change/existing', checkpoint]);
    assert.equal(execFileSync('git', ['-C', repository, 'worktree', 'list', '--porcelain'], { encoding: 'utf8' }).match(/^worktree /gmu)?.length, 1);
    writeFileSync(launcherScript, `#!/usr/bin/env node
import { appendFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2);
if (args[0] === 'project' && args[1] === 'ls') {
  process.stdout.write(JSON.stringify([{ projectId: 'p1', name: 'repository', path: process.env.TEST_REPOSITORY }]));
  process.exit(0);
}
if (args[0] !== 'workspace') process.exit(2);
if (args[1] === 'ls') {
  const value = existsSync(process.env.TEST_ATTEMPTS) ? [{ workspaceId: 'existing-w1', cwd: process.env.TEST_WORKSPACE, name: 'change/existing', project: 'repository', isolation: 'worktree' }] : [];
  process.stdout.write(JSON.stringify(value));
} else if (args[1] === 'create') {
  appendFileSync(process.env.TEST_ATTEMPTS, 'create\\n');
  if (args[args.indexOf('--project') + 1] !== 'p1') process.exit(4);
  if (args[args.indexOf('--mode') + 1] !== 'checkout-branch' || args[args.indexOf('--branch') + 1] !== 'change/existing' || args.includes('--base')) process.exit(3);
  execFileSync('git', ['-C', process.env.TEST_REPOSITORY, 'worktree', 'add', process.env.TEST_WORKSPACE, 'change/existing']);
  process.stdout.write(JSON.stringify({ workspaceId: 'existing-w1' }));
} else process.exit(2);
`);
    if (process.platform === 'win32') writeFileSync(launcher, '@echo off\r\nnode "%~dp0paseo.mjs" %*\r\n');
    else writeFileSync(launcher, `#!/bin/sh\nexec node "${launcherScript}" "$@"\n`);
    chmodSync(launcherScript, 0o755);
    chmodSync(launcher, 0o755);
    const helper = resolve('.openspec-kit/bin/paseo-workspace.mjs');
    const env = { ...process.env, PASEO_CLI: launcher, TEST_REPOSITORY: repository, TEST_WORKSPACE: workspace, TEST_ATTEMPTS: attempts };
    const args = [helper, '--repository', repository, '--change', 'existing', '--branch', 'change/existing', '--checkpoint', checkpoint, '--title', 'change/existing', '--apply'];
    const applied = JSON.parse(execFileSync(process.execPath, args, { cwd: repository, encoding: 'utf8', env }));
    assert.equal(applied.route, 'checkout-branch');
    assert.equal(applied.result.status, 'ready');
    assert.equal(applied.result.createAttempts, 1);
    assert.equal(readFileSync(attempts, 'utf8'), 'create\n');
    const records = execFileSync('git', ['-C', repository, 'worktree', 'list', '--porcelain'], { encoding: 'utf8' });
    assert.equal(records.match(/^worktree /gmu)?.length, 2);
    assert.ok(records.replaceAll('\\', '/').includes(`worktree ${workspace.replaceAll('\\', '/')}`));
    assert.equal(execFileSync('git', ['-C', repository, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim(), 'default');
    assert.equal(execFileSync('git', ['-C', workspace, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), checkpoint);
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


test('project/workspace resolution admits only unique canonical membership', () => {
  const projects = parseProjectInventory([{ projectId: 'p1', name: 'repository', path: '/source/repository' }]);
  const inventory = [{ workspaceId: 'w1', cwd: '/work/change', project: 'repository' }];
  const request = { projects, inventory, repositoryRoot: '/source/repository', worktreeRoot: '/work/change' };
  assert.equal(resolveProjectWorkspace(request).workspace.workspaceId, 'w1');
  assert.equal(resolveProjectWorkspace({ ...request, projects: [] }).reason, 'project-missing');
  assert.equal(resolveProjectWorkspace({ ...request, projects: [...projects, ...projects] }).reason, 'duplicate-projects');
  assert.equal(resolveProjectWorkspace({ ...request, inventory: [...inventory, ...inventory] }).reason, 'duplicate-workspaces');
  assert.equal(resolveProjectWorkspace({ ...request, inventory: [{ ...inventory[0], project: 'other' }] }).reason, 'workspace-project-mismatch');
  assert.equal(resolveProjectWorkspace({ ...request, projects: [{ ...projects[0], name: 'wrong' }] }).reason, 'project-name-mismatch');
  assert.throws(() => parseProjectInventory('[{}]'), /malformed/);
});

test('missing project creates once; ambiguous completion reconciles without retry', async () => {
  for (const ambiguity of [false, true]) {
    let creates = 0;
    const project = { projectId: 'p1', name: 'repository', path: '/source/repository' };
    const options = {
      repositoryRoot: '/source/repository', apply: true,
      readProjects: async () => creates ? [project] : [],
      createProject: async () => { creates++; if (ambiguity) throw new Error('timeout'); return project; },
    };
    assert.equal((await resolveOrCreateProject(options)).status, 'ready');
    assert.equal(creates, 1);
    assert.equal((await resolveOrCreateProject(options)).createAttempts, 0);
    assert.equal(creates, 1);
  }
  let creates = 0;
  const unresolved = await resolveOrCreateProject({ repositoryRoot: '/source/repository', apply: true,
    readProjects: async () => [], createProject: async () => { creates++; throw new Error('timeout'); } });
  assert.equal(unresolved.status, 'ambiguous');
  assert.equal(creates, 1);
});

test('provisioning binds an explicit project without changing the remaining vector', () => {
  const request = { repository: '/repo', branch: 'change/x', baseRef: 'refs/heads/main', slug: 'x', title: 'change/x' };
  assert.deepEqual(workspaceCreateArgs({ ...request, project: 'p1' }), [...workspaceCreateArgs(request), '--project', 'p1']);
});
