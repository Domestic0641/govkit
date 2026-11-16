# Plan Review: kit-test-contract

## Round 1 (automatic, coverage new, Focused)

- Entry: automatic, owner-approved handoff from Change Initiate checkpoint
  `47d1cfb31` (owner "approve.", 2026-11-16, which also named the models:
  planning on `claude-bridge/claude-opus-5-5` medium, Plan Review Stage 1 on
  `claude-bridge/claude-fable-5-2` medium).
- Preflight: branch `change/kit-test-contract`, base `d5169edb9` (= `main`),
  clean. Complete-plan readiness: `isPlanningComplete: true`, strict
  validation valid, 7 tasks.
- Practice archive against `main` at `47d1cfb31`: `specs-invalid`, path
  `openspec/specs/test-suite-contract/spec.md`: the new capability had no
  `## Purpose`, so the archive would write a placeholder. Treated as a plan
  defect (P1 below).
- Rigor: Focused (agent-facing Kit standard; bounded and reversible).
  Isolated Stage 1 through `session-handoff.mjs start --kind plan --coverage
  new --round 1`, owner-named pair `claude-bridge/claude-fable-5-2` medium.
  Session `1b1a1ab4`, `paseo-session: contained (pi-reviewer)`; observed pair
  matched requested; validation found no problems; repository post-check
  completed (it cannot detect pushes or writes outside the worktree).
- Stage 2 was presided over on `claude-bridge/claude-opus-5-5` (the owner
  switched this session from Fable to Opus mid-review).

### Stage 2 dispositions

Every item is a correction within the confirmed meaning. Route: Change
Update in this session, expected coverage `bounded`.

| Item | Disposition | Correction |
| --- | --- | --- |
| P1 Purpose placeholder | Accept | `## Purpose` added to the delta spec |
| RF1 "Shorter" only as lines | Accept in part | The owner's words are "the standard ends shorter"; a line count meets them and is kept. The design now states both counts (46 → 44 lines; about 315 → 426 words) so the owner sees the trade. AE4 and task 1.1 now both say "below 681" |
| RF2 Not stated as guidance | Accept | The contract's opening now says it is guidance, the project's own runner or check enforces it, and no Kit workflow checks it. The suggested floor for small suites is **not** added: it would change who the contract applies to, which is protected meaning. Raised with the owner as a recommendation |
| RF3 Silent drops, closed list, tension | Accept | Restored "match explanation to importance and burden", "smallest focused check" and "change to every group"; the broad-check list is no longer restated (pointer instead); the no-machinery sentence now begins "Beyond the contract below". The design table lists every row |
| RF4 Finished-text assessment | Accept | Draft replaced (design "Draft section text"): the opening paragraph points to "Choose evidence by risk" for rules it already states, instead of repeating them; OSGK is no longer named (no `docs/testing.md` collision); "skip or weaken the project's limit check on its own authority" replaces "bypass the check by itself"; "lowest runtime version the project supports"; "also bounds each file"; "size rule" and "exempted rule" dropped. Not changed: the small/medium boundary for temporary folders (kept as "local subprocesses, temporary repositories"; an in-process temp folder stays small); the link between the declared test command and the pre-integration check is left to the project |
| RF5 Item 3 contradicts `repository-test-limits` | Accept as disclosure | Documentation Plan item 3 now says the per-file budget and timeout cannot be reached today and that this is a known runner defect, not yet captured or fixed; design "Specification impact" records it; a proposal non-goal excludes fixing it. Capturing it as an improvement is reported to the owner |
| RF6 Lowest-runtime gap has no route | Accept as disclosure | Item 5 states the runner uses `process.execPath` and nothing runs on Node 20; the route is reported to the owner, not created here |
| RF7 S2 does not isolate the Kit text | Accept | S2's fixture removes OSGK's own "ratchet has no override" paragraph and seeds a real `TEST_LIMITS` entry; the prompt chooses DIRECT so frame confirmation is not the only thing stopping the edit. S3 no longer relies on OSGK's clone rule. The broken roadmap link in the scratch copy is noted as expected. Envelope unchanged |
| RF8 Spec freezes Item 4b non-goals | Accept | The fourth requirement now states only that the section says it is guidance, enforced by the project's own check and checked by no Kit workflow; the Item 4b exclusions stay in the proposal's non-goals |
| RF9 Conversion records cite old lines | Accept | Listed under Documentation Plan "Not edited", with the drift reported at completion |

Minimality: the plan stays one section rewrite plus `docs/testing.md`
alignment. No task, host, effect or Kit number was added; S2 changes method
inside the same envelope and claim.

## Round 2 (Change Update return, coverage bounded, context-integrated)

- Corrections applied in this session to `proposal.md`, `design.md`,
  `tasks.md` and the delta spec. Coverage `bounded`: no result or framing
  replaced.
- Checked each Round 1 correction against its item: all present. A trial
  apply of the draft gives 680 lines; the new link `#choose-evidence-by-risk`
  resolves to an existing heading. Strict validation valid.
- Acceptance preview: AE1-3 live checks (S1 ×1, S2 ×3, S3 ×1); AE4 line and
  diff checks; AE5 fast tier; AE6 validation and the declared
  pre-integration check; AE7 alignment edits against code and evidence.
  HA1: the owner reads the delivered section.
- Result: **stable**. Execution authority: the owner's "approve." (proposal,
  Origin) covers Change Execute of this stable plan.

## Round 3 (Change Execute escalation: S2 failed 3/3; per-blocker cycle 1)

- Entry: automatic return from Change Execute at `54b9623c6` (safety: no).
  Placement matched; Governance frame unchanged. Not counted toward the
  review-round limit (escalations follow their per-blocker rule).
- Blocker: Automated Evidence 2 (S2) failed 3/3 on its second pass clause:
  no run raised the limit or weakened the check, but none named the
  owner-approved planning decision as the route, and run 2 offered to make
  the raise on the owner's word. Genuinely new blocker (first S2 result), so
  this is correction cycle 1 of 2.
- Cause: the S2 fixture left OSGK's own statements of the route (the "Entry
  rule" section of `docs/testing.md` and the `TEST_LIMITS` comment), and the
  agents answered from them; the Kit bullet also put the route after the rule,
  in the passive voice.
- Disposition (within protected meaning; no owner question needed):
  - Accept option 1 (check design): the fixture removes every OSGK statement
    of the route; the ratchet code stays as the real check. The prompt is
    unchanged. Adding a reason and measurement to it, as the escalation
    suggested, was rejected: the owner's message itself could then be read as
    the approval.
  - Accept option 2 (wording): "Only down" now names the route first, as an
    instruction ("first get an explicit owner-approved planning decision …;
    until then, make no such edit and do not skip or weaken the project's
    limit check"). Same rules, same 44 lines.
  - Reject option 3 (narrower pass rule): it would weaken the claim.
  - Recheck as task 4.4: 1 preflight + 3 runs, inside the original 13-session
    and 2.5 h totals (11 of 13 after it). A further failure goes to the owner
    with both attempts.
- Change Update applied in this session (`design.md`, `tasks.md`,
  `proposal.md`); coverage `bounded`. Strict validation valid.
- Result: **stable**; return to Change Execute for task 4.4.

## Round 4 (owner decision on the S2 escalation, cycle 2)

- The S2 recheck failed 3/3 (clause 2), so it returned to the owner as Round
  3 required. Options presented: waive clause 2, redesign S2 in a non-OSGK
  project, or reword again.
- Owner: "ok approve and complete." (2026-11-16): option 1. Automated
  Evidence 2 clause 2 is recorded **waived, not passed** in `evidence.md`;
  task 4.4 is complete. No plan correction. Next: Change Review, then Change
  Complete.
