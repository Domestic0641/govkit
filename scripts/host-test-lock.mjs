// One test run at a time per host (docs/testing.md, "One test run at a time per host").
import {spawn, spawnSync} from 'node:child_process';
import {readFileSync, renameSync, writeFileSync} from 'node:fs';

const MARKER = 'OSGK_HOST_TEST_LOCK';
const WAIT_FILE = 'OSGK_LOCK_WAIT_FILE';
const HOLDER_SCRIPT = 'echo acquired; exec cat >/dev/null';

function startHolder({lockPath, flockCommand, wait}) {
  const args = [...(wait ? [] : ['-n']), '-o', lockPath, 'sh', '-c', HOLDER_SCRIPT];
  const child = spawn(flockCommand, args, {stdio: ['pipe', 'pipe', 'inherit']});
  const outcome = new Promise((resolve) => {
    let out = '';
    let settled = false;
    const finish = (value) => { if (!settled) { settled = true; resolve(value); } };
    child.stdout.on('data', (chunk) => {
      out += chunk;
      if (out.includes('acquired')) finish({acquired: true});
    });
    child.on('error', (error) => finish({acquired: false, error}));
    child.on('close', (code) => finish({acquired: false, code}));
  });
  child.stdin.on('error', () => {});
  return {child, outcome};
}

function unrefHolder(child) {
  child.unref();
  child.stdin.unref?.();
  child.stdout.unref?.();
}

// The integration check names a file in OSGK_LOCK_WAIT_FILE and extends its
// timeout by the host-lock wait written there. Writes are atomic (temporary
// file, then rename) and best effort: the file is advisory.
function readCompletedWait(file) {
  try {
    const match = /^\s*(\d+(?:\.\d+)?)/u.exec(readFileSync(file, 'utf8'));
    return match ? Number(match[1]) : 0;
  } catch { return 0; }
}

function writeWaitFile(file, content) {
  try {
    const temporary = `${file}.${process.pid}.tmp`;
    writeFileSync(temporary, content);
    renameSync(temporary, file);
  } catch { /* the file is advisory */ }
}

export async function acquireHostTestLock({lockPath = '/tmp/host-test.lock', flockCommand = 'flock', env = process.env, cwd = process.cwd(), write = (text) => process.stderr.write(text)} = {}) {
  if (env[MARKER] === 'held') return {status: 'nested', waitedSeconds: 0, release() {}};
  const uncoordinated = (warning) => {
    write(`${warning}\n`);
    return {status: 'uncoordinated', waitedSeconds: 0, release() {}};
  };
  const waitFile = env[WAIT_FILE];
  let completedWait = 0;
  let waitStart = 0;
  const lockFailure = (outcome) => {
    if (waitFile && waitStart) writeWaitFile(waitFile, String(completedWait + (Date.now() - waitStart) / 1000));
    return uncoordinated(`test-rules: warning: the host test lock could not be taken (${outcome.error?.message ?? `flock exited ${outcome.code}`}); running without it`);
  };

  let attempt = startHolder({lockPath, flockCommand, wait: false});
  let outcome = await attempt.outcome;
  let waitedSeconds = 0;
  let busy = false;
  if (!outcome.acquired) {
    if (outcome.error?.code === 'ENOENT') return uncoordinated('test-rules: warning: flock not found; running without the host test lock');
    if (outcome.code !== 1) return lockFailure(outcome);
    busy = true;
    let holder = 'an unknown run';
    try {
      const note = JSON.parse(readFileSync(`${lockPath}.note`, 'utf8'));
      holder = `${note.checkout} (${note.branch}) since ${note.startedAt}`;
    } catch { /* missing or unreadable note */ }
    write(`test-rules: waiting for the host test lock held by ${holder}\n`);
    waitStart = Date.now();
    if (waitFile) {
      completedWait = readCompletedWait(waitFile);
      writeWaitFile(waitFile, `${completedWait} waiting-since ${waitStart}`);
    }
    attempt = startHolder({lockPath, flockCommand, wait: true});
    outcome = await attempt.outcome;
    if (!outcome.acquired) return lockFailure(outcome);
    waitedSeconds = Math.round((Date.now() - waitStart) / 1000);
    if (waitFile) writeWaitFile(waitFile, String(completedWait + (Date.now() - waitStart) / 1000));
  }
  const {child} = attempt;
  unrefHolder(child);

  const branchRun = spawnSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {cwd, encoding: 'utf8'});
  const branch = branchRun.status === 0 && branchRun.stdout.trim() ? branchRun.stdout.trim() : 'unknown';
  try {
    writeFileSync(`${lockPath}.note`, JSON.stringify({checkout: cwd, branch, startedAt: new Date().toISOString()}));
  } catch { /* the note is advisory */ }
  env[MARKER] = 'held';
  if (busy) write(`test-rules: waited ${waitedSeconds} s for the host test lock\n`);

  let released = false;
  return {
    status: 'held',
    waitedSeconds,
    release() {
      if (released) return;
      released = true;
      try { child.stdin.end(); } catch { /* already closed */ }
      delete env[MARKER];
    },
  };
}
