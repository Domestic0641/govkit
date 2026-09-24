import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

function git(cwd, ...args) {
  const result = spawnSync('git', ['-C', cwd, ...args], {
    encoding: 'utf8',
    env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' },
  });
  return { ok: result.status === 0, value: result.stdout.trim(), error: result.stderr.trim() };
}
function must(cwd, ...args) {
  const result = git(cwd, ...args);
  assert.equal(result.ok, true, `${args.join(' ')}: ${result.error}`);
  return result.value;
}
function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'osgk-advisory-publish-'));
  const remote = join(root, 'remote.git');
  const local = join(root, 'local');
  must(root, 'init', '--bare', remote);
  must(root, 'init', local);
  must(local, 'config', 'user.email', 'test@example.invalid');
  must(local, 'config', 'user.name', 'Test');
  must(local, 'checkout', '-b', 'change/advisory');
  must(local, 'commit', '--allow-empty', '-m', 'base');
  must(local, 'remote', 'add', 'origin', remote);
  must(local, 'push', 'origin', 'HEAD:refs/heads/change/advisory');
  const base = must(local, 'rev-parse', 'HEAD');
  must(local, 'commit', '--allow-empty', '-m', 'review checkpoint');
  const checkpoint = must(local, 'rev-parse', 'HEAD');
  return { root, remote, local, base, checkpoint, branch: 'change/advisory' };
}
// Mirrors only deterministic Operations predicates. Route and authority come from
// the owner request and External Advisory, not from this Git fixture.
function transfer(f, { authorized = true, remote = f.remote, expected = f.base, historySafe = true, verify = true } = {}) {
  if (!authorized || !historySafe || !remote) return { handoff: false, pushes: 0 };
  const observed = git(f.local, 'ls-remote', '--heads', remote, `refs/heads/${f.branch}`);
  if (!observed.ok) return { handoff: false, pushes: 0 };
  const current = observed.value.split(/\s/u)[0];
  if (current !== expected || !git(f.local, 'merge-base', '--is-ancestor', current, f.checkpoint).ok) return { handoff: false, pushes: 0 };
  const pushed = git(f.local, 'push', remote, `${f.checkpoint}:refs/heads/${f.branch}`);
  if (!pushed.ok) return { handoff: false, pushes: 1 };
  if (verify === 'mismatch') must(f.remote, 'update-ref', `refs/heads/${f.branch}`, f.base);
  const after = verify ? git(f.local, 'ls-remote', '--heads', remote, `refs/heads/${f.branch}`) : { ok: false };
  return { handoff: after.ok && after.value.split(/\s/u)[0] === f.checkpoint, pushes: 1 };
}

test('qualified outbound review request publishes once and verifies before handoff', () => {
  const f = fixture();
  try {
    // The request is to route external Change Review; it contains no push command.
    const ownerRequest = 'Route external Change Review for this checkpoint';
    assert.match(ownerRequest, /Route external Change Review/u);
    assert.doesNotMatch(ownerRequest, /push/u);
    assert.deepEqual(transfer(f), { handoff: true, pushes: 1 });
    assert.equal(must(f.local, 'ls-remote', '--heads', f.remote, `refs/heads/${f.branch}`).split(/\s/u)[0], f.checkpoint);
  } finally { rmSync(f.root, { recursive: true, force: true }); }
});

test('generic transfer cannot infer authority and unsafe or unverifiable transfer has no handoff', () => {
  for (const variant of ['no-authority', 'ambiguous', 'history', 'divergent', 'push-failure', 'no-verification', 'verification-mismatch']) {
    const f = fixture();
    try {
      let options = {};
      if (variant === 'no-authority') options = { authorized: false };
      if (variant === 'ambiguous') options = { remote: null };
      if (variant === 'history') options = { historySafe: false };
      if (variant === 'divergent') {
        const peer = join(f.root, 'peer');
        must(f.root, 'clone', f.remote, peer);
        must(peer, 'config', 'user.email', 'test@example.invalid');
        must(peer, 'config', 'user.name', 'Peer');
        must(peer, 'checkout', '-b', f.branch, `origin/${f.branch}`);
        must(peer, 'commit', '--allow-empty', '-m', 'independent remote change');
        must(peer, 'push', 'origin', `HEAD:refs/heads/${f.branch}`);
        options = { expected: must(peer, 'rev-parse', 'HEAD') };
      }
      if (variant === 'push-failure') {
        must(f.remote, 'config', 'receive.denyNonFastForwards', 'true');
        must(f.remote, 'config', 'receive.denyDeletes', 'true');
        const hook = join(f.remote, 'hooks', 'pre-receive');
        writeFileSync(hook, '#!/bin/sh\nexit 1\n'); chmodSync(hook, 0o755);
      }
      if (variant === 'no-verification') options = { verify: false };
      if (variant === 'verification-mismatch') options = { verify: 'mismatch' };
      const result = transfer(f, options);
      assert.equal(result.handoff, false, variant);
      assert.ok(result.pushes <= 1, variant);
    } finally { rmSync(f.root, { recursive: true, force: true }); }
  }
});
