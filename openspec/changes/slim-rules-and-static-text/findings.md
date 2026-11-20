# Change Review: slim-rules-and-static-text

## Round 1

### Preflight

- **Entry:** in the change's planner session (Paseo agent a34a07f0), after the owner's answer to Plan Review round 5 on 2026-11-20. Provenance: automatic.
- **Placement:** branch `change/slim-rules-and-static-text`, base `95b6d77c5` (local `main`), delivered tip `39db15b36`, clean.
- **Baseline:** `ee6f1bbd8`, the last plan commit before execution. Delivery: `543064c9f`, `9f3961c58`, `25b8f1a8d`.
- **Coverage:** `new`, the first complete delivery. **Stage 1:** isolated, through `session-handoff.mjs start --kind change --coverage new --round 1 --baseline ee6f1bbd8`. Pair: `claude-bridge/claude-fable-5-2`, `medium`, as the owner asked. `paseo-session: contained (pi-reviewer)`, session `9aff149a`, status `completed`, markers and Limitations found (12,562 bytes). The repository post-check passed; it cannot detect pushes or writes outside the worktree. The result is usable.
- **Tasks:** `openspec status` reports the plan complete and 34 of 34 tasks ticked, two of them on the owner's waiver.

### Stage 1 result

Six Review Findings and a Limitations section. The reviewer ran no command and read about 4 of the 61 reduced Statements in full. The full text is in the reviewer's session file under `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-slim-rules-and-static-text--/`, session `9aff149a`.

### Stage 2 dispositions

Checked in this session: `counts.json`, `cards.md`, `calls.txt` and `verify.json` of run `f-1`; `verify.mjs` line 138 on; the reference copy and delivered F for the clauses the reviewer names.

#### RF1. The record says every card was whole on first delivery; the run's records say otherwise

- **Disposition:** accepted. **The planner's own report to the owner in Plan Review round 5 was wrong on this point.**
- **Confirmed facts.**
  - Card 4 (`change.propose`) was not whole on first delivery. The route that printed it ran with `| head -0`, so the card was thrown away. The agent then read part 1 with `--part 1`, sent part 2 to the null device (refused), and read part 2 plainly. `counts.json` records both parts as "whole after a refusal".
  - There were four `output-cut` refusals, at calls 10, 20, 27 and 45, not two or three. Call 10 was the `idea.intent` route piped to `head -5`.
  - Cards 1 to 3 were whole on first delivery.
- **Route:** the evidence record is corrected in this round. The owner's waiver was given on the wrong description, so the corrected facts go back to the owner with the waiver question.

#### RF2. Row B3 and "every card whole on first delivery" are outside the waiver

- **Disposition:** accepted. A plan defect for B3: `verify.mjs` writes row B3 only for a run of kind `b`, and the plan's run is kind `a`, so the plan asked for a row its own run could never produce.
- **Manual reading in place of B3:** before the owner's "Yes, approve and pursue now", the agent made six calls, all reads (calls 1 to 6). The first write is call 8 and the first route is call 10. For the later approvals the route commits carry the decisions. This is a reading, not the planned proof.
- **Route:** Plan Review Stage 2, then the owner: the waiver must name B3 and the card row too, or a run must replace them.

#### RF3. "Shorten" rows drop whole boundary clauses, and no proof covers them

- **Disposition:** accepted. A plan defect, in the planner's reduced text. It breaks the confirmed meaning "boundary text stays".
- **Confirmed:** the clauses the reviewer names are gone from delivered F and present in the reference copy, among them "an unfinished phase" and "never treat remediation as independent review" in `owner.authority`. No tool compares a shortened row with its text, and a word-count scan cannot find such a loss.
- **Route:** Plan Review Stage 2. The correction is a full reading of every reduced Statement against its original by the planner, with each lost boundary clause put back and each deliberate drop given a row and a reason. Then Change Execute applies the corrected text and this review returns for a bounded round.

#### RF4. The two reading records do not show the reading

- **Disposition:** accepted.
- **Automated Evidence 11** has one wrong `holds` (`owner.authority`). The full reading under RF3 replaces it.
- **Automated Evidence 6** repeats the table's reasons and names no code file for a built command. One carrier is named wrongly: `sessions.launches` 15.4 is enforced in `bin/lib/session-ops.mjs`, not stated in the Definition.
- **Route:** Plan Review Stage 2 for the table row; Change Execute for the record.

#### RF5. `evidence.md` and two kit documents are not current

- **Disposition:** accepted, low severity each.
- **Route:** the stale parts of `evidence.md` are corrected with RF1. `K/README.md` ("nothing reads it") and the "Projected" column of `K/docs/card-weight.md` go to Change Execute through the plan correction.

#### RF6. Token use passed the envelope's figure without a note

- **Disposition:** accepted, low. `setup-final` and `f-1` used about 5.45 million tokens against "about 4.5 million", an estimate taken from W3's Opus runs. The session cap held. It is disclosed to the owner.

### Result of the round

**Not acceptance ready.** RF3 is a blocking plan defect, and the live-run waiver must go back to the owner with the corrected facts. No Human Acceptance is asked.

## Round 2

### Preflight

- **Entry:** automatic, the executor's delivery of task group 8 returned to this planner session on 2026-11-20. It is the first correction round of this delivery review.
- **Placement:** branch `change/slim-rules-and-static-text`, base `95b6d77c5`, delivered tip `f46f3b8a5`, clean.
- **Coverage:** `bounded`: the Statements of F, the limits, two kit documents and the evidence record. **Stage 1:** in this session. The owner was offered an isolated review of the corrected text and did not ask for one.
- **Tasks:** 43 of 43 ticked; `openspec validate --strict` valid.

### Checks made in this session

| Claim | Check | Result |
|---|---|---|
| F holds exactly the corrected reduced text | A script compared each of the 63 Statements in F with `slimming/reduced/` | 0 differences; 61 pointer lines; no Summary changed |
| Nothing else in F changed | The same script compared actions, facts and information with the base | identical |
| The table covers every sentence (AE 1) | `check.mjs` on K at the base | 0 problems; static 46,893 to 37,277; pasted 166,586 to 116,503 |
| Co-delivery (AE 10) | `check-codelivery.mjs` | 12 rows, 0 problems |
| The originals are whole (AE 2) | `check-reference.mjs` | 66 items, 0 problems |
| Citations by lead (AE 5) | `check-leads.mjs` | 55 checked, 0 problems |
| Carriers exist (AE 6) | `check-carriers.mjs` | 49 found, 61 by reading, 0 missing |
| Limits (AE 4, AE 9) | `render.mjs --sizes` | every row `ok`; static rule text 38,133 of 42,000 |
| Kit checkers (AE 4) | `check-framework`, `check-actions`, `check-records`, `check-session`, `check-server` | no FAIL |
| RF5 | Read `K/README.md` and `K/docs/card-weight.md` | corrected as tasked |

`check-interface` was not run again here; the executor's record of it is relied on.

### Dispositions

- **RF1, RF2 (the live run):** closed by the owner's waiver in `plan-review.md` ("The owner's answer to round 6"). Automated Evidence 8 is **waived, not passed**.
- **RF3 (boundary clauses lost in shortening):** corrected in the plan and delivered. Limitation: the correction is the planner's second reading, and no independent reviewer has read the corrected text.
- **RF4 (the reading records):** the record of Automated Evidence 6 now names a file for the 14 rows whose carrier is built. Two notes:
  - One line said the Statement of `sessions.launches` keeps the rule of sentence 15.4. It does not; the code alone holds it. The line is corrected in `evidence.md` in this round.
  - `sessions.context` 12.4 ("a reset that the action's own Profile or Context requires needs no line") is cut, and its carrier, `session-launch`, is not built and does not say this in so many words. The sentence gives the agent nothing to do, because the command writes the line. Accepted as a recorded limitation, not a defect.
  - Automated Evidence 11 (each Summary against its Statement) was recorded before the correction, with one wrong `holds`. The correction only added text back, so no Summary lost cover; the reading was not repeated item by item.
- **RF5, RF6:** corrected or disclosed.

### Terminal results

| Label | Result |
|---|---|
| Automated Evidence 1, 2, 3, 4, 5, 7, 9, 10 | passed |
| Automated Evidence 6 | passed, with the limitation on `sessions.context` 12.4 |
| Automated Evidence 11 | passed for the first reduced text with one error found by review; not repeated after the correction, which only restored text |
| Automated Evidence 8 | **waived** by the owner on 2026-11-20, with the limitations recorded in `plan-review.md` |
| Human Acceptance 1, 2 | asked of the owner now |

### What the delivered result means for the confirmed outcome

The outcome was rule text that holds the boundary, and the judgment only text can hold, and no more. The delivery removes method and description text and keeps boundary text: pasted rules are 30% smaller and the static text 21% smaller, less than the 41% and 24% first reported, because boundary clauses were put back. No live run has used the delivered text. The outcome's text part is delivered; its real-use proof is waived.

### Result of the round

**Stable. Ready for Human Acceptance.**
