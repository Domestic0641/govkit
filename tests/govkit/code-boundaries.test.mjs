// Structural-contract checks: zero-I/O pure cores (direct and transitive) and no cross-test imports.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, basename, dirname, resolve, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {parseCodeLimits, countLines, checkCodeLines} from '../../govkit/bin/lib/limit-warnings-core.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const LIB = join(ROOT, 'govkit', 'bin', 'lib');
const TESTS = join(ROOT, 'tests');
const PURE_MODULES = ['ask-composer.mjs', 'change-artifact.mjs', 'foot.mjs', 'paths.mjs', 'plan.mjs', 'profiles.mjs', 'proof-results.mjs', 'refusal.mjs', 'section-hash.mjs', 'start-inputs.mjs', 'suggest.mjs', 'test-times.mjs', 'yaml.mjs'];
const ALLOWED_NODE = new Set(['node:crypto', 'node:path']);

function specifiersOf(source) {
  const out = [];
  const re = /\bimport\s+(?:[^'"`;]*?\bfrom\s*)?['"]([^'"]+)['"]|\bexport\s+(?:\*(?:\s+as\s+[A-Za-z_$][\w$]*)?|\{[^}]*\})\s*from\s*['"]([^'"]+)['"]/g;
  for (const m of source.matchAll(re)) out.push(m[1] ?? m[2]);
  return out;
}
const isCoreName = name => name.endsWith('-core.mjs');
const isPureFile = name => isCoreName(name) || PURE_MODULES.includes(name);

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

function libraryCyclePath(graph) {
  const state = new Map(), stack = [], pos = new Map();
  const visit = node => {
    state.set(node, 1);
    pos.set(node, stack.length);
    stack.push(node);
    for (const next of [...graph.get(node)].sort()) {
      if (!graph.has(next)) continue;
      if (state.get(next) === 1) return [...stack.slice(pos.get(next)), next];
      if (!state.has(next)) {
        const cycle = visit(next);
        if (cycle) return cycle;
      }
    }
    stack.pop();
    pos.delete(node);
    state.set(node, 2);
    return null;
  };
  for (const node of [...graph.keys()].sort()) {
    if (!state.has(node)) {
      const cycle = visit(node);
      if (cycle) return cycle;
    }
  }
  return null;
}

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
  const cycle = libraryCyclePath(graph);
  assert.equal(cycle, null, cycle ? `import cycle: ${cycle.map(file => relative(ROOT, file)).join(' -> ')}` : undefined);
});

const BIN = join(ROOT, 'govkit', 'bin');
const LIMITS = join(TESTS, 'govkit', 'code-limits.txt');

// Baseline line counts: GOVKIT_CODE_BASELINE (a JSON file of {path: lines}) when set, else git merge-base/HEAD; null when neither is available.
function baselineCounts(files) {
  const env = process.env.GOVKIT_CODE_BASELINE;
  try {
    if (env) return new Map(Object.entries(JSON.parse(readFileSync(env, 'utf8'))));
    if (!statSync(join(ROOT, '.git'), {throwIfNoEntry: false})) return null;
    const git = (...args) => execFileSync('git', args, {cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26});
    let base = 'HEAD';
    try { base = git('merge-base', 'HEAD', 'main').trim() || 'HEAD'; } catch { /* no main: compare with HEAD */ }
    const out = new Map();
    for (const file of git('ls-tree', '-r', '--name-only', base, '--', 'govkit/bin').split('\n')) {
      if (file.endsWith('.mjs')) out.set(file, countLines(git('show', `${base}:${file}`)));
    }
    return out;
  } catch { return null; }
}

test('govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files', t => {
  const limits = parseCodeLimits(readFileSync(LIMITS, 'utf8'));
  const files = mjsUnder(BIN).map(f => relative(ROOT, f).split('\\').join('/')).sort();
  const counts = new Map(files.map(f => [f, countLines(readFileSync(join(ROOT, f), 'utf8'))]));
  const r = checkCodeLines({counts, limits, baseline: baselineCounts(files)});
  const lines = [
    ...r.newlyOver.map(x => `${x.file}: ${x.lines} lines, newly over its limit ${x.limit}`),
    ...r.grewOver.map(x => `${x.file}: ${x.lines} lines, grew from ${x.base} over its limit ${x.limit}`),
    ...r.alreadyOver.map(x => `${x.file}: ${x.lines} lines, over its limit ${x.limit}`),
    ...r.stale.map(x => `tests/govkit/code-limits.txt entry "${x.file}" (limit ${x.limit}) has no file`)];
  if (lines.length) t.diagnostic(`code-limits warning:\n${lines.join('\n')}`);
});

// The baseline file deliver writes holds every govkit/bin .mjs file's line count at the base, so a file the change did not touch that was already over its limit is `alreadyOver`.
test('a GOVKIT_CODE_BASELINE of all base files classes an untouched over-limit file alreadyOver and a newly crossed one newlyOver', () => {
  const dir = mkdtempSync(join(tmpdir(), 'code-baseline-'));
  try {
    const file = join(dir, 'code-baseline.json');
    writeFileSync(file, JSON.stringify({'govkit/bin/untouched.mjs': 150, 'govkit/bin/crossed.mjs': 90}));
    const baseline = new Map(Object.entries(JSON.parse(readFileSync(file, 'utf8'))));
    const counts = new Map([['govkit/bin/untouched.mjs', 150], ['govkit/bin/crossed.mjs', 120]]);
    const limits = new Map([['govkit/bin/untouched.mjs', 100], ['govkit/bin/crossed.mjs', 100]]);
    const r = checkCodeLines({counts, limits, baseline});
    assert.deepEqual(r.alreadyOver.map(x => x.file), ['govkit/bin/untouched.mjs']);
    assert.deepEqual(r.newlyOver.map(x => x.file), ['govkit/bin/crossed.mjs']);
    assert.equal(checkCodeLines({counts, limits, baseline: new Map([['govkit/bin/crossed.mjs', 90]])}).newlyOver.length, 2, 'a baseline that omits the untouched file calls it newly over');
  } finally { rmSync(dir, {recursive: true, force: true}); }
});
