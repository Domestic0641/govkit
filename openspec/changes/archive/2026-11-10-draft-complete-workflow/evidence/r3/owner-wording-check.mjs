// Automated Evidence 8 rerun after R3 (task 9.3): the owner-approved text is
// present word for word. Run from the repository root:
//   node .../owner-wording-check.mjs <before> <after>
import { execFileSync } from 'node:child_process';
const W = 'roadmaps/action-framework-conversion/workspace';
const show = (ref, p) => execFileSync('git', ['show', `${ref}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const [before, after] = process.argv.slice(2);
const flat = (s) => s.replace(/\s+/g, ' ');
let failures = 0;
const check = (name, needle, hay) => {
  const ok = flat(hay).includes(flat(needle));
  if (!ok) { failures++; console.log(`  MISSING ${name}: ${needle.slice(0, 120)}`); }
  return ok;
};

// 1. Each owner line of K's change.complete card (field labels, Context,
// Profile and Ref lines aside); a step line is compared after its number.
const card = (() => {
  const l = show(after, 'openspec-kit2/framework.md').split('\n');
  const a = l.findIndex((x) => x.startsWith('## change.complete '));
  const b = l.findIndex((x, i) => i > a && x.startsWith('## '));
  return l.slice(a + 1, b);
})();
const ownerLines = [];
let field = '';
for (const raw of card) {
  const m = raw.match(/^\*\*(.+):\*\*$/);
  if (m) { field = m[1]; continue; }
  const t = raw.trim();
  if (!t || ['Context', 'Profile'].includes(field) || /^- Ref:/.test(t)) continue;
  ownerLines.push(t.replace(/^\d+\. /, ''));
}

// 2. The owner's 2026-10-25 sentences (STATUS decision log), with "M5"
// dropped on the owner's approval of 2026-11-10 (for-owner Q4, option a).
const log = flat(show(after, `${W}/STATUS.md`)).replace(/\*\*/g, '');
const a = log.indexOf('Condition: a very easy projection'), b = log.indexOf('needs no agent judgment.', a);
const owner1025 = [log.slice(a, b + 'needs no agent judgment.'.length).replace('(a kit helper, M5)', '(a kit helper)'), 'Without the helper the derivation is not accepted.'];

// 3. Owner answers carried by the drafts: Q6's words in the mapping, and the
// sentences that carry Q8's answer, taken from the draft before R3. The
// action's Notes are agent wording (mapping, "Draft agent wording beside owner
// text"), and R3 revised their step-count sentence (restructure.md O6), so
// they are left out of the selection.
const withoutNotes = (text) => text.replace(/^\*\*Notes:\*\*\n[\s\S]*?(?=^# )/m, '');
const q6 = 'ok - but i identify it as a helper candidate when we get to that roadmap item';
const sentencesWith = (text, re) => flat(text).split(/(?<=\.) (?=[A-Z])/).filter((s) => re.test(s));

for (const ref of [before, after]) {
  const draft = show(ref, `${W}/drafts/complete.md`), mapping = show(ref, `${W}/drafts/complete.mapping.md`);
  const q8 = sentencesWith(withoutNotes(show(before, `${W}/drafts/complete.md`)), /covers everything/);
  const f0 = failures;
  console.log(`== ${ref}`);
  console.log(`K card owner lines: ${ownerLines.filter((x) => check('card', x, draft)).length}/${ownerLines.length}`);
  console.log(`owner 2026-10-25 sentences: ${owner1025.filter((x) => check('2026-10-25', x, draft)).length}/${owner1025.length}`);
  console.log(`Q6 words in mapping: ${check('Q6', q6, mapping) ? 1 : 0}/1`);
  console.log(`Q8 sentences (from ${before}): ${q8.filter((x) => check('Q8', x, draft)).length}/${q8.length}`);
  console.log(failures === f0 ? 'all present' : 'MISSING TEXT');
}
console.log(`Automated Evidence 8: ${failures ? 'FAIL' : 'pass'}`);
process.exit(failures ? 1 : 0);
