#!/usr/bin/env node
// Change-local apparatus of change account-for-mechanics-and-code (roadmap item A1d). Design D3.
// Run from the worktree root. No dependencies. It reads only, except that the collection (no option) writes three
// files into roadmaps/action-framework-conversion/workspace/conversion/mechanics/ and refuses when any exists.
//   (no option)      collect: write README.md, units.md and units-tests.md
//   --dry-run        print the counts and write nothing
//   --units          print every unit id, one per line
//   --check <stage>  stage: facts (after S1 to S3) | join (after S4) | final (after F1). Exits 1 on any failure.
import {readFileSync, existsSync, readdirSync, writeFileSync, mkdirSync, statSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = process.cwd();
const W = 'roadmaps/action-framework-conversion/workspace';
const K = 'openspec-kit2';
const C = 'openspec/changes/account-for-mechanics-and-code';
const OUT = `${W}/conversion/mechanics`;
const HELD = `${W}/drafts/mechanics.mapping.md`;
const DRAFTS = ['review', 'execute', 'complete', 'routing', 'sessions'];
const ALLOWED = [`${OUT}/`, HELD, `${W}/STATUS.md`, `${C}/`];
const args = process.argv.slice(2);
const read = p => readFileSync(join(root, p), 'utf8').replace(/\r\n/g, '\n');
const has = p => existsSync(join(root, p));
const git = (...a) => execFileSync('git', a, {cwd: root, encoding: 'utf8', maxBuffer: 1 << 26});
const walk = d => readdirSync(join(root, d)).sort().flatMap(n => { const p = `${d}/${n}`; return statSync(join(root, p)).isDirectory() ? walk(p) : [p]; });
const lineOf = (text, index) => text.slice(0, index).split('\n').length;
for (const p of [`${K}/framework.md`, `${K}/bin/lib/framework.mjs`, `${K}/docs/rule-mechanics.md`, 'scripts/test-inventory.mjs', ...DRAFTS.map(d => `${W}/drafts/${d}.md`)])
  if (!has(p)) { console.error(`unreadable input: ${p}`); process.exit(2); }
const {parse} = await import(pathToFileURL(resolve(root, `${K}/bin/lib/framework.mjs`)).href);
const inventory = await import(pathToFileURL(resolve(root, 'scripts/test-inventory.mjs')).href);

// ---------- design units
function designUnits() {
  const fwText = read(`${K}/framework.md`), fw = parse(fwText);
  const drafts = DRAFTS.map(d => ({name: d, path: `${W}/drafts/${d}.md`, text: read(`${W}/drafts/${d}.md`)})).map(d => ({...d, doc: parse(d.text)}));
  const headingLine = (text, id) => { const m = text.match(new RegExp(`^## ${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} · `, 'm')); return m ? lineOf(text, m.index) : 0; };
  const stepLine = (text, label) => { const m = text.match(new RegExp(`^\\d+\\. [a-z]+ \`${label}\``, 'm')); return m ? lineOf(text, m.index) : 0; };
  const steps = new Map();
  for (const a of fw.actions) for (const s of a.steps)
    steps.set(`step:${a.id}/${s.label}`, {id: `step:${a.id}/${s.label}`, type: s.type, framework: `${K}/framework.md`, draft: '', facts: s.ref.facts, helpers: s.ref.helpers});
  for (const d of drafts) for (const a of d.doc.actions) for (const s of a.steps) {
    const id = `step:${a.id}/${s.label}`, old = steps.get(id);
    steps.set(id, {id, type: s.type, framework: old?.framework ?? '', draft: d.path, facts: [...new Set([...(old?.facts ?? []), ...s.ref.facts])], helpers: [...new Set([...(old?.helpers ?? []), ...s.ref.helpers])]});
  }
  const items = [];
  for (const d of drafts) for (const key of ['topics', 'rules', 'information', 'facts', 'commands', 'profiles']) for (const x of d.doc[key] ?? [])
    items.push({id: `item:${d.name}/${key}/${x.id}`, where: `${d.path}:${headingLine(d.text, x.id)}`});
  const facts = new Map(fw.facts.map(f => [`fact:${f.id}`, {id: `fact:${f.id}`, where: `${K}/framework.md:${headingLine(fwText, f.id)}`, observedBy: (f.fields['Observed by'] ?? '').trim()}]));
  for (const d of drafts) for (const f of d.doc.facts ?? []) facts.set(`fact:${f.id}`, {id: `fact:${f.id}`, where: `${d.path}:${headingLine(d.text, f.id)}`, observedBy: (f.fields['Observed by'] ?? '').trim()});
  const commands = new Map(fw.commands.map(c => [`command:${c.id}`, {id: `command:${c.id}`, where: `${K}/framework.md:${headingLine(fwText, c.id)}`, kind: (c.fields.Kind ?? '').trim()}]));
  for (const d of drafts) for (const c of d.doc.commands ?? []) if (/^[a-z]/.test(c.id)) {
    const id = `command:${c.id}`, old = commands.get(id);
    commands.set(id, {id, where: `${old ? old.where + '; ' : ''}${d.path}:${headingLine(d.text, c.id)}`, kind: (c.fields.Kind ?? old?.kind ?? '').trim()});
  }
  const hs = [...new Set([...read(`${K}/docs/rule-mechanics.md`).matchAll(/^\| (H\d+) \|/gm)].map(m => m[1]))].sort((a, b) => +a.slice(1) - +b.slice(1)).map(h => ({id: `h:${h}`}));
  hs.push({id: 'h:H-A1d-1'});
  for (const s of steps.values()) s.where = [s.draft && `${s.draft}:${stepLine(read(s.draft), s.id.split('/').pop())}`, s.framework && `${s.framework}:${stepLine(fwText, s.id.split('/').pop())}`].filter(Boolean).join('; ');
  return {steps: [...steps.values()], items, facts: [...facts.values()], commands: [...commands.values()], hs, actions: new Set([...steps.keys()].map(k => k.slice(5).split('/')[0])).size};
}

// ---------- code units
const CODE_FILES = () => [
  ...walk('.openspec-kit/pi/package/extensions'), ...walk('.openspec-kit/lib'), ...walk('.openspec-kit/bin'),
  ...walk('.openspec-kit/config/agent-actions').filter(p => p.endsWith('.mjs')), 'osgk', 'osgk.cmd', '.pi/extensions/osgk.ts'];
function codeUnits() {
  const files = CODE_FILES().map(p => { const text = read(p); return {id: `file:${p}`, path: p, text, lines: text.split('\n').length - (text.endsWith('\n') ? 1 : 0), paseo: (text.match(/paseo/gi) ?? []).length}; });
  const skills = new Set(readdirSync(join(root, '.agents/skills')));   // skill names look like failure codes and are not
  const exports_ = [], hooks = [], tools = [], codes = new Map(), subs = [], classes = new Set();
  for (const f of files) {
    const names = new Set();
    for (const m of f.text.matchAll(/\bexport\s+(?:default\s+)?(?:async\s+)?(?:function\*?|const|let|var|class)\s+([A-Za-z_$][\w$]*)/g)) names.add(m[1]);
    for (const m of f.text.matchAll(/\bexport\s*\{([^}]*)\}/g)) for (const n of m[1].split(',').map(x => x.trim().split(/\s+as\s+/).pop()).filter(Boolean)) names.add(n);
    for (const n of names) exports_.push({id: `export:${f.path}#${n}`});
    if (f.path.endsWith('.ts')) {
      for (const m of f.text.matchAll(/\bpi\.on\(\s*["']([a-z_]+)["']/g)) hooks.push({id: `hook:${m[1]}@${lineOf(f.text, m.index)}`, path: f.path});
      for (const m of f.text.matchAll(/for \(const (\w+) of \[([^\]]+)\][^)]*\)\s*pi\.on\(\1\b/g)) for (const n of m[2].match(/[a-z_]+/g) ?? []) hooks.push({id: `hook:${n}@${lineOf(f.text, m.index)}`, path: f.path});
      for (const m of f.text.matchAll(/\bregister(Tool|Command|Shortcut|Flag)\(/g)) tools.push({id: `register:${m[1].toLowerCase()}@${lineOf(f.text, m.index)}`, path: f.path});
    }
    for (const m of f.text.matchAll(/["'`](osgk-[a-z]+(?:-[a-z]+)+(?::[a-z-]+)?)["'`]/g)) { if (skills.has(m[1])) continue; const e = codes.get(m[1]) ?? new Set(); e.add(f.path); codes.set(m[1], e); }
    for (const m of f.text.matchAll(/["'](retry-safe|re-establish|new-session|owner-action|stop)["']/g)) if (f.path.endsWith('index.ts')) classes.add(m[1]);
    if (f.path.endsWith('bin/osgk.mjs')) for (const m of f.text.matchAll(/process\.argv\[2\] === '([a-z-]+)'/g)) subs.push({id: `subcommand:${m[1]}`});
  }
  const factsToday = [...read('.openspec-kit/config/agent-actions/facts.yaml').matchAll(/^\s*- id: "([^"]+)"/gm)].map(m => ({id: `fact-today:${m[1]}`}));
  return {files, exports: exports_, hooks, tools, codes: [...codes].sort().map(([c, e]) => ({id: `code:${c}`, files: [...e]})), subs, factsToday, classes: [...classes].sort()};
}

// ---------- test units
function testUnits() {
  const all = git('ls-files', 'tests').split('\n').filter(Boolean);
  const tier = p => inventory.FAST_TEST_FILES.includes(p) ? 'fast' : inventory.INTEGRATION_TEST_FILES.includes(p) ? 'integration' : 'not listed';
  const tests = all.filter(p => /\.test\.[a-z]+$/.test(p)).map(p => { const text = read(p); const titles = [...text.matchAll(/^\s*(?:await\s+)?(?:t\.)?(test|it|describe)(?:\.[a-z]+)?\(\s*(["'`])((?:\\.|(?!\2).)*)\2/gm)].map(m => `${m[1]}: ${m[3]}`); return {id: `test:${p}`, path: p, tier: tier(p), titles, lines: text.split('\n').length}; });
  const support = all.filter(p => p.startsWith('tests/support/')).map(p => ({id: `support:${p}`}));
  const other = all.filter(p => !/\.test\.[a-z]+$/.test(p) && !p.startsWith('tests/support/'));
  const elsewhere = git('ls-files').split('\n').filter(p => /\.test\.[a-z]+$/.test(p) && !p.startsWith('tests/'));
  return {tests, support, other, elsewhere};
}

const D = designUnits(), CU = codeUnits(), T = testUnits();
const base = git('merge-base', 'HEAD', 'main').trim(), head = git('rev-parse', 'HEAD').trim();
const counts = () => [
  ['Actions', D.actions], ['Steps (framework.md and the drafts, joined by action and label)', D.steps.length],
  ['Steps whose current text is in a draft', D.steps.filter(s => s.draft).length],
  ['Catalogue items and preamble topics in the five drafts', D.items.length],
  ['Facts defined (framework.md and the drafts)', D.facts.length], ['Commands defined (framework.md and the drafts)', D.commands.length],
  ['H items (rule-mechanics.md, and H-A1d-1)', D.hs.length],
  ['Code files', CU.files.length], ['Code lines', CU.files.reduce((n, f) => n + f.lines, 0)], ['Exports', CU.exports.length],
  ['Pi hooks (`pi.on`)', CU.hooks.length], ['Pi registrations', CU.tools.length], ['Failure-code strings (`osgk-…`, with cause where written)', CU.codes.length],
  ['Recovery classes named in the extension', CU.classes.length], ['`osgk` subcommands dispatched by name', CU.subs.length],
  ['Facts in today\'s fact catalogue (`facts.yaml`)', CU.factsToday.length], ['Code files that name Paseo', CU.files.filter(f => f.paseo).length],
  ['Test files in the suite (`tests/*.test.*`)', T.tests.length], ['Test titles', T.tests.reduce((n, t) => n + t.titles.length, 0)],
  ['Support files (`tests/support/`)', T.support.length], ['Other files under `tests/`', T.other.length], ['Test files outside `tests/`', T.elsewhere.length]];
const allUnits = () => [...D.steps, ...D.items, ...D.facts, ...D.commands, ...D.hs, ...CU.files, ...CU.exports, ...CU.hooks, ...CU.tools, ...CU.codes, ...CU.subs, ...CU.factsToday, ...T.tests, ...T.support].map(u => u.id);

if (args.includes('--dry-run')) { for (const [k, v] of counts()) console.log(`${v}\t${k}`); process.exit(0); }
if (args.includes('--units')) { console.log(allUnits().join('\n')); process.exit(0); }

// ---------- check
const table = p => !has(p) ? null : read(p).split('\n').filter(l => /^\|/.test(l) && !/^\|\s*:?-+/.test(l)).map(l => l.replace(/^\||\|\s*$/g, '').split(/(?<!\\)\|/).map(c => c.trim()));
const rowsOf = (p, prefix) => (table(p) ?? []).filter(r => new RegExp(`^${prefix}\\d+[a-z]?$`).test(r[0]));
const HOMES = {
  M: ['kit-command', 'design-command', 'fact', 'h-existing', 'h-new', 'framework', 'not-mechanical'],
  FN: ['observer-exists', 'observer-h', 'not-a-fact'],
  K: ['rule', 'helper', 'runtime-guard', 'drop'],
  PX: ['dropped', 'osgk-command', 'pi-adapter', 'gap-a6b'],
  PP: ['retired', 'paseo-adapter', 'gap-a6b'],
  T: ['covered', 'gap', 'retired-with-code'],
  X: ['no-behaviour']};
const DROPS = ['drop', 'dropped', 'retired'];
if (args.includes('--check')) {
  const stage = args[args.indexOf('--check') + 1];
  if (!['facts', 'join', 'final'].includes(stage)) { console.error('usage: --check facts|join|final'); process.exit(2); }
  const fails = {}, fail = (s, m) => (fails[s] ??= []).push(m), sections = [];
  const need = (s, p) => { if (has(p)) return read(p); fail(s, `missing file ${p}`); return ''; };
  const present = (s, p, units) => { const text = need(s, p); if (text) for (const u of units) if (!text.includes('`' + u.id + '`')) fail(s, `${p}: no row names \`${u.id}\``); };
  const unique = (s, p, rows) => { const seen = new Set(); for (const r of rows) { if (seen.has(r[0])) fail(s, `${p}: row ${r[0]} appears twice`); seen.add(r[0]); } };
  const F = {steps: `${OUT}/steps.md`, facts: `${OUT}/facts-needed.md`, beh: `${OUT}/code-behaviours.md`, exp: `${OUT}/code-exports.md`, obs: `${OUT}/code-observers.md`, parts: `${OUT}/code-parts.md`, tests: `${OUT}/tests.md`,
    cand: `${OUT}/candidates.md`, brief: `${OUT}/brief.md`, opin: `${OUT}/opinions.md`, helpers: `${OUT}/helpers.md`, owner: `${OUT}/for-owner.md`, replay: `${OUT}/replay.md`, audit: `${OUT}/audit.md`, dec: `${OUT}/decisions.md`, homes: `${OUT}/homes.md`};
  // facts stage: every unit is named where it belongs
  sections.push('steps'); present('steps', F.steps, [...D.steps, ...D.items]); unique('steps', F.steps, rowsOf(F.steps, 'M'));
  sections.push('facts'); present('facts', F.facts, D.facts); unique('facts', F.facts, rowsOf(F.facts, 'FN'));
  for (const s of D.steps) for (const f of s.facts) if (!D.facts.some(x => x.id === `fact:${f}`) && has(F.facts) && !read(F.facts).includes('`' + f + '`')) fail('facts', `${F.facts}: \`${f}\`, a fact that ${s.id} names in Ref, is not listed`);
  sections.push('code'); present('code', F.exp, [...CU.files, ...CU.exports]); present('code', F.beh, [...CU.hooks, ...CU.tools, ...CU.codes, ...CU.subs]); present('code', F.obs, CU.factsToday); need('code', F.parts);
  for (const [p, x] of [[F.beh, 'K'], [F.exp, 'X'], [F.obs, 'O'], [F.parts, 'P']]) unique('code', p, rowsOf(p, x));
  if (has(F.parts)) for (const r of rowsOf(F.parts, 'P')) if (!['extension', 'paseo'].includes(r[1])) fail('code', `${F.parts}: row ${r[0]} needs Kind extension or paseo in its second column`);
  sections.push('tests'); present('tests', F.tests, [...T.tests, ...T.support]); unique('tests', F.tests, rowsOf(F.tests, 'T'));
  // rows that need a home: M, FN, K, P, T, and each X row that names no K row
  const xNeeds = rowsOf(F.exp, 'X').filter(r => !/\bK\d+/.test(r.slice(1).join(' ')));
  const needing = [...rowsOf(F.steps, 'M'), ...rowsOf(F.facts, 'FN'), ...rowsOf(F.beh, 'K'), ...rowsOf(F.parts, 'P'), ...rowsOf(F.tests, 'T'), ...xNeeds].map(r => r[0]);
  const kindOfP = new Map(rowsOf(F.parts, 'P').map(r => [r[0], r[1]]));
  const vocab = id => HOMES[id.startsWith('FN') ? 'FN' : id[0] === 'P' ? (kindOfP.get(id) === 'paseo' ? 'PP' : 'PX') : id[0]];
  if (stage !== 'facts') {
    sections.push('join');
    const cand = (table(F.cand) ?? []).filter(r => /^(M|FN|K|P|T|X)\d+[a-z]?$/.test(r[0])); need('join', F.cand); unique('join', F.cand, cand);
    const cset = new Map(cand.map(r => [r[0], r]));
    for (const id of needing) if (!cset.has(id)) fail('join', `${F.cand}: row ${id} has no candidates line`);
    for (const id of cset.keys()) if (!needing.includes(id)) fail('join', `${F.cand}: ${id} is not a row that needs a home`);
    const brief = need('join', F.brief), qs = new Set([...brief.matchAll(/^#{2,4} (Q\d+)\b/gm)].map(m => m[1]));
    for (const r of cand) {
      if (!r[1]) fail('join', `${F.cand}: row ${r[0]} names no candidate; write \`none found\` and mark it open`);
      if (!['single', 'open'].includes(r[2])) fail('join', `${F.cand}: row ${r[0]} needs Mark single or open`);
      if (r[2] === 'open' && !(/^Q\d+$/.test(r[3] ?? '') && qs.has(r[3]))) fail('join', `${F.cand}: open row ${r[0]} names no question of ${F.brief}`);
    }
    const opin = need('join', F.opin);
    for (const q of qs) if (!new RegExp(`^#{2,4} ${q}\\b`, 'm').test(opin)) fail('join', `${F.opin}: no entry for ${q} (write "no opinion" when there is none)`);
    if (/sitting'?s opinion/i.test(brief)) fail('join', `${F.brief}: holds an opinion; opinions go only in ${F.opin}`);
    present('join', F.helpers, [...D.commands, ...D.hs, ...CU.subs]); need('join', F.owner);
    sections.push('held');
    const heldText = has(HELD) ? read(HELD) : (fail('held', `missing file ${HELD}`), '');
    const held = new Map([...heldText.matchAll(/^- \*\*(H-M\d+) · [^\n]*?\*\* *\((candidate|held|withdrawn)\)/gm)].map(m => [m[1], m[2]]));
    if (heldText && !held.size && !/no held item/i.test(heldText)) fail('held', `${HELD}: no item in the form "- **H-M<n> · title** (candidate|held|withdrawn)"`);
    if (stage === 'final') {
      for (const [h, state] of held) if (state === 'candidate') fail('held', `${HELD}: ${h} is still a candidate`);
      sections.push('homes');
      const dec = need('homes', F.dec), dids = new Set([...dec.matchAll(/^#{2,4} ((?:J|OA|AU)\d+)\b/gm)].map(m => m[1]));
      const homes = (table(F.homes) ?? []).filter(r => /^(M|FN|K|P|T|X)\d+[a-z]?$/.test(r[0])); need('homes', F.homes); unique('homes', F.homes, homes);
      const hset = new Map(homes.map(r => [r[0], r]));
      for (const id of needing) if (!hset.has(id)) fail('homes', `${F.homes}: row ${id} has no home`);
      for (const r of homes) {
        const [id, home, locator, by] = r;
        if (!needing.includes(id)) { fail('homes', `${F.homes}: ${id} is not a row that needs a home`); continue; }
        if (!vocab(id).includes(home)) fail('homes', `${F.homes}: row ${id} has home "${home}"; allowed: ${vocab(id).join(', ')}`);
        if (!locator) fail('homes', `${F.homes}: row ${id} has no locator or reason`);
        const ids = (by ?? '').match(/\b(?:J|OA|AU)\d+\b/g) ?? [];
        if (!ids.length && !/^settled: \S/.test(by ?? '')) fail('homes', `${F.homes}: row ${id} names no decision (J<n>, OA<n>, AU<n> or "settled: <locator>")`);
        for (const d of ids) if (!dids.has(d)) fail('homes', `${F.homes}: row ${id} cites ${d}, which ${F.dec} does not hold`);
        if (DROPS.includes(home) && !ids.some(d => d.startsWith('OA')) && !/^settled: \S/.test(by ?? '')) fail('homes', `${F.homes}: row ${id} is a drop without an owner answer (OA<n>) or a settled owner direction`);
        for (const h of (locator ?? '').match(/\bH-M\d+\b/g) ?? []) if (held.get(h) !== 'held') fail('homes', `${F.homes}: row ${id} cites ${h}, which is not a held item of ${HELD}`);
        if (home === 'retired-with-code') { const t = (locator.match(/\b(?:K|P|X)\d+[a-z]?\b/g) ?? []); if (!t.length || !t.every(x => DROPS.includes(hset.get(x)?.[1]))) fail('homes', `${F.homes}: row ${id} is retired with code, but its locator names no K, P or X row whose home is a drop`); }
      }
      sections.push('replay');
      const rp = rowsOf(F.replay, 'RP'); need('replay', F.replay); if (has(F.replay) && !rp.length) fail('replay', `${F.replay}: no RP row`);
      for (const r of rp) { const cited = r.slice(1).join(' ').match(/\b(?:M|FN|K|P|T|X)\d+[a-z]?\b/g) ?? []; if (!cited.length) fail('replay', `${F.replay}: row ${r[0]} names no inventory row`); for (const x of cited) if (needing.includes(x) && !hset.get(x)?.[1]) fail('replay', `${F.replay}: row ${r[0]} cites ${x}, which has no home`); if (/\bGAP\b/.test(r.slice(1).join(' ')) && !/resolved:/i.test(r.slice(1).join(' '))) fail('replay', `${F.replay}: row ${r[0]} is an open gap`); }
    }
  }
  sections.push('scope');
  const changed = new Set([...git('diff', '--name-only', base).split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')].filter(Boolean));
  for (const p of changed) if (!ALLOWED.some(a => a.endsWith('/') ? p.startsWith(a) : p === a)) fail('scope', `changed outside the approved paths: ${p}`);
  const live = allUnits(), listed = ['units.md', 'units-tests.md'].filter(f => has(`${OUT}/${f}`)).map(f => read(`${OUT}/${f}`)).join('\n'); if (listed) for (const u of live) if (!listed.includes('`' + u + '`')) fail('scope', `a unit the sources now hold is not in units.md or units-tests.md: ${u}`);
  console.log(`check ${stage} at ${head.slice(0, 8)} (base ${base.slice(0, 8)}); rows that need a home: ${needing.length}`);
  for (const s of sections) { console.log(`\n## ${s}: ${fails[s]?.length ? fails[s].length + ' failure(s)' : 'ok'}`); for (const m of (fails[s] ?? []).slice(0, 60)) console.log(`- ${m}`); if ((fails[s]?.length ?? 0) > 60) console.log(`- … and ${fails[s].length - 60} more`); }
  process.exit(Object.keys(fails).length ? 1 : 0);
}

// ---------- collect
for (const f of ['README.md', 'units.md', 'units-tests.md']) if (has(`${OUT}/${f}`)) { console.error(`refusing to overwrite ${OUT}/${f}`); process.exit(1); }
mkdirSync(join(root, OUT), {recursive: true});
const tbl = (head_, rows) => [`| ${head_.join(' | ')} |`, `|${head_.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.map(c => String(c ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')).join(' | ')} |`)].join('\n');
const q = x => '`' + x + '`';
writeFileSync(join(root, OUT, 'README.md'), `# Mechanics and code inventory (roadmap item A1d)

Collected by \`${C}/bin/mechanics-inventory.mjs\` at \`${head}\` (base \`main@${base.slice(0, 8)}\`).
The sources are read at that commit. The plan is change \`account-for-mechanics-and-code\`: its design says
what each file here is, who writes it, and what the words in its columns mean (design D3 to D8).

## Counts at collection

${tbl(['What', 'Count'], counts().map(([k, v]) => [k, v]))}

## Files

- \`units.md\` and \`units-tests.md\`: every unit the inventory must account for. Written by the script and not edited.
- The other files are written by the sittings. \`progress.md\` says which sitting wrote what, and what it could not establish.
`);
writeFileSync(join(root, OUT, 'units.md'), `# Units to account for

Written by the collection script and not edited. Every id below must be named, in backticks, by a row of the
file the design gives for it (design D3). Locators are \`path:line\` at the collection commit.

## Steps

${tbl(['Unit', 'Type', 'Where', 'Ref facts', 'Ref helpers'], D.steps.map(s => [q(s.id), s.type, s.where, s.facts.map(q).join(', '), s.helpers.map(q).join(', ')]))}

## Catalogue items and preamble topics of the five drafts

${tbl(['Unit', 'Where'], D.items.map(i => [q(i.id), i.where]))}

## Facts the design defines

${tbl(['Unit', 'Where', 'Observed by, as written'], D.facts.map(f => [q(f.id), f.where, f.observedBy]))}

## Commands the design defines

${tbl(['Unit', 'Kind', 'Where'], D.commands.map(c => [q(c.id), c.kind, c.where]))}

## H items

${D.hs.map(h => q(h.id)).join(', ')}

## Code files

${tbl(['Unit', 'Lines', 'Mentions of Paseo'], CU.files.map(f => [q(f.id), f.lines, f.paseo]))}

## Exports

${CU.exports.map(e => '- ' + q(e.id)).join('\n')}

## Pi hooks and registrations

${[...CU.hooks, ...CU.tools].map(h => `- ${q(h.id)} in \`${h.path}\``).join('\n')}

## Failure-code strings

${tbl(['Unit', 'Files'], CU.codes.map(c => [q(c.id), c.files.map(q).join(', ')]))}

Recovery classes named in the extension: ${CU.classes.map(q).join(', ')}.

## \`osgk\` subcommands dispatched by name

${CU.subs.map(s => q(s.id)).join(', ')}

## Facts in today's fact catalogue (\`.openspec-kit/config/agent-actions/facts.yaml\`)

${CU.factsToday.map(f => q(f.id)).join(', ')}
`);
writeFileSync(join(root, OUT, 'units-tests.md'), `# Test units to account for

Written by the collection script and not edited. Tier is the list of \`scripts/test-inventory.mjs\` that names the file.

## Test files

${T.tests.map(t => `### ${q(t.id)}\n\nTier: ${t.tier}. Lines: ${t.lines}. Titles: ${t.titles.length}.\n\n${t.titles.map(x => '- ' + x.replace(/\n/g, ' ')).join('\n')}`).join('\n\n')}

## Support files

${T.support.map(s => '- ' + q(s.id)).join('\n')}

## Other files under \`tests/\`

${T.other.map(p => '- ' + q(p)).join('\n')}

## Test files outside \`tests/\` (not part of the suite)

${T.elsewhere.map(p => '- ' + q(p)).join('\n') || 'None.'}
`);
for (const [k, v] of counts()) console.log(`${v}\t${k}`);
