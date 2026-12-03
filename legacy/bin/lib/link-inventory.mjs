// link-inventory (C6 design D2): every Markdown link and image destination in a change's folder, with its class and, for a
// repository-local relative path, the rewrite for the folder's archived location; the incoming links into the folder; and
// the executable dependencies on its path. Read-only. A small CommonMark-subset scanner: fenced code and inline code are
// skipped; inline links and images, reference definitions and angle-bracketed destinations with titles are read; anything
// it cannot read with certainty is `unsupported or ambiguous`. A rewrite is a splice of the destination's path span only,
// so encoding, angle brackets, the title, the query and the fragment are kept. Node built-ins only.
import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {join, posix} from 'node:path';

export const CLASSES = ['repository-local relative path', 'fragment-only', 'external or protocol-relative', 'root-relative', 'unsupported or ambiguous'];
const [REL, FRAG, EXT, ROOT, UNSUP] = CLASSES;
const git = (repo, args) => spawnSync('git', ['-C', repo, ...args], {encoding: 'utf8', maxBuffer: 1 << 26});

// ---- the scanner. Returns [{kind, start, end, dest, destStart, destEnd, angle, title}] with string offsets into text.
// Fenced code blocks and inline code spans are blanked first (same length), so offsets stay those of the source.
export function blankCode(text) {
  const out = text.split('');
  const blank = (a, b) => { for (let i = a; i < b; i++) if (out[i] !== '\n') out[i] = ' '; };
  // fenced blocks
  let fence = null, pos = 0;
  for (const line of text.split(/(?<=\n)/)) {
    const m = /^ {0,3}(`{3,}|~{3,})/.exec(line);
    if (fence) { blank(pos, pos + line.length); if (m && m[1][0] === fence[0] && m[1].length >= fence.length && /^\s*$/.test(line.slice(m[0].length))) fence = null; }
    else if (m && !(m[1][0] === '`' && line.slice(m[0].length).includes('`'))) { fence = m[1]; blank(pos, pos + line.length); }
    pos += line.length;
  }
  // inline code spans: a backtick run closed by a run of the same length
  const s = out.join('');
  for (let i = 0; i < s.length;) {
    if (s[i] !== '`' || (i > 0 && s[i - 1] === '\\')) { i++; continue; }
    let j = i; while (s[j] === '`') j++;
    const run = s.slice(i, j); let k = j, close = -1;
    while ((k = s.indexOf(run, k)) >= 0) { if (s[k + run.length] !== '`' && s[k - 1] !== '`') { close = k; break; } k += run.length; }
    if (close < 0) { i = j; continue; }
    blank(i, close + run.length); i = close + run.length;
  }
  return out.join('');
}
// The destination and optional title after `(` at `i` (inline) or after `]:` (definition). Returns {dest, destStart, destEnd,
// angle, title, end} or {ambiguous: reason, end}.
function readDestination(s, i, closing) {
  while (s[i] === ' ' || s[i] === '\t' || (s[i] === '\n' && closing === ')')) i++;
  let dest, destStart, destEnd, angle = false;
  if (s[i] === '<') {
    const e = s.indexOf('>', i + 1), nl = s.indexOf('\n', i + 1);
    if (e < 0 || (nl >= 0 && nl < e)) return {ambiguous: 'an unclosed angle-bracketed destination', end: i + 1};
    angle = true; destStart = i + 1; destEnd = e; dest = s.slice(destStart, destEnd); i = e + 1;
    if (dest.includes('<')) return {ambiguous: 'a "<" inside an angle-bracketed destination', end: i};
  } else {
    destStart = i; let depth = 0;
    while (i < s.length && !/[\s]/.test(s[i])) {
      if (s[i] === '\\') { i += 2; continue; }
      if (s[i] === '(') depth++;
      else if (s[i] === ')') { if (depth === 0) break; depth--; }
      i++;
    }
    destEnd = i; dest = s.slice(destStart, destEnd);
    if (depth !== 0) return {ambiguous: 'unbalanced parentheses in a destination', end: i};
  }
  let title = null; const t0 = i;
  while (s[i] === ' ' || s[i] === '\t' || (s[i] === '\n' && closing === ')')) i++;
  const q = s[i], qc = q === '(' ? ')' : q;
  if ((q === '"' || q === "'" || q === '(') && i > t0) {
    let j = i + 1; while (j < s.length && s[j] !== qc) { if (s[j] === '\\') j++; j++; }
    if (j >= s.length) return {ambiguous: 'an unclosed title', end: i};
    title = s.slice(i, j + 1); i = j + 1;
    while (s[i] === ' ' || s[i] === '\t') i++;
  }
  if (closing === ')') { if (s[i] !== ')') return {ambiguous: 'text after the destination before ")"', end: i}; i++; }
  else if (s[i] !== undefined && s[i] !== '\n') return {ambiguous: 'text after a reference definition', end: i};
  if (/\\/.test(dest)) return {ambiguous: 'a backslash escape in the destination', end: i};
  return {dest, destStart, destEnd, angle, title, end: i};
}
export function scan(text) {
  const s = blankCode(text), found = [];
  // reference definitions
  const def = /^ {0,3}\[([^\]\n]+)\]:[ \t]*/gm; let m;
  const defSpans = [];
  while ((m = def.exec(s))) {
    const d = readDestination(s, m.index + m[0].length, 'eol');
    defSpans.push([m.index, d.end]);
    found.push({kind: 'definition', label: m[1], start: m.index, ...d});
  }
  const inDef = i => defSpans.some(([a, b]) => i >= a && i < b);
  // inline links and images: `](` after a bracketed text
  for (let i = s.indexOf(']('); i >= 0; i = s.indexOf('](', i + 2)) {
    if (inDef(i) || s[i - 1] === '\\') continue;
    let depth = 0, j = i - 1;
    for (; j >= 0; j--) { if (s[j] === ']' && s[j - 1] !== '\\') depth++; else if (s[j] === '[' && s[j - 1] !== '\\') { if (depth === 0) break; depth--; } }
    if (j < 0) continue;
    const image = s[j - 1] === '!', d = readDestination(s, i + 2, ')');
    found.push({kind: image ? 'image' : 'link', start: image ? j - 1 : j, ...d});
  }
  // autolinks <scheme:...>: external
  for (const a of s.matchAll(/<([a-zA-Z][a-zA-Z0-9+.-]{1,31}:[^\s<>]*)>/g)) if (!found.some(f => a.index >= f.start && a.index < f.end)) found.push({kind: 'autolink', start: a.index, end: a.index + a[0].length, dest: a[1], destStart: a.index + 1, destEnd: a.index + 1 + a[1].length, angle: true, title: null});
  return found.sort((a, b) => a.start - b.start);
}

// ---- classes, resolution and rewrites
const splitDest = d => { const h = d.indexOf('#'), q = d.indexOf('?'), cut = [h, q].filter(x => x >= 0).sort((a, b) => a - b)[0] ?? d.length; return {path: d.slice(0, cut), rest: d.slice(cut)}; };
function decode(p) { try { return decodeURIComponent(p); } catch { return null; } }
// Re-encode a new path the way the original was written: characters the original percent-encoded are encoded again, and a
// bare (not angle-bracketed) destination always encodes spaces.
function encodeLike(newPath, original, angle) {
  const encoded = new Set([...original.matchAll(/%([0-9A-Fa-f]{2})/g)].map(x => String.fromCharCode(parseInt(x[1], 16))));
  if (!angle) encoded.add(' ');
  return [...newPath].map(c => encoded.has(c) || c === '%' ? encodeURIComponent(c) : c).join('');
}
export function classify(dest, angle = false) {
  if (dest === '') return {class: UNSUP, reason: 'an empty destination'};
  if (dest.startsWith('#')) return {class: FRAG};
  if (dest.startsWith('//') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(dest)) return {class: EXT};
  if (dest.startsWith('/')) return {class: ROOT};
  const {path} = splitDest(dest);
  if (path === '' || /[{}|^`]/.test(path) || (/\s/.test(path) && !angle) || /[\n\t]/.test(path)) return {class: UNSUP, reason: path === '' ? 'a query with no path' : 'characters that cannot be read with certainty'};
  if (decode(path) === null) return {class: UNSUP, reason: 'an invalid percent-encoding'};
  return {class: REL};
}
const folderOf = name => `openspec/changes/${name}`;
export const archivedFolder = (name, date) => `openspec/changes/archive/${date}-${name}`;
// The archive folder is named by openspec archive with the local date (formatLocalDate in its utils/date.mjs), so the
// inventory predicts it from the same clock: a UTC date would name yesterday's folder on a host behind UTC.
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const relLink = (fromFile, target) => { const r = posix.relative(posix.dirname(fromFile), target); return r === '' ? posix.basename(target) : r; };
// One destination's entry. `source` and every path are repository-relative.
function entry(repo, source, text, f, {name, archived, exists}) {
  const byte = i => Buffer.byteLength(text.slice(0, i));
  const base = {source, kind: f.kind, line: text.slice(0, f.start).split('\n').length, span: f.destStart === undefined ? null : [byte(f.destStart), byte(f.destEnd)], literal: f.dest ?? null};
  if (f.ambiguous) return {...base, class: UNSUP, reason: f.ambiguous, span: [byte(f.start), byte(f.end)]};
  const c = classify(f.dest, f.angle);
  if (c.class !== REL) return {...base, class: c.class, ...(c.reason ? {reason: c.reason} : {})};
  const {path, rest} = splitDest(f.dest), decoded = decode(path), target = posix.normalize(posix.join(posix.dirname(source), decoded));
  if (target.startsWith('../') || target === '..') return {...base, class: UNSUP, reason: 'the destination leaves the repository'};
  const pathSpan = [byte(f.destStart), byte(f.destStart + path.length)];
  const inside = p => p === folderOf(name) || p.startsWith(folderOf(name) + '/');
  const move = p => inside(p) ? archived + p.slice(folderOf(name).length) : p;
  const archivedSource = move(source), archivedTarget = move(target);
  const newPath = relLink(archivedSource, archivedTarget) + (decoded.endsWith('/') && !relLink(archivedSource, archivedTarget).endsWith('/') ? '/' : '');
  const rewritten = newPath === decoded ? null : encodeLike(newPath, path, f.angle);
  return {...base, class: REL, pathSpan, target, exists: exists(target), archivedSource, archivedTarget,
    rewrite: rewritten === null ? null : {span: pathSpan, from: path, to: rewritten, destination: rewritten + rest}};
}
// Applies rewrites (byte-span splices of the path part) to a file's bytes. Spans must not overlap.
export function splice(buf, rewrites) {
  let out = Buffer.from(buf);
  for (const r of [...rewrites].sort((a, b) => b.span[0] - a.span[0])) out = Buffer.concat([out.subarray(0, r.span[0]), Buffer.from(r.to), out.subarray(r.span[1])]);
  return out;
}
const mdFiles = (root, rel) => { const out = []; const walk = d => { for (const e of readdirSync(join(root, d), {withFileTypes: true})) { const p = `${d}/${e.name}`; if (e.isDirectory()) walk(p); else if (e.isFile() && e.name.endsWith('.md')) out.push(p); } }; if (existsSync(join(root, rel))) walk(rel); return out.sort(); };
// The inventory of change `name` in checkout `repo`, for archive date `date`.
export function inventory(repo, name, {date = today()} = {}) {
  const folder = folderOf(name);
  if (!existsSync(join(repo, folder))) return {refused: 'no-change (stop)', text: `${folder}/ does not exist in ${repo}`};
  const archived = archivedFolder(name, date), exists = p => existsSync(join(repo, p));
  const links = [];
  for (const source of mdFiles(repo, folder)) { const text = readFileSync(join(repo, source), 'utf8'); for (const f of scan(text)) links.push(entry(repo, source, text, f, {name, archived, exists})); }
  // incoming: other tracked Markdown files whose relative destinations resolve into the folder
  // only the tracked Markdown files that contain the name can hold one: `git grep -l` lists them (exit 1: none); if the search
  // fails in any other way, every tracked Markdown file is a candidate, as before
  const hits = git(repo, ['grep', '-l', '-z', '-F', '-e', name, '--', '*.md']), incoming = [];
  const tracked = (hits.status === 0 || hits.status === 1 ? hits : git(repo, ['ls-files', '-z'])).stdout.split('\0').filter(Boolean);
  for (const source of tracked.filter(p => p.endsWith('.md') && !p.startsWith(folder + '/') && existsSync(join(repo, p)))) {
    const text = readFileSync(join(repo, source), 'utf8');
    if (!text.includes(name)) continue;
    for (const f of scan(text)) { const e = entry(repo, source, text, f, {name, archived, exists}); if (e.class === REL && (e.target === folder || e.target.startsWith(folder + '/'))) incoming.push(e); }
  }
  // executable dependencies: a literal search of tracked non-Markdown files for the folder's path
  const g = git(repo, ['grep', '-n', '-F', '-I', '-e', folder, '--', ':(exclude)*.md']);
  const dependencies = g.stdout.split('\n').filter(Boolean).map(l => { const [path, line] = l.split(':'); return {path, line: Number(line)}; }).filter(d => !d.path.startsWith(folder + '/'));
  return {name, folder, archived, date, links, incoming, dependencies,
    counts: Object.fromEntries(CLASSES.map(c => [c, links.filter(l => l.class === c).length])), ambiguous: links.filter(l => l.class === UNSUP).length};
}
// --archived: every saved rewrite resolves from the archived location, and every repository-local link now in the archived
// folder resolves. Returns {ok, problems: [...], checked}.
export function verifyArchived(repo, saved) {
  const problems = [], exists = p => existsSync(join(repo, p));
  if (!exists(saved.archived)) return {ok: false, problems: [`${saved.archived}/ does not exist`], checked: 0};
  let checked = 0;
  for (const l of [...saved.links, ...saved.incoming].filter(l => l.class === REL)) {
    checked++;
    const to = l.rewrite ? decode(l.rewrite.to) : decode(l.literal.split(/[#?]/)[0]);
    const resolved = posix.normalize(posix.join(posix.dirname(l.archivedSource), to));
    if (resolved !== l.archivedTarget) problems.push(`${l.archivedSource}:${l.line}: the saved rewrite resolves to ${resolved}, not ${l.archivedTarget}`);
    else if (l.exists && !exists(resolved)) problems.push(`${l.archivedSource}:${l.line}: ${resolved} does not exist`);
  }
  for (const source of mdFiles(repo, saved.archived)) {
    const text = readFileSync(join(repo, source), 'utf8');
    for (const f of scan(text)) {
      if (f.ambiguous || classify(f.dest, f.angle).class !== REL) continue;
      const target = posix.normalize(posix.join(posix.dirname(source), decode(splitDest(f.dest).path) ?? ''));
      const was = saved.links.find(l => l.archivedSource === source && l.class === REL && (l.rewrite ? l.rewrite.destination : l.literal) === f.dest);
      if (!exists(target) && (!was || was.exists)) problems.push(`${source}: ${f.dest} does not resolve from the archived location`);
    }
  }
  return {ok: !problems.length, problems, checked};
}
export function render(inv) {
  if (inv.refused) return `${inv.refused}: ${inv.text}`;
  return [`link-inventory: ${inv.folder} → ${inv.archived}`, `classes: ${CLASSES.map(c => `${c} ${inv.counts[c]}`).join(', ')}`,
    ...inv.links.map(l => `- ${l.source}:${l.line} [${l.class}] ${l.literal ?? ''}${l.rewrite ? ` → ${l.rewrite.destination}` : ''}${l.reason ? ` (${l.reason})` : ''}${l.class === REL && !l.exists ? ' (target missing)' : ''}`),
    `incoming links: ${inv.incoming.length}`, ...inv.incoming.map(l => `- ${l.source}:${l.line} ${l.literal} → ${l.rewrite ? l.rewrite.destination : '(unchanged)'}`),
    `executable dependencies: ${inv.dependencies.length}`, ...inv.dependencies.map(d => `- ${d.path}:${d.line}`)].join('\n');
}
