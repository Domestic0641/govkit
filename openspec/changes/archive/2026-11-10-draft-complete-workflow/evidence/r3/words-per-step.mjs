// Procedure words per step (design D4: an observation, not a pass condition).
// Run from the repository root: node .../words-per-step.mjs <ref>...
// A step is its numbered line and the lines under it, up to the next step or
// field label; words are whitespace-separated tokens, the step number included.
import { execFileSync } from 'node:child_process';
const F = 'roadmaps/action-framework-conversion/workspace/drafts/complete.md';
for (const ref of process.argv.slice(2)) {
  const lines = execFileSync('git', ['show', `${ref}:${F}`], { encoding: 'utf8' }).split('\n');
  const a = lines.indexOf('**Procedure:**'), b = lines.findIndex((l, i) => i > a && l.startsWith('**') );
  const steps = []; let cur = null;
  for (const l of lines.slice(a + 1, b)) {
    const m = l.match(/^\d+\. \w+ `([^`]+)`/);
    if (m) steps.push(cur = { label: m[1], all: 0, body: 0, blocked: 0 });
    if (!cur || !l.trim()) continue;
    const n = l.trim().split(/\s+/).length;
    cur.all += n;
    if (!m && !/^\s*- /.test(l)) cur.body += n;
    if (/^\s*- Blocked if:/.test(l)) cur.blocked += n;
  }
  const total = steps.reduce((s, x) => s + x.all, 0);
  console.log(`${ref}: ${steps.length} steps, ${total} words, average ${Math.round(total / steps.length)} (${(total / steps.length).toFixed(1)})`);
  for (const s of steps) console.log(`  ${s.label}: ${s.all} (body ${s.body}, Blocked if ${s.blocked || '-'})`);
}
