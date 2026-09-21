import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import {
  classifyPrimaryWorkspaces, evaluateGitPlacement, parseWorkspaceInventory, provisionWorkspace, reconcileProvisioning,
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
