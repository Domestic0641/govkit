// Change-local apparatus for adopt-remaining-drafts (roadmap item A4b; design D3 and D4).
// Run from the worktree root:  node openspec/changes/adopt-remaining-drafts/bin/adopt.mjs <command>
//   units                      write N/README.md, N/units.md and N/hunks.md (everything that must be accounted for)
//   check register|sweep|ops   check that the sittings' files account for every unit (exit 1 on a failure)
//                              decisions.md lines the ops check reads:  - **SW<n>** · corrected|placed|outside: … ;
//                              - **AD<n>** · … no operation … ;  - Not spliced: `drafts/<f>.md` › <Section> › `<id>`: …
//   build --out <dir>          apply every op to the base text and write the candidate tree under <dir>; writes nothing else
//   apply drafts|kit           write the result of the draft-stage or kit-stage ops into the worktree
//   always-on [--framework f]  print the always-on set of a framework.md and its sha256
//   verify --candidate <dir>   on a build: no Paseo name outside Kit source and Notes, no id twice, no pointer into the drafts folder
//   verify                     after adoption: the same checks on the worktree, which also equals the build (design D6, step 7)
// N is roadmaps/action-framework-conversion/workspace/conversion/adoption. The base text is read from Git at T, so a
// build is the same whenever it runs. Needs Node and git only. Never pushes, launches or deletes.
import {readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const T = '03d40b79c0b5e0035c346fa69cc1e0c691c6d2af';   // this change's base: main when the change was created
const W = 'roadmaps/action-framework-conversion/workspace', K = 'openspec-kit2', N = `${W}/conversion/adoption`;
const C = 'openspec/changes/adopt-remaining-drafts';
const LEDGERS = {planning: '64424a6f', frame: '64424a6f', change: '64424a6f', review: '9fd9aedd', execute: 'd4fadebb', complete: 'd359e0e3'};
// The three catalogues without a ledger were read at 2a15af7a (routing), 137ebaa3 (sessions) and 9c653ade (mechanics),
// each commit an ancestor of the next. So the kit's changes since then are read in three segments, each once.
const SEGMENTS = {seg1: ['2a15af7a', '137ebaa3', 'routing'], seg2: ['137ebaa3', '9c653ade', 'routing, sessions'], seg3: ['9c653ade', T, 'routing, sessions, mechanics']};
const KIT_PATHS = ['.openspec-kit', '.agents', 'AGENTS.md', 'openspec/specs'], CODE_PATHS = ['tests', 'osgk', 'osgk.cmd', '.pi'];
const MAPPINGS = ['review', 'execute', 'complete', 'routing', 'sessions', 'mechanics'];
const DRAFTS = ['review', 'execute', 'complete', 'routing', 'sessions'];
const OP_TARGETS = [`${W}/drafts/`, `${K}/framework.md`, `${K}/schema/`, `${K}/templates/`, `${K}/docs/`, `${K}/README.md`];

const git = (...a) => execFileSync('git', a, {encoding: 'utf8', maxBuffer: 1 << 28});
const atBase = p => { try { return execFileSync('git', ['show', `${T}:${p}`], {encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore']}); } catch { return null; } };
const now = p => existsSync(p) ? readFileSync(p, 'utf8') : null;
const sha = s => createHash('sha256').update(s).digest('hex');
const fail = [], note = [];
const out = (p, s) => { mkdirSync(dirname(p), {recursive: true}); writeFileSync(p, s); };
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();

// ---------- a framework-format file as sections and `##` items ----------
function split(text) {
  const secs = [{name: null, intro: [], items: []}]; let sec = secs[0], item = null, fence = false;
  for (const l of text.split('\n')) {
    if (/^\s*(```|~~~)/.test(l)) fence = !fence;
    const h1 = !fence && l.match(/^# (.+)$/), h2 = !fence && l.match(/^## ([^\s·]+)/);
    if (h1) { sec = {name: h1[1].trim(), intro: [], items: []}; secs.push(sec); item = null; continue; }
    if (h2) { item = {id: h2[1], lines: [l]}; sec.items.push(item); continue; }
    (item ? item.lines : sec.intro).push(l);
  }
  for (const s of secs) for (const i of s.items) i.text = i.lines.join('\n').replace(/\n+$/, '');
  return secs;
}
const join2 = secs => secs.map((s, n) => [...(n ? [`# ${s.name}`] : []), ...s.intro.join('\n').replace(/\n+$/, '').split('\n'), '', ...s.items.map(i => i.text + '\n')].join('\n')).join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '').trimEnd() + '\n';

// ---------- units ----------
function units() {
  const lines = [], hunks = [];
  let di = 0, hi = 0, mn = 0;
  lines.push('## Ledgers and catalogue segments', '', '| Name | From | To | Applies to | Hunks | Checker: problems | of which "not in ledger" |', '|---|---|---|---|---|---|---|');
  for (const [name, base, to, applies] of [...Object.entries(LEDGERS).map(([n, b]) => [n, b, T, `the ${n} ledger`]), ...Object.entries(SEGMENTS).map(([n, v]) => [n, ...v])]) {
    const ledger = name in LEDGERS;
    const paths = ledger ? [...new Set(atBase(`${W}/conversion/${name}/sources.txt`).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => l.split('#')[0]))] : name === 'seg3' ? [...KIT_PATHS, ...CODE_PATHS] : KIT_PATHS;
    const diff = git('diff', '-U0', base, to, '--', ...paths);
    let file = null, n = 0;
    hunks.push(`## ${name} (${base.slice(0, 8)} to ${to.slice(0, 8)}; applies to ${applies})`, '', '| Hunk | File | Lines | First changed line |', '|---|---|---|---|');
    const dl = diff.split('\n');
    dl.forEach((l, i) => { const f = l.match(/^\+\+\+ b\/(.+)$/) ?? l.match(/^--- a\/(.+)$/); if (f) { file = f[1]; return; }
      const h = l.match(/^@@ (-\S+ \+\S+) @@/); if (h) { const first = dl.slice(i + 1).find(x => /^[+-]/.test(x) && x.slice(1).trim()) ?? ''; hunks.push(`| HK-${name}-${++n} | \`${file}\` | ${h[1]} | ${cell(first.slice(0, 110))} |`); } });
    hunks.push('');
    let prob = '—', nil = '—';
    if (ledger) { let o; try { o = execFileSync('node', ['bin/check-mapping.mjs', name], {cwd: W, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}); } catch (e) { o = String(e.stdout ?? '') + String(e.stderr ?? ''); }
      prob = (o.match(/^(\d+) problems/m) ?? [0, '0'])[1]; nil = String((o.match(/not in ledger/g) ?? []).length); }
    lines.push(`| ${name} | \`${base.slice(0, 8)}\` | \`${to.slice(0, 8)}\` | ${applies} | ${n} | ${prob} | ${nil} |`);
  }
  lines.push('', '## Draft items', '', '| Unit | File | Section | Item | Lines |', '|---|---|---|---|---|');
  for (const f of DRAFTS) for (const s of split(atBase(`${W}/drafts/${f}.md`)).slice(1)) {
    if (!s.items.length) continue;
    for (const i of s.items) lines.push(`| DI-${++di} | \`drafts/${f}.md\` | ${s.name} | \`${i.id}\` | ${i.lines.length} |`);
  }
  for (const f of git('ls-tree', '-r', '--name-only', T, '--', `${W}/drafts/templates`).split('\n').filter(Boolean).sort()) lines.push(`| DI-${++di} | \`${f.slice(W.length + 1)}\` | (file) | (whole file) | ${atBase(f).split('\n').length} |`);
  lines.push('', '## Held items', '', 'One unit for each line of a mapping file that defines a held or carried item. A range is one unit.', '', '| Unit | Mapping file | Line | Item | Marked |', '|---|---|---|---|---|');
  const def = /^(?:\| |- \*\*|### )((?:H-[A-Za-z0-9]+(?:-\d+)?|C3-\d+)(?:\s*(?:–|to)\s*H-[A-Za-z0-9]+(?:-\d+)?)?)/;
  for (const f of MAPPINGS) atBase(`${W}/drafts/${f}.mapping.md`).split('\n').forEach((l, i) => { const m = l.match(def); if (!m) return;
    const mark = /\(withdrawn\)|[Ww]ithdrawn \(D\d+\)/.test(l.slice(0, 200)) ? 'withdrawn' : /\(held\)/.test(l.slice(0, 200)) ? 'held' : '';
    lines.push(`| HI-${++hi} | \`drafts/${f}.mapping.md\` | ${i + 1} | ${m[1]} | ${mark} |`); });
  lines.push('', '## Mentions of A4b', '', 'Every line that names A4b outside `history/`, the lines that define a held item above, and this folder.', '', '| Unit | File | Line | Text |', '|---|---|---|---|');
  const grep = git('grep', '-n', '-w', 'A4b', T, '--', W, 'roadmaps/action-framework-conversion/roadmap.md', K).split('\n').filter(Boolean);
  for (const g of grep) { const m = g.match(/^[0-9a-f]+:([^:]+):(\d+):(.*)$/); if (!m) continue; const [, file, line, text] = m;
    if (file.includes('/history/') || file.startsWith(N + '/')) continue; if (/\.mapping\.md$/.test(file) && def.test(text)) continue;
    const at = text.search(/\bA4b\b/); lines.push(`| MN-${++mn} | \`${file.replace(W + '/', '')}\` | ${line} | ${cell(text.slice(Math.max(0, at - 90), at + 110))} |`); }
  lines.push('', '## Rows held for the routing layer', '', '| Ledger | Rows with a `routing-layer:` destination |', '|---|---|');
  for (const name of Object.keys(LEDGERS)) lines.push(`| ${name} | ${routingRows(atBase(`${W}/conversion/${name}/ledger.md`)).length} |`);
  const head = [`# Units to account for (roadmap item A4b)`, '', `Collected by \`${C}/bin/adopt.mjs units\` from the text at \`${T}\`, this change's base. Never edited by hand.`, '',
    `Counts: ${di} draft items and template files (DI), ${hi} held items (HI), ${mn} mentions of A4b (MN), and the hunks in \`hunks.md\` (HK).`, ''];
  out(`${N}/units.md`, [...head, ...lines].join('\n') + '\n');
  out(`${N}/hunks.md`, [`# Kit changes since each ledger and catalogue was read`, '', `Collected by \`${C}/bin/adopt.mjs units\`. Each hunk is one \`@@\` block of \`git diff -U0 <from> <to>\`: for a ledger, over its source files from the commit it was read at to this change's base; for a catalogue segment, over the kit's rule, skill and specification paths (seg3 adds the tests and the launcher). Never edited by hand.`, '', ...hunks].join('\n'));
  if (!existsSync(`${N}/README.md`)) out(`${N}/README.md`, README);
  console.log(`units: ${di} DI, ${hi} HI, ${mn} MN, ${hunks.filter(l => l.startsWith('| HK-')).length} HK`);
}
const routingRows = text => text.split('\n').filter(l => /^\|\s*R\d+[a-z]?\s*\|/.test(l) && /\|\s*`?routing-layer:/.test(l)).map(l => l.match(/^\|\s*(R\d+[a-z]?)/)[1]);
const README = `# Adoption of the remaining drafts (roadmap item A4b)

Working files of change \`adopt-remaining-drafts\`. The change folder is \`${C}/\` while the change is active and
\`openspec/changes/archive/<date>-adopt-remaining-drafts/\` after it completes. Its design (D3 to D9) gives the method.

| File | Written by | Holds |
|---|---|---|
| \`README.md\`, \`units.md\`, \`hunks.md\` | the script | Every unit that must be accounted for: draft items, held items, mentions of A4b, and kit changes since each ledger was read |
| \`register.md\` | S0 | Entries \`AD<n>\`: each thing to adopt, its target, and whether its text and place are exact |
| \`sweep.md\` | S1 | Entries \`SW<n>\`: each kit statement that changed or is new, and what cites it |
| \`ops/*.md\` | P1, S2, S3, F1, F2 | The exact operations the script applies, in file order |
| \`always-on-extra.txt\` | S3 | The passages the always-on set holds beside the rules |
| \`decisions.md\` | S2, S3, then the orchestrator's copy of the owner's answers | What was decided for each sweep entry, each entry that needed placing, and each open point |
| \`for-owner.md\` | S2, S3, F1 | The conflicts, the open points and the questions for the owner, each with a recommendation |
| \`audit.md\` | S4 | The independent audit |
| \`progress.md\` | every sitting | One handoff note per sitting |
`;

// ---------- ops ----------
// An ops file holds entries. Each starts with `## OP-<id> · <title>`, then `- key: value` lines, then optional
// blocks fenced by a line `~~~~~~old` or `~~~~~~new` and closed by a line `~~~~~~`.
function readOps() {
  const dir = `${N}/ops`, ops = [];
  for (const f of existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.md')).sort() : []) {
    let op = null, block = null;
    readFileSync(join(dir, f), 'utf8').split('\n').forEach((l, i) => {
      if (block) { if (l === '~~~~~~') { op[block] = op[block].join('\n'); block = null; } else op[block].push(l.replace(/(?:⟨sp⟩)+$/, m => ' '.repeat(m.length / 4))); return; }   // ⟨sp⟩ at the end of a block line is one trailing space
      const h = l.match(/^## (OP-[A-Za-z0-9.-]+)\s*·?\s*(.*)$/), kv = l.match(/^- ([a-z-]+):\s*(.*)$/), b = l.match(/^~~~~~~(old|new)$/);
      if (h) { op = {id: h[1], title: h[2], file: f, line: i + 1}; ops.push(op); }
      else if (op && b) { block = b[1]; if (block in op) fail.push(`${op.id}: two ${block} blocks`); op[block] = []; }
      else if (op && kv) op[kv[1]] = kv[2].trim().replace(/^`(.*)`$/, '$1');
    });
    if (block) fail.push(`${f}: a ${block} block is not closed`);
  }
  const seen = new Set();
  for (const o of ops) { if (seen.has(o.id)) fail.push(`${o.id}: defined twice`); seen.add(o.id);
    if (!o.source) fail.push(`${o.id}: no source`);
    const t = o.kind === 'copy-file' || o.kind === 'copy-section' ? o.to : o.target;
    if (!t || !OP_TARGETS.some(p => t === p || (p.endsWith('/') && t.startsWith(p)))) fail.push(`${o.id}: target ${t ?? '(none)'} is outside the paths ops may write`);
    o.path = t; o.stage = t?.startsWith(`${W}/drafts/`) ? 'drafts' : 'kit'; }
  return ops;
}
const count = (hay, needle) => needle ? hay.split(needle).length - 1 : 0;
// The text an op may search: the whole file, or one `##` item named by `within` (its heading line up to the next heading).
function scope(text, within, id) {
  if (!within) return [0, text.length];
  const starts = [...text.matchAll(/^#{1,2} .*$/gm)].filter(m => m[0].startsWith(within));
  if (starts.length !== 1) { fail.push(`${id}: within "${within}" matches ${starts.length} headings`); return null; }
  const a = starts[0].index, rest = text.slice(a + starts[0][0].length), nx = rest.search(/^#{1,2} /m);
  return [a, nx < 0 ? text.length : a + starts[0][0].length + nx];
}
function applyOp(files, o) {
  const get = p => { if (!(p in files)) files[p] = atBase(p); return files[p]; };
  const SEP = {space: ' ', newline: '\n', paragraph: '\n\n', none: ''};
  if (o.kind === 'copy-file') { const s = get(o.from); if (s === null) return fail.push(`${o.id}: no file ${o.from}`); files[o.path] = s; return; }
  if (o.kind === 'copy-section') { const d = get(o.draft); if (d === null) return fail.push(`${o.id}: no file ${o.draft}`);
    const s = split(d).find(s => s.name === o.section); if (!s) return fail.push(`${o.id}: ${o.draft} has no "# ${o.section}"`);
    const body = [...s.intro.join('\n').replace(/^\n+|\n+$/g, '').split('\n'), '', ...s.items.map(i => i.text + '\n')].join('\n').trimEnd() + '\n';
    const cur = get(o.path); files[o.path] = cur === null ? `# ${o.title2 ?? o.section}\n\n${body}` : cur.trimEnd() + `\n\n## ${o.section}\n\n` + body.replace(/^## /gm, '### '); return; }
  let text = get(o.path); if (text === null) return fail.push(`${o.id}: no file ${o.path}`);
  if (o.kind === 'splice' || o.kind === 'remove-item') {
    const secs = split(text), sec = secs.find(s => s.name === o.section); if (!sec) return fail.push(`${o.id}: ${o.path} has no "# ${o.section}"`);
    const at = id => sec.items.findIndex(i => i.id === id);
    if (o.kind === 'remove-item') { if (at(o.item) < 0) return fail.push(`${o.id}: no item ${o.item} in ${o.section}`); sec.items.splice(at(o.item), 1); }
    else { const d = get(o.draft); if (d === null) return fail.push(`${o.id}: no file ${o.draft}`);
      const found = split(d).slice(1).flatMap(s => s.items.filter(i => i.id === o.item && (!o['draft-section'] || s.name === o['draft-section'])));
      if (found.length !== 1) return fail.push(`${o.id}: item ${o.item} occurs ${found.length} times in ${o.draft}; name its draft-section`);
      const place = o.place ?? '', rel = place.match(/^(after|before):(.+)$/), k = at(o.item);
      if (place === 'replace') { if (k < 0) return fail.push(`${o.id}: nothing to replace: ${o.section} has no ${o.item}`); sec.items[k] = found[0]; }
      else { if (k >= 0) return fail.push(`${o.id}: ${o.section} already has ${o.item}; use place: replace`);
        if (place === 'last') sec.items.push(found[0]);
        else if (rel && at(rel[2]) >= 0) sec.items.splice(at(rel[2]) + (rel[1] === 'after' ? 1 : 0), 0, found[0]);
        else return fail.push(`${o.id}: place "${place}" cannot be resolved in ${o.section}`); }
      (files['(spliced)'] ??= []).push(`${o.section}/${o.item}`); }
    files[o.path] = join2(secs); return; }
  const sc = scope(text, o.within, o.id); if (!sc) return;
  const part = text.slice(sc[0], sc[1]);
  if (!['replace', 'insert-after', 'insert-before', 'delete'].includes(o.kind)) return fail.push(`${o.id}: unknown kind ${o.kind}`);
  if (typeof o.old !== 'string' || !o.old) return fail.push(`${o.id}: no old block`);
  if (count(part, o.old) !== 1) return fail.push(`${o.id}: the old text occurs ${count(part, o.old)} times in ${o.path}${o.within ? ` within "${o.within}"` : ''}; it must occur once`);
  if (o.kind !== 'delete' && typeof o.new !== 'string') return fail.push(`${o.id}: no new block`);
  const sep = SEP[o.sep ?? 'paragraph']; if (sep === undefined) return fail.push(`${o.id}: unknown sep ${o.sep}`);
  const neu = o.kind === 'replace' ? o.new : o.kind === 'delete' ? '' : o.kind === 'insert-after' ? o.old + sep + o.new : o.new + sep + o.old;
  files[o.path] = text.slice(0, sc[0]) + part.replace(o.old, () => neu) + text.slice(sc[1]);
}
const PTR = /(?<![\w-])drafts\/(review|execute|complete|routing|sessions|mechanics)(\.mapping)?\.md/g;   // also after a path, as in W/drafts/review.md
const RESIDUE = /(?<![\w-])drafts\/(?:(?:review|execute|complete|routing|sessions|mechanics)(?:\.mapping)?\.md|templates\/)/;
// The text checks that need no adoption: run on a candidate (`verify --candidate <dir>`) and on the worktree (`verify`).
function textChecks(root) {
  const kdir = join(root, K), fw = readFileSync(join(kdir, 'framework.md'), 'utf8'); let field = '';
  // no rule, command, action or preamble text names Paseo; Kit source and Notes may
  fw.split('\n').forEach((l, i) => { const f = l.match(/^\*\*([A-Z][A-Za-z ]+):\*\*/); if (/^#{1,2} /.test(l)) field = ''; if (f) field = f[1];
    if (/paseo/i.test(l) && !['Kit source', 'Notes'].includes(field)) fail.push(`framework.md:${i + 1}: names Paseo in ${field || 'a heading or opening text'}`); });
  // no id twice in a section
  for (const s of split(fw).slice(1)) { const ids = s.items.map(i => i.id); for (const d of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) fail.push(`framework.md: ${s.name} holds ${d} more than once`); }
  // no file under K, outside bin/, points into the drafts folder
  let files = 0;
  for (const e of readdirSync(kdir, {recursive: true, withFileTypes: true}).filter(e => e.isFile())) { const p = join(e.parentPath ?? e.path, e.name), rel = p.slice(kdir.length + 1); if (rel.startsWith('bin/')) continue; files++;
    readFileSync(p, 'utf8').split('\n').forEach((l, i) => { if (RESIDUE.test(l)) fail.push(`${K}/${rel}:${i + 1}: points into the drafts folder: ${l.trim().slice(0, 100)}`); }); }
  note.push(`text checks on ${kdir}: ${files} files read`);
}
function build(stages = ['drafts', 'kit']) {
  const ops = readOps(), files = {};
  for (const st of stages) for (const o of ops.filter(o => o.stage === st)) applyOp(files, o);
  if (stages.includes('kit')) {
    const fw = `${K}/framework.md`; let n = 0;
    // every pointer to a draft or mapping file, in every K file an op wrote, now points at the retired copy
    for (const p of Object.keys(files)) if (p.startsWith(`${K}/`)) { n += (files[p].match(PTR) ?? []).length; files[p] = files[p].replace(PTR, 'history/adopted-drafts/$1$2.md'); }
    note.push(`draft-file pointers rewritten in the K files the ops wrote: ${n}`);
    // every new text is in its final file the stated number of times (default once), unless a later op replaced it
    const sup = new Set(ops.flatMap(o => (o.supersedes ?? '').split(/[\s,]+/).filter(Boolean)));   // a later op may name the ops whose new text it replaces
    for (const id of sup) if (!ops.some(x => x.id === id)) fail.push(`supersedes names no op: ${id}`);
    for (const o of ops.filter(o => typeof o.new === 'string' && o.new && !o['superseded-by'] && !sup.has(o.id))) { const t = files[o.path] ?? ''; const sc = o.within ? scope(t, o.within, o.id) : [0, t.length]; if (!sc) continue;
      const n = count(t.slice(sc[0], sc[1]), o.new), want = Number(o.occurs ?? 1); if (n !== want) fail.push(`${o.id}: its new text occurs ${n} times in the result, expected ${want}`); }
    for (const o of ops.filter(o => o['superseded-by'])) if (!ops.some(x => x.id === o['superseded-by'])) fail.push(`${o.id}: superseded-by names no op`);
    if (fw in files) for (const s of split(files[fw]).slice(1)) { const ids = s.items.map(i => i.id); for (const d of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) fail.push(`framework.md: ${s.name} holds ${d} more than once`); }
  }
  delete files['(spliced)'];
  return {ops, files};
}

// ---------- the always-on set ----------
// Each rule with `Applies: always`: its heading line and its Statement. Then each `section/id/Field` line of N/always-on-extra.txt.
function alwaysOn(text) {
  const secs = split(text), field = (item, name) => { const ls = item.lines, a = ls.findIndex(l => l.startsWith(`**${name}:**`)); if (a < 0) return null;
    let b = ls.findIndex((l, i) => i > a && /^\*\*[A-Z][A-Za-z ]+:\*\*/.test(l)); if (b < 0) b = ls.length; return [ls[a].slice(name.length + 5).trim(), ...ls.slice(a + 1, b)].join('\n').trim(); };
  const parts = [];
  for (const i of secs.find(s => s.name === 'Rules')?.items ?? []) if (field(i, 'Applies') === 'always') parts.push(i.lines[0] + '\n\n' + field(i, 'Statement'));
  for (const l of (now(`${N}/always-on-extra.txt`) ?? '').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))) { const [s, id, f] = l.split('/');
    const item = secs.find(x => x.name === s)?.items.find(i => i.id === id), v = item && field(item, f); if (!v) { fail.push(`always-on-extra: ${l} not found`); continue; } parts.push(item.lines[0] + '\n\n' + v); }
  return parts.join('\n\n') + '\n';
}

// ---------- checks ----------
const idsIn = (text, re) => new Set(text.match(re) ?? []);
function check(stage) {
  const units = now(`${N}/units.md`), hunks = now(`${N}/hunks.md`); if (!units || !hunks) return fail.push('run units first');
  if (stage === 'register') { const reg = now(`${N}/register.md`) ?? ''; const have = idsIn(reg, /\b(?:DI|HI|MN)-\d+\b/g);
    for (const u of idsIn(units, /\b(?:DI|HI|MN)-\d+\b/g)) if (!have.has(u)) fail.push(`register.md does not name ${u}`);
    const ads = reg.match(/^### AD\d+\b/gm) ?? []; if (new Set(ads).size !== ads.length) fail.push('register.md: an AD id is used twice'); note.push(`register entries: ${ads.length}`); }
  if (stage === 'sweep') { const sw = now(`${N}/sweep.md`) ?? ''; const have = idsIn(sw, /\bHK-[a-z]+-\d+\b/g);
    for (const u of idsIn(hunks, /\bHK-[a-z]+-\d+\b/g)) if (!have.has(u)) fail.push(`sweep.md does not name ${u}`);
    note.push(`sweep entries: ${(sw.match(/^### SW\d+\b/gm) ?? []).length}`); }
  if (stage === 'ops') { const built = build(), ops = built.ops; const reg = now(`${N}/register.md`) ?? '', sw = now(`${N}/sweep.md`) ?? '', dec = now(`${N}/decisions.md`) ?? '';
    const src = ops.map(o => o.source).join(' ');
    for (const e of reg.split(/^(?=### AD\d+\b)/m).filter(e => e.startsWith('### AD'))) { const id = e.match(/^### (AD\d+)/)[1];
      if (/^- Adoption: none\b/m.test(e)) continue; if (new RegExp(`^- \\*\\*${id}\\*\\*[^\\n]*\\bno operation\\b`, 'm').test(dec)) continue;
      if (!new RegExp(`\\b${id}\\b`).test(src)) fail.push(`${id}: no op has it as a source, the register does not mark it "Adoption: none", and decisions.md has no "no operation" line for it`); }
    for (const id of idsIn(sw, /^### SW\d+\b/gm)) { const s = id.slice(4), d = dec.match(new RegExp(`^- \\*\\*${s}\\b[^\\n]*`, 'm'));
      if (!d) fail.push(`${s}: decisions.md has no line for it`); else if (/\bcorrected\b/.test(d[0]) && !new RegExp(`\\b${s}\\b`).test(src)) fail.push(`${s}: decided "corrected", but no op has it as a source`); }
    // every draft item is spliced once, or an op or the register says what carries it
    const fw = split(built.files[`${K}/framework.md`] ?? '');
    for (const f of DRAFTS) for (const s of split(now(`${W}/drafts/${f}.md`) ?? atBase(`${W}/drafts/${f}.md`)).slice(1)) for (const i of s.items) {
      const spliced = ops.filter(o => o.kind === 'splice' && o.draft === `${W}/drafts/${f}.md` && o.item === i.id && (!o['draft-section'] || o['draft-section'] === s.name));
      const whole = ops.some(o => o.kind === 'copy-section' && o.draft === `${W}/drafts/${f}.md` && o.section === s.name);
      const carried = new RegExp(`^- Not spliced: \`drafts/${f}\\.md\` › ${s.name} › \`${i.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\``, 'm').test(dec);
      if (spliced.length + (whole ? 1 : 0) + (carried ? 1 : 0) !== 1) fail.push(`drafts/${f}.md › ${s.name} › ${i.id}: spliced by ${spliced.length} ops, copied with its section: ${whole}, declared not spliced: ${carried}; exactly one must hold`); }
    note.push(`ops: ${ops.length} (${ops.filter(o => o.stage === 'drafts').length} on the drafts, ${ops.filter(o => o.stage === 'kit').length} on the kit text); framework.md sections: ${fw.slice(1).map(s => `${s.name} ${s.items.length}`).join(', ')}`); }
}
function verify() {
  const {ops, files} = build();
  // 1. the worktree equals the build
  for (const [p, t] of Object.entries(files)) { const moved = p.startsWith(`${W}/drafts/`) ? p.replace(`${W}/drafts/`, `${W}/history/adopted-drafts/`) : p; const cur = now(p) ?? now(moved);
    if (cur === null) fail.push(`${p}: missing in the worktree`); else if (p === `${K}/README.md`) continue; /* design D6, step 4, edits it by hand after `apply kit` */ else if (cur !== t) fail.push(`${p}: differs from the build`); }
  // 2. the text checks, on the worktree
  textChecks('.');
  // 3. every row held for the routing layer has a placement and a locator
  const held = now(`${W}/conversion/routing/held-rows.md`) ?? '';
  for (const name of Object.keys(LEDGERS)) for (const r of routingRows(now(`${W}/conversion/${name}/ledger.md`) ?? '')) {
    const row = held.split('\n').find(l => new RegExp(`^\\|\\s*${name}\\s*\\|\\s*${r}\\s*\\|`).test(l)); const c = row?.split(/(?<!\\)\|/).map(x => x.trim()) ?? [];
    if (!row) fail.push(`${name} ${r}: held for the routing layer, with no row in held-rows.md`); else if (!c[8] || !c[9]) fail.push(`${name} ${r}: no placement or no locator in held-rows.md`); }
  // 4. no draft is left
  for (const f of existsSync(`${W}/drafts`) ? readdirSync(`${W}/drafts`, {recursive: true, withFileTypes: true}).filter(e => e.isFile()) : []) fail.push(`${W}/drafts still holds ${f.name}`);
  note.push(`ops applied: ${ops.length}; files compared: ${Object.keys(files).length}`);
}

// ---------- commands ----------
const [cmd, arg, ...rest] = process.argv.slice(2), opt = n => { const a = process.argv.slice(2), i = a.indexOf(n); return i > -1 ? a[i + 1] : null; };
if (cmd === 'units') units();
else if (cmd === 'check' && ['register', 'sweep', 'ops'].includes(arg)) check(arg);
else if (cmd === 'build' && opt('--out')) { const {files} = build(); if (!fail.length) { const d = opt('--out');
    for (const p of git('ls-tree', '-r', '--name-only', T, '--', K).split('\n').filter(Boolean)) if (!(p in files)) out(join(d, p), git('show', `${T}:${p}`));
    for (const [p, t] of Object.entries(files)) out(join(d, p), t); note.push(`candidate written under ${d}: ${Object.keys(files).length} files changed by ops`); } }
else if (cmd === 'apply' && ['drafts', 'kit'].includes(arg)) { const {files} = build(arg === 'drafts' ? ['drafts'] : ['drafts', 'kit']);
  if (!fail.length) for (const [p, t] of Object.entries(files)) if ((arg === 'drafts') === p.startsWith(`${W}/drafts/`)) { out(p, t); note.push(`written: ${p}`); } }
else if (cmd === 'always-on') { const t = alwaysOn(readFileSync(opt('--framework') ?? `${K}/framework.md`, 'utf8')); if (!fail.length) { process.stdout.write(t); console.error(`sha256 ${sha(t)}`); } }
else if (cmd === 'verify' && opt('--candidate')) textChecks(opt('--candidate'));
else if (cmd === 'verify') verify();
else { console.error('usage: adopt.mjs units | check register|sweep|ops | build --out <dir> | apply drafts|kit | always-on [--framework <f>] | verify [--candidate <dir>]'); process.exit(2); }
for (const n of note) console.log(n);
if (fail.length) { console.log(`${fail.length} failures:`); for (const f of fail) console.log(` - ${f}`); process.exit(1); }
console.log('ok');
