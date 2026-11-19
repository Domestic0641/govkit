import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {acquireHostTestLock} from '../scripts/host-test-lock.mjs';
import {TEST_LIMITS} from '../scripts/test-inventory.mjs';
import {runTests, tierOptions} from '../scripts/test-rules.mjs';

const modulePath = fileURLToPath(new URL('../scripts/host-test-lock.mjs', import.meta.url));

// The runner sets OSGK_HOST_TEST_LOCK for every test process; remove it so
// the lock logic is really exercised. The real integration check also sets
// OSGK_LOCK_WAIT_FILE; remove it so simulated waits never reach its file.
function cleanEnv() {
  const env = {...process.env};
  delete env.OSGK_HOST_TEST_LOCK;
  delete env.OSGK_LOCK_WAIT_FILE;
  return env;
}

// The busy-wait and parent-death cases need a real flock; skip them visibly
// where it is missing (the marker and missing-flock cases always run).
const flockSkip = spawnSync('flock', ['--version']).status === 0 ? false : 'flock is not available on this host';

function withLockPath(body) {
  return async () => {
    const dir = mkdtempSync(join(tmpdir(), 'host-test-lock-'));
    try { await body(join(dir, 'lock')); } finally { rmSync(dir, {recursive: true, force: true}); }
  };
}

test('a busy lock prints the holder line, waits for release and reports the wait', {skip: flockSkip}, withLockPath(async (lockPath) => {
  const holderEnv = cleanEnv();
  const holder = await acquireHostTestLock({lockPath, env: holderEnv, cwd: '/holder/checkout', write() {}});
  assert.equal(holder.status, 'held');
  assert.equal(holderEnv.OSGK_HOST_TEST_LOCK, 'held');
  const lines = [];
  const waiterEnv = cleanEnv();
  const pending = acquireHostTestLock({lockPath, env: waiterEnv, cwd: process.cwd(), write: (text) => lines.push(text)});
  let settled = false;
  pending.then(() => { settled = true; });
  await new Promise((resolve) => setTimeout(resolve, 1500));
  assert.equal(settled, false);
  assert.match(lines.join(''), /waiting for the host test lock held by \/holder\/checkout \(.+\) since \d{4}-/);
  holder.release();
  holder.release();
  const waiter = await pending;
  assert.equal(waiter.status, 'held');
  assert.ok(waiter.waitedSeconds >= 1);
  assert.match(lines.join(''), /waited \d+ s for the host test lock/);
  waiter.release();
}));

test('a busy wait is reported through OSGK_LOCK_WAIT_FILE and added to earlier waits', {skip: flockSkip}, withLockPath(async (lockPath) => {
  const waitFile = `${lockPath}.wait`;
  writeFileSync(waitFile, '3');
  const holder = await acquireHostTestLock({lockPath, env: cleanEnv(), cwd: '/holder/checkout', write() {}});
  const pending = acquireHostTestLock({lockPath, env: {...cleanEnv(), OSGK_LOCK_WAIT_FILE: waitFile}, write() {}});
  let content = '';
  for (let waited = 0; !content.includes('waiting-since') && waited < 10000; waited += 50) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    content = readFileSync(waitFile, 'utf8');
  }
  assert.match(content, /^3 waiting-since \d+$/);
  await new Promise((resolve) => setTimeout(resolve, 1100));
  holder.release();
  const waiter = await pending;
  assert.equal(waiter.status, 'held');
  const total = readFileSync(waitFile, 'utf8');
  assert.match(total, /^\d+(\.\d+)?$/);
  assert.ok(Number(total) >= 4.1, `the wait is added to the earlier 3 s: ${total}`);
  assert.equal(existsSync(`${waitFile}.${process.pid}.tmp`), false);
  waiter.release();
}));

test('without OSGK_LOCK_WAIT_FILE, or with a nested or free lock, no wait file is written', {skip: flockSkip}, withLockPath(async (lockPath) => {
  const waitFile = `${lockPath}.wait`;
  // Unset variable: a busy wait writes nothing anywhere.
  const holder = await acquireHostTestLock({lockPath, env: cleanEnv(), cwd: '/holder/checkout', write() {}});
  const pending = acquireHostTestLock({lockPath, env: cleanEnv(), write() {}});
  await new Promise((resolve) => setTimeout(resolve, 300));
  holder.release();
  (await pending).release();
  assert.equal(existsSync(waitFile), false);
  // Nested run: the marker skips the lock and the file.
  const nested = await acquireHostTestLock({lockPath, env: {OSGK_HOST_TEST_LOCK: 'held', OSGK_LOCK_WAIT_FILE: waitFile}, write() {}});
  assert.equal(nested.status, 'nested');
  assert.equal(existsSync(waitFile), false);
  // Free lock: no wait, so nothing is written.
  // A fresh lock path avoids racing the previous holder's release.
  const free = await acquireHostTestLock({lockPath: `${lockPath}.free`, env: {...cleanEnv(), OSGK_LOCK_WAIT_FILE: waitFile}, write() {}});
  assert.equal(free.status, 'held');
  assert.equal(existsSync(waitFile), false);
  free.release();
}));

test('the marker skips the lock', withLockPath(async (lockPath) => {
  const env = {OSGK_HOST_TEST_LOCK: 'held'};
  const lines = [];
  const result = await acquireHostTestLock({lockPath, env, flockCommand: 'no-such-flock', write: (text) => lines.push(text)});
  assert.equal(result.status, 'nested');
  assert.deepEqual(lines, []);
}));

test('a missing flock warns and runs uncoordinated', withLockPath(async (lockPath) => {
  const lines = [];
  const env = cleanEnv();
  const result = await acquireHostTestLock({lockPath, env, flockCommand: 'no-such-flock-command', write: (text) => lines.push(text)});
  assert.equal(result.status, 'uncoordinated');
  assert.match(lines.join(''), /flock not found; running without the host test lock/);
  assert.equal(env.OSGK_HOST_TEST_LOCK, undefined);
}));

test('a lock that cannot be taken warns and runs uncoordinated', {skip: flockSkip}, withLockPath(async (lockPath) => {
  const lines = [];
  const env = cleanEnv();
  const result = await acquireHostTestLock({lockPath: join(lockPath, 'missing-dir', 'lock'), env, write: (text) => lines.push(text)});
  assert.equal(result.status, 'uncoordinated');
  assert.match(lines.join(''), /the host test lock could not be taken \(flock exited \d+\); running without it/);
  assert.equal(env.OSGK_HOST_TEST_LOCK, undefined);
}));

test('the lock is released when the holding process is killed', {skip: flockSkip}, withLockPath(async (lockPath) => {
  const child = spawn(process.execPath, ['--input-type=module', '-e',
    `import {acquireHostTestLock} from ${JSON.stringify(modulePath)};
     const r = await acquireHostTestLock({lockPath: ${JSON.stringify(lockPath)}, env: {}, write() {}});
     console.log(r.status); setInterval(() => {}, 1000);`], {env: cleanEnv(), stdio: ['ignore', 'pipe', 'inherit']});
  try {
    const reported = await new Promise((resolve, reject) => {
      let out = '';
      child.stdout.on('data', (chunk) => { out += chunk; if (out.includes('\n')) resolve(out.trim()); });
      child.on('close', () => reject(new Error(`child exited early: ${out}`)));
    });
    assert.equal(reported, 'held');
    child.kill('SIGKILL');
    const result = await acquireHostTestLock({lockPath, env: cleanEnv(), write() {}});
    assert.equal(result.status, 'held');
    result.release();
  } finally { child.kill('SIGKILL'); }
}));

test('the fast tier never waits on a held lock; heavy runs do', {skip: flockSkip}, withLockPath(async (lockPath) => {
  const marker = process.env.OSGK_HOST_TEST_LOCK;
  delete process.env.OSGK_HOST_TEST_LOCK;
  const realWrite = process.stderr.write;
  let stderr = '';
  process.stderr.write = (chunk) => { stderr += chunk; return true; };
  let timer;
  let heavy;
  const resolveBase = () => TEST_LIMITS; // current limits as the base: the ratchet passes and no git runs
  const holder = await acquireHostTestLock({lockPath, env: cleanEnv(), cwd: '/holder/checkout', write() {}});
  try {
    assert.equal(holder.status, 'held');
    // Positive control: a run that takes the lock does wait behind the holder.
    let settled = false;
    heavy = runTests({files: [], hostLock: {lockPath, env: cleanEnv()}, resolveBase}).then((code) => { settled = true; return code; });
    for (let waited = 0; !/waiting for the host test lock/.test(stderr) && waited < 10000; waited += 50) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    assert.match(stderr, /waiting for the host test lock/);
    assert.equal(settled, false);
    // Claim: with the lock still held, a run with hostLock false does not wait.
    stderr = '';
    const guard = new Promise((resolve) => { timer = setTimeout(resolve, 5000, 'timed out'); });
    const fast = await Promise.race([runTests({files: [], hostLock: false, resolveBase}), guard]);
    clearTimeout(timer);
    assert.equal(fast, 0);
    assert.doesNotMatch(stderr, /waiting for the host test lock/);
    holder.release();
    assert.equal(await heavy, 0);
  } finally {
    clearTimeout(timer);
    holder.release();
    if (heavy) await heavy; // the pending heavy call is released and awaited even when an assertion failed
    process.stderr.write = realWrite;
    if (marker !== undefined) process.env.OSGK_HOST_TEST_LOCK = marker;
  }
  assert.equal(tierOptions(false).hostLock, false);
  assert.equal(tierOptions(true).hostLock, true);
}));
