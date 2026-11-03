// Adopts the planning, frame, change and rules drafts into openspec-kit2/framework.md (design D2).
// Splices each draft's `##` items verbatim; never parses and re-serializes, since serialize(parse())
// reorders review fields and drops Records conditions. Usage, from the repository root:
//   node openspec/changes/adopt-planning-frame-change-drafts/tools/assemble.mjs [--check]
// --check writes nothing and prints the report. Exits 1 on any item it cannot place.
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const repo = process.cwd(), check = process.argv.includes('--check');
const W = join(repo, 'roadmaps/action-framework-conversion/workspace/drafts');
const FW = join(repo, 'openspec-kit2/framework.md');
const PREAMBLE_INTRO = 'The preamble topics below are stated once for every action and never per action. Each carries Status, Summary, Statement and Kit source.';

// Split a file into level-1 sections, each with its intro lines and its `##` items in order.
function split(text) {
  const secs = [{name: null, intro: [], items: []}];
  let sec = secs[0], item = null;
  for (const l of text.split('\n')) {
    const h1 = l.match(/^# (.+)$/), h2 = l.match(/^## ([^\s·]+)/);
    if (h1) { sec = {name: h1[1].trim(), intro: [], items: []}; secs.push(sec); item = null; continue; }
    if (h2) { item = {id: h2[1], lines: [l]}; sec.items.push(item); continue; }
    (item ? item.lines : sec.intro).push(l);
  }
  for (const s of secs) for (const i of s.items) i.text = i.lines.join('\n').replace(/\n+$/, '');
  return secs;
}

const fw = split(readFileSync(FW, 'utf8'));
const dr = Object.fromEntries(['planning', 'frame', 'change', 'rules'].map(f => [f, split(readFileSync(join(W, f + '.md'), 'utf8'))]));
const items = (file, name) => dr[file].find(s => s.name === name)?.items ?? [];
const sec = name => fw.find(s => s.name === name) ?? fail(`framework.md has no "# ${name}" section`);
const report = [], errors = [];
function fail(msg) { errors.push(msg); return {name: '', intro: [], items: []}; }

// Actions: each draft action replaces framework.md's action of the same id, in place.
const draftActions = [...items('planning', 'Actions'), ...items('change', 'Actions')];
const actions = sec('Actions');
actions.items = actions.items.map(a => { const d = draftActions.find(x => x.id === a.id); if (d) report.push(`action replaced: ${a.id}`); return d ?? a; });
for (const d of draftActions) if (!actions.items.some(a => a.id === d.id)) errors.push(`action not in framework.md: ${d.id}`);

// Rules: the routing.* rules first, unchanged; then drafts/rules.md in its order, with
// framework.md's work.delegation kept after owner.clear-communication.
const rules = sec('Rules'), drRules = items('rules', 'Rules');
const kept = rules.items.filter(r => !drRules.some(d => d.id === r.id));
report.push(`rules kept from framework.md: ${kept.map(r => r.id).join(', ')}`);
const ruleOut = kept.filter(r => r.id.startsWith('routing.'));
for (const d of drRules) { ruleOut.push(d); if (d.id === 'owner.clear-communication') ruleOut.push(...kept.filter(r => r.id === 'work.delegation')); }
for (const k of kept) if (!ruleOut.includes(k)) errors.push(`rule not placed: ${k.id}`);
for (const d of drRules) report.push(`rule ${rules.items.some(r => r.id === d.id) ? 'replaced' : 'added'}: ${d.id}`);
rules.items = ruleOut;

// Information, Facts, Profiles: replace in place; add new items after, in planning, frame, change order.
for (const name of ['Information', 'Facts', 'Profiles']) {
  const s = sec(name), ds = ['planning', 'frame', 'change'].flatMap(f => items(f, name));
  s.items = s.items.map(x => { const d = ds.find(y => y.id === x.id); if (d) report.push(`${name} replaced: ${x.id}`); return d ?? x; });
  for (const d of ds) if (!s.items.some(x => x.id === d.id)) { s.items.push(d); report.push(`${name} added: ${d.id}`); }
}

// Commands: framework.md's section is empty; every draft command, sorted by id.
const commands = sec('Commands');
if (commands.items.length) errors.push(`framework.md's Commands section is not empty: ${commands.items.map(c => c.id).join(', ')}`);
commands.items = ['planning', 'frame', 'change'].flatMap(f => items(f, 'Commands')).sort((a, b) => a.id.localeCompare(b.id));
report.push(`commands: ${commands.items.map(c => c.id).join(', ')}`);

// Preamble topics: frame's, then change's open-items, after framework.md's opening text.
const head = sec('Action framework');
if (head.items.length) errors.push(`framework.md's preamble already has items: ${head.items.map(i => i.id).join(', ')}`);
head.items = [...items('frame', 'Preamble'), ...items('change', 'Preamble')];
head.intro = [...head.intro.join('\n').replace(/\n+$/, '').split('\n'), '', PREAMBLE_INTRO, ''];
report.push(`preamble topics: ${head.items.map(t => t.id).join(', ')}`);

// Every draft item must be placed exactly once.
const placed = fw.slice(1).flatMap(s => s.items.map(i => `${s.name}/${i.id}`));
const dupes = placed.filter((x, i) => placed.indexOf(x) !== i);
if (dupes.length) errors.push(`duplicate items: ${dupes.join(', ')}`);
for (const [f, secs] of Object.entries(dr)) for (const s of secs) for (const i of s.items)
  if (!fw.some(x => x.items.includes(i))) errors.push(`draft item not placed: ${f}.md ${s.name}/${i.id}`);

// The adopted text's pointers to the retired draft files follow them to history (design D3).
let text = fw.slice(1).map(s => [`# ${s.name}`, ...s.intro, ...s.items.map(i => i.text + '\n')].join('\n')).join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
const re = /(?<![\w/.-])drafts\/(planning|frame|change|rules)(\.mapping)?\.md/g;
report.push(`draft-file pointers rewritten: ${(text.match(re) ?? []).length}`);
text = text.replace(re, 'history/adopted-drafts/$1$2.md');

console.log(report.join('\n'));
if (errors.length) { console.error(errors.map(e => `ERROR: ${e}`).join('\n')); process.exit(1); }
if (!check) writeFileSync(FW, text);
console.log(check ? 'check only: nothing written' : `written: ${FW}`);
