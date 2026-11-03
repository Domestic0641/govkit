// Automated Evidence 2: every `##` item of the pre-assembly drafts occurs once, verbatim
// (after SR §9's pointer rewrite), in framework.md; and Status before/after per adopted item.
// Usage: node ae2.mjs <scratch-dir> <framework.md>
import {readFileSync} from 'node:fs';
const [scratch, fwPath] = process.argv.slice(2);
function split(text) {
  const secs = [{name: null, items: []}]; let sec = secs[0], item = null;
  for (const l of text.split('\n')) {
    const h1 = l.match(/^# (.+)$/), h2 = l.match(/^## ([^\s·]+)/);
    if (h1) { sec = {name: h1[1].trim(), items: []}; secs.push(sec); item = null; continue; }
    if (h2) { item = {id: h2[1], lines: [l]}; sec.items.push(item); continue; }
    if (item) item.lines.push(l);
  }
  for (const s of secs) for (const i of s.items) i.text = i.lines.join('\n').replace(/\n+$/, '');
  return secs;
}
const status = t => (t.match(/^\*\*Status:\*\*\n(\S+)/m) ?? [])[1] ?? '-';
const re = /(?<![\w/.-])drafts\/(planning|frame|change|rules)(\.mapping)?\.md/g;
const fwText = readFileSync(fwPath, 'utf8'), fw = split(fwText);
const before = split(readFileSync(`${scratch}/framework.before.md`, 'utf8'));
const out = [], changed = []; let bad = 0, n = 0;
for (const f of ['planning', 'frame', 'change', 'rules']) {
  for (const s of split(readFileSync(`${scratch}/drafts/${f}.md`, 'utf8')).slice(1)) for (const i of s.items) {
    n++;
    const t = i.text.replace(re, 'history/adopted-drafts/$1$2.md');
    const occ = fwText.split(t).length - 1;
    const home = fw.find(x => x.items.some(y => y.text === t));
    const ok = occ === 1 && home;
    if (!ok) bad++;
    out.push(`${ok ? 'ok ' : 'BAD'} ${f}.md ${s.name}/${i.id} -> ${home ? `${home.name}/${i.id}` : 'NOT FOUND'} (occurrences ${occ})`);
    if (home) {
      const b = before.find(x => x.name === home.name)?.items.find(y => y.id === i.id);
      const bs = b ? status(b.text) : '(new)', as = status(t);
      if (b && bs !== as) changed.push(`${home.name}/${i.id}: ${bs} -> ${as}`);
    }
  }
}
console.log(out.join('\n'));
console.log(`\n${n} draft items; ${n - bad} found once; ${bad} not.`);
console.log(`\nStatus changed (existing framework.md items; before -> after): ${changed.length}`);
console.log(changed.join('\n'));
process.exit(bad ? 1 : 0);
