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
