// For each hunk (id, file, T range, @@ header): the ¶ locators at T it touches, replicating sources.mjs's splitting with line numbers,
// and each locator's align class (from align-<w>.tsv; absent = same).
import {readFileSync, existsSync} from 'node:fs';
const [hunksFile, newKit, alignFile] = process.argv.slice(2);
const cls = new Map();
for (const l of readFileSync(alignFile, 'utf8').trim().split('\n').filter(Boolean)) { const [c, o, n] = l.split('\t'); if (n) cls.set(n, c); if (c === 'removed') cls.set(o, 'removed'); }
const cache = {};
function paras(file) {
  if (cache[file]) return cache[file];
  const lines = readFileSync(`${newKit}/${file}`, 'utf8').split('\n'); const out = []; let cur = null, title = false, start = 0;
  if (lines[0] === '---') { start = lines.indexOf('---', 1) + 1; }
  const flush = () => { if (!cur) return; if (cur.req) { out.push({loc: cur.src, a: cur.line, b: cur.end}); cur = null; return; }
    out.push({loc: cur.src, a: cur.line, b: cur.line});
    let n = 0, blk = [];
    const emit = () => { if (!blk.length) return; let pieces = [[]]; for (const [ln, t] of blk) { if (pieces[0].length && /^\s*(?:[-*]|\d+\.)\s/.test(t)) pieces.unshift([]); pieces[0].push(ln); } pieces.reverse();
      for (const p of pieces) { n++; out.push({loc: `${cur.src} ¶${n}`, a: p[0], b: p.at(-1)}); } blk = []; };
    for (const [ln, t] of cur.body) { if (!t.trim()) emit(); else blk.push([ln, t]); } emit(); cur = null; };
  for (let i = start; i < lines.length; i++) { const l = lines[i], h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) { const t = h[2].trim(); if (h[1].length === 1 && !title) { title = true; flush(); cur = {src: `${file}#(intro)`, line: i + 1, end: i + 1, body: []}; continue; }
      if (/^Scenario:/.test(t)) { if (cur) cur.scen = true; if (cur) cur.end = i + 1; continue; }
      flush(); cur = {src: `${file}#${t}`, line: i + 1, end: i + 1, req: /^Requirement:/.test(t), body: []}; continue; }
    if (cur) { cur.end = i + 1; if (!cur.scen) cur.body.push([i + 1, l]); } }
  flush(); return cache[file] = out;
}
for (const l of readFileSync(hunksFile, 'utf8').trim().split('\n')) {
  const [id, file, range, hdr] = l.split('\t');
  if (!file.endsWith('.md')) { console.log([id, file, range, '(code/yaml)'].join('\t')); continue; }
  const m = hdr.match(/\+(\d+)(?:,(\d+))?/); const s = +m[1], c = m[2] === undefined ? 1 : +m[2];
  const [a, b] = c ? [s, s + c - 1] : [s, s + 1];
  const ps = paras(file).filter(p => p.b >= a && p.a <= b && !(p.a === p.b && /#[^¶]*$/.test(p.loc) && !p.loc.includes('Requirement:') && c && false));
  // drop heading-only entries unless the hunk is on the heading line
  const sel = ps.filter(p => / ¶\d+$/.test(p.loc) || p.loc.includes('#Requirement:') || (p.a >= a && p.a <= b));
  console.log([id, file, range, sel.map(p => (cls.get(p.loc) ?? 'same') + ' ' + p.loc.split('#')[1]).join(' ; ')].join('\t'));
}
