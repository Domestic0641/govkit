// Sitting 2 classifier: set destinations on the review: rows, append the reason, split R439.
import { readFileSync, writeFileSync } from 'node:fs';
const [, , root] = process.argv;
const W = `${root}/conversion`;
const RL = 'routing-layer:owner-messages', SL = 'command:session-launch', IC = 'command:integration-check';
const side = 'a session outside any route, started on an owner request for another target (as R9b, R274); `session-launch` runs only from a route command into the change worktree (drafts/frame.md); R238c stays superseded:M2, since the workflows are not carried; held for A6, which places planning sessions under M10 (ideas branch)';
const frame = {
  R2311b: [SL, RL, side],
  R2311h: [SL, RL, 'as R2311b; its approval is the owner\'s request or offer yes'],
  R2313: [SL, SL, 'confirmed; the command launches once per route and never repeats a returned launch, which is not a retry under recovery.bounded'],
  R2314: [SL, RL, 'as R2311b'],
  R2316: [SL, RL, 'as R2311h'],
  R2317: [SL, RL, 'as R2311b; a session in another governed project is also outside any route'],
  R2319: [SL, RL, 'as R2317'],
  R2320: [SL, RL, 'as R2311b; the side launch\'s packet is held with it'],
  R2326: ['left-to:kit-mechanics', IC, 'new command, declared in catalogue-additions.md; change.execute runs it and change.complete gates on it (change ledger R431, R435, R439a, R447), as R2327 for the rehearsal'],
  R2344: [SL, SL, 'as R621; the Roadmap Develop and Improvement Capture sentence is routing-layer:owner-messages with R2311b; Complete\'s same-session Roadmap Develop continuation is superseded:M2'],
  R2352: [SL, SL, 'as R2236; the Roadmap Develop and Improvement Capture part is routing-layer:owner-messages with R2311b'],
  R2359: [SL, RL, 'as R2311b; the default-workspace placement is for A6 to reconcile with M10'],
  R2360: [SL, RL, 'as R2311b'],
  R2362: [SL, RL, 'as R2311h'],
};
const CB = 'action:change.complete/route:blocked', CA = 'action:change.complete/route:archived';
const change = {
  R431: ['left-to:kit-mechanics', IC, 'the result record the command returns, which Execute and Complete record (frame R2326)'],
  R435: ['left-to:kit-mechanics', IC, 'the command\'s pass and fail statuses'],
  R436: ['action:change.complete/step:*', CA, 'the archive happens only after a passing check, as the spec sync must finish before the change moves (frame R1672); held for A1c'],
  R437: ['action:change.complete/step:*', 'command:openspec-archive-rehearsal', 'the rehearsal\'s --run-integration-check, run by the archived route command (frame R2327); held for A1c'],
  R438: ['action:change.complete/step:*', CA, 'integration follows the rerun on the integrated tree; held for A1c'],
  R439: ['action:change.execute/step:verify-units', 'out-of-scope:split', 'split into R439a, R439b, R439c, one per workflow'],
  R440: [CB, CB, 'confirmed; a failing check is a blocked cause (an observation, not a finding), so no archive or integration happens and the blocker entry records the result; held for A1c'],
  R441: [CB, CB, 'confirmed; the change stays active and the result is recorded; restoring a prepared roadmap file is superseded:M4, since completion writes nothing to the sequence entry; held for A1c'],
  R442: ['action:change.complete/route:not-accepted', CB, 'not accepted is the owner\'s answer at acceptance, and this is a blocked cause: review.dispose routes a change-side defect to change.execute, and the whole-action re-entry reruns the rehearsal and the gate; whether a T-only invalid declaration is a blocked cause or an owner stop waits on A3\'s blocked-route conflict (HANDOFF.md §c item 18); held for A1c'],
  R443: [CB, 'out-of-scope:pointer', 'a pointer; the recovery rule\'s substance is R446'],
  R444: ['action:change.complete/step:*', CA, 'as R438; only a tree whose runs passed, or whose failure carries an exact waiver (R445), integrates; held for A1c'],
  R445: ['rule:owner.authority', 'rule:owner.authority', 'confirmed; the rule\'s exact override, recorded waived, never passed; one waiver covers one result on one tree'],
  R446: [CB, CB, 'confirmed; recovery after the check fails on an archived, unintegrated change; whether this case remains depends on where A1c places the archive relative to the rerun; held for A1c'],
  R447: ['action:change.complete/step:record-completion', IC, 'none declared is the command\'s status (R435), recorded where Execute (R439a) and Complete (R444) record a run'],
};
const pieces = [
  ['R439a', '**Which workflow runs it.** Change Execute runs it on its staged delivery before its checkpoint and records the result in `evidence.md`; the recorded tree is the staged delivery before that record is added.', 'action:change.execute/route:tasks-done', 'Execute runs the check on the staged delivery before the route\'s commit and records the result in its evidence entries; held for A1b'],
  ['R439b', 'Change Complete is the gate described above and requires every run to pass.', CA, 'as R436; held for A1c'],
  ['R439c', 'Change Review confirms Execute\'s record matches the delivery checkpoint apart from the change\'s own `evidence.md` and flags any edit to the declaration; it does not rerun the check.', 'action:review.delivery/step:review-delivery', 'the delivery review checks the record and does not rerun the check; held for A1a'],
];
const RE = /^(\| (R\d+[a-z]?) \| (`[^`]+`) \| .* \| )`([^`]+)` \| (.*) \|$/;
function apply(file, map, after) {
  const lines = readFileSync(file, 'utf8').split('\n'); const out = []; const seen = new Set();
  for (const line of lines) {
    const m = line.match(RE);
    if (m && map[m[2]]) {
      const [was, dest, why] = map[m[2]];
      if (m[4] !== `review:${was}`) throw new Error(`${m[2]}: expected review:${was}, found ${m[4]}`);
      out.push(`${m[1]}\`${dest}\` | ${m[5]}; 2.1 (was \`review:${was}\`): ${why} |`); seen.add(m[2]);
      if (after && after.row === m[2]) for (const [id, st, d, n] of after.pieces) out.push(`| ${id} | ${m[3]} | ${st} | \`${d}\` | T=64424a6f C3 (L132-246); 2.1: ${n} |`);
    } else out.push(line);
  }
  const missing = Object.keys(map).filter(k => !seen.has(k)); if (missing.length) throw new Error(`not found: ${missing}`);
  writeFileSync(file, out.join('\n'));
}
apply(`${W}/frame/ledger.md`, frame);
apply(`${W}/change/ledger.md`, change, { row: 'R439', pieces });
console.log('ok');
