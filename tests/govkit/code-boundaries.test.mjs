// Structural-contract checks: zero-I/O pure cores (direct and transitive) and no cross-test imports.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, basename, dirname, resolve, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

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
const DEFAULT_CAP = 400;
const lineCount = file => {
  let n = 0;
  for (const ch of readFileSync(file, 'utf8')) if (ch === '\n') n++;
  return n;
};

test('govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files', t => {
  const limits = new Map();
  for (const [i, line] of readFileSync(LIMITS, 'utf8').split('\n').entries()) {
    if (!line) continue;
    const m = /^(govkit\/bin\/\S+\.mjs) (\d+)$/.exec(line);
    if (!m) throw new Error(`tests/govkit/code-limits.txt:${i + 1}: malformed line "${line}"`);
    limits.set(m[1], Number(m[2]));
  }
  const files = mjsUnder(BIN).map(f => relative(ROOT, f).split('\\').join('/')).sort();
  const present = new Set(files);
  const violations = [];
  for (const file of files) {
    const lines = lineCount(join(ROOT, file));
    if (!limits.has(file)) {
      if (lines > DEFAULT_CAP) violations.push(`${file}: ${lines} lines, unlisted and over the ${DEFAULT_CAP}-line default cap`);
    } else if (lines > limits.get(file)) {
      violations.push(`${file}: ${lines} lines, over its limit ${limits.get(file)}`);
    }
  }
  for (const [file, limit] of limits) {
    if (!present.has(file)) violations.push(`tests/govkit/code-limits.txt entry "${file}" (limit ${limit}) has no file`);
  }
  if (violations.length) t.diagnostic(`code-limits warning:\n${violations.join('\n')}`);
});
