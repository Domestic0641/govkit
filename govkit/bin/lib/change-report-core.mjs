// What a change's own diff says, for the reviewer and the owner. Pure: diff and manifest texts in, lines out. The lines inform and fail nothing.
export const CODE = /\.(?:[cm]?[jt]sx?|py|go|rs|java|kt|rb|php|swift|scala|cs|c|h|cc|cpp|hpp|sh|sql|vue|svelte|css|scss|html)$/;
export const TEST = /(?:^|\/)(?:tests?|__tests__|spec)\/|\.(?:test|spec)\.[cm]?[jt]sx?$|(?:^|\/)(?:test_[^/]*|conftest)\.py$|_test\.(?:py|go)$/;
const CASE = /^\s*(?:(?:test|it)(?:\.\w+)?\s*\(|(?:async\s+)?def\s+test_|func\s+Test)/;
const ASSERT = /^\s*assert\s|\b(?:assert(?:\.\w+)*|self\.assert\w+|expect|pytest\.(?:raises|warns))\s*\(/;
const SKIP = /\b(?:test|it|describe|suite|t)\.(?:skip|todo|only|fixme)\b|[{,]\s*(?:skip|todo|only)\s*:|\bpytest\.(?:mark\.)?(?:skip|skipif|xfail)\b|@(?:unittest\.)?(?:skip|expectedFailure)|\bx(?:it|describe|test)\s*\(|\bt\.Skip\w*\(/;
const SILENCE = /(?:#|\/\/|\/\*)\s*(?:noqa\b|(?:type|pyright|mypy):\s*ignore|ruff:\s*noqa|pylint:\s*disable|eslint-disable|@ts-(?:ignore|expect-error|nocheck)|biome-ignore|(?:istanbul|c8|v8)\s+ignore|nolint|nosec\b|NOSONAR|jscpd:ignore)/;
// Known tool settings, any file whose name holds baseline, suppressions, allowlist or known-violations, and govkit.yaml.
const RULES = /(?:^|\/)(?:eslint\.config\.\w+|\.eslintrc(?:\.\w+)?|[jt]sconfig[\w.-]*\.json|\.?ruff\.toml|pyproject\.toml|setup\.cfg|tox\.ini|pytest\.ini|\.?mypy\.ini|\.?pylintrc|pyrightconfig\.json|\.flake8|\.importlinter|biome\.jsonc?|\.jscpd\.json|\.golangci\.ya?ml|\.dependency-cruiser\.\w+|(?:jest|vitest)\.config\.\w+|\.mocharc(?:\.\w+)?|\.(?:c8|nyc)rc(?:\.json)?|knip\.jsonc?|\.pre-commit-config\.yaml)$|(?:baseline|suppressions|allowlist|known-violations)[^/]*$|^govkit\.yaml$/i;
const MANIFEST = /(?:^|\/)(?:package\.json|pyproject\.toml|requirements[^/]*\.txt)$/;
const OTHER_MANIFEST = /(?:^|\/)(?:go\.mod|Cargo\.toml|Gemfile|pom\.xml|build\.gradle(?:\.kts)?|composer\.json|Package\.swift|environment\.ya?ml|setup\.py|Pipfile|[^/]*\.csproj)$/;

export const codeSizeOf = summary => /^- Code size:[ \t]*(\S.*)$/m.exec(summary ?? '')?.[1];
// A `git diff --no-renames --unified=0` text as [{path, state: 'new'|'removed'|'', add: [lines], del: [lines]}].
function filesOf(diff) {
  const files = []; let f, body, ln = 0;
  for (const line of String(diff ?? '').split('\n')) {
    if (line.startsWith('diff --git ')) { const s = line.slice(11); files.push(f = {path: s.slice(2, (s.length - 1) / 2), state: '', add: [], del: [], addAt: []}); body = false; }
    else if (!f) continue;
    else if (line.startsWith('@@')) { body = true; ln = Number(/\+(\d+)/.exec(line)?.[1] ?? 1); }
    else if (body) { if (line[0] === '+') { const t = line.slice(1); f.add.push(t); f.addAt.push([ln++, t]); } else if (line[0] === '-') f.del.push(line.slice(1)); }
    else if (/^(new|deleted) file mode/.test(line)) f.state = line[0] === 'n' ? 'new' : 'removed';
  }
  return files;
}
export const manifestPaths = diff => filesOf(diff).map(f => f.path).filter(p => MANIFEST.test(p));

// The dependency names a manifest declares; null when it cannot be read.
function namesIn(path, text) {
  const spec = s => /^\s*([A-Za-z0-9@][\w.-]*)/.exec(s)?.[1].toLowerCase().replace(/[_.]/g, '-');
  if (path.endsWith('.json')) try { const j = JSON.parse(text || '{}'); return ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'].flatMap(k => Object.keys(j[k] ?? {})); } catch { return null; }
  if (path.endsWith('.txt')) return String(text ?? '').split('\n').map(spec).filter(Boolean);
  return String(text ?? '').split(/^(?=\[)/m).flatMap(part => {
    const section = /^\[+([^\]]+)\]/.exec(part)?.[1] ?? '';
    if (/^tool\.poetry\..*dependencies$/.test(section)) return [...part.matchAll(/^([\w.-]+)\s*=/gm)].map(m => spec(m[1]));
    const any = /^(project\.optional-dependencies|dependency-groups)$/.test(section);
    if (!any && !/^(project|build-system|tool\.uv)$/.test(section)) return [];
    return [...part.matchAll(/^([\w.-]+)\s*=\s*\[((?:"[^"]*"|'[^']*'|#.*$|[^\]"'#])*)\]/gm)].filter(m => any || /^(dependencies|requires|dev-dependencies)$/.test(m[1]))
      .flatMap(m => [...m[2].replace(/#[^"'\n]*$/gm, '').matchAll(/"([^"]*)"|'([^']*)'/g)].map(x => spec(x[1] ?? x[2])).filter(Boolean));
  });
}

const bare = l => l.replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g, '$1$1');   // so text inside a string is not read as code
const count = (lines, re) => lines.filter(l => re.test(bare(l))).length;
const said = list => list.join('; ') || 'none';

// `before` and `after`: the texts of `manifestPaths(diff)`; `command`: the project's check; `plan`: its Code size bullet.
export function changeFacts({diff = '', before = {}, after = {}, command = [], plan = ''} = {}) {
  const files = filesOf(diff), named = new Set((command ?? []).join(' ').split(/[\s'";&|=]+/).map(w => w.replace(/^\.\//, '')));
  const size = {code: [0, 0], tests: [0, 0], other: [0, 0]}, deps = [], tests = [], rules = [];
  const newDeps = [], loosened = [], ruleFiles = [], skips = [];
  for (const {path, state, add, del, addAt} of files) {
    const code = CODE.test(path), test = code && TEST.test(path), group = size[test ? 'tests' : code ? 'code' : 'other'];
    group[0] += add.length; group[1] += del.length;
    if (MANIFEST.test(path)) {
      const was = namesIn(path, before[path]), now = namesIn(path, after[path]);
      if (!was || !now) { deps.push(`${path} changed`); newDeps.push({path, names: [], changed: true}); }
      else { const fresh = [...new Set(now.filter(n => !was.includes(n)))]; if (fresh.length) { deps.push(`${fresh.join(', ')} (${path})`); newDeps.push({path, names: fresh}); } }
    } else if (OTHER_MANIFEST.test(path)) { deps.push(`${path} changed`); newDeps.push({path, names: [], changed: true}); }
    if (test) {
      const cases = [count(del, CASE), count(add, CASE)], asserts = [count(del, ASSERT), count(add, ASSERT)], skipN = count(add, SKIP);
      if (cases[0] > cases[1] || asserts[0] > asserts[1] || skipN) { tests.push(`${path}${state === 'removed' ? ' (file removed)' : ''}: tests -${cases[0]} +${cases[1]}, assertions -${asserts[0]} +${asserts[1]}, skips added ${skipN}`); loosened.push(path); }
      for (const [n, t] of addAt) if (SKIP.test(bare(t))) skips.push({path, line: n, text: t});
    }
    const quiet = code ? count(add, SILENCE) : 0;
    if (quiet) { rules.push(`${path}: silencing comments added ${quiet}`); ruleFiles.push(path); }
    if (RULES.test(path) || named.has(path)) { rules.push(`${path} +${add.length} -${del.length}`); ruleFiles.push(path); }
  }
  const part = k => `${k} +${size[k][0]} -${size[k][1]}`, of = state => files.filter(f => f.state === state).length;
  const lines = [`- Size: ${files.length} file${files.length === 1 ? '' : 's'} changed · ${Object.keys(size).map(part).join(' · ')} · ${of('new')} new, ${of('removed')} removed · plan: ${plan || 'the plan gives none'}`,
    `- New dependencies: ${said(deps)}`, `- Tests removed or loosened: ${said(tests)}`, `- Rules loosened or changed: ${said(rules)}`];
  return {lines, changed: files.map(f => f.path), newDeps, loosened: [...new Set(loosened)], ruleFiles: [...new Set(ruleFiles)], skips};
}
// The `review: ` lines the project's check printed: up to 30, then how many more.
export function reviewLines(outputs) {
  const all = outputs.flatMap(o => String(o ?? '').split('\n')).filter(l => l.startsWith('review: ')).map(l => `For review: ${l.slice(8).trim()}`);
  return all.length > 30 ? [...all.slice(0, 30), `For review: ${all.length - 30} more`] : all;
}
