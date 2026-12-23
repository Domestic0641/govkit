// Pure hotspot ranking: parse git numstat and JUnit XML, rank code and test hotspots, and format the table.
// No file, git, network, subprocess or clock access; callers read inputs and print the result.
import {readTimes, relativeTo} from './test-times.mjs';
export {readTimes};

const round = n => Math.round(n * 10) / 10;

const LOCK_FILE = /(?:^|\/)(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|uv\.lock|Cargo\.lock|Gemfile\.lock|poetry\.lock|composer\.lock|go\.sum)$/;
// Code and tests are ranked; plan records under `plans/`, Markdown documents and lock files are not.
export function isCodePath(path) {
  const p = String(path);
  return !p.startsWith('plans/') && !p.endsWith('.md') && !LOCK_FILE.test(p);
}

// Git numstat text with a __COMMIT__ line before each commit's rows.
export function parseNumstat(text) {
  const out = {};
  let seen = new Set();
  for (const raw of String(text ?? '').split('\n')) {
    const line = raw.trimEnd();
    if (!line) continue;
    if (line === '__COMMIT__') { seen = new Set(); continue; }
    const parts = line.split('\t');
    if (parts.length < 3) continue;
    const added = parts[0], deleted = parts[1];
    let path = parts.slice(2).join('\t');
    path = path.replace(/\{([^}]*?)\s*=>\s*([^}]*?)\}/g, (_, a, b) => b || a)
      .replace(/\{[^}]*?\s*=>\s*([^}]*?)\}/g, '$1')
      .replace(/^.*\s=>\s/, '')
      .replace(/\/+/g, '/');
    const churn = (added === '-' || deleted === '-') ? 0 : (Number(added) || 0) + (Number(deleted) || 0);
    const row = out[path] ?? (out[path] = {commits: 0, churn: 0});
    if (!seen.has(path)) { seen.add(path); row.commits += 1; }
    row.churn += churn;
  }
  return out;
}

const attrsOf = tag => {
  const attrs = {};
  for (const m of tag.matchAll(/([A-Za-z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attrs[m[1]] = m[2] ?? m[3] ?? '';
  }
  return attrs;
};

// JUnit XML testcases summed by test file (or classname when no file), rounded to 0.1 seconds; null when there are none.
export function parseJunitXml(xml, top) {
  const totals = new Map();
  for (const m of String(xml ?? '').matchAll(/<testcase\b([^>]*?)\/?>/g)) {
    const attrs = attrsOf(m[1]);
    const rel = attrs.file ? relativeTo(attrs.file, top) : null;
    const key = rel ?? attrs.classname ?? '';
    if (!key) continue;
    const time = Number(attrs.time);
    const row = totals.get(key) ?? {seconds: 0, tests: 0};
    row.seconds += Number.isFinite(time) && time >= 0 ? time : 0;
    row.tests += 1;
    totals.set(key, row);
  }
  if (!totals.size) return null;
  const files = {};
  for (const [key, row] of totals) files[key] = {seconds: round(row.seconds), tests: row.tests};
  return {files};
}

const byPath = (a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0;

// Rank code by loc * (commits + 1) + churn and tests by seconds; ties break by path. Default limit 15.
export function rankHotspots({locByFile = {}, churnByFile = {}, testTimes = null, limit = 15} = {}) {
  const lim = Number.isInteger(limit) && limit > 0 ? limit : 15;
  const code = Object.entries(locByFile)
    .map(([path, loc]) => {
      const churn = churnByFile?.[path] ?? {commits: 0, churn: 0};
      const commits = churn.commits ?? 0, ch = churn.churn ?? 0;
      return {path, loc, commits, churn: ch, score: loc * (commits + 1) + ch};
    })
    .sort((a, b) => b.score - a.score || byPath(a, b))
    .slice(0, lim);
  const tests = Object.entries(testTimes?.files ?? {})
    .map(([path, v]) => ({path, seconds: v.seconds, tests: v.tests ?? 0}))
    .sort((a, b) => b.seconds - a.seconds || byPath(a, b))
    .slice(0, lim);
  return {code, tests};
}

const POINTER = 'Next: run `govkit standard refactoring` for triage and planning criteria.';

// The printable report: code table, optional test table, and the standard pointer.
export function formatHotspots({code = [], tests = [], commitsWindow = 50} = {}) {
  const lines = [
    `## Code hotspots (last ${commitsWindow} commits)`,
    '',
    '| File | LOC | Commits | Churn | Score |',
    '|---|---:|---:|---:|---:|',
    ...code.map(r => `| ${r.path} | ${r.loc} | ${r.commits} | ${r.churn} | ${r.score} |`),
    '',
  ];
  if (tests.length) {
    lines.push('## Test hotspots', '', '| File | Seconds | Tests |', '|---|---:|---:|',
      ...tests.map(r => `| ${r.path} | ${r.seconds} | ${r.tests} |`), '');
  }
  lines.push(POINTER);
  return `${lines.join('\n')}\n`;
}
