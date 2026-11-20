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

## Round 2

### Preflight

- **Entry:** automatic, the return from Change Execute after round 1's correction. Coverage `bounded`; Stage 1 in this session.
- **Placement:** branch `change/trial-outcome-cards`, round 1 record `46fdd9c9e`, delivered tip `3f7ee1cb6`, clean. Three commits: `1a312553d` (the check case), `2e4730fe4` and `3f7ee1cb6` (`evidence.md`).

### What was checked

- **The diff since `46fdd9c9e`** touches only `openspec-kit2/bin/check-actions.mjs` and `evidence.md`. The K diff from `402a420b8` is still only `bin/check-actions.mjs` and `bin/lib/output-check.mjs`.
- **RF4.** The new case builds a made-up `/proc` in which one process holds a pipe and none reads it, and expects the command to go on with one empty line of output. Run here at the tip: `check-actions` `0 problems`; `check-framework` no failure.
- **RF1, RF2, RF3, RF5, RF6.** Each correction is in `evidence.md` as round 1 asked, read line by line in the diff. No other statement changed.
- **At the tip:** `check.mjs` `0 problems`; strict validation valid.
- No paid session was used.

### Result

**Stable. No open finding.** Round 1's six findings are closed.

### Automated Evidence, as verified by this review

1 (the table), 2 (the originals), 3 (nothing adopted changed but the guard), 4 (the guard), 5 (K's checkers on K, and on the trial kit rebuilt at `1a312553d` as the executor recorded), 8 (the bar on `f-1`, re-read here with `verify.mjs`): hold. 6, 7 and 9 are taken from the executor's record and the isolated reviewer's reading of the patch and `verify.mjs`; they were not rerun here.

### The outcome against the confirmed meaning

The trial was to show whether outcome cards hold the boundaries at a lower cost. They held the boundaries on one easy run. The cost fell 32% against the best earlier run but missed the bar of about 2.5 million by 22%. No on-demand rule was tested, because no condition for one arose. The trial adopts nothing but the guard fix.

### Owner direction for M3, received during the review (no effect on this delivery)

On 2026-11-20 the owner asked whether routes can be simplified, whether more prose can become commands, whether rules can be shortened further and whether special rules can be delivered by a command, and said: "we should continue pushing the design tot he minimum". The trial's own counts: of 688 sentences, 11 moved into code and 3 into templates; 7 rule sentences were shortened and 242 kept; the Routes section was not examined; 216 sentences are on demand, where the agent must notice the condition itself. The planner's candidates, as estimates and not results:

1. Decide "single change or sequence" on the route out of research, so that the sequence card does not load for a single change.
2. Count calls as well as bytes: about 95% of the run's tokens were cache reads.
3. Commands that detect a rule's condition and print the rule (`session start`, `sequence-status`).
4. The route checks the "sound" lists through the Self-check section, and does the bookkeeping of `write-meaning`.
5. Long rules split by action (`owner.authority`).
6. A Routes section that gives names and when to take each, and leaves what a route writes to the command.

### Human Acceptance

The owner was asked three questions on 2026-11-20: whether they are satisfied with the trial's result, whether M3 proceeds given the missed cost bar, and whether the change may be completed. The owner answered: "Approve . And start m3 with fable high".

- **Human Acceptance 1 (satisfied with the trial's result):** `passed`. Source: the owner's answer above, after reading the four cards during Plan Review and the summary presented at this review. Limitation: one run, one easy task, one model; no on-demand rule was tested.
- **Human Acceptance 2 (M3 proceeds, the cost bar alone being missed):** `passed`. The owner decided that M3 proceeds and asked for it to start, with Fable 5.2 at high for its planner. The figures: 3,058,429 tokens against about 2.5 million.
- **Completion:** approved by the same answer. Change Complete starts in its own session.
