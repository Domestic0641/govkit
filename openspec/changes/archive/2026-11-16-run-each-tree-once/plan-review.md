# Plan Review: run-each-tree-once

## Round 1 (automatic, coverage new, Focused)

- Entry: automatic, from Change Initiate checkpoint `cd9eebb31`.
- Preflight: branch `change/run-each-tree-once`, base `203b2f084` (= `origin/main`),
  clean. Complete-plan readiness passed (`isPlanningComplete: true`, strict
  validation valid). Practice archive against `origin/main`: `passed`.
- Rigor: Focused (the change alters a safety gate that decides whether a tree
  is checked before integration). Isolated Stage 1 through
  `session-handoff.mjs start --kind plan --coverage new --round 1`, role
  `stage-1-plan-review` (claude-bridge/claude-opus-5-5, medium), under
  `launch-approval: ask-on-escalation`. Session `728046d0`; observed pair
  matched requested; validation found no problems.

### Stage 2 dispositions

All eight findings accepted; each is a correction within the confirmed meaning
(none changes the outcome, the four conditions, the wording or the
boundaries; F2 adds a more conservative fallback). Route: Change Update in this
session, expected coverage `bounded`.

| Finding | Disposition | Correction |
| --- | --- | --- |
| 1 Retained "every run SHALL pass" | Accept | MODIFIED "Completion runs every distinct declaration": `pass` or `reused`, or waived |
| 2 Listing unverified | Accept | Condition 1a `practice-unverified` (rebuild `treeId` from listing), scenario, test |
| 3 Run context differs | Accept | Design Risks states the content-only assumption; opt-out guidance widened; task 5.2 records why this repo's check is safe |
| 4 Effect on action-framework-conversion roadmap | Accept | Named as a direct effect in proposal and design; reported at completion, no roadmap write |
| 5 Duplicate save in step 5 | Accept | Reuse the existing final passing rehearsal JSON for steps 7 and 11 |
| 6 Run counts | Accept | Saving stated as one run per change; roadmap's "four" noted |
| 7 Second evidence rule | Accept | Design names `matchesCheckpoint` and why the rules stay separate |
| 8 Wording drift and pointer | Accept | Requirement reworded; "combined" and "when one exists" restored; `reuse` field specified; task 3.2 pointer fixed |

## Round 2 (Change Update return, coverage bounded, context-integrated)

- Correction applied in this session to `proposal.md`, `design.md`,
  `tasks.md` and both delta specs. Coverage confirmed `bounded`: no result or
  framing replaced.
- Checked each Round 1 correction against its finding: all present.
  Strict validation valid; practice archive against `origin/main`: see
  checkpoint record below. No new defect found.
- Acceptance preview: Automated Evidence is the two medium test files, the
  test-rules check, strict validation and the declared check; the live check
  covers the skill and standard. Human Acceptance: none beyond the owner's
  ordinary completion approval.
- Result: **stable**. Execution authority: the owner's confirmation of the
  protected planning meaning (proposal, Origin) covers Change Execute of this
  stable plan.
- Practice archive (round 2): {"status":"passed","paths":[],
