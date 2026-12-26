// What a change's own diff says, for the reviewer and the owner. Pure: diff, manifest and test texts in, lines out. The lines inform and fail nothing.
import {compareMoves, compareStays, testCases, lineCases, CASE, ASSERT, SKIP, SILENCE, bare} from './test-moves-core.mjs';

export const TESTS_ADDED = 'Tests added (written by the command):';
const TESTS_ADDED_ESC = TESTS_ADDED.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const TESTS_ADDED_LINE = new RegExp(`^${TESTS_ADDED_ESC}[^\\n]*(?:\\n|$)`, 'gm');
const TESTS_ADDED_HAS = new RegExp(`^${TESTS_ADDED_ESC}`, 'm');
const TESTS_ADDED_REC = new RegExp(`^${TESTS_ADDED_ESC} \`([^\`]+)\` (\\[.*\\])$`, 'gm');
export const stripTestsAdded = raw => String(raw ?? '').replace(TESTS_ADDED_LINE, '');
export const hasTestsAdded = raw => TESTS_ADDED_HAS.test(String(raw ?? ''));
export function parseTestsAdded(body) {
  const out = [];
  for (const m of String(body ?? '').matchAll(TESTS_ADDED_REC)) {
    let names; try { names = JSON.parse(m[2]); } catch { continue; }
    out.push({file: m[1], names: Array.isArray(names) ? names.filter(n => typeof n === 'string') : []});
  }
  return out;
}
export function formatTestsAdded(entries) {
  const lines = entries.filter(([, ns]) => ns.length).map(([f, ns]) => `${TESTS_ADDED} \`${f}\` ${JSON.stringify(ns)}`);
  return `${lines.length ? lines.join('\n') : `${TESTS_ADDED} none`}\n`;
}
export function addedTestNames(file, nowText, baseText = '') {
  const texts = [nowText, baseText ?? ''], read = texts.map(x => testCases(file, x));
  const [now, was] = read.every(Boolean) ? read : texts.map(lineCases);
  const base = new Map(); for (const t of was) base.set(t.name, (base.get(t.name) ?? 0) + 1);
  return now.filter(t => !t.until && ((base.get(t.name) ?? 0) > 0 ? (base.set(t.name, base.get(t.name) - 1), false) : true)).map(t => t.name);
}

export const CODE = /\.(?:[cm]?[jt]sx?|py|go|rs|java|kt|rb|php|swift|scala|cs|c|h|cc|cpp|hpp|sh|sql|vue|svelte|css|scss|html)$/;
export const TEST = /(?:^|\/)(?:tests?|__tests__|spec)\/|\.(?:test|spec)\.[cm]?[jt]sx?$|(?:^|\/)(?:test_[^/]*|conftest)\.py$|_test\.(?:py|go)$/;
// Known tool settings, any file whose name holds baseline, suppressions, allowlist or known-violations, and govkit.yaml.
const RULES = /(?:^|\/)(?:eslint\.config\.\w+|\.eslintrc(?:\.\w+)?|[jt]sconfig[\w.-]*\.json|\.?ruff\.toml|pyproject\.toml|setup\.cfg|tox\.ini|pytest\.ini|\.?mypy\.ini|\.?pylintrc|pyrightconfig\.json|\.flake8|\.?importlinter(?:\.toml)?|biome\.jsonc?|\.jscpd\.json|\.golangci\.ya?ml|\.dependency-cruiser\.\w+|(?:jest|vitest)\.config\.\w+|\.mocharc(?:\.\w+)?|\.(?:c8|nyc)rc(?:\.json)?|knip\.jsonc?|\.pre-commit-config\.yaml)$|(?:baseline|suppressions|allowlist|known-violations)[^/]*$|^govkit\.yaml$/i;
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

const isTest = path => CODE.test(path) && TEST.test(path);
// The test files of a diff: those gone, those new and those that stay.
export function testPaths(diff) {
  const files = filesOf(diff).filter(f => isTest(f.path)), of = state => files.filter(f => f.state === state).map(f => f.path);
  return {gone: of('removed'), fresh: of('new'), stays: of('')};
}

// A comment sign that no string holds, then the mark.
const PERMANENT = /^(?:\s*\*|(?:[^"'`#/]|\/(?![/*])|(["'`])(?:\\.|(?!\1)[^\\])*\1)*(?:\/\/|#|\/\*)).*?\bpermanent:(.*)$/i;
const COMMENT_ONLY = /^\s*(?:(?:#|\/\/).*|(?:\/\*|\*(?!\/))(?:(?!\*\/).)*(?:\*\/\s*)?)$/;
const ONLY = /\.only\b|(?:^|[{,])\s*only\s*:/;
const PLACEHOLDER = /^(?:<[^>]*>|(?:todo|tbd|fixme|xxx+|reason|why|none|n\/a|placeholder)(?!\p{L}))\W*$/iu;
// The reason of the permanent mark of the skip on `line` of `text`, or null: a comment on that line, or a line above that holds only a comment.
export function permanentMark(text, line) {
  const lines = String(text ?? '').split('\n').map(l => l.replace(/\r$/, '')), here = lines[line - 1] ?? '', above = lines[line - 2] ?? '';
  if (ONLY.test(bare(here))) return null;
  const m = PERMANENT.exec(here) ?? (COMMENT_ONLY.test(above) ? PERMANENT.exec(above) : null);
  const reason = m?.[2].replace(/\*\/.*$/, '').trim() ?? '';
  return /\p{L}{2}/u.test(reason) && !PLACEHOLDER.test(reason) ? reason : null;
}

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

const count = (lines, re) => lines.filter(l => re.test(bare(l))).length;
const said = list => list.join('; ') || 'none';
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
function movedLine(moved) {
  const to = [...new Set(moved.map(m => m.to))], folders = [...new Set(to.map(p => p.slice(0, Math.max(0, p.lastIndexOf('/'))) || '.'))].sort();
  return `- Tests moved whole: ${many(moved.length, 'test')} in ${many(to.length, 'file')}, now in ${folders.join(', ')}`;
}

// `before` and `after`: the texts of `manifestPaths(diff)`; `command`: the project's check; `plan`: its Code size bullet.
// `tests`: the texts of `testPaths(diff)` as {gone, fresh, stays} by path, and Git's `pairs`. A gone or new file with no text here is judged by its lines, as one that stays.
export function changeFacts({diff = '', before = {}, after = {}, tests: texts = {}, command = [], plan = ''} = {}) {
  const {gone = {}, fresh = {}, stays = {}, staysBefore = {}, pairs = []} = texts, moves = compareMoves({gone, fresh, pairs});
  const files = filesOf(diff), named = new Set((command ?? []).join(' ').split(/[\s'";&|=]+/).map(w => w.replace(/^\.\//, '')));
  const size = {code: [0, 0], tests: [0, 0], other: [0, 0]}, deps = [], tests = [], rules = [];
  const newDeps = [], loosened = [], ruleFiles = [], skips = [], losses = [];
  for (const {path, state, add, del, addAt} of files) {
    const code = CODE.test(path), test = code && TEST.test(path), group = size[test ? 'tests' : code ? 'code' : 'other'];
    group[0] += add.length; group[1] += del.length;
    if (MANIFEST.test(path)) {
      const was = namesIn(path, before[path]), now = namesIn(path, after[path]);
      if (!was || !now) { deps.push(`${path} changed`); newDeps.push({path, names: [], changed: true}); }
      else { const fresh = [...new Set(now.filter(n => !was.includes(n)))]; if (fresh.length) { deps.push(`${fresh.join(', ')} (${path})`); newDeps.push({path, names: fresh}); } }
    } else if (OTHER_MANIFEST.test(path)) { deps.push(`${path} changed`); newDeps.push({path, names: [], changed: true}); }
    const compared = test && state && Object.hasOwn(state === 'new' ? fresh : gone, path), found = compared ? moves.files[path] : undefined;
    let quiet = code ? count(add, SILENCE) : 0;
    if (test) {
      const added = compared ? (state === 'new' ? found?.skips ?? [] : []) : addAt.filter(([, t]) => SKIP.test(bare(t))).map(([line, t]) => ({line, text: t}));
      const text = state === 'new' ? fresh[path] : stays[path];
      const marked = added.map(k => ({path, line: k.line, text: k.text, permanent: permanentMark(text, k.line)}));
      skips.push(...marked);
      const unexplained = marked.some(k => k.permanent === null), gonefile = state === 'removed' ? ' (file removed)' : '';
      const stayed = !state && Object.hasOwn(stays, path) && Object.hasOwn(staysBefore, path) ? compareStays(path, staysBefore[path], stays[path], {...fresh, ...Object.fromEntries(Object.entries(stays).filter(([p]) => p !== path))}) : null;
      if (compared || stayed) {
        if (compared) quiet = found?.silences?.length ?? 0;
        const loss = stayed ?? (state === 'removed' ? found : null);
        if (loss && (loss.lost.length || loss.changed.length || loss.checks.length)) {
          const {lost, changed, checks} = loss;
          losses.push({path, lost, changed, checks});
          tests.push(`${path}${gonefile}: tests lost ${lost.length}, changed ${changed.length}, assertions lost outside tests ${checks.length}`); loosened.push(path);
        } else if (unexplained) { tests.push(`${path}: skips added ${marked.length}`); loosened.push(path); }
      } else {
        const cases = [count(del, CASE), count(add, CASE)], asserts = [count(del, ASSERT), count(add, ASSERT)];
        if (cases[0] > cases[1] || asserts[0] > asserts[1] || unexplained) { tests.push(`${path}${gonefile}: tests -${cases[0]} +${cases[1]}, assertions -${asserts[0]} +${asserts[1]}, skips added ${marked.length}`); loosened.push(path); }
      }
    }
    if (quiet) { rules.push(`${path}: silencing comments added ${quiet}`); ruleFiles.push(path); }
    if (RULES.test(path) || named.has(path)) { rules.push(`${path} +${add.length} -${del.length}`); ruleFiles.push(path); }
  }
  const part = k => `${k} +${size[k][0]} -${size[k][1]}`, of = state => files.filter(f => f.state === state).length;
  const lines = [`- Size: ${files.length} file${files.length === 1 ? '' : 's'} changed · ${Object.keys(size).map(part).join(' · ')} · ${of('new')} new, ${of('removed')} removed · plan: ${plan || 'the plan gives none'}`,
    `- New dependencies: ${said(deps)}`, `- Tests removed or loosened: ${said(tests)}`, `- Rules loosened or changed: ${said(rules)}`];
  const permanent = skips.filter(k => k.permanent !== null);
  if (moves.moved.length) lines.push(movedLine(moves.moved));
  if (permanent.length) lines.push(`- Permanent skips added: ${said(permanent.map(k => `${k.path}:${k.line}: ${k.permanent}`))}`);
  return {lines, changed: files.map(f => f.path), newDeps, loosened: [...new Set(loosened)], ruleFiles: [...new Set(ruleFiles)], skips, losses, moved: moves.moved};
}
// The `review: ` lines the project's check printed: pure-module lines pinned first, then up to 30 total, then how many more.
export function reviewLines(outputs, {logPath = null} = {}) {
  const all = outputs.flatMap(o => String(o ?? '').split('\n')).filter(l => l.startsWith('review: ')).map(l => `For review: ${l.slice(8).trim()}`);
  const pure = all.filter(l => l.startsWith('For review: pure modules')), rest = all.filter(l => !l.startsWith('For review: pure modules'));
  const kept = [...pure, ...rest.slice(0, Math.max(0, 30 - pure.length))];
  return all.length > kept.length ? [...kept, `For review: ${all.length - kept.length} more${logPath ? ` (full output: ${logPath})` : ''}`] : kept;
}
