// Automated Evidence 10 (design D4, "Restructure on owner feedback (R3)",
// conservation check). Run from the repository root:
//   node openspec/changes/draft-complete-workflow/evidence/r3/conservation-check.mjs <old> <new>
// <old> is ca511dbf and <new> is R3's final commit. Exit 0 when the check passes.
import { execFileSync } from 'node:child_process';

const W = 'roadmaps/action-framework-conversion/workspace';
const [oldRef, newRef] = process.argv.slice(2);
const show = (ref, p) => execFileSync('git', ['show', `${ref}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 });

// Step 1: change.complete from its heading to `# Information`. At the new
// commit that span also holds the `# Rules` section with the two rules.
const span = (text) => {
  const lines = text.split('\n');
  const a = lines.findIndex((l) => l.startsWith('## change.complete '));
  const b = lines.findIndex((l, i) => i > a && l === '# Information');
  if (a < 0 || b < 0) throw new Error('span not found');
  return lines.slice(a, b);
};

// Step 2: clauses.
const LABELS = ['Ref', 'Mutates', 'Blocked if', 'Produces', 'Options', 'Stop', 'Ask', 'Kind', 'Command', 'Information', 'Decided by'];
const labelRe = new RegExp(`^(?:${LABELS.join('|')}):\\s*`);
const clauses = (lines) => {
  const out = [];
  for (let l of lines) {
    l = l.trim().replace(/^(?:\d+\.|-)\s+/, '').replace(labelRe, '');
    for (const part of l.split(/; |(?<=[.:]) (?=[A-Z`*(])/)) {
      const c = part.replace(/\s+/g, ' ').trim().replace(/[.;:,]+$/, '');
      if (c) out.push(c);
    }
  }
  return out;
};

// Step 3: multiset differences.
const count = (xs) => xs.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
const minus = (a, b) => {
  const out = [];
  for (const [k, n] of a) for (let i = 0; i < n - (b.get(k) || 0); i++) out.push(k);
  return out;
};

const F = `${W}/drafts/complete.md`;
const oldLines = span(show(oldRef, F)), newLines = span(show(newRef, F));
const oldC = clauses(oldLines), newC = clauses(newLines);
const oldM = count(oldC), newM = count(newC);
const gone = minus(oldM, newM), added = minus(newM, oldM);

// Step 4: compare with restructure.md's two tables (O and N entries).
const table = (text, heading) => {
  const sec = text.split(/^## /m).find((s) => s.startsWith(heading));
  if (!sec) throw new Error(`table not found: ${heading}`);
  const rows = [];
  for (const l of sec.split('\n')) {
    const m = l.match(/^\| ([ON]\d+) \| (.*) \| ([abc]) \| (.*) \|$/);
    if (m) rows.push({ id: m[1], clause: m[2], cls: m[3], counterpart: m[4].trim() });
  }
  return rows;
};
const R = show(newRef, `${W}/conversion/complete/restructure.md`);
const oRows = table(R, 'Old clauses that no longer appear word for word');
const nRows = table(R, 'New clauses');

const cmp = (computed, listed, name) => {
  const c = count(computed), l = count(listed.map((r) => r.clause));
  const missingFromTable = minus(c, l), notComputed = minus(l, c);
  console.log(`${name}: computed ${computed.length}, listed ${listed.length}`);
  for (const x of missingFromTable) console.log(`  computed but not listed: ${x}`);
  for (const x of notComputed) console.log(`  listed but not computed: ${x}`);
  return missingFromTable.length === 0 && notComputed.length === 0;
};

console.log(`old ${oldRef}: ${oldC.length} clauses; new ${newRef}: ${newC.length} clauses`);
console.log(`unchanged (multiset intersection): ${oldC.length - gone.length}`);
const okO = cmp(gone, oRows, 'old clauses gone');
const okN = cmp(added, nRows, 'new clauses');
const badClass = [...oRows, ...nRows].filter((r) => !/^[abc]$/.test(r.cls) || !r.counterpart);
console.log(`entries without class a, b or c or without a counterpart: ${badClass.length}`);
const byClass = (rows) => ['a', 'b', 'c'].map((k) => `${k} ${rows.filter((r) => r.cls === k).length}`).join(', ');
console.log(`classes: old gone ${byClass(oRows)}; new ${byClass(nRows)}`);

// Unchanged steps and the Records: compare their blocks line for line.
const block = (lines, startRe, endRe) => {
  const a = lines.findIndex((l) => startRe.test(l));
  if (a < 0) return null;
  const b = lines.findIndex((l, i) => i > a && endRe.test(l));
  return lines.slice(a, b < 0 ? undefined : b).join('\n');
};
const stepEnd = /^(\d+\. |\*\*)/;
// Step numbers may change (record-completion moves from 4 to 6), so match on
// the label and compare the text after the number.
const strip = (s) => s && s.replace(/^\d+\. /, '');
const checks = [
  ['owner-acceptance', /^\d+\. judge `owner-acceptance`/, stepEnd],
  ['ready-to-archive', /^\d+\. observe `ready-to-archive`/, stepEnd],
  ['record-completion', /^\d+\. act `record-completion`/, stepEnd],
  ['Records', /^\*\*Records:\*\*/, /^\*\*/],
];
let okBlocks = true;
for (const [n, s, e] of checks) {
  const same = strip(block(oldLines, s, e)) === strip(block(newLines, s, e)) && block(oldLines, s, e) !== null;
  if (!same) okBlocks = false;
  console.log(`${n}: ${same ? 'no difference' : 'DIFFERENT'}`);
}

const pass = okO && okN && badClass.length === 0 && okBlocks;
console.log(`Automated Evidence 10: ${pass ? 'pass' : 'FAIL'}`);
process.exit(pass ? 0 : 1);
