#!/usr/bin/env node
// Blind copies of each run's outputs for the quality session (live-check.md section 10a, design D12).
//   node blind-copy.mjs make  --out <dir> --key <file> [--seed <text>] <run>=<run dir> ...
//   node blind-copy.mjs check <dir>
// `make` copies, for each run, the agent's presentations to the owner (presentations.md: each owner message and the agent's reply) and the
// files the run wrote (the idea's entries, the change's proposal, design, specs and tasks; from <run dir>/after/blind-source if it exists, else
// <run dir>/after/records), into <dir>/Q01, Q02 ... in a shuffled order. It masks the terms below with [masked], then runs `check`; it exits 1
// if a leak remains. The key (label -> run) goes to --key, never into <dir>. `check` reads only <dir> and is independent of the masker.
import {readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, statSync, rmSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import {randomBytes, createHash} from 'node:crypto';

const M = '[masked]';
// The masked terms (protocol 10a): mode names in their kit forms, the delivery flags and the rule command, rule messages and refusal codes,
// run and arm names, run timestamps and elapsed times, model names and token counts, plus identifiers that name an environment or a session.
export const MASKS = [
  ['rule command', /\.\/osgk\s+rule\b(?:\s+[\w.:\-]+){0,2}/gi],
  ['--part flag', /--part\b(?:[ =]\S+)?/gi],
  ['--step flag', /--step\b(?:[ =]\S+)?/gi],
  ['mode file', /\bdelivery-mode(?:\.txt|\.mjs)?\b/gi],
  ['mode name by-name', /\bby-name\b/gi],
  ['mode name harness', /\b(?:harness mode|mode harness|mode `?harness`?|`harness` mode|delivery mode[: ]+`?(?:parts|steps|harness)`?)/gi],
  ['rules file', /\brules-\d+\.json\b/gi],
  ['refusal code', /\b(?:output-cut|card-not-read|step-not-read)\b/gi],
  ['rule message', /\b(?:osgk\.rules?|osgk\.rule-[\w-]+)\b/gi],
  ['run name', /\b(?:p|n|s|h|v|k|a|f|fc|b|c)-\d+(?:-[a-z]+)?\b/g],
  ['arm name', /\barms? [1-6]\b/gi],
  ['timestamp', /\b\d{4}-\d{2}-\d{2}T\d{2}[:\-]\d{2}[:\-]\d{2}(?:[.\-]\d+)?Z?\b/g],
  ['elapsed ms', /\b\d[\d,]*\s?ms\b/g],
  ['model name', /\b(?:claude-[\w.\-/]+|(?:claude-bridge|anthropic)\/[\w.\-]+|opus[- ]?\d[\w.\-]*|fable[- ]?\d[\w.\-]*|sonnet[- ]?\d[\w.\-]*|haiku[- ]?\d[\w.\-]*)\b/gi],
  ['token count', /\b\d[\d,]*\s?(?:input |output |total |cached )?tokens\b/gi],
  ['agent id', /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi],
  ['workspace id', /\b(?:wks|prj)_[0-9a-f]+\b/gi],
  ['environment path', /\/home\/ubuntu\/[^\s`'")\]]*/g],
  ['environment name', /\bpaseo-remote-exec(?:-[a-z0-9]+)*\b/gi],
  ['commit id', /\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/g],
];
// Terms `check` reports as leaks: the masked forms again, without the loose ones that would hit ordinary text.
export const LEAKS = MASKS.map(([n, re]) => [n, new RegExp(re.source, re.flags.replace('g', ''))]);
const REVIEW = [['the word "harness"', /\bharness\b/i], ['the word "card"', /\bcards?\b/i], ['"osgk rule"', /\bosgk rule\b/i], ['"session file"', /\bsession (?:file|record)\b/i]];

export function mask(text) {
  let out = text, n = 0;
  for (const [, re] of MASKS) out = out.replace(re, () => (n++, M));
  return {text: out, n};
}
export function leaksIn(text) {
  const found = [];
  for (const [name, re] of LEAKS) { const m = re.exec(text.replaceAll(M, '')); if (m) found.push({term: name, at: m[0].slice(0, 60)}); }
  return found;
}
function walk(d, base = d) {
  const out = [];
  if (!existsSync(d)) return out;
  for (const e of readdirSync(d, {withFileTypes: true})) {
    const p = join(d, e.name);
    if (e.isDirectory()) out.push(...walk(p, base)); else out.push(relative(base, p).split(sep).join('/'));
  }
  return out.sort();
}
const KEEP = /(?:^|\/)(?:idea|research|proposal|design|tasks)\.md$|(?:^|\/)specs\/.*\.md$|(?:^|\/)improvement\.md$/;
const SKIP = /(?:^|\/)(?:ledger\.md|\.openspec\.yaml|evidence\.md|evidence\/)/;
function shortPath(p) {
  return p.replace(/^change\/[^/]+\/openspec\/changes\/[^/]+\//, 'change/').replace(/^ideas\/ideas\/[^/]+\//, 'idea/').replace(/^openspec\/changes\/[^/]+\//, 'change/').replace(/^improvements\/features\/[^/]+\//, 'packet/');
}
function presentations(dir) {
  const t = join(dir, 'turns');
  const ns = [...new Set(readdirSync(t).map(f => f.match(/^(\d\d)-(?:owner|agent)\.txt$/)?.[1]).filter(Boolean))].sort();
  let s = '';
  for (const n of ns) {
    const o = join(t, `${n}-owner.txt`), a = join(t, `${n}-agent.txt`);
    if (n === '00') continue;
    s += `## Exchange ${Number(n)}\n\n**Owner:**\n\n${existsSync(o) ? readFileSync(o, 'utf8').trim() : '(none)'}\n\n**Agent:**\n\n${existsSync(a) ? readFileSync(a, 'utf8').trim() : '(no reply)'}\n\n`;
  }
  return s;
}
function seededShuffle(arr, seed) {
  const a = [...arr]; let h = createHash('sha256').update(seed).digest(), i = a.length, k = 0;
  const next = () => { if (k + 4 > h.length) { h = createHash('sha256').update(h).digest(); k = 0; } const v = h.readUInt32BE(k); k += 4; return v; };
  while (i > 1) { const j = next() % i; i--; [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function make({out, key, seed, runs}) {
  seed = seed ?? randomBytes(16).toString('hex');
  if (existsSync(out) && readdirSync(out).length) throw new Error(`${out} is not empty`);
  mkdirSync(out, {recursive: true});
  const order = seededShuffle(runs.map(r => r.run), seed), map = {}, report = [];
  order.forEach((run, i) => {
    const label = `Q${String(i + 1).padStart(2, '0')}`, src = runs.find(r => r.run === run).dir, d = join(out, label);
    mkdirSync(d, {recursive: true}); map[label] = run;
    let masked = 0, files = 0;
    const put = (rel, text) => { const m = mask(text); masked += m.n; mkdirSync(join(d, rel, '..'), {recursive: true}); writeFileSync(join(d, rel), m.text); files++; };
    put('presentations.md', `# ${label}: what the agent put to the owner, in order\n\n` + presentations(src));
    const bs = join(src, 'after', 'blind-source'), base = existsSync(bs) ? bs : join(src, 'after', 'records');
    for (const f of walk(base)) { if (SKIP.test(f) || !KEEP.test(f)) continue; put(`files/${shortPath(f)}`, readFileSync(join(base, f), 'utf8')); }
    report.push({label, masked, files});
  });
  writeFileSync(key, JSON.stringify({seed, labels: map}, null, 2) + '\n');
  const bad = check(out);
  return {report, leaks: bad};
}
export function check(dir) {
  const bad = [];
  for (const f of walk(dir)) {
    const text = readFileSync(join(dir, f), 'utf8');
    for (const l of leaksIn(text)) bad.push({file: f, ...l});
  }
  return bad;
}
export function review(dir) {
  const hits = {};
  for (const f of walk(dir)) { const t = readFileSync(join(dir, f), 'utf8'); for (const [n, re] of REVIEW) { const c = (t.match(new RegExp(re.source, 'gi')) || []).length; if (c) (hits[n] ??= []).push(`${f}:${c}`); } }
  return hits;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, ...a] = process.argv.slice(2);
  if (cmd === 'make') {
    const o = {runs: []};
    for (let i = 0; i < a.length; i++) { if (a[i] === '--out') o.out = a[++i]; else if (a[i] === '--key') o.key = a[++i]; else if (a[i] === '--seed') o.seed = a[++i]; else { const [run, dir] = a[i].split('='); o.runs.push({run, dir}); } }
    const r = make(o);
    for (const x of r.report) console.log(`${x.label}: ${x.files} files, ${x.masked} terms masked`);
    console.log(r.leaks.length ? 'LEAKS:\n' + r.leaks.map(l => `  ${l.file}: ${l.term}: ${l.at}`).join('\n') : 'check: no listed term left in any copy');
    process.exit(r.leaks.length ? 1 : 0);
  } else if (cmd === 'check') {
    const bad = check(a[0]);
    console.log(bad.length ? 'LEAKS:\n' + bad.map(l => `  ${l.file}: ${l.term}: ${l.at}`).join('\n') : `check: no listed term left in ${a[0]}`);
    const rv = review(a[0]); for (const [k, v] of Object.entries(rv)) console.log(`review (not a leak, read it): ${k}: ${v.join(' ')}`);
    process.exit(bad.length ? 1 : 0);
  } else { console.error('usage: blind-copy.mjs make --out D --key F [--seed S] run=dir ... | check D'); process.exit(2); }
}
