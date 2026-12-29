// Command execution, temporary git snapshots, and per-fix mutation proofs.
import {spawnSync} from 'node:child_process';
import {mkdtempSync, openSync, closeSync, readFileSync, readSync, rmSync, mkdirSync, statSync, existsSync, symlinkSync, readdirSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname, resolve} from 'node:path';
import {git, readsChanged, commonDir} from './git-store.mjs';
import {formatFailureInventory} from './proof-results.mjs';
import {tail, kept, indent, seconds} from './deliver-core.mjs';
import {isBadFixPath} from './finding-core.mjs';
import {removeWorktree} from './integrate.mjs';

export const ARTIFACT_MAX = 1 << 20;

function readAtMost(file, max) {
  const size = statSync(file).size;
  if (size <= max) return {text: readFileSync(file, 'utf8'), truncated: false, size};
  const fd = openSync(file, 'r'), buf = Buffer.alloc(max);
  try { readSync(fd, buf, 0, max, 0); } finally { closeSync(fd); }
  return {text: buf.toString('utf8'), truncated: true, size};
}
function readEnd(file, max = 65536) {
  const size = statSync(file).size, from = Math.max(0, size - max), fd = openSync(file, 'r'), buf = Buffer.alloc(size - from);
  try { readSync(fd, buf, 0, buf.length, from); } finally { closeSync(fd); }
  return buf.toString('utf8');
}
export function run(cmd, args, cwd, expected, ceiling, env = null, clock = Date.now, spawn = spawnSync, expectedExit = null) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-run-')), out = join(dir, 'out'), fd = openSync(out, 'w'), t0 = clock();
  try {
    readsChanged();
    const r = spawn(cmd, args, {cwd, timeout: ceiling * 1000, killSignal: 'SIGKILL', stdio: ['ignore', fd, fd], ...(env ? {env: {...process.env, ...env}} : {})});
    readsChanged(); closeSync(fd);
    const timedOut = r.error?.code === 'ETIMEDOUT', kept0 = readAtMost(out, ARTIFACT_MAX);
    const text = kept0.text + (r.error && !timedOut ? `\n${r.error.message}` : ''), shown = kept0.truncated ? readEnd(out) : text, took = seconds(clock() - t0);
    const goodExit = expectedExit === null ? r.status === 0 : r.status === expectedExit;
    return {code: r.status, signal: r.signal, timedOut, seconds: took, long: !timedOut && took > expected, text, truncated: kept0.truncated, bytes: kept0.size, tail: goodExit && !timedOut ? tail(shown) : kept(shown, timedOut)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
// A temporary worktree of `ref` on no branch, made without the project's checkout hooks; `dropSnapshot` removes it. Installed packages
// are linked one by one in a real folder, since a link named node_modules is not ignored by the rule `node_modules/`.
export function snapshotAt(repo, ref = 'HEAD') {
  const dir = join(realpathSync(mkdtempSync(join(tmpdir(), 'govkit-snapshot-'))), 'tree'), into = join(dir, 'node_modules');
  try {
    git(repo, ['-c', 'core.hooksPath=/dev/null', 'worktree', 'add', '--detach', dir, ref]);
    const nm = [resolve(repo, 'node_modules'), ...(commonDir(repo) ? [resolve(commonDir(repo), '..', 'node_modules')] : [])].find(p => existsSync(p));
    if (nm && !existsSync(into)) try { mkdirSync(into); for (const x of readdirSync(nm)) symlinkSync(join(nm, x), join(into, x)); } catch { /* ok */ }
    return dir;
  } catch (e) { dropSnapshot(repo, dir); throw e; }
}
export const dropSnapshot = (repo, dir) => removeWorktree(repo, dir, dirname(dir));

const unproven = (id, why, said, output = '') => ({id, ok: false, why, text: `Fix ${id} is not proven: ${said}${output ? `\n${output}` : ''}`});
const failureOf = r => formatFailureInventory(r.text, {exit: r.code, truncated: r.truncated});
// Applies a fix's patch in the copy; what is wrong with it, or null. The paths are read from Git too, since a header can spell one in another way.
function patchProblem(snap, {id, patch}) {
  const apply = spawnSync('git', ['apply', '-'], {cwd: snap, input: patch.endsWith('\n') ? patch : `${patch}\n`, encoding: 'utf8'});
  if (apply.status !== 0) return unproven(id, 'patch-failed', 'its patch does not apply to the code as it is now; write it again', String(apply.stderr || apply.stdout || '').trim());
  const bad = (git(snap, ['diff', '--name-only'], {soft: true}) ?? '').split('\n').filter(Boolean).filter(isBadFixPath);
  return bad.length ? unproven(id, 'bad-path', `its patch touches ${bad.join(', ')} (a test file or under plans/); take out only the fix, not a test or plan record`) : null;
}
function proveFix(snap, fix, {test, reset, ceiling}) {
  const {id, test: command} = fix, stopped = () => unproven(id, 'timeout', `\`${command}\` was stopped at ${ceiling} s`);
  reset();
  const held = test(command);
  if (held.timedOut) return stopped();
  if (held.code !== 0) return unproven(id, 'failed-with-fix', `\`${command}\` does not pass with the correction in place`, failureOf(held));
  if (fix.testCode) return {id, ok: true, why: 'proven', text: `- Fix proof: ${id} · test code · \`${command}\` · passed (${held.seconds} s) · ${fix.what}`};
  reset();
  const bad = patchProblem(snap, fix);
  if (bad) return bad;
  const lost = test(command);
  if (lost.timedOut) return stopped();
  if (lost.code === 0) return unproven(id, 'still-passes', `\`${command}\` also passes with the correction taken out, so the test does not notice its loss. Correct the test, or the patch if it does not take the correction out.`);
  const output = failureOf(lost);
  return {id, ok: true, why: 'proven', text: `- Fix proof: ${id} · \`${command}\` · passed with the correction (${held.seconds} s), failed without it (${lost.seconds} s)${output ? `\n${indent(output)}` : ''}`};
}
// Proves each fix alone in one temporary copy: its test must pass, and must fail once the patch has taken the correction out.
export function proveFixes(repo, {ref = 'HEAD', proofs = [], limit = 120, clock = Date.now, spawn = spawnSync} = {}) {
  const tested = proofs.filter(p => 'test' in p);
  if (!tested.length) return [];
  const snap = snapshotAt(repo, ref), ceiling = limit * 4;
  const reset = () => { git(snap, ['reset', '--hard', '-q']); git(snap, ['clean', '-fd', '-e', 'node_modules']); };
  const test = command => run('sh', ['-c', command], snap, limit, ceiling, null, clock, spawn);
  try { return tested.map(fix => proveFix(snap, fix, {test, reset, ceiling})); } finally { dropSnapshot(repo, snap); }
}
