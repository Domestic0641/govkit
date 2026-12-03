// Source sets for the mapping ledgers (docs/mapping-brief.md §5 and §9).
// A sources.txt line is one of:
//   <kit path>                 a whole Markdown file: every heading (level 2+) except scenarios
//   <kit path>#<heading>       one section of a Markdown file, with its subsections
//   <kit path>.yaml            every `id:` item (facts, effects) or every role key (model roles)
//   <kit dir>/                 every file in the directory (helpers): one item per file
// readSources() returns the items a ledger must cover; the skeleton writes them as rows and the
// checker verifies every heading / id / file item has a row.
import {readFileSync, readdirSync, existsSync, statSync} from 'node:fs';
import {join} from 'node:path';

export const cell = s => String(s ?? '').replace(/\r/g, '').replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|').trim();
export const splitRow = line => line.split(/(?<!\\)\|/).slice(1, -1).map(c => c.trim().replace(/\\\|/g, '|'));

export function parseSourcesFile(dir) {
  return readFileSync(join(dir, 'sources.txt'), 'utf8').split('\n')
    .map(l => l.trim()).filter(l => l && !l.startsWith('#'))
    .map(l => { const i = l.indexOf('#'); return i > -1 ? {path: l.slice(0, i), heading: l.slice(i + 1)} : {path: l, heading: null}; });
}

// Markdown: headings and the paragraphs / bullets under each (requirements keep their text and scenarios).
// Outside the sections: frontmatter fields become `path#(frontmatter) <key>` rows (prefilled, not required) and
// text between the title (the first level-1 heading) and the first section heading becomes `path#(intro)` with
// paragraph rows. Level-1 headings after the title are sections like any other.
function markdownItems(path, text, from) {
  let lines = text.split('\n'); const items = []; let inSec = !from, level = 0, cur = null, titleSeen = false;
  const flush = () => { if (cur) { for (const it of blocks(cur)) items.push(it); cur = null; } };
  if (!from && lines[0] === '---') { const end = lines.indexOf('---', 1);
    if (end > 0) { for (const l of lines.slice(1, end)) { const m = l.match(/^([\w-]+):\s*(.*)$/); if (m && m[2].trim()) items.push({source: `${path}#(frontmatter) ${m[1]}`, para: true, statement: cell(m[2]), level: 2}); }
      lines = lines.slice(end + 1); } }
  for (const l of lines) {
    const h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const lv = h[1].length, title = h[2].trim();
      if (from) { if (!inSec && title === from) { inSec = true; level = lv; } else if (inSec && lv <= level) { flush(); break; } }
      if (!inSec) continue;
      if (lv === 1 && !titleSeen && !from) { titleSeen = true; cur = {source: `${path}#(intro)`, title: '(intro)', level: 2, intro: true, lines: [], scenario: false}; continue; }
      if (/^Scenario:/.test(title)) { if (cur) cur.scenario = true; continue; }
      flush();
      cur = {source: `${path}#${title}`, title, level: lv, requirement: /^Requirement:/.test(title), lines: [], scenario: false};
      items.push(cur); continue;
    }
    if (!cur && !from && !titleSeen && l.trim()) { titleSeen = true; cur = {source: `${path}#(intro)`, title: '(intro)', level: 2, intro: true, lines: [], scenario: false}; }
    if (cur && !cur.scenario) cur.lines.push(l);
  }
  flush();
  return items;
}
// Paragraph / bullet rows under a heading; a requirement's text becomes its heading row's statement.
function* blocks(h) {
  const text = h.lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  if (h.requirement) { h.statement = cell(text); return; }
  h.statement = '';
  if (h.intro) { if (!text) return; yield {source: h.source, title: h.title, level: 2, statement: '§ (intro)', intro: true}; }
  let n = 0;
  for (const block of text.split(/\n\s*\n/)) {
    const b = block.trim(); if (!b) continue;
    const bullets = b.split(/\n(?=\s*(?:[-*]|\d+\.)\s)/);
    const isList = bullets.length > 1 || /^\s*(?:[-*]|\d+\.)\s/.test(b);
    for (const piece of (isList ? bullets : [b])) {
      const p = piece.trim(); if (!p || /^\|/.test(p) && /^\|[\s:-]+\|$/.test(p)) continue;
      n++; yield {source: `${h.source} ¶${n}`, parent: h.source, para: n, statement: cell(p), level: h.level + 1};
    }
  }
}

function yamlItems(path, text) {
  const ids = [...text.matchAll(/^\s*-\s*id:\s*"?([^"\n]+)"?\s*$/gm)].map(m => m[1].trim());
  if (ids.length) return ids.map(id => ({source: `${path}#${id}`, title: id, level: 2, yaml: true, statement: ''}));
  // model-roles style: keys at indent 2 under a top-level map
  return [...text.matchAll(/^ {2}([A-Za-z][\w-]*):\s*$/gm)].map(m => ({source: `${path}#${m[1]}`, title: m[1], level: 2, yaml: true, statement: ''}));
}

function dirItems(path, kit) {
  return readdirSync(join(kit, path)).filter(f => !statSync(join(kit, path, f)).isDirectory()).sort().map(f => {
    const text = readFileSync(join(kit, path, f), 'utf8');
    const usage = text.match(/Usage:[^\n']*/)?.[0] ?? text.split('\n').find(l => /^\s*(\/\/|#)\s*\S/.test(l) && !/^#!/.test(l))?.replace(/^\s*(\/\/|#)\s*/, '') ?? '';
    return {source: `${path}${f}`, title: f, level: 2, file: true, statement: cell(usage)};
  });
}

export function readSources(dir, kit) {
  const out = [];
  for (const {path, heading} of parseSourcesFile(dir)) {
    const full = join(kit, path);
    if (!existsSync(full)) { out.push({source: path, missing: true}); continue; }
    if (path.endsWith('/')) { out.push(...dirItems(path, kit)); continue; }
    const text = readFileSync(full, 'utf8');
    if (/\.ya?ml$/.test(path)) { out.push(...yamlItems(path, text)); continue; }
    const items = markdownItems(path, text, heading);
    if (heading && !items.length) { out.push({source: `${path}#${heading}`, missing: true}); continue; }
    out.push(...items);
  }
  return out;
}

// Items the ledger must have a row for: headings, yaml ids, files. Paragraph rows are prefilled, not required.
export const required = items => items.filter(i => !i.para && !i.missing);
