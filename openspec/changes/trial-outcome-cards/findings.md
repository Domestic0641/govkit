# Findings: trial-outcome-cards (Change Review)

## Round 1

### Preflight

- **Entry:** automatic, the delivery handoff from Change Execute. First complete delivery, so coverage is `new` and Stage 1 is isolated.
- **Placement:** branch `change/trial-outcome-cards`, base `main@402a420b8`, plan-reviewed baseline `5ba16e5f6`, delivered tip `e9d282c94`, clean.
- **OpenSpec:** `status` reads the change; `instructions apply` reports `all_done`, 34 of 34 tasks.
- **Stage 1 reviewer:** session `fd857018`, `claude-bridge/claude-fable-5-2` at medium (the planner pair; the change names no change-reviewer), label `paseo-session: contained (pi-reviewer)`. It read the diff and the change folder and ran nothing. Result usable; its limits are in its own list (no shell, the raw run records not read).

### Stage 2: what the presiding session checked itself

The reviewer could run nothing, so these were run at `e9d282c94`:

- `node <C>/trial/tools/check.mjs openspec-kit2`: `0 problems`.
- `openspec-native validate trial-outcome-cards --strict`: valid.
- `build.mjs . --originals` compared with `trial/originals/actions.md`: identical.
- `git diff --stat 402a420b8..HEAD -- openspec-kit2`: only `bin/check-actions.mjs` (9 lines) and `bin/lib/output-check.mjs` (17 lines).
- K's six checkers on K: 0 failures each.
- `verify.mjs` on the raw records of `f-1` with the trial kit: every row `ok`. `counts.json` shows one refusal, `change-records-missing`, and no `output-cut` or `card-not-read`.
- The refused attempt in `f-1` (call 29): the route refused because the `became` disposition lacked the header lines `outcome` and `target` that `record-header` writes. It was not caused by the closing rule being off the card.
- The card-read check (`bin/lib/delivery.mjs`) looks for a part's lines anywhere in a tool result, so one empty line before a card does not make a part count as cut.

### Dispositions

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. The evidence says the closing rule's condition "arose" at the `became` close; the card names no such condition. | **Accepted.** `became` is not a print condition (design D4). The summary and "The on-demand rules" are corrected to say so, and that the refused attempt was a header error. Recorded for M3: the Records field of `change.propose` cites the rule for "Other open items" on the ordinary path, where no step prints it. | Evidence wording | Change Execute |
| RF2. The summary does not put the triggered decision before the owner. | **Accepted.** One sentence names Human Acceptance 2 and its figures. The owner's answer is not inferred. | Evidence wording | Change Execute |
| RF3. Four edits beyond D5 and D7: the budget test's length, the `check-actions` group 5 case, the rehearsal's Self-check lines, the missing-folder exit. | **Accepted as delivered.** Each follows from an approved change (smaller cards, the `withdraw` refusal, the Self-check refusal) and none weakens a row of the bar. All are in the trial patch or the apparatus, none in K. The group 5 case is added to the summary's list. | Necessary complexity; evidence wording | Change Execute (the list only) |
| RF4. The guard's "probe succeeded" branch has no check. | **Accepted.** One case with a made-up `/proc` listing: the probe writes, the command goes on, the output starts with one empty line. Inside D6's scope (the guard and its check). | Implementation | Change Execute |
| RF5. Task 6.5: three results not recorded. | **Accepted.** Record `check.mjs`, strict validation and `git status` at the tip. State that the checkers of Automated Evidence 5 ran on a kit built at `416cd61e6` and why a later build is the same, or rebuild and rerun them. | Evidence completion | Change Execute |
| RF6. Small inaccuracies in `evidence.md`. | **Accepted.** The size table's heading; "15,448" stated as the net difference; `withdraw` "commits once drafted" limited to `idea.intent`; the empty "When" cell explained under the pasted table (the tool's output is not edited). | Evidence wording | Change Execute |

No finding changes the plan's meaning, and none asks for a paid session. The correction is `bounded`.

### Owner direction received during execution, for M3 (no effect on this delivery)

On 2026-11-20 the owner said of the cards' facts: "The facts shoukd be refeneced in th elrockeudrr (what is being observed and why ) and shoukd not need a massive explanation." Facts are outside this change (design D1). Measured on the trial cards, each rendered alone, the Facts section is 6,551 bytes of 39,043 on `idea.intent`, none on `idea.research`, 2,349 of 38,819 on `idea.propose-sequence` and 6,167 of 47,686 on `change.propose`. Also for M3: "How to work this action" still says "Read the always-on rules first", and the helper text of `active-change-paths` names the removed step `review-solution`.

### Result

**One correction, routed to Change Execute.** Human Acceptance is not opened until it returns.
