// Evidence apparatus for change weight-design-catalogue (design D7). Read-only: it reads K and writes nothing.
// Usage, from the repository root:
//   node openspec/changes/weight-design-catalogue/evidence/project-cards.mjs [K] [--applies id=value,...] [--all-linked-pasted]
//   node openspec/changes/weight-design-catalogue/evidence/project-cards.mjs [K] --sentences [--base <commit>]
// Projection mode models design D2, D3 and D5 on C1's renderer output (K/bin/lib/render.mjs), for each action:
//   today   - the card as C1 renders it now;
//   full    - today's card without the Statements of the seventeen static items, with one line for each `linked` rule, and
//             with each helper's Definition cut to its first paragraph (a built command: the not-built paragraph is gone);
//   repeat  - the full card with one line in place of each `pasted` rule (the session was given it in full earlier, D3);
//   interim - the full card with each helper's whole Definition, as shown while commands are unbuilt (D5). It has no limit.
// It also prints the static rule text (headings and Statements of the seventeen static items) and the reference small
// change's designed and full totals. --applies and --all-linked-pasted change Applies values in memory only (task 1.3).
// Sentence mode (task 4.1, Automated Evidence 5) compares the sentences of the four D4 rules at the base with the working
// tree and with mechanics-mapping.md, and lists every base sentence that is neither unchanged in its rule nor a mapping row
// whose destination text is in F.
import {readFileSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const argv = process.argv.slice(2);
const opt = n => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; };
const K = resolve(argv.find((a, i) => !a.startsWith('--') && !(i && ['--applies', '--base'].includes(argv[i - 1]))) ?? 'openspec-kit2');
const {parse, rulesOf} = await import(K + '/bin/lib/framework.mjs');
const {renderCard} = await import(K + '/bin/lib/render.mjs');
const B = s => Buffer.byteLength(String(s ?? ''));
const HERE = dirname(fileURLToPath(import.meta.url));

if (argv.includes('--sentences')) {
  const base = opt('--base') ?? '816f086976927a051d39bff9a2fae48609f3e969';
  const root = execFileSync('git', ['-C', K, 'rev-parse', '--show-toplevel'], {encoding: 'utf8'}).trim();
  const rel = K.slice(root.length + 1);
  const before = parse(execFileSync('git', ['-C', root, 'show', `${base}:${rel}/framework.md`], {encoding: 'utf8', maxBuffer: 1 << 26}));
  const nowText = readFileSync(K + '/framework.md', 'utf8'), now = parse(nowText);
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  const nowFlat = norm(nowText);
  const sentences = t => norm(t).split(/(?<=[.:;!?])\s+(?=[*`(\[A-Z"“-])|\s+(?=- )/).map(s => s.replace(/^- /, '').trim()).filter(s => s.length > 1);
  const item = (d, id) => d.topics.find(t => t.id === id) ?? d.rules.find(r => r.id === id);
  let mapping = ''; try { mapping = readFileSync(HERE + '/../mechanics-mapping.md', 'utf8'); } catch {}
  // A mapping row: | rule | lead | base sentence | destination | form | destination text |
  const rows = mapping.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).map(l => l.split(/(?<!\\)\|/).slice(1, -1).map(c => norm(c.replace(/\\\|/g, '|'))));
  const strip = s => norm(s).replace(/`/g, '').replace(/\*\*/g, '');
  let missing = 0, total = 0, moved = 0;
  for (const id of ['follow-ups', 'open-items', 'sessions.launches', 'sessions.cleanup']) {
    const was = sentences(item(before, id).fields.Statement), is = strip(item(now, id).fields.Statement);
    for (const s of was) { total++;
      if (is.includes(strip(s))) continue;
      const row = rows.find(r => r[0].replace(/`/g, '') === id && strip(r[2]) === strip(s));
      if (row && row[5] && strip(nowFlat).includes(strip(row[5]))) { moved++; continue; }
      missing++; console.log(`MISSING ${id}: ${s}${row ? '  [mapping row found; destination text not in F]' : ''}`); }
  }
  console.log(`sentences at the base: ${total}; moved by a mapping row: ${moved}; neither kept nor mapped: ${missing}`);
  process.exit(missing ? 1 : 0);
}

const doc = parse(readFileSync(K + '/framework.md', 'utf8'));
const over = Object.fromEntries((opt('--applies') ?? '').split(',').filter(Boolean).map(x => x.split('=').map(s => s.trim())));
if (argv.includes('--all-linked-pasted')) for (const r of doc.rules) if (String(r.fields.Applies).trim() === 'linked') over[r.id] ??= 'pasted';
for (const [id, v] of Object.entries(over)) { const r = doc.rules.find(x => x.id === id); if (!r) throw new Error(`--applies: no rule ${id}`); r.fields.Applies = v; }
const applies = id => String(doc.rules.find(r => r.id === id)?.fields.Applies ?? '').trim();
const HIDDEN = ['how-to-work', 'how-to-read-a-step'];
const topics = doc.topics.filter(t => !HIDDEN.includes(t.id)).map(t => t.id);
const always = doc.rules.filter(r => applies(r.id) === 'always').map(r => r.id);
const STATIC = new Set([...topics, ...always]);
const section = id => { const t = doc.topics.find(x => x.id === id), r = doc.rules.find(x => x.id === id), x = t ?? r; return `## Rule \`${id}\` · ${x.title}\n\n${x.fields.Statement}\n\n`; };
const staticText = [...STATIC].map(section).join('');
const intent = r => r.fields.Intent || String(r.fields.Statement).trim().split(/(?<=\.)\s/)[0];
const deliverer = id => doc.commands.find(c => /\*\*Delivers\.\*\*/.test(c.fields.Definition) && c.fields.Definition.includes('`' + id + '`'))?.id;
const oneLine = id => { const r = doc.rules.find(x => x.id === id); return `- **${r.title}** (\`${id}\`): ${intent(r)}${applies(id) === 'linked' ? ` Delivered by command \`${deliverer(id) ?? '?'}\`.` : ''}\n`; };
const notBuilt = /^\*\*Not built yet\.\*\*/;
const paras = d => String(d).split(/\n\s*\n/);
const firstPara = d => { const p = paras(d); return (notBuilt.test(p[0]) && p.length > 1 ? p[1] : p[0]).trim(); };
const ONCE_HEAD = '## Rules given in full earlier in this session\n\nThis session was given these rules in full earlier. If you no longer have a rule\'s full text, for example after the conversation was compacted, print it with `rule` before the step that cites it.\n\n';

// Split today's card at "# Rules in full" into the rest and rule sections, then rebuild.
function project(id) {
  const today = renderCard(doc, id, K + '/templates');
  const [head, tail = ''] = today.split('\n# Rules in full\n');
  const ids = [...tail.matchAll(/^## Rule `([^`]+)`/gm)].map(m => m[1]);
  const cutHelpers = (text, whole) => { if (whole) return text; let t = text;
    for (const c of doc.commands) { const d = c.fields.Definition; if (d && t.includes(d)) t = t.split(d).join(firstPara(d)); } return t; };
  const build = ({whole, given}) => {
    let out = cutHelpers(head, whole) + '\n# Rules in full\n\n', lines = '';
    for (const r of ids) { if (STATIC.has(r)) continue;
      if (applies(r) === 'linked' || (given && given.has(r))) lines += oneLine(r); else out += section(r); }
    if (lines) out += (given ? ONCE_HEAD : '## Rules delivered by a command\n\n') + lines;
    return out; };
  const nonStatic = ids.filter(r => !STATIC.has(r));
  return {today: B(today), ids: nonStatic, rest: B(head),
    full: B(build({whole: false})), interim: B(build({whole: true})),
    repeat: B(build({whole: false, given: new Set(nonStatic.filter(r => applies(r) === 'pasted'))})),
    withGiven: given => B(build({whole: false, given})), restRulesToday: B(tail)};
}

console.log(`K: ${K}`);
console.log(`Applies overrides: ${Object.keys(over).length ? Object.entries(over).map(([k, v]) => `${k}=${v}`).join(', ') : 'none'}`);
console.log(['always', 'pasted', 'linked'].map(k => `${k}=${doc.rules.filter(r => applies(r.id) === k).length}`).join(' '), `other=${doc.rules.filter(r => !['always', 'pasted', 'linked'].includes(applies(r.id))).length} of ${doc.rules.length} rules; facts ${doc.facts.length}; commands ${doc.commands.length}`);
const tb = topics.reduce((a, id) => a + B(doc.topics.find(t => t.id === id).fields.Statement), 0), ab = always.reduce((a, id) => a + B(doc.rules.find(r => r.id === id).fields.Statement), 0);
console.log(`static items: ${topics.length} topics (${tb} bytes of Statement) + ${always.length} always-on rules (${ab} bytes of Statement)`);
console.log(`static rule text (headings and Statements): ${B(staticText)} bytes`);
console.log('\ncard | today | rules in full today | full | repeat | interim | rules shown (non-static)');
const P = {};
for (const a of doc.actions) { const p = P[a.id] = project(a.id);
  console.log(`${a.id} | ${p.today} | ${p.restRulesToday} | ${p.full} | ${p.repeat} | ${p.interim} | ${p.ids.length}`); }
const sessions = {planner: ['idea.intent', 'change.propose', 'change.write', 'review.planning', 'review.delivery', 'change.complete'], executor: ['change.execute'], worker: ['execute.worker']};
let today = 0, designed = 0, full = 0, interim = 0;
for (const cards of Object.values(sessions)) {
  const seen = new Set(); designed += B(staticText); full += B(staticText); interim += B(staticText);
  for (const id of cards) { const p = P[id];
    today += p.today; full += p.full; interim += p.interim;
    designed += p.withGiven(new Set(seen)); p.ids.filter(r => applies(r) === 'pasted').forEach(r => seen.add(r)); }
}
console.log('\nreference small change, 8 cards in 3 sessions (static text counted once per session):');
console.log(`  as rendered today: ${today}`);
console.log(`  designed (each pasted rule in full once per session): ${designed}  (${(100 * (1 - designed / today)).toFixed(1)}% below today)`);
console.log(`  full (every card in full): ${full}  (${(100 * (1 - full / today)).toFixed(1)}% below today)`);
console.log(`  interim full (whole Definitions while commands are unbuilt): ${interim}`);
console.log(`  threshold (a quarter below today's 1247017): ${Math.floor(1247017 * 0.75)}; designed ${designed <= 1247017 * 0.75 ? 'meets' : 'MISSES'} it`);
