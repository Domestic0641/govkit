// Known answers for the table check: a small kit in a scratch folder whose tables pass, then one planted defect for each of the
// eleven checks of check.mjs. Each defect must be reported by a message that names its row or element.
// Usage: node .openspec-kit/trace/lib/known-answers.mjs [-v]      exit 1 when a case does not give its known answer
// Writes only under the system's temporary folder, and removes what it wrote. cases() is also run by bin/check-framework.mjs.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {run} from './check.mjs';

const item = (id, title, fields) => `## ${id} · ${title}\n\n${Object.entries(fields).map(([k, v]) => `**${k}:**\n${v}\n`).join('\n')}\n`;
const rule = (id, applies, statement) => item(id, id, {Status: 'draft', Applies: applies, Summary: 'A rule of the scratch kit.', Statement: statement, 'Kit source': 'scratch'});
const action = ({ctx = 'same', steps, records = '- `demo-record` › note — `decide`', routes}) => `## demo.act · A demo action\n\n**Workflow:**\nPlanning\n\n**Purpose:**\nDo the demo work. Then stop.\n\n**Context:**\n${ctx}\n\n**Profile:**\nplanner\n\n**Procedure:**\n${steps}\n\n**Records:**\n${records}\n\n**Routes:**\n${routes}\n\n**Notes:**\nNone.\n\n`;
const ROUTES = '- **done** → end\n  - Kind: end\n  - Decided by:\n    - `decide` → yes';
const framework = ({topic, act, rules, fact}) => `# Action framework\n\n## demo-topic · A demo topic\n\n**Status:**\ndraft\n\n**Summary:**\nA topic.\n\n**Statement:**\n${topic}\n\n**Kit source:**\nscratch\n\n# Actions\n\n${act}# Rules\n\n${rules}# Information\n\n# Facts\n\n${item('demo.fact', 'A demo fact', {Status: 'draft', Definition: fact, 'Observed by': 'demo-helper', Use: 'always', 'Kit source': 'scratch'})}# Commands\n\n${item('demo-helper', 'Demo helper', {Kind: 'helper', Status: 'draft', Definition: 'Reads the demo value.', Effects: 'None.'})}${item('demo-unbuilt', 'Demo unbuilt', {Kind: 'helper', Status: 'draft', Definition: '**Not built yet.** Would check the demo.', Effects: 'None.'})}# Profiles\n\n`;

const BASE = framework({
  topic: 'Every session reads the demo topic. Keep the demo small.',
  act: action({steps: '1. observe `look` · Read the demo value. Read it before you ask. Check that the value is whole.\n   - Ref: rules `demo.rule`; facts `demo.fact`\n2. judge `decide` · Is the demo done? Stop for the owner.\n   - Options: yes; no\n   - Stop: the owner confirms\n   - Produces: `demo-record` › note', routes: ROUTES}),
  rules: rule('demo.rule', 'pasted', '**The boundary.** Never change the demo without a yes. Say what changed.\n\n**The rare case.** When the demo breaks, report it. Keep the broken state. Count the demo twice.'),
  fact: 'The demo value. The helper reads it from the demo file.'});
const NOW = framework({
  topic: 'Every session reads the demo topic. Keep the demo small.',
  act: action({steps: '1. observe `look` · Read the demo value (`demo.fact`).\n   - **Whole.** Check that the value is whole.\n   - Ref: rules `demo.rule`; facts `demo.fact`\n2. judge `decide` · Is the demo done? Stop for the owner.\n   - Options: yes; no\n   - Stop: the owner confirms\n   - Produces: `demo-record` › note', routes: ROUTES}),
  rules: rule('demo.rule', 'pasted', '**The boundary.** Never change the demo without a yes. Say what changed.\n\n**The rare case.** When the demo breaks, print `./osgk rule demo.rare` before you repair it.') + rule('demo.rare', 'fetched', '**The rare case.** When the demo breaks, report it. Keep the broken state.'),
  fact: 'The demo value.'});
const HEAD = '| Sentences | Placement | What holds it now, and why | Trace |\n|---|---|---|---|\n';
const TABLES = {
  'actions.md': `# Actions\n\n## demo.act\n\nRewritten.\n\n${HEAD}| purpose 1–2 | card · kept | | |\n| look 1 | card · shortened | "Read the demo value (\`demo.fact\`)": the step names the fact. Mark: demo-unbuilt (C4): the command would read it. | owner 2026-11-20 |\n| look 2 | removed · repeats | \`demo-topic\` says it. | owner 2026-11-20 |\n| look 3 | card · kept | | |\n| decide 1–2 | card · kept | | |\n\n| New text | Why | Source |\n|---|---|---|\n| \`look\`: "(\`demo.fact\`)" | The step names the fact | owner 2026-11-20 |\n`,
  'rules.md': `# Rules\n\n## demo.rule\n\nSplit.\n\n${HEAD}| 1.1–1.2 | rule · kept | | |\n| 2.1–2.2 | rule (demo.rare) · kept | Moved whole. | |\n| 2.3 | removed · unprompted | A capable model counts once. | owner 2026-11-20 |\n\n| New text | Why | Source |\n|---|---|---|\n| "When the demo breaks, print \`./osgk rule demo.rare\` before you repair it." | The line that names the fetched rule | owner 2026-11-20 |\n\n## demo.rare\n\nNew rule, \`fetched\`. It holds sentences 2.1–2.2 of \`demo.rule\`.\n`,
  'always-on.md': `# Always-on\n\n## demo-topic\n\nUnchanged.\n\n${HEAD}| 1.1–1.2 | rule · kept | | |\n`,
  'facts.md': `# Facts\n\n## demo.fact\n\nShortened.\n\n${HEAD}| 1.1 | fact · kept | | |\n| 1.2 | code | Helper \`demo-helper\` reads the file. | owner 2026-11-20 |\n`};

// One planted defect for each check: [check, what is planted, edit(files), the words the report must hold].
const sub = (file, a, b) => f => { if (!f[file].includes(a)) throw new Error(`known-answers: "${a}" is not in ${file}`); f[file] = f[file].replace(a, b); };
export const CASES = [
  [1, 'a sentence with no row', sub('trace/table/actions.md', '| look 3 | card · kept | | |\n', ''), 'demo.act: sentence look 3 has no row'],
  [2, 'a kept sentence whose words changed', sub('framework.md', 'Never change the demo without a yes. Say what changed.\n\n**The rare case.** When the demo breaks, print', 'Never change the demo without a clear yes. Say what changed.\n\n**The rare case.** When the demo breaks, print'), 'demo.rule 1.1–1.2: sentence 1.1 is not word for word'],
  [3, 'a removal with no Trace', sub('trace/table/actions.md', '`demo-topic` says it. | owner 2026-11-20 |', '`demo-topic` says it. | |'), 'demo.act look 2: "removed · repeats" needs a Trace'],
  [4, 'a repeat whose carrier reaches no card', sub('trace/table/actions.md', '`demo-topic` says it.', '`demo.rare` says it.'), 'demo.act look 2: removed as a repeat, but nothing it names reaches the card demo.act'],
  [5, 'a code row on a command that is not built', sub('trace/table/facts.md', 'Helper `demo-helper` reads', 'Helper `demo-unbuilt` reads'), 'demo.fact 1.2: a code row names no built command'],
  [6, 'a new sentence that is not listed', sub('framework.md', 'Say what changed.\n\n**The rare case.** When the demo breaks, print', 'Say what changed. Always tell the auditor.\n\n**The rare case.** When the demo breaks, print'), 'demo.rule: sentence 1.3 of the text now is no kept sentence'],
  [7, 'a stop that is gone and not listed', sub('framework.md', '   - Stop: the owner confirms\n', ''), 'demo.act: `decide`, Stop changed is not listed under "Structural changes"'],
  [8, 'a fetched rule that a step lists in Ref', sub('framework.md', '   - **Whole.** Check that the value is whole.\n   - Ref: rules `demo.rule`;', '   - **Whole.** Check that the value is whole.\n   - Ref: rules `demo.rule`, `demo.rare`;'), 'demo.rare: fetched, and the Ref of demo.act `look` lists it'],
  [9, 'a Definition over 300 bytes', sub('framework.md', '**Definition:**\nThe demo value.\n', `**Definition:**\nThe demo value.${' It is long.'.repeat(30)}\n`), 'demo.fact: the Definition is'],
  [10, 'a mark that names no item', sub('trace/table/actions.md', 'Mark: demo-unbuilt (C4):', 'Mark: demo-unbuilt (C9):'), 'demo.act look 1: the mark names the item "C9"'],
  [11, 'a reference copy with one byte changed', sub('reference/framework-before-m3.md', 'Keep the demo small.', 'Keep the demo small. '), 'reference/framework-before-m3.md: its sha256 is']];

const build = () => { const f = {'reference/framework-before-m3.md': BASE, 'framework.md': NOW};
  for (const [n, t] of Object.entries(TABLES)) f[`trace/table/${n}`] = t;
  f['trace/README.md'] = `# Scratch\n\n| Copy | sha256 |\n|---|---|\n| \`reference/framework-before-m3.md\` | \`${createHash('sha256').update(BASE).digest('hex')}\` |\n`; return f; };
const write = (dir, f) => { for (const [p, t] of Object.entries(f)) { mkdirSync(dirname(join(dir, p)), {recursive: true}); writeFileSync(join(dir, p), t); } };

// [{name, ok, detail}] : the clean copy, then each planted defect.
export const cases = () => { const out = [], root = mkdtempSync(join(tmpdir(), 'osgk-trace-known-'));
  try { const clean = join(root, 'clean'); write(clean, build()); const r = run({kit: clean});
    out.push({name: 'the scratch tables without a defect', ok: r.problems.length === 0, detail: `${r.problems.length} problems${r.problems.length ? ': ' + r.problems.join(' | ') : ''}`});
    for (const [n, what, edit, want] of CASES) { const dir = join(root, `case-${n}`), f = build(); edit(f); write(dir, f);
      const p = run({kit: dir}).problems, hit = p.find(x => x.includes(want));
      out.push({name: `check ${n}: ${what}`, ok: !!hit, detail: hit ? `PROBLEM ${hit}` : `not reported; wanted "${want}"; got ${p.length} problems${p.length ? ': ' + p.join(' | ') : ''}`}); } }
  finally { rmSync(root, {recursive: true, force: true}); }
  return out; };

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const r = cases();
  for (const c of r) console.log(`${c.ok ? 'ok  ' : 'FAIL'} ${c.name}\n       ${c.detail}`);
  const failed = r.filter(c => !c.ok).length; console.log(`${r.length - failed} of ${r.length} known answers hold`); process.exit(failed ? 1 : 0); }
