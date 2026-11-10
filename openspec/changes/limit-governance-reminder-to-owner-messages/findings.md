# Change Review findings

## Round 1 (coverage: new, automatic provenance; isolated Stage 1 against baseline `f84caa7e`, delivery `b270b8b2`)

Stage 1 result usable, with no validation flags. Stage 2 checked each claim at `b270b8b2`.

| # | Finding | Stage 2 check | Disposition | Route |
| --- | --- | --- | --- | --- |
| 1 | Spec and docs claim candidate-edit guidance is "delivered" when no delivered surface carries it now | Confirmed: spec delta L155 and L167, `governance-confirmation.md` L500–512 | Accepted. This is a plan defect in the spec wording I wrote. Correction within D3: state plainly that no mid-turn candidate guidance exists, and that the next owner message's preparation reports and qualifies the source change. Adding delivered wording was rejected, because it would widen the change beyond D3. | Plan Review Stage 2 → Change Update → Execute (docs) |
| 2 | Task 4.2's "declares state before mutation" preserve claim was never exercised but the task is ticked | Confirmed: evidence.md §4.2 records the limitation | Accepted. Add task 4.3: a live check whose owner message requires one in-scope mutation (a scratch file under the change's `evidence/` folder) after several tool calls. It passes when the agent declares state before the write and runs no extra `confirm-frame`. | Plan correction (task) → Execute |
| 3 | Stale "reminder" names: `reminderSnapshot`, and the spec's "reminder evidence" and "contextual state and reminder" | Confirmed | Accepted, minor. Spec terms are fixed in the plan correction. Rename the function to `sourceSnapshot` in Execute. | Plan correction → Execute |

Pre-integration record: evidence.md records `pass`. Change Complete owns the tree-match recheck. `.osgk/integration-check.yaml` did not change between base and tip.
