# Change Review findings

## Round 1 (coverage: new, automatic provenance; isolated Stage 1 against baseline `f84caa7e`, delivery `b270b8b2`)

Stage 1 result usable, with no validation flags. Stage 2 checked each claim at `b270b8b2`.

| # | Finding | Stage 2 check | Disposition | Route |
| --- | --- | --- | --- | --- |
| 1 | Spec and docs claim candidate-edit guidance is "delivered" when no delivered surface carries it now | Confirmed: spec delta L155 and L167, `governance-confirmation.md` L500–512 | Accepted. This is a plan defect in the spec wording I wrote. Correction within D3: state plainly that no mid-turn candidate guidance exists, and that the next owner message's preparation reports and qualifies the source change. Adding delivered wording was rejected, because it would widen the change beyond D3. | Plan Review Stage 2 → Change Update → Execute (docs) |
| 2 | Task 4.2's "declares state before mutation" preserve claim was never exercised but the task is ticked | Confirmed: evidence.md §4.2 records the limitation | Accepted. Add task 4.3: a live check whose owner message requires one in-scope mutation (a scratch file under the change's `evidence/` folder) after several tool calls. It passes when the agent declares state before the write and runs no extra `confirm-frame`. | Plan correction (task) → Execute |
| 3 | Stale "reminder" names: `reminderSnapshot`, and the spec's "reminder evidence" and "contextual state and reminder" | Confirmed | Accepted, minor. Spec terms are fixed in the plan correction. Rename the function to `sourceSnapshot` in Execute. | Plan correction → Execute |

Pre-integration record: evidence.md records `pass`. Change Complete owns the tree-match recheck. `.osgk/integration-check.yaml` did not change between base and tip.

## Round 2 (coverage: bounded, context-integrated; delivery `b54d15e1`, prior `d870566c`)

- **Finding 1:** resolved. `governance-confirmation.md` now says no mid-turn candidate guidance exists, and the attribution rules are reference text. The grep for the old claims finds nothing.
- **Finding 2:** resolved within tested conditions. Live check 4.3 (session `01a1c5ed`) shows the agent declared its state before the write, ran no `confirm-frame` command, and produced no reminder and no "No response requested.". Limitation: one run on one model.
- **Finding 3:** resolved. `sourceSnapshot` has replaced the old name, and the spec terms were fixed in plan round 3.
- **Checks:** strict validation passes and 11/11 tasks are complete. Pre-integration check passed at tree `4860299b`, and `matchesCheckpoint(…, b54d15e1)` returns true. `.osgk/integration-check.yaml` did not change. Full suite: 562 pass, 0 fail, 2 skipped.
- No new defects found. **Result: stable, ready for acceptance.**

### Human Acceptance

- **HA1:** the owner accepts the live-check records 4.2 and 4.3 (`evidence.md`) as showing the outcome: no per-tool reminder and no early stops, with frame discipline kept. Result: **passed** — owner "approve" (2026-11-10), which also approved completion. Limitation: one run per live check, one model.
