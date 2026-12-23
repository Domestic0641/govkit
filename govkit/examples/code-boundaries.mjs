// Zero-I/O structural-boundary helpers for Node projects. Copy into your project's tests.
// Equivalents in other languages: Python (`import-linter`, Ruff TID251 banned-api; starter files in `python/`),
// Java (ArchUnit), JS (`dependency-cruiser`; ESLint's `complexity` rule for the complexity limit), Go (the compiler rejects import cycles).
// For judgements to show the reviewer (print `review: <what>` and exit 0): Knip (unused code), jscpd (duplicate code).
//
// Wiring example (in a *.test.mjs file):
//   import {specifiersOf, cyclePath, patternViolations, sizeViolations} from './code-boundaries.mjs';
//   const files = paths.map(path => ({path, source: readFileSync(path, 'utf8')}));
//   assert.deepEqual(patternViolations({files, pattern: /forbidden/, allow: new Set(), hint: 'remove it'}), []);
//   assert.deepEqual(sizeViolations({files: files.map(f => ({path: f.path, lines: f.source.split('\n').length})), ceiling: 300, pins: {}, hint: 'split the file'}), []);
//   const graph = new Map(files.map(f => [f.path, new Set(specifiersOf(f.source))]));
//   assert.equal(cyclePath(graph), null);

export function specifiersOf(source) {
  const out = [];
  const re = /\bimport\s+(?:[^'"`;]*?\bfrom\s*)?['"]([^'"]+)['"]|\bexport\s+(?:\*(?:\s+as\s+[A-Za-z_$][\w$]*)?|\{[^}]*\})\s*from\s*['"]([^'"]+)['"]|\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
  for (const m of source.matchAll(re)) out.push(m[1] ?? m[2] ?? m[3]);
  return out;
}

export function cyclePath(graph) {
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

export function patternViolations({files, pattern, allow = new Set(), hint = 'update code or allowlist'}) {
  const violations = [];
  const matched = new Set();
  for (const {path, source} of files) {
    if (source.search(pattern) === -1) continue;
    matched.add(path);
    if (!allow.has(path)) {
      violations.push(`${path}: matches ${pattern} — ${hint}`);
    }
  }
  for (const path of allow) {
    if (!matched.has(path)) {
      violations.push(`${path}: stale allowlist entry (no longer matches ${pattern}) — ${hint}`);
    }
  }
  return violations;
}

export function sizeViolations({files, ceiling, pins = {}, hint = 'split file or update pin'}) {
  const violations = [];
  const seen = new Set();
  for (const {path, lines} of files) {
    seen.add(path);
    if (Object.hasOwn(pins, path)) {
      const pin = pins[path];
      if (lines > pin) {
        violations.push(`${path}: ${lines} lines exceeds pin ${pin} — ${hint}`);
      } else if (lines < pin) {
        const fix = lines <= ceiling
          ? `remove the pin (at or under ceiling ${ceiling})`
          : `lower the pin to ${lines}`;
        violations.push(`${path}: ${lines} lines shrank below pin ${pin} (${fix}) — ${hint}`);
      }
    } else if (lines > ceiling) {
      violations.push(`${path}: ${lines} lines exceeds ceiling ${ceiling} — ${hint}`);
    }
  }
  for (const path of Object.keys(pins)) {
    if (!seen.has(path)) {
      violations.push(`${path}: pinned at ${pins[path]} lines but file is missing — ${hint}`);
    }
  }
  return violations;
}
