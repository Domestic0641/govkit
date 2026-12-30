// Structural-contract checks: zero-I/O pure cores (direct and transitive), no cross-test imports, library acyclicity, test isolation, and module size.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join, basename, dirname, resolve, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {specifiersOf, cyclePath, patternViolations, sizeViolations} from '../../govkit/examples/code-boundaries.mjs';
import {PURE_MODULES, isCoreName, isPureFile} from '../../tools/pure-modules.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const BIN = join(ROOT, 'govkit', 'bin');
const LIB = join(BIN, 'lib');
const TESTS = join(ROOT, 'tests');
const ALLOWED_NODE = new Set(['node:crypto', 'node:path']);


const BIN_SIZE_PINS = {};

test('pure cores and allowlisted pure modules have a zero-I/O import closure', () => {
  const cores = readdirSync(LIB).filter(isCoreName).sort();
  const roots = [...cores, ...PURE_MODULES].map(name => join(LIB, name));
  const violations = [], seen = new Set(), queue = [...roots];
  const check = (file, where) => {
    const source = readFileSync(file, 'utf8');
    const name = basename(file);
    if (/\bimport\s*\(/.test(source)) violations.push(`${relative(ROOT, file)} contains a dynamic import()${where}`);
    if (/\bcreateRequire\b/.test(source)) violations.push(`${relative(ROOT, file)} uses createRequire${where}`);
    for (const spec of specifiersOf(source)) {
      if (ALLOWED_NODE.has(spec)) continue;
      if (!spec.startsWith('./')) { violations.push(`${relative(ROOT, file)} imports disallowed specifier "${spec}"${where}`); continue; }
      const target = resolve(dirname(file), spec);
      if (dirname(target) !== LIB || !isPureFile(basename(target))) { violations.push(`${relative(ROOT, file)} imports non-pure module "${spec}"${where}`); continue; }
      if (!seen.has(target)) { seen.add(target); queue.push(target); }
    }
  };
  for (const root of roots) { seen.add(root); }
  for (let i = 0; i < queue.length; i++) {
    const file = queue[i], isRoot = i < roots.length;
    check(file, isRoot ? '' : ` (transitively via ${relative(ROOT, file)})`);
  }
  for (const name of PURE_MODULES) {
    const file = join(LIB, name);
    let ok = true; try { ok = statSync(file).isFile(); } catch { ok = false; }
    if (!ok) violations.push(`allowlisted pure module ${name} is missing`);
  }
  assert.deepEqual(violations, []);
});

function mjsUnder(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...mjsUnder(p));
    else if (entry.endsWith('.mjs')) out.push(p);
  }
  return out;
}

test('no .mjs file under tests/ imports a *.test.mjs file', () => {
  const violations = [];
  for (const file of mjsUnder(TESTS)) {
    const source = readFileSync(file, 'utf8');
    for (const spec of specifiersOf(source)) {
      const target = resolve(dirname(file), spec);
      if (target.endsWith('.test.mjs')) violations.push(`${relative(ROOT, file)} imports test file "${spec}"`);
    }
  }
  assert.deepEqual(violations, []);
});

test('library acyclicity: govkit/bin/lib modules form an acyclic import graph', () => {
  const files = readdirSync(LIB).filter(name => name.endsWith('.mjs')).sort().map(name => join(LIB, name));
  const nodes = new Set(files);
  const graph = new Map();
  for (const file of files) {
    const edges = new Set();
    for (const spec of specifiersOf(readFileSync(file, 'utf8'))) {
      if (!spec.startsWith('.')) continue;
      const target = resolve(dirname(file), spec);
      if (dirname(target) === LIB && nodes.has(target)) edges.add(target);
    }
    graph.set(file, edges);
  }
  const cycle = cyclePath(graph);
  assert.equal(cycle, null, cycle ? `import cycle: ${cycle.map(file => relative(ROOT, file)).join(' -> ')}` : undefined);
});

const loadFiles = dir => mjsUnder(dir).map(file => ({path: relative(ROOT, file), source: readFileSync(file, 'utf8')}));

test('no test file outside tests/feature/ waits on the real clock', () => {
  const violations = patternViolations({
    files: loadFiles(TESTS).filter(f => !f.path.startsWith('tests/feature/')),
    pattern: /\b(?:setTimeout|setInterval|Atomics\.wait)\s*\(|\bsleep\s+\d/,
    allow: new Set(),
    hint: 'pass the time in and use `govkit/examples/clock.mjs` `fakeClock`, or move a case that needs a real process to tests/feature/',
  });
  assert.deepEqual(violations, []);
});

// With paseo on PATH, the kit's command started with the suite's own environment starts or renames real sessions.
// A heuristic over single-line spawns: each names an env, and no test is handed the whole process.env.
test('test spawns of the kit command pass an environment, never the whole process.env', () => {
  const spawnsKit = /\b(?:spawnSync|execFileSync|spawn|execFile)\(\s*process\.execPath,\s*\[\s*(?:KIT|CLI|cli|kitCli|[^\]]*govkit\.mjs)/;
  const wholeEnv = /\benv\s*[=:]\s*process\.env\s*[,)}]/;
  const violations = [];
  for (const {path, source} of loadFiles(TESTS)) source.split('\n').forEach((line, i) => {
    if (spawnsKit.test(line) && !/\benv\b/.test(line)) violations.push(`${path}:${i + 1} starts the kit command without an env: pass env: NOLAUNCH from tests/govkit/fixtures.mjs, or a fake host's env`);
    if (wholeEnv.test(line)) violations.push(`${path}:${i + 1} hands the whole process.env to a test: build it from NOLAUNCH in tests/govkit/fixtures.mjs`);
  });
  assert.deepEqual(violations, []);
});

test('govkit/bin modules stay within 450 lines, oversized ones pinned', () => {
  const files = loadFiles(BIN).map(({path, source}) => ({path, lines: source.split('\n').length - 1}));
  const violations = sizeViolations({
    files,
    ceiling: 450,
    pins: BIN_SIZE_PINS,
    hint: 'split the module per code-design rule 4',
  });
  assert.deepEqual(violations, []);
});

const HAND_AREA_MODULES = [
  'govkit/bin/lib/hand-core.mjs',
  'govkit/bin/lib/hand-lifecycle-core.mjs',
  'govkit/bin/lib/hand.mjs',
  'govkit/bin/lib/hand-takein.mjs',
  'govkit/bin/lib/hand-workers.mjs',
  'govkit/bin/lib/hand-store.mjs',
  'govkit/bin/lib/loop-core.mjs',
  'govkit/bin/lib/loop.mjs',
  'govkit/bin/lib/launch-core.mjs',
  'govkit/bin/lib/launch.mjs',
  'govkit/bin/lib/session.mjs',
  'govkit/bin/lib/watch.mjs',
  'govkit/bin/lib/turns.mjs',
];

function sharedNodeModules() {
  const dotGit = join(ROOT, '.git');
  if (!existsSync(dotGit) || !statSync(dotGit).isFile()) return null;
  const m = /^gitdir:\s*(.+)$/m.exec(readFileSync(dotGit, 'utf8'));
  const gitDir = m ? resolve(ROOT, m[1].trim()) : null;
  const commonFile = gitDir && join(gitDir, 'commondir');
  if (!commonFile || !existsSync(commonFile)) return null;
  const commonDir = resolve(gitDir, readFileSync(commonFile, 'utf8').trim());
  return resolve(commonDir, '..', 'node_modules');
}

function findEslintManifest() {
  const candidates = [process.env.GOVKIT_NODE_MODULES, join(ROOT, 'node_modules'), sharedNodeModules()];
  for (const dir of candidates) {
    const manifest = dir && join(dir, 'eslint', 'package.json');
    if (manifest && existsSync(manifest)) return manifest;
  }
  throw new Error('ESLint is not installed in node_modules');
}

const NEXT_STEP_AREA_MODULES = [
  'govkit/bin/lib/plan.mjs',
  'govkit/bin/lib/plan-check-core.mjs',
  'govkit/bin/lib/advance-core.mjs',
  'govkit/bin/lib/gates-core.mjs',
  'govkit/bin/lib/plan-state-core.mjs',
  'govkit/bin/lib/section-hash.mjs',
  'govkit/bin/lib/change-artifact.mjs',
  'govkit/bin/lib/plan-state.mjs',
  'govkit/bin/lib/gate-snapshot.mjs',
  'govkit/bin/lib/milestones.mjs',
  'govkit/bin/lib/place-state.mjs',
  'govkit/bin/lib/gates-config.mjs',
];

const DELIVERY_AREA_MODULES = [
  'govkit/bin/lib/deliver.mjs',
  'govkit/bin/lib/deliver-core.mjs',
  'govkit/bin/lib/delivery-choice-core.mjs',
  'govkit/bin/lib/delivery-report-core.mjs',
  'govkit/bin/lib/reasons-core.mjs',
  'govkit/bin/lib/test-moves-core.mjs',
  'govkit/bin/lib/refactor-tests-core.mjs',
  'govkit/bin/lib/shape.mjs',
  'govkit/bin/lib/shape-core.mjs',
  'govkit/bin/lib/proof-results.mjs',
  'govkit/bin/lib/proof-run.mjs',
  'govkit/bin/lib/test-times.mjs',
  'govkit/bin/lib/verification-inputs.mjs',
  'govkit/bin/lib/verification-run.mjs',
  'govkit/bin/lib/check-lock.mjs',
  'govkit/bin/lib/change-report.mjs',
  'govkit/bin/lib/change-report-core.mjs',
];

async function complexityViolations(modules, max) {
  const {ESLint} = createRequire(findEslintManifest())('eslint');
  const eslint = new ESLint({
    cwd: ROOT,
    overrideConfigFile: true,
    overrideConfig: [{
      files: ['**/*.mjs'],
      languageOptions: {ecmaVersion: 'latest', sourceType: 'module'},
      rules: {complexity: ['error', max]},
    }],
  });
  const violations = [];
  for (const rel of modules) {
    const filePath = join(ROOT, rel);
    const source = readFileSync(filePath, 'utf8');
    const [result] = await eslint.lintText(source, {filePath, warnIgnored: false});
    for (const msg of result.messages) {
      if (msg.ruleId === 'complexity') violations.push(`${rel}:${msg.line} ${msg.message}`);
    }
  }
  return violations;
}

test('hand-over, loop and launch modules stay at or below complexity 30', async () => {
  assert.deepEqual(await complexityViolations(HAND_AREA_MODULES, 30), []);
});

test('next-step area modules stay at or below complexity 30', async () => {
  assert.deepEqual(await complexityViolations(NEXT_STEP_AREA_MODULES, 30), []);
});

test('delivery-checks area modules stay at or below complexity 30', async () => {
  assert.deepEqual(await complexityViolations(DELIVERY_AREA_MODULES, 30), []);
});
