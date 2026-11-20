// Lists where a rule and a step may say the same thing, for the item that slims the steps (roadmap item M2).
// It compares every sentence of each reduced Statement with every sentence of each step's text, by the words they share.
// The pairs are candidates found by a word count. Nobody has judged them, and this change edits no step.
// usage: node overlap.mjs <openspec-kit2 dir at the base> [--min 0.6]
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {sections, reducedOf} from './sections.mjs';
const args = process.argv.slice(2), kit = args[0], min = Number(args[args.indexOf('--min') + 1]) || 0.6;
if (!kit) { console.error('usage: node overlap.mjs <openspec-kit2 dir> [--min 0.6]'); process.exit(2); }
const here = dirname(fileURLToPath(import.meta.url));
const {load, rulesOf} = await import(pathToFileURL(join(kit, 'bin/lib/framework.mjs')).href);
const d = load(kit), reduced = sections(join(here, '../reduced'));
const STOP = new Set('the a an and or of to in on for with by is are be it its that this as at from not no never only any every each when which who what one may must can has have their they them than then so if but also own into out up before after does do you your'.split(' '));
const words = s => new Set(s.toLowerCase().replace(/`/g, '').split(/[^a-z0-9.-]+/).map(w => w.replace(/[.-]+$/, '').replace(/(ing|ed|es|s)$/, '')).filter(w => w.length > 2 && !STOP.has(w)));
const sents = t => String(t).replace(/\*\*/g, '').split(/(?<=[.;:])\s+|\n+/).map(s => s.trim()).filter(s => s.length > 40 && !s.startsWith('|'));
const cut = (s, n = 150) => s.length > n ? s.slice(0, n - 1) + '…' : s;
const steps = d.actions.flatMap(a => a.steps.map((s, i) => ({action: a.id, n: i + 1, label: s.label, sents: sents(s.text).map(t => ({t, w: words(t)}))})));
const out = [], perRule = [];
for (const r of d.rules) { if (!reduced.has(r.id)) continue;
  const citing = d.actions.filter(a => rulesOf(a).includes(r.id)).map(a => a.id), pairs = [];
  for (const t of sents(reducedOf(reduced.get(r.id)).statement)) { const w = words(t); if (w.size < 6) continue;
    for (const st of steps) for (const s of st.sents) { if (s.w.size < 6) continue;
      const shared = [...w].filter(x => s.w.has(x)).length, score = shared / Math.min(w.size, s.w.size);
      if (shared >= 6 && score >= min) pairs.push({score, rule: t, step: s.t, where: `${st.action}, step ${st.n}`, cited: citing.includes(st.action)}); } }
  pairs.sort((a, b) => b.score - a.score); perRule.push({id: r.id, applies: r.fields.Applies.trim(), citing, pairs}); }
const p = s => out.push(s);
p('## Rules that one action cites\n'); p('A rule on one card is not shared. Each is a candidate to fold into that action\'s steps.\n');
p('| Rule | The one action | Bytes after M1 |'); p('|---|---|---|');
for (const r of perRule.filter(r => r.applies === 'pasted' && r.citing.length === 1)) p(`| \`${r.id}\` | \`${r.citing[0]}\` | ${Buffer.byteLength(reducedOf(reduced.get(r.id)).statement).toLocaleString('en')} |`);
p('\n## Pasted rules that no action cites\n'); p('No card shows these today.\n');
for (const r of perRule.filter(r => r.applies === 'pasted' && !r.citing.length)) p(`- \`${r.id}\``);
p('\n## Sentences that a rule and a step may both say\n');
const withPairs = perRule.filter(r => r.pairs.length);
p(`${withPairs.reduce((n, r) => n + r.pairs.length, 0)} pairs in ${withPairs.length} rules share at least six words and ${Math.round(min * 100)}% of the shorter sentence's words. "Cited" says whether the step's action cites the rule, so that both are on one card.\n`);
for (const r of withPairs) { p(`### ${r.id}\n`); p('| Step | Cited | The rule says | The step says |'); p('|---|---|---|---|');
  for (const x of r.pairs) p(`| \`${x.where}\` | ${x.cited ? 'yes' : 'no'} | ${cut(x.rule).replace(/\|/g, '/')} | ${cut(x.step).replace(/\|/g, '/')} |`); p(''); }
console.log(out.join('\n').trimEnd());
