#!/usr/bin/env node
// This repository's test rules, made executable: sizes, budgets, the static
// check, and the shared runner used by ./osgk-test and
// scripts/pre-integration-check.mjs. The rules and their reasons are in
// docs/testing.md ("Test rules"). Sizes and recorded limits live in
// scripts/test-inventory.mjs.
import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';
import {acquireHostTestLock} from './host-test-lock.mjs';
import {FAST_TEST_FILES, INTEGRATION_TEST_FILES, TEST_LIMITS, TEST_SIZES} from './test-inventory.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

// Seconds. A test is judged against its size's `test` budget; a file against
// its size's `file` budget unless TEST_LIMITS gives it a measured limit; the
// lane is the wall-clock total of one entry point's runs: reported over its
// budget, failed over TIMEOUT_FACTOR x the budget. The change lane (integration
// tier, or the full pre-integration run) and the fast tier have their own budgets.
export const BUDGETS = Object.freeze({
  small: Object.freeze({test: 1, file: 60}),
  medium: Object.freeze({test: 10, file: 60}),
  lane: 120,
  fastLane: 15,
});
export const TIMEOUT_FACTOR = 2;
const RULES = ['clone', 'nested-runner', 'small-spawn'];

// ---- limits (pure) ----

export function fileLimit(path, size, limits = TEST_LIMITS) {
  return limits[path]?.fileSeconds ?? BUDGETS[size].file;
}

// Seconds for one size group's `--test-timeout`, which Node applies to each
// whole file: the largest file timeout in the group, capped at the lane timeout.
export function groupTimeout({files, size, laneTimeout, limits = TEST_LIMITS}) {
  const longest = Math.max(...files.map((file) => fileLimit(file, size, limits) * TIMEOUT_FACTOR));
  return Math.min(longest, laneTimeout);
}

// Compare timing lines with budgets. `entries` are the reporter's lines with
// repository-relative `file`. Only a test or file over TIMEOUT_FACTOR x its
// budget sets `failed`, and so does a lane total over TIMEOUT_FACTOR x its
// budget; a time over budget is only reported.
export function evaluateTimings({files, sizes = TEST_SIZES, limits = TEST_LIMITS, entries, laneSeconds, laneBudget = BUDGETS.lane}) {
  const lines = [];
  let failed = false;
  for (const file of files) {
    const own = entries.filter((entry) => entry.file === file);
    if (!own.length) { lines.push(`no timing recorded for ${file}; its file limit was not checked`); continue; }
    const size = sizes[file];
    const testBudget = BUDGETS[size].test;
    for (const entry of own) {
      const seconds = entry.durationMs / 1000;
      if (seconds > testBudget * TIMEOUT_FACTOR) { failed = true; lines.push(`over timeout: ${file}: "${entry.name}" took ${seconds.toFixed(1)} s, timeout ${testBudget * TIMEOUT_FACTOR} s (${size} test budget ${testBudget} s)`); }
      else if (seconds > testBudget) lines.push(`over budget: ${file}: "${entry.name}" took ${seconds.toFixed(1)} s, budget ${testBudget} s (${size})`);
    }
    const total = own.reduce((sum, entry) => sum + entry.durationMs, 0) / 1000;
    const limit = fileLimit(file, size, limits);
    if (total > limit * TIMEOUT_FACTOR) { failed = true; lines.push(`over timeout: ${file} took ${total.toFixed(1)} s, timeout ${limit * TIMEOUT_FACTOR} s (file limit ${limit} s)`); }
    else if (total > limit) lines.push(`over budget: ${file} took ${total.toFixed(1)} s, limit ${limit} s`);
    else lines.push(`${file}: ${total.toFixed(1)} s of ${limit} s`);
  }
  const over = laneSeconds > laneBudget;
  const timeout = laneBudget * TIMEOUT_FACTOR;
  const timedOut = laneSeconds > timeout;
  if (timedOut) failed = true;
  lines.push(`lane: ${laneSeconds.toFixed(1)} s of ${laneBudget} s budget, ${timeout} s timeout${timedOut ? ' (over timeout)' : over ? ' (over budget)' : ''}`);
  return {failed, lines, laneOver: over};
}

// Name what failed, for the lines printed after the timing lines. `entries`
// are the reporter's lines; `groupResults` are `{size, status}` per size group
// run, where `status` is the exit code (or a signal or spawn-error text). A
// failing entry gets one line; a group that did not exit 0 and contributed no
// failing entry gets its own, so a crash or an early exit is never silent.
export function failureLines({entries, groupResults, sizes = TEST_SIZES}) {
  const lines = entries.filter((entry) => entry.passed === false).map((entry) => `failed: ${entry.file}: "${entry.name}"`);
  for (const {size, status} of groupResults) {
    if (status === 0 || entries.some((entry) => entry.passed === false && sizes[entry.file] === size)) continue;
    lines.push(`failed: ${size} run exited with status ${status}; no failing test was reported`);
  }
  return lines;
}

// ---- static check (pure) ----

const RE_SPAWN = /(?:from\s*|import\s*\(\s*|require\s*\(\s*)['"](?:node:)?child_process['"]|['"][^'"]*git-isolation(?:\.mjs)?['"]/;
const RE_NESTED = /['"]--test['"]|import\s*(?:[\w$]+\s*,\s*)?\{[^}]*\brun\b[^}]*\}\s*from\s*['"](?:node:)?test['"]/;
const RE_CLONE = /\bgit\s+clone\b|['"]clone['"]/;

// The kit's check limits list (.openspec-kit/bin/check-limits.json: {run, groups}) compared with its merge-base value: the
// entries whose budget was raised, as `run` or the group's key. An entry added or lowered is not raised; a removed `run` counts as raised (a group entry removed is not). `base` is
// the parsed base list, or 'absent' when the base has no such file (the list is being added).
export const CHECK_LIMITS_FILE = '.openspec-kit/bin/check-limits.json';
export function raisedCheckLimits(current, base) {
  if (base === 'absent' || base === null || base === undefined) return [];
  const raised = [];
  if (typeof base.run === 'number' && (typeof current.run !== 'number' || current.run > base.run)) raised.push('run');
  for (const [key, budget] of Object.entries(current.groups ?? {})) {
    const before = base.groups?.[key];
    if (typeof before === 'number' && budget > before) raised.push(key);
  }
  return raised;
}

// baseLimits: the merge base's TEST_LIMITS; 'absent' when the base has no
// TEST_LIMITS export (the ratchet is being set up: every entry is accepted);
// null when the base could not be resolved.
export function checkTestRules({files, read, sizes = TEST_SIZES, limits = TEST_LIMITS, baseLimits, checkLimits, baseCheckLimits}) {
  const problems = [];
  const add = (file, rule) => problems.push({file, rule});
  const exempt = (file, rule) => limits[file]?.exempt?.includes(rule) === true;
  for (const file of files) {
    const size = sizes[file];
    if (size === undefined) add(file, 'no-size');
    else if (size !== 'small' && size !== 'medium') add(file, 'large-size');
  }
  for (const file of Object.keys(sizes)) if (!files.includes(file)) add(file, 'stale-size');
  for (const file of files) {
    const text = read(file);
    if (sizes[file] === 'small' && RE_SPAWN.test(text) && !exempt(file, 'small-spawn')) add(file, 'small-spawn');
    if (RE_NESTED.test(text) && !exempt(file, 'nested-runner')) add(file, 'nested-runner');
    if (RE_CLONE.test(text) && !exempt(file, 'clone')) add(file, 'clone');
  }
  for (const file of Object.keys(limits)) if (!files.includes(file)) add(file, 'stale-limit');
  for (const [file, entry] of Object.entries(limits)) {
    if ((entry.exempt ?? []).length && !(typeof entry.reason === 'string' && entry.reason.trim())) add(file, 'exempt-no-reason');
  }
  if (baseLimits === null) add(null, 'ratchet-base-unresolved');
  else if (baseLimits !== 'absent') {
    for (const [file, entry] of Object.entries(limits)) {
      const before = baseLimits[file];
      if (!before) { add(file, 'ratchet'); continue; }
      const size = sizes[file] ?? 'medium';
      if (fileLimit(file, size, limits) > fileLimit(file, size, baseLimits)) add(file, 'ratchet');
      else if ((entry.exempt ?? []).some((rule) => !(before.exempt ?? []).includes(rule))) add(file, 'ratchet');
    }
  }
  // check-ratchet: a budget in the kit's check limits list that is higher than at the merge base
  if (checkLimits) {
    if (baseCheckLimits === null && baseLimits !== null) add(null, 'ratchet-base-unresolved');
    else for (const key of raisedCheckLimits(checkLimits, baseCheckLimits)) add(`${CHECK_LIMITS_FILE}#${key}`, 'check-ratchet');
  }
  return problems;
}

// ---- repository wiring ----

export function testFiles(cwd = root) {
  return readdirSync(join(cwd, 'tests')).filter((name) => name.endsWith('.test.mjs')).sort().map((name) => `tests/${name}`);
}

function git(cwd, args) {
  const result = spawnSync('git', args, {cwd, encoding: 'utf8'});
  return result.error || result.status !== 0 ? null : result.stdout;
}

// The TEST_LIMITS literal in an inventory's text, read without importing the
// file: 'absent' when there is no export, null when the value is not a plain
// object literal. The literal is evaluated in an empty context, so it cannot
// reach imports or the host; the rest of the inventory may import anything.
export function parseBaseLimits(text) {
  const head = /export\s+const\s+TEST_LIMITS\s*=\s*(?:Object\.freeze\s*\(\s*)?/.exec(text);
  if (!head) return 'absent';
  const open = head.index + head[0].length;
  if (text[open] !== '{') return null;
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) {
      try { return JSON.parse(runInNewContext(`JSON.stringify(${text.slice(open, i + 1)})`, Object.create(null), {timeout: 1000})); } catch { return null; }
    }
  }
  return null;
}

// The merge base's TEST_LIMITS, 'absent', or null when it cannot be resolved.
export function resolveBaseLimits(cwd = root) {
  const head = git(cwd, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])?.trim();
  if (!head?.startsWith('origin/')) return null;
  const base = git(cwd, ['merge-base', 'HEAD', `refs/heads/${head.slice('origin/'.length)}`])?.trim();
  const text = base && git(cwd, ['show', `${base}:scripts/test-inventory.mjs`]);
  return text ? parseBaseLimits(text) : null;
}

// The merge base's check limits list, 'absent' when the base has no such file, or null when the base cannot be resolved or read.
export function resolveBaseCheckLimits(cwd = root) {
  const head = git(cwd, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])?.trim();
  if (!head?.startsWith('origin/')) return null;
  const base = git(cwd, ['merge-base', 'HEAD', `refs/heads/${head.slice('origin/'.length)}`])?.trim();
  if (!base) return null;
  if (git(cwd, ['cat-file', '-e', `${base}:${CHECK_LIMITS_FILE}`]) === null) return 'absent';
  try { return JSON.parse(git(cwd, ['show', `${base}:${CHECK_LIMITS_FILE}`])); } catch { return null; }
}

export async function staticCheck({cwd = root, resolveBase = resolveBaseLimits, resolveBaseChecks = resolveBaseCheckLimits} = {}) {
  let checkLimits;
  try { checkLimits = JSON.parse(readFileSync(join(cwd, CHECK_LIMITS_FILE), 'utf8')); } catch { /* no list here: nothing to compare */ }
  return checkTestRules({files: testFiles(cwd), read: (file) => readFileSync(join(cwd, file), 'utf8'), baseLimits: await resolveBase(cwd),
    ...(checkLimits ? {checkLimits, baseCheckLimits: await resolveBaseChecks(cwd)} : {})});
}

// Split selected files into those with a size and those without.
export function selectRunnable(files, sizes = TEST_SIZES) {
  return {runnable: files.filter((file) => sizes[file] !== undefined), refused: files.filter((file) => sizes[file] === undefined)};
}

function printProblems(problems) {
  for (const {file, rule} of problems) process.stderr.write(`test-rules: ${rule}${file ? `: ${file}` : ''}\n`);
}

const LOG_RUNS_KEPT = 20;

// Keep the newest `keep` run directories (names sort by UTC time). Errors are
// ignored: another run may be pruning at the same time.
function pruneRunLogs(logRoot, keep = LOG_RUNS_KEPT) {
  try {
    for (const name of readdirSync(logRoot).sort().slice(0, -keep)) rmSync(join(logRoot, name), {recursive: true, force: true});
  } catch { /* nothing to prune */ }
}

// The `osgk-*` entries that a run left in its own temporary folder. Other tools' entries are not judged, and
// `osgk-test-logs` is the runner's own log folder, which it keeps on purpose (a test that runs the runner in
// process makes one inside the run folder).
export function leftoverTempEntries(names) {
  return names.filter((name) => name.startsWith('osgk-') && name !== 'osgk-test-logs');
}

// Settings for `./osgk-test`: the fast tier never takes the host test lock;
// the integration tier does (one bounded group run).
export function tierOptions(integration) {
  return integration
    ? {files: INTEGRATION_TEST_FILES, laneBudget: BUDGETS.lane, hostLock: true}
    : {files: FAST_TEST_FILES, laneBudget: BUDGETS.fastLane, hostLock: false};
}

// Shared runner. Runs the static check, refuses files without a size, runs
// one `node --test` per size with that group's file timeout (Node applies
// `--test-timeout` to each whole file), then checks test, file and lane times
// from the recorded timings and prints the lane total. Returns the exit code.
// Takes the host test lock unless `hostLock` is false (the fast tier); an
// object is passed to `acquireHostTestLock` as its options, `true` means `{}`.
export async function runTests({files, preload = [], failOnUnresolvedBase, cwd = root, resolveBase, laneBudget = BUDGETS.lane, hostLock = true}) {
  const problems = await staticCheck({cwd, resolveBase});
  const fatal = problems.filter((p) => p.rule !== 'ratchet-base-unresolved' || failOnUnresolvedBase);
  for (const problem of problems) if (!fatal.includes(problem)) process.stderr.write('test-rules: warning: ratchet-base-unresolved; the limits ratchet was not checked\n');
  if (fatal.length) { printProblems(fatal); process.stderr.write('test-rules: the static check failed; no tests were run\n'); return 1; }
  const {runnable, refused} = selectRunnable(files);
  if (refused.length) {
    for (const file of refused) process.stderr.write(`test-rules: refused (no size): ${file}\n`);
    process.stderr.write('test-rules: files without a size are never run; no tests were run\n');
    return 1;
  }
  let lock;
  let failed = false;
  let dir;
  let runTmp;
  let logRoot;
  let logDir;
  try {
    if (hostLock !== false) lock = await acquireHostTestLock({cwd, ...(hostLock === true ? {} : hostLock)});
    dir = mkdtempSync(join(tmpdir(), 'osgk-timing-'));
    // Each group runs with its own temporary folder, so one killed child cannot leave entries behind.
    runTmp = mkdtempSync(join(tmpdir(), 'osgk-test-run-'));
    logRoot = join(tmpdir(), 'osgk-test-logs');
    logDir = join(logRoot, `${new Date().toISOString().replace(/[:.]/g, '-')}-${process.pid}`);
    mkdirSync(logDir, {recursive: true});
    const started = performance.now();
    const entries = [];
    const groupResults = [];
    const laneTimeout = laneBudget * TIMEOUT_FACTOR;
    for (const size of ['small', 'medium']) {
      const group = runnable.filter((file) => TEST_SIZES[file] === size);
      if (!group.length) continue;
      const timeout = groupTimeout({files: group, size, laneTimeout});
      const timingFile = join(dir, `${size}.jsonl`);
      process.stdout.write(`test-rules: running ${group.length} ${size} file(s), file timeout ${timeout} s; per-test timeout ${BUDGETS[size].test * TIMEOUT_FACTOR} s checked from recorded times\n`);
      const args = [...preload.flatMap((path) => ['--import', path]), '--test', `--test-timeout=${timeout * 1000}`,
        '--test-reporter=spec', '--test-reporter-destination=stdout',
        '--test-reporter=spec', `--test-reporter-destination=${join(logDir, `${size}.log`)}`,
        `--test-reporter=${join(root, 'scripts', 'test-timing-reporter.mjs')}`, `--test-reporter-destination=${timingFile}`, ...group];
      const result = spawnSync(process.execPath, args, {cwd, stdio: 'inherit', env: {...process.env, TMPDIR: runTmp, TMP: runTmp, TEMP: runTmp}});
      if (result.error || result.status !== 0) failed = true;
      groupResults.push({size, status: result.error ? `error ${result.error.code ?? result.error.message}` : result.status ?? `signal ${result.signal}`});
      try {
        for (const line of readFileSync(timingFile, 'utf8').split('\n').filter(Boolean)) {
          const entry = JSON.parse(line);
          entries.push({...entry, file: relative(cwd, entry.file)});
        }
      } catch { /* no timing: reported by evaluateTimings */ }
    }
    const laneSeconds = (performance.now() - started) / 1000;
    const report = evaluateTimings({files: runnable, entries, laneSeconds, laneBudget});
    for (const line of report.lines) process.stdout.write(`test-rules: ${line}\n`);
    if (report.failed) failed = true;
    for (const line of failureLines({entries, groupResults})) process.stdout.write(`test-rules: ${line}\n`);
    const leftover = leftoverTempEntries(readdirSync(runTmp));
    if (leftover.length) { failed = true; process.stdout.write(`test-rules: temporary entries left by tests: ${leftover.join(', ')}\n`); }
  } finally {
    lock?.release();
    if (dir) rmSync(dir, {recursive: true, force: true});
    if (runTmp) rmSync(runTmp, {recursive: true, force: true});
    if (logDir) {
      process.stdout.write(`test-rules: full output: ${logDir}\n`);
      pruneRunLogs(logRoot);
    }
  }
  return failed ? 1 : 0;
}

async function main() {
  if (process.argv.length === 3 && process.argv[2] === '--check') {
    const problems = await staticCheck();
    printProblems(problems);
    if (!problems.length) process.stdout.write('test-rules: static check passed\n');
    process.exitCode = problems.length ? 1 : 0;
  } else { process.stderr.write('usage: node scripts/test-rules.mjs --check\n'); process.exitCode = 2; }
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) await main();
