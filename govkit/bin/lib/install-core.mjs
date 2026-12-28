// Pure install helpers: release tags, manifest parsing, the managed rules block, and launcher/settings constants.
// No I/O imports.
import {createHash} from 'node:crypto';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

export const MANIFEST = 'install-manifest.txt', RECORD = 'govkit/install.json', LAUNCHER = 'bin/govkit', SETTINGS = 'govkit.yaml', IGNORE = '/.govkit/';
export const TAG_RE = /^govkit-v(\d+)\.(\d+)\.(\d+)$/;
export const BEGIN = '<!-- BEGIN GOVKIT STATIC RULES (from `node govkit/bin/render.mjs --static`; do not edit here) -->';
export const END = '<!-- END GOVKIT STATIC RULES -->';
const BEGIN_AT = '<!-- BEGIN GOVKIT STATIC RULES';
export const DEFAULT_SETTINGS = '# govkit settings. publication: manual | balanced | always. See govkit/design.md for the others (check, actions, models).\npublication: manual\n';
export const LAUNCHER_TEXT = `#!/bin/sh
# govkit, for this project: runs the kit's files in this project's own govkit/ folder.
# In a change's worktree it runs that worktree's copy. Do not edit it: it is written by the install.
dir=$(cd "$(dirname "$0")/.." && pwd)
exec node "$dir/govkit/bin/govkit.mjs" "$@"
`;
export const HEAD = [
  'Run the kit as `bin/govkit` from the project\'s top folder or from a change\'s worktree. Where a card or a message says `govkit …`, run `bin/govkit …`.',
  '`bin/govkit help` lists its commands; `bin/govkit status` and `bin/govkit next` say where things stand.',
  'Run every `bin/govkit` command plainly: never pipe, cut or redirect its output (no `| head`, `| tail`, `| grep`, `2>&1 |`, `>` to a file). Its output is instructions that must reach you whole.',
  'The files under `govkit/` are the kit\'s: do not edit them. They change only through `bin/govkit update`, which refuses when one was edited.',
].join('\n');

const tagKey = t => { const m = TAG_RE.exec(t); return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null; };
export const compareTags = (a, b) => { const x = tagKey(a), y = tagKey(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
export const sortTags = tags => tags.filter(t => TAG_RE.test(t)).sort(compareTags);
export const parseManifest = text => String(text).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
export const stop = (code, text, tail = NOTHING_WRITTEN) => refuse(code, 'stop', text, tail);

// ---- the rules block of AGENTS.md
// Where the block is in a text: {none: true}, {problem}, or {start, end} (end is past the END line's newline). A marker counts only at the start of a line.
export function locateBlock(text) {
  const lines = String(text).split('\n'), begins = [], ends = [];
  let at = 0;
  const starts = lines.map(l => { const s = at; at += l.length + 1; return s; });
  lines.forEach((l, i) => { if (l.startsWith(BEGIN_AT)) begins.push(i); else if (l.trim() === END) ends.push(i); });
  if (begins.length > 1 || ends.length > 1) return {problem: `it holds ${begins.length > 1 ? 'two BEGIN markers' : 'two END markers'} of the kit's rules block`};
  if (!begins.length && !ends.length) return {none: true};
  if (!begins.length || !ends.length) return {problem: `the ${begins.length ? 'END' : 'BEGIN'} marker of the kit's rules block is missing`};
  if (ends[0] < begins[0]) return {problem: 'the END marker of the kit\'s rules block comes before its BEGIN marker'};
  return {start: starts[begins[0]], end: Math.min(String(text).length, starts[ends[0]] + lines[ends[0]].length + 1)};
}
// A text with its block written (added at the top when there is none). Throws a Refusal when a marker is missing or doubled.
export function withBlock(text, block, where = 'AGENTS.md') {
  const at = locateBlock(text);
  if (at.problem) throw stop('markers-broken', `${where}: ${at.problem}. Fix ${where} by hand so that it holds both markers once (or neither), then run the command again.`);
  if (at.none) return text ? `${block}\n${text}` : block;
  return text.slice(0, at.start) + block + text.slice(at.end);
}
export const blockOf = text => { const at = locateBlock(text); return at.start === undefined ? null : text.slice(at.start, at.end); };
// Whether AGENTS.md changed only as an update changes it: a new version, a block that matches its record, the rest untouched. Else false, so the caller warns.
export function isKitBlockUpdate(before, after) {
  try {
    const prev = JSON.parse(before.record), next = JSON.parse(after.record), block = blockOf(after.agents);
    return Boolean(prev.version && next.version && prev.version !== next.version && block !== null && blockOf(before.agents) !== null
      && createHash('sha256').update(block).digest('hex') === next.block && withBlock(before.agents, '') === withBlock(after.agents, ''));
  } catch { return false; }
}
