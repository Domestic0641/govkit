// Pure hotspot ranking: parse git numstat, rank code hotspots, and format the table.
// No file, git, network, subprocess or clock access; callers read inputs and print the result.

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

const byPath = (a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0;

// Rank code by loc * (commits + 1) + churn; ties break by path. Default limit 15.
export function rankHotspots({locByFile = {}, churnByFile = {}, limit = 15} = {}) {
  const lim = Number.isInteger(limit) && limit > 0 ? limit : 15;
  const code = Object.entries(locByFile)
    .map(([path, loc]) => {
      const churn = churnByFile?.[path] ?? {commits: 0, churn: 0};
      const commits = churn.commits ?? 0, ch = churn.churn ?? 0;
      return {path, loc, commits, churn: ch, score: loc * (commits + 1) + ch};
    })
    .sort((a, b) => b.score - a.score || byPath(a, b))
    .slice(0, lim);
  return {code};
}

const POINTER = 'Next: run `govkit standard refactoring` for triage and planning criteria.';

// The printable report: code table and the standard pointer.
export function formatHotspots({code = [], commitsWindow = 50} = {}) {
  const lines = [
    `## Code hotspots (last ${commitsWindow} commits)`,
    '',
    '| File | LOC | Commits | Churn | Score |',
    '|---|---:|---:|---:|---:|',
    ...code.map(r => `| ${r.path} | ${r.loc} | ${r.commits} | ${r.churn} | ${r.score} |`),
    '',
    POINTER,
  ];
  return `${lines.join('\n')}\n`;
}
