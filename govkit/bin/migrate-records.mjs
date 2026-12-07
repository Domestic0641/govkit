#!/usr/bin/env node
// Rewrites the items, capability purposes and follow-ups on the records branch from the old layout (the header first, "## Outcome",
// "### add · …") into the new one (a title, "## Why", "#### Requirement: …", the header at the foot under "## Record"), in ONE
// commit made without a checkout. Safe to run twice: a file already in the new layout is left as it is, and a run with nothing
// to rewrite commits nothing.
//   node govkit/bin/migrate-records.mjs [--repo <dir>] [--dry-run] [--out <dir>] [--requirements] [--names <file.json>]
// --names gives the scenarios a name each: { "<record path>": { "<requirement name>": ["<name 1>", "<name 2>", …] } }. Where a name is given it
// is used, otherwise the first words of the WHEN clause. A map entry that matches nothing is an error and nothing is committed.
// --dry-run prints a summary and writes the converted files under --out (default: a folder in the temp directory); nothing is committed.
// --requirements also rewrites capabilities/<name>.md on the default branch, in the checkout, and leaves them unstaged and uncommitted
// (with --dry-run they are written under <out>/requirements/).
import {mkdirSync, writeFileSync, readFileSync, mkdtempSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {git, readAt, listAt, branchTip, commitFiles} from './lib/git-store.mjs';
import {parseLedger} from './lib/records.mjs';
import {footEntry, footText} from './lib/foot.mjs';
import {parseItem, parseRequirements} from './lib/plan.mjs';
import {defaultOrHead} from './lib/inputs.mjs';
import {RECORDS_BRANCH} from './lib/paths.mjs';

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const SEE_WHY = '- (see Why; written before this layout)';

// ---- scenarios: "When X, then Y." becomes a name, "- WHEN X" and "- THEN Y"
// The name is the first words of the WHEN clause (at most six), made unique among `used`.
export function scenarioName(when, used = new Set()) {
  const words = collapse(when).replace(/[`"“”:·]/g, '').replace(/[.,;!?]+(?=\s|$)/g, '').split(' ').filter(Boolean).slice(0, 6);
  let name = words.join(' ') || 'Scenario';
  name = name[0].toUpperCase() + name.slice(1);
  let k = 1, out = name;
  while (used.has(out.toLowerCase())) out = `${name} ${++k}`;
  used.add(out.toLowerCase());
  return out;
}
function splitScenario(text) {
  const m = /^When\s+([\s\S]*?),?\s+then\s+([\s\S]*)$/i.exec(collapse(text));
  return m ? {when: m[1].trim(), then: m[2].replace(/\.$/, '').trim()} : {when: collapse(text).replace(/^When\s+/i, ''), then: '(not split: see WHEN)', unsplit: true};
}
// ctx (optional) carries the given names of one record: {names: {<requirement>: [names]}, seen: Set, errors: [], named: 0, fallback: []}.
const scenarioLines = (texts, level, notes, ctx, req) => {
  const given = ctx?.names?.[req], used = new Set();
  if (given) {
    ctx.seen.add(req);
    if (!Array.isArray(given) || given.length !== texts.length) ctx.errors.push(`${req}: ${texts.length} scenario${texts.length === 1 ? '' : 's'}, ${Array.isArray(given) ? given.length : 'not a list of'} name${given.length === 1 ? '' : 's'}`);
    for (const g of Array.isArray(given) ? given : []) {
      if (typeof g !== 'string' || !g.trim() || g.includes(':')) ctx.errors.push(`${req}: the name ${JSON.stringify(g)} is empty or holds a colon`);
      else if (used.has(g.trim().toLowerCase())) ctx.errors.push(`${req}: the name "${g}" is used twice`);
      else used.add(g.trim().toLowerCase());
    }
  }
  return texts.flatMap((t, i) => {
    const s = splitScenario(t);
    if (s.unsplit) notes.push(`a scenario has no ", then": ${collapse(t).slice(0, 60)}`);
    const own = typeof given?.[i] === 'string' && given[i].trim() && !given[i].includes(':') ? given[i].trim() : null;
    if (ctx) own ? ctx.named++ : ctx.fallback.push(`${req}: ${s.when.slice(0, 50)}`);
    return ['', `${level} Scenario: ${own ?? scenarioName(s.when, used)}`, `- WHEN ${s.when}`, `- THEN ${s.then}`];
  });
};

// ---- the old text
const splitBy = (lines, re) => {
  const out = [];
  let cur = null;
  for (const l of lines) { const m = re.exec(l); if (m) { cur = {heading: m[1].trim(), lines: []}; out.push(cur); } else if (cur) cur.lines.push(l); }
  return out;
};
const textOf = s => (s ? s.lines.join('\n').trim() : '');
// The sentence, the "- When …" scenarios (continuation lines joined) and the plan tail of an old block's body lines.
function oldBlock(lines) {
  const scenarios = [], prose = [];
  let cur = null, plan = null;
  for (const l of lines) {
    const pm = /^\(plan `([^`]*)`\)\s*$/.exec(l.trim());
    if (pm) { plan = pm[1]; cur = null; continue; }
    if (/^- When\b/.test(l)) { cur = [l.slice(2)]; scenarios.push(cur); continue; }
    if (/^- /.test(l)) { cur = null; continue; }
    if (cur && /^\s+\S/.test(l)) { cur.push(l.trim()); continue; }
    if (!l.trim()) { cur = null; continue; }
    if (!scenarios.length) prose.push(l.trim());
  }
  return {sentence: collapse(prose.join(' ')), scenarios: scenarios.map(s => collapse(s.join(' '))), plan, body: lines.join('\n').trim()};
}
const isOld = text => /^entry:/.test(String(text));
const isNew = text => !isOld(text) && !!footEntry(text);

// ---- an item
export function convertItem(text, ctx) {
  const notes = [], e = isOld(text) ? parseLedger(text).entries[0] : null;
  if (!e) throw new Error('it is not in the old layout (the header first)');
  const secs = splitBy(e.body.split('\n'), /^## (.*?)\s*$/), find = re => secs.find(s => re.test(s.heading));
  const get = k => e.header.find(h => h.key === k)?.value ?? '';
  const title = collapse(get('summary'));
  if (!title) throw new Error('it has no summary line to make the title of');
  const caps = secs.filter(s => /^Capability:/i.test(s.heading)).map(s => {
    const out = {name: s.heading.replace(/^Capability:\s*/i, '').trim(), add: [], change: [], remove: []};
    for (const b of splitBy(s.lines, /^### (.*?)\s*$/)) {
      let m;
      if ((m = /^add[ \t]*·[ \t]*(.+)$/.exec(b.heading))) out.add.push({name: m[1].trim(), ...oldBlock(b.lines)});
      else if ((m = /^change[ \t]+R(\d+)[ \t]*·[ \t]*(.+)$/.exec(b.heading))) out.change.push({n: m[1], name: m[2].trim(), ...oldBlock(b.lines)});
      else if ((m = /^remove[ \t]+R(\d+)[ \t]*·[ \t]*(.+)$/.exec(b.heading))) out.remove.push({n: m[1], name: m[2].trim(), ...oldBlock(b.lines)});
      else throw new Error(`capability ${out.name}: "${b.heading}" is not add · …, change R<n> · … or remove R<n> · …`);
    }
    return out;
  });
  const L = [`# ${title}`, '', '## Why', textOf(find(/^Outcome$/i)) || '(not written)', '', '## What changes', SEE_WHY, '', '## Why this is the least', SEE_WHY, '', '## Not included', textOf(find(/^Leaves out$/i)) || '(not written)', '',
    '## Depends on', textOf(find(/^Depends on$/i)) || 'none', ''];
  for (const c of caps) {
    L.push(`## Capability: ${c.name}`);
    const req = (b, num) => [`#### Requirement: ${b.name}${num ? ` (R${b.n})` : ''}`, ...(num === 'remove' ? [b.body] : [b.sentence, ...scenarioLines(b.scenarios, '#####', notes, ctx, b.name)]), ''];
    if (c.add.length) L.push('', '### Added requirements', '', ...c.add.flatMap(b => req(b, false)));
    if (c.change.length) L.push('', '### Changed requirements', '', ...c.change.flatMap(b => req(b, true)));
    if (c.remove.length) L.push('', '### Removed requirements', '', ...c.remove.flatMap(b => req(b, 'remove')));
    L.push('');
  }
  L.push('## Follow-ups taken up', textOf(find(/^Follow-ups taken up$/i)) || 'none');
  const out = footText(L.join('\n').replace(/\n{3,}/g, '\n\n'), e.header.map(h => [h.key, h.value]));
  // Every block and scenario of the old text is in the new one.
  const back = parseItem(footEntry(out).body), count = f => caps.reduce((n, c) => n + f(c), 0);
  const ops = back.capabilities.flatMap(c => c.ops), want = count(c => c.add.length + c.change.length + c.remove.length), scen = count(c => [...c.add, ...c.change].reduce((n, b) => n + b.scenarios.length, 0));
  if (ops.length !== want || ops.reduce((n, o) => n + (o.scenarios?.length ?? 0), 0) !== scen || back.capabilities.some(c => c.bad.length)) throw new Error('the converted item does not read back with the same requirements and scenarios');
  return {text: out, notes};
}

// ---- a capability purpose
export function convertPurpose(text, {name, date = '1970-01-01'} = {}) {
  const m = /^# Capability:[ \t]*(.+?)[ \t]*\n/.exec(text);
  if (!m) throw new Error('it does not begin "# Capability: <name>"');
  const id = m[1], at = text.search(/^[ \t]*-[ \t]*\*\*What it is:\*\*/m), rest = at < 0 ? [] : text.slice(at).split('\n'), first = rest[0]?.replace(/^\s*-\s*\*\*What it is:\*\*/, '') ?? '';
  const more = []; for (const l of rest.slice(1)) { if (!/^\s+\S/.test(l)) break; more.push(l.trim()); }
  const summary = collapse([first, ...more].join(' ')) || id;
  const body = `# ${id}\n${text.slice(m[0].length).replace(/\n+$/, '')}`;
  return {text: footText(body, [['entry', '1'], ['kind', 'purpose'], ['record', 'capability'], ['action', 'migration'], ['route', 'none'], ['date', date], ['session', 'migration'],
    ['authority', 'none needed'], ['base', 'none'], ['summary', summary]]), notes: name && name !== id ? [`the title names "${id}", the folder "${name}"`] : []};
}

// ---- a follow-up
export function convertFollowUp(text) {
  const e = parseLedger(text).entries[0], summary = collapse(e.header.find(h => h.key === 'summary')?.value);
  if (!summary) throw new Error('it has no summary line to make the title of');
  return {text: footText(`# ${summary}\n\n${e.body.trim()}`, e.header.map(h => [h.key, h.value])), notes: []};
}

// ---- a requirements file (on the default branch)
export function convertRequirements(text, ctx) {
  const lines = String(text).split('\n'), notes = [], title = /^# (.+?)\s*$/m.exec(text)?.[1];
  if (!title) throw new Error('it has no "# <capability>" title');
  const starts = lines.map((l, i) => (/^### R\d+[ \t]*·/.test(l) ? i : -1)).filter(i => i >= 0), L = [`# ${title}`, '', '## Requirements'];
  if (lines.some(l => /^## /.test(l))) notes.push('group headings are dropped: the requirements sit under "## Requirements"');
  starts.forEach((s, k) => {
    const end = starts[k + 1] ?? lines.length, m = /^### R(\d+)[ \t]*·[ \t]*(.*?)\s*$/.exec(lines[s]), removed = /\s\(removed\)$/.test(m[2]), name = m[2].replace(/\s*\(removed\)$/, '').trim();
    const b = oldBlock(lines.slice(s + 1, end).filter((l, i, all) => !(/^## /.test(l) || (i > 0 && /^## /.test(all[i - 1]) && !l.trim()))));
    L.push('', `### Requirement: ${name} (R${m[1]})${removed ? ' (removed)' : ''}`, ...(removed ? [] : [b.sentence, ...scenarioLines(b.scenarios, '####', notes, ctx, name), '']), ...(b.plan ? [`(plan \`${b.plan}\`)`] : []));
  });
  const out = L.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n');
  const back = parseRequirements(out).requirements;
  if (back.length !== starts.length) throw new Error('the converted file does not read back with the same requirements');
  return {text: out, notes};
}

// ---- the run
export function migrate({repo, dryRun = false, out = null, requirements = false, names = null, log = () => {}}) {
  const tip = branchTip(repo, RECORDS_BRANCH).tip;
  if (!tip) { log(`no ${RECORDS_BRANCH} branch: nothing to migrate`); return {changed: [], failed: [], committed: false}; }
  const files = [], failed = [], counts = {}, named = {count: 0, fallback: []}, bad = [], hit = new Set();
  // The names given for one record, and what came of them once it is converted.
  const ctxFor = path => (names?.[path] ? {names: names[path], seen: new Set(), errors: [], named: 0, fallback: []} : names ? {names: {}, seen: new Set(), errors: [], named: 0, fallback: []} : undefined);
  const settle = (path, ctx) => {
    if (!ctx) return;
    if (names[path]) hit.add(path);
    for (const k of Object.keys(ctx.names)) if (!ctx.seen.has(k)) ctx.errors.push(`${k}: no requirement of this name`);
    bad.push(...ctx.errors.map(e => `${path}: ${e}`));
    named.count += ctx.named; named.fallback.push(...ctx.fallback.map(f => `${path}: ${f}`));
  };
  const done = (path, kind, text) => { files.push({path, content: text}); counts[kind] = (counts[kind] ?? 0) + 1; };
  for (const [dir, kind, convert, pick] of [['items', 'item', (t, p, ctx) => convertItem(t, ctx), p => /^items\/[^/]+\.md$/.test(p)], ['capabilities', 'purpose', (t, p) => convertPurpose(t, {name: p.split('/')[1], date: git(repo, ['log', '-1', '--format=%cs', tip, '--', p], {soft: true})?.trim() || undefined}), p => /^capabilities\/[^/]+\/purpose\.md$/.test(p)], ['follow-ups', 'follow-up', convertFollowUp, p => /^follow-ups\/[^/]+\.md$/.test(p)]]) {
    for (const path of listAt(repo, tip, dir).filter(pick)) {
      const text = readAt(repo, tip, path);
      if (isNew(text)) { counts[`${kind} already new`] = (counts[`${kind} already new`] ?? 0) + 1; continue; }
      if (!isOld(text) && !/^# Capability:/.test(text)) { failed.push(`${path}: it is in neither layout`); continue; }
      try {
        const ctx = ctxFor(path), r = convert(text, path, ctx);
        settle(path, ctx);
        done(path, kind, r.text);
        for (const n of r.notes) log(`note: ${path}: ${n}`);
      } catch (e) { failed.push(`${path}: ${e.message}`); }
    }
  }
  const reqs = [];
  const ref = defaultOrHead(repo);
  for (const path of listAt(repo, ref, 'capabilities').filter(p => /^capabilities\/[^/]+\.md$/.test(p))) {
    const text = readAt(repo, ref, path);
    if (!/^### R\d+[ \t]*·/m.test(text ?? '')) continue;
    try { const ctx = ctxFor(path), r = convertRequirements(text, ctx); settle(path, ctx); reqs.push({path, content: r.text}); for (const n of r.notes) log(`note: ${path}: ${n}`); } catch (e) { failed.push(`${path}: ${e.message}`); }
  }
  log(`records branch ${RECORDS_BRANCH}: ${files.length ? files.length : 'no'} file${files.length === 1 ? '' : 's'} to rewrite (${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ') || 'none'})`);
  log(`requirements on ${ref}: ${reqs.length} file${reqs.length === 1 ? '' : 's'} in the old layout${reqs.length && !requirements ? ' (add --requirements to rewrite them)' : ''}`);
  if (names) {
    for (const p of Object.keys(names)) if (!hit.has(p)) bad.push(`${p}: no such record`);
    log(`names: ${named.count} scenario${named.count === 1 ? '' : 's'} named from the map, ${named.fallback.length} by their first words`);
    for (const f of named.fallback) log(`first words: ${f}`);
    if (bad.length) throw new Error(`the names do not match the records:\n  ${bad.join('\n  ')}`);
  }
  for (const f of failed) log(`FAILED: ${f}`);
  const write = (root, list) => list.forEach(f => { const p = join(root, f.path); mkdirSync(dirname(p), {recursive: true}); writeFileSync(p, f.content); });
  if (dryRun) {
    const dir = out ?? mkdtempSync(join(tmpdir(), 'govkit-migrated-'));
    write(dir, files); write(join(dir, 'requirements'), reqs.map(f => ({...f, path: f.path.replace(/^capabilities\//, '')})));
    log(`converted files written to ${dir}; nothing was committed`);
    return {changed: files.map(f => f.path), failed, committed: false, out: dir};
  }
  if (failed.length) { log('nothing was committed: repair the files above first'); return {changed: [], failed, committed: false}; }
  let committed = false;
  if (files.length) {
    const r = commitFiles({repo, branch: RECORDS_BRANCH, files, message: 'records: items, purposes and follow-ups in the new layout (migrate-records)'});
    committed = !r.unchanged;
    log(`committed ${r.commit.slice(0, 9)} on ${RECORDS_BRANCH}`);
  } else log('nothing to migrate on the records branch');
  if (requirements && reqs.length) { write(repo, reqs); log(`rewrote ${reqs.map(f => f.path).join(', ')} in the checkout (not staged, not committed)`); }
  return {changed: files.map(f => f.path), failed, committed};
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2), flag = k => args.includes(k), value = k => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
  const repo = resolve(value('--repo') ?? '.');
  try {
    const r = migrate({repo, dryRun: flag('--dry-run'), out: value('--out') ? resolve(value('--out')) : null, requirements: flag('--requirements'), names: value('--names') ? JSON.parse(readFileSync(resolve(value('--names')), 'utf8')) : null, log: l => console.log(l)});
    process.exit(r.failed.length ? 1 : 0);
  } catch (e) { console.error(`migrate-records: ${e.message}`); process.exit(1); }
}
