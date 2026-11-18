// Planning evidence for change weight-design-catalogue (design, "Planning measurements"). Read-only.
// Usage, from the repository root: node openspec/changes/weight-design-catalogue/evidence/planning-card-sizes.mjs openspec-kit2
// Prints, for framework.md as it is: each card's rendered bytes and their split; the bytes every card repeats; and a
// rough total for the reference small change under three deliveries (as rendered today; the seventeen universal items in
// the static file with the cited rules in full on every card; the same with each cited rule in full once per session).
// It models design D2 and D3 only, not D4 to D6.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const K = resolve(process.argv[2] ?? 'openspec-kit2');
const {parse, rulesOf} = await import(K + '/bin/lib/framework.mjs');
const {renderCard} = await import(K + '/bin/lib/render.mjs');
const doc = parse(readFileSync(K + '/framework.md', 'utf8'));
const B = s => Buffer.byteLength(String(s ?? ''));
const applies = r => String(r.fields.Applies).trim();
const statement = id => B((doc.rules.find(r => r.id === id) ?? doc.topics.find(t => t.id === id)).fields.Statement);
const topics = doc.topics.filter(t => !['how-to-work', 'how-to-read-a-step'].includes(t.id)).map(t => t.id);
const always = doc.rules.filter(r => applies(r) === 'always').map(r => r.id);
const sum = ids => ids.reduce((a, id) => a + statement(id), 0);
console.log(`preamble topics shown on every card: ${topics.length}, ${sum(topics)} bytes`);
console.log(`rules with Applies always: ${always.length}, ${sum(always)} bytes`);
console.log(['always', 'pasted', 'linked'].map(k => `${k}=${doc.rules.filter(r => applies(r) === k).length}`).join(' '), `of ${doc.rules.length} rules; facts ${doc.facts.length}; commands ${doc.commands.length}`);
console.log('\ncard | bytes | rules in full | cited pasted (n) | cited linked (n) | everything else');
const card = {};
for (const a of doc.actions) {
  const c = renderCard(doc, a.id, K + '/templates'), full = B(c.split('\n# Rules in full\n')[1] ?? '');
  const cited = rulesOf(a).map(id => doc.rules.find(r => r.id === id)).filter(Boolean);
  const p = cited.filter(r => applies(r) === 'pasted'), l = cited.filter(r => applies(r) === 'linked');
  card[a.id] = {bytes: B(c), rest: B(c) - full, cited: cited.map(r => r.id).filter(id => !always.includes(id))};
  console.log(`${a.id} | ${B(c)} | ${full} | ${sum(p.map(r => r.id))} (${p.length}) | ${sum(l.map(r => r.id))} (${l.length}) | ${B(c) - full}`);
}
// The reference small change (design D7): no research, no sequence, no isolated reviewer, one execution unit, no correction.
const sessions = {planner: ['idea.intent', 'change.propose', 'change.write', 'review.planning', 'review.delivery', 'change.complete'], executor: ['change.execute'], worker: ['execute.worker']};
let today = 0, perCard = 0, once = 0, stat = 0;
for (const cards of Object.values(sessions)) {
  const seen = new Set(); stat += sum(always) + sum(topics);
  for (const id of cards) {
    const x = card[id];
    today += x.bytes; perCard += x.rest + sum(x.cited);
    once += x.rest + sum(x.cited.filter(r => !seen.has(r))); x.cited.forEach(r => seen.add(r));
  }
}
console.log(`\nreference small change, 8 cards in 3 sessions:`);
console.log(`  as rendered today: ${today}`);
console.log(`  universal items in the static file, cited rules in full on every card: ${perCard + stat} (static ${stat})`);
console.log(`  universal items in the static file, each cited rule in full once per session: ${once + stat} (static ${stat})`);
