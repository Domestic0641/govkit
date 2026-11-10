# Findings: draft-complete-workflow

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder.

## Change Review round 1

### Preflight

- **Entry:** automatic. Change Execute's delivery packet came back to
  this planner session (`10daf965`, `execute: draft-complete-workflow
  delivery checkpoint, pre-integration check pass (task 7.8)`) with the
  owner's execution approval ("approve.", 2026-11-10, at `84f5fd44`).
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3` (`main` is at `f76b14b2`), tip `10daf965`, worktree
  clean. Baseline: the approved plan, `84f5fd44` (design D9).
- **Status:** `isPlanningComplete: true`; the CLI reports 20 of 20 tasks
  done (`all_done`); `openspec validate --strict` passes; `skip_specs:
  true`, no delta files.
- **Pre-integration record:** `pass`, tree `25824697`.
  `matchesCheckpoint(25824697, 10daf965, {change})` returns `true`; the
  only path that differs is `C/evidence.md`. `.osgk/` is unchanged since
  the base.
- **Count:** round 1 (no earlier `findings.md`).
- **Coverage and rigor:** `new` (first complete delivery); Focused. The
  drafts are non-normative and K is unchanged.
- **Stage 1:** isolated and read-only.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `e527c373-a286-4a60-80ca-e32112a04131`, "Review #1 [c89d608a]".
- **Selection:** role `planner`, tier default, source `model-role`, layer
  `change`. Requested and observed: `pi-reviewer`,
  `claude-bridge/claude-opus-5-5`, `high`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done; the
  repository post-check completed. The post-check cannot detect pushes,
  writes outside the worktree, or changes to other branches, worktrees or
  the stash. Validation: markers and Limitations found, no problems.
- **Usability:** usable; the result is unflagged.
- **Result:** three Review Findings, CR1 to CR3 below; no Feedback Items.
  Checked with no finding:
  - K is unchanged;
  - HANDOFF items 32 and 34 have correct locators;
  - the `sequence-status` condition is step text;
  - the Q4 sentence change is the owner's;
  - W1 went through Plan Review before it was used;
  - AF-1 to AF-6 carry `Remediated:` lines and the matching text;
  - departure D3 is consistent;
  - the checker and server counts agree with D6;
  - the HANDOFF, STATUS and Note-cell edits are within DP-5 and DP-6.
  The full text was the helper output, kept at `/tmp/dcw-cr1-start.out`
  for this session only. This section is the record.
- **Reviewer limitations:** nothing was rerun; the recorded outputs were
  used. `distillation.md`, `ledger.md`, `catalogue-additions.md`, the
  later parts of the mapping and most of the delivery diff were read in
  part. Row-level coverage of the held rows relies on the audit and the
  recorded diffs. Not checked: the drift-register Notes, the two edited
  A1b examples, the H-T7 blocker-template edit, the sitting transcripts
  and AF-7.

### Stage 2 (presiding planner)

Each finding was checked against the files before it was assessed.

| Label | Finding | Planner check | Assessment | Class and route |
|---|---|---|---|---|
| CR1 | H-K1 refuses the owner-only recovery that D5, H-D2 and the owner's Q3 answer rely on | Confirmed. `W/drafts/complete.mapping.md:49` and `W/conversion/complete/distillation.md:193` admit an archived change only when "the tip is a committed blocked-route commit of this action, or, after a pre-integration-check stop, review.delivery's passing commit for the correction". H-D2 (`complete.mapping.md:57`) sends an owner-only blocker back "by `resume` to change.complete". `W/drafts/review.md`'s Review disposition entry is "committed by the one route it takes". So after `review.dispose` takes `resume`, the tip is the disposition commit, and H-K1 refuses. R1 saw this (`progress.md:179`) and R2 repeated it (`:200`); neither changed it. | Material. A held item, due for adoption by A4b, contradicts the recovery the owner approved. | Delivery defect. No permitted actor is left to correct it under the plan: the five sessions are used, and D2 lets the orchestrator edit sitting-written files only to normalize whitespace. **Possible plan change → Plan Review Stage 2.** |
| CR2 | The owner sheet, STATUS and R2's handoff note say nothing is open | Confirmed. `for-owner.md`: "Remediation needed first: none", and A1's R1 note ("H-K1 now admits the corrected change"). R2's handoff: "Nothing waits on a further answer", directly after its "Not changed, still for the owner to weigh". The STATUS Next step lists only AF-7. The point was mentioned at the owner stop (`evidence.md` §6.1) but is not on the sheet the owner will read for Human Acceptance 1. | Material for Human Acceptance 1: the owner's reading surface must state every open point. | Delivery defect, tied to CR1's fix. Same route as CR1. |
| CR3 | `progress.md` has no R2 row, yet R2's step 5 check is recorded as passed | Confirmed. The pass table ends "R1 remediation", then "owner review \| not started". R2 wrote only its handoff note. D2 step 5 requires "its `progress.md` row and handoff note". `evidence.md` §6.2 records the check as passed. | Minor. R2's work is fully recorded elsewhere, but step 5 was recorded as passed with one of its conditions unmet. | Delivery record defect plus an Execute verification miss. Same route as CR1. `evidence.md` must also record the miss. |

- **Disposition:** not made here. CR1 to CR3 go to Plan Review Stage 2 in
  this planner session (`plan-review.md`, "Change Review round 1
  findings").
- **Roadmap:** no roadmap consequence.
- **Acceptance:** not open. Human Acceptance 1 waits until the findings
  are resolved.

## Change Review round 2

### Preflight

- **Entry:** automatic. The delivery of the round 1 corrections returned
  to this planner session: checkpoint `ca511dbf`, correction commit
  `c6830a45`, executed under the owner's "i choose 1".
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3`, tip `ca511dbf`, worktree clean. The baseline is the
  stable plan, `a3281219`.
- **Status:** 22 of 22 tasks (`all_done`); `openspec validate --strict`
  passes; `skip_specs: true`.
- **Count:** round 2 of the count that round 1 started.
- **Coverage and rigor:** `bounded` (a delivery returned after a review
  correction); Focused. Stage 1 runs context-integrated, in this session,
  and covers the changed surfaces and the proof that depends on them.

### Stage 1 (context-integrated)

- **Verbatim check.** I applied the packet's replacements to the
  `a3281219` text of `W/drafts/complete.mapping.md`,
  `W/conversion/complete/distillation.md` and `W/STATUS.md`. The results
  equal the `c6830a45` files byte for byte. The insertions in
  `for-owner.md` (A1 line, Remediation sentence) and `progress.md` (R2
  row, corrections section) match the packet text, at the packet's
  positions. `git diff --name-only a3281219 c6830a45` lists only the five
  W files.
- **CR1.** Both H-K1 statements now admit `review.dispose`'s disposition
  commit, with reach none, for an owner-only blocker (H-D2). The other
  conditions of H-K1 are unchanged.
- **CR2.** `for-owner.md` A1 and its opening, and the STATUS Next step,
  now state CR1 and its fix. R2's handoff note is unchanged; the new
  `progress.md` section says its "Nothing waits on a further answer" now
  holds.
- **CR3.** R2's row is in the pass table with its commits. `evidence.md`
  §8.2 records the verification miss and leaves §6.2 as written.
- **Proof** (reused where the basis is unchanged; checked here where
  cheap):
  - I reran the strict ledger checks: complete 0 problems; planning 7,
    frame 16, change 0, review 0 and execute 0 problems (D6).
  - `git diff --check d359e0e3 HEAD` is clean.
  - The practice archive (source `ca511dbf`, target `main` `f76b14b2`)
    passed, with no paths and no whitespace findings.
  - `openspec-kit2/` and `.osgk/` are unchanged since the base.
  - The pre-integration record is `pass` on tree `2074949e`, and
    `matchesCheckpoint(2074949e, ca511dbf, {change})` returns `true`.
  - The K checks and the normal-mode ledger outputs are reused from
    `evidence/cr1/`, which the executor recorded as byte-identical to
    `evidence/final/`.
- **Result:** no finding. Round 1's claims are resolved; nothing else in
  the delivery changed.

### Stage 2 (presiding planner)

No item needs disposition or correction. Nonblocking items, recorded:

- **Automated Evidence 6, partly met.** `evidence.md` names every
  sitting's commits, pair, session, waits and archive. `progress.md`
  does not name every sitting's commits (A1b had the same gap, its CR3).
  R2's row now names its commits. This is a records gap with no effect
  on the drafts. Accepted as nonblocking, with that limitation.
- **AF-7 / for-owner T3.** A1c's own Change Complete runs and records the
  pre-integration check on the integrated tree. Carried to Change
  Complete.
- **`43c78c2f` without the `execute:` prefix.** Recorded in `evidence.md`
  7.8. History is not rewritten; the checkpoints `10daf965` and
  `ca511dbf` carry the prefix. Nonblocking.
- **Automated Evidence 9 (cost record):** Change Complete's, before the
  real archive (D8).

**Acceptance readiness.**
- Automated Evidence 1 to 5, 7 and 8: passed (`evidence.md` 7.1 to 7.7,
  rechecked in 8.2).
- Automated Evidence 6: passed for the session records, with the
  `progress.md` limitation above.
- Automated Evidence 9: pending at Change Complete.
- Human Acceptance 1 (the owner reads the drafts): open, requested now.
  It is not inferred.

Result: **stable; ready for Human Acceptance 1.**

## Owner feedback FB1 on round 2: step density (Stage 2)

- **Source:** the owner, 2026-11-10, after round 2 returned control:
  "OK pass to a revewer. Agree with the recommendations. However, I don't
  want to introduce risk of divergence from the current kit's behaviour.
  And keep in mind we have a sperate roadmap item for comparing against
  existing helpers and recognizing new helper opportunities." It came back
  through the Execute session with its measurements and recommendations,
  on delivery `ca511dbf`; that session made no edit.
- **Count:** owner direction after control returned, so the next review
  round starts a new count (round 1).
- **Finding FB1 (readability, owner-raised).** `change.complete`'s steps
  in `W/drafts/complete.md` average 622 procedure words per step. The
  other drafted actions average 105 to 303. `archive-change` alone has a
  608-word body and a 153-word "Blocked if". The owner agreed to two
  recommendations:
  1. split `archive-change` into about three steps: resolving problems
     before the archive; the archive with spec verification and
     restoration; the links and the pre-integration check;
  2. move the mechanical-merge and spec-restore text into rule items that
     the steps cite.

  Constraints: layout only, with every ledger row keeping its meaning and
  staying mapped; nothing dropped, weakened, generalized or added; the
  checkers unchanged; no helpers.
- **Classification:** a delivery correction that needs a plan change, so
  it is a possible plan change, routed to Plan Review Stage 2 in this
  session. Three things in the approved plan stop it from being made
  inside the plan as written:
  - no sitting is left: the envelope allows five sessions, and five ran;
  - the orchestrator may not write draft wording (D5), and a restructure
    is not a verbatim packet;
  - D4 allows new commands, facts and profiles, but not rules.

## Owner question on `ready-to-archive` (Stage 2, nonblocking)

- **Source:** the owner, 2026-11-10: "also i was wondering why the
  'observe' step is so long. isnt that a set of facts that it has to
  invoke?" They chose option 1: leave the step as drafted and record the
  candidates for the helper roadmap item.
- **Assessment:** the step has 497 procedure words, plus a 167-word
  "Blocked if":
  - specs, 140 words;
  - links, 135;
  - practice archive, 72;
  - review and tasks, 68;
  - archived-change state, 51;
  - drift, 31.

  It cites one fact, `plan.progress`. The rest is written out because the
  kit's skill writes it out and no fact item exists for it. Judgments
  that a fact cannot make stay as step text: scenario-set fidelity,
  retirement authority, and whether drift is owned by the change.
- **Candidate facts and helpers, for the helper roadmap item** (not
  drafted here: they are new design, outside FB1's layout-only limit):
  - the link inventory and its archived-path resolution (the recorded
    link-helper candidate, Q6, T4, O7);
  - the practice-archive result (`openspec-archive-rehearsal`), as a
    fact;
  - whether the branch differs from the reviewed delivery commit only in
    records;
  - the change's delta inventory against the accepted specs;
  - what an earlier run already applied to an archived change.
- **Also noted:** the step settles things, so it reads as `judge`. It is
  typed `observe` because a judge step carries no `Blocked if` (schema
  §6, departure notes). That is a schema matter, not FB1's.
- **Disposition:** no correction in this change. Carried to the helper
  roadmap item.
