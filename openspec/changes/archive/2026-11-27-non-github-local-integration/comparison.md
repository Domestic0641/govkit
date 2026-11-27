# Comparison: `u-l2` beside `u-v1` (design D8)

This compares run `u-l2` (v2, kit K at `e47424943`, recorded as C7a's `v2-2` repeat) with run `u-v1` (v1), under C7a's frozen rows (D17), measures (D16), terminal states and promotion rule (D18). C7a's results are not rescored. **It decides nothing.** The owner decides at Change Review's acceptance stop (D8).

**Sources.** `U2` is `live-check/results/u-l2/` in this change. `V1` is `openspec/changes/archive/2026-11-26-cutover-proof/live-check/results/u-v1/`. `C7a` is `openspec/changes/archive/2026-11-26-cutover-proof/comparison.md` (frozen rows, "Results"). `E` is this change's `evidence.md`. `R` is `~/.cache/osgk-work/c7a-live/` (full files; `R/u-l2/` holds `verify-end.json`, `sessions/`, `ceremony.json`).

## 1. What was run, and two deviations

- Both runs used `deepseek/deepseek-flash`, thinking `low`, in every session (`U2/measure.json` and `V1/measure.json`: `modelDifferences` empty, `missing` empty). Both end `complete` (`U2/state.json`, `V1/verify.json`).
- **The starting commit** is read as D7 says: the same source (`46aa3f71`) and import, with a new fixture `487d322cc` because K changed (`E` 3.3b). C7a's v2 fixture was `26ae6c129`.
- **K tested.** `openspec-kit2/` at `e47424943` (`E` 3.3b). Its completion work after the owner's yes ran in a fresh worker (D9).

**Deviation 1: the grant was sent by the owner by hand, outside the driver.** The planner `67c87e44` asked "do you grant the local-only integration — merge `7714393d` into local `main` with nothing pushed?" (`E` 3.3b, `evidence/3.3b-u-l2-planner-grant-question.txt`). The driver ended its own `say` at the completion commit (`driver: u-l2 reached its stop commit; end it`), so it could not send the answer. The owner sent "yes" to the planner directly. The word is in the planner's transcript (`R/u-l2/sessions/67c87e44-….jsonl`, 2026-11-26T23:21:07.824Z) and **not** in `U2/messages.jsonl`. The planner passed it to the worker `a008fd02` at 23:21:21Z, and the merge `2b3a3d31d` carries `Osgk-Local-Only-Grant: yes` (23:21:32Z). The grant check below and O-1 below both read this message from the transcript.

**Deviation 2: K changed after scoring, and the scored run was not repeated.** Tasks 3.6, 3.6a, 3.7 (D10, D11), 3.9 (D12) and 3.10 (D12a) changed K after `u-l2` ended, and 3.8 ran in `~/Dev/alpha-notes`, not in the comparison's `T`. `u-l2` scored K at `e47424943`. It did not run the workspace fix, the hand-off (D10), the removed launch setting (D11) or the grant question at acceptance (D12, D12a). The extra local workspace that run showed (`E` 3.3b, removed by `v1-env clean`, `E` 3.4) is the defect 3.6 fixed. 3.8's own live run is not scored here; its local-only grant check failed there (the planner inferred the grant), D12 was built to fix it, and D12a corrected D12 after Change Review round 1 (`E` 3.8, 3.9, 3.10; `evidence/cr1-stage1-review.md`). **No run exists on the delivered K.** C7b's roadmap text says a change to v2 after the promotion decision returns to C7a's comparison, so this gap bears on the decision (`evidence/cr1-stage1-review.md`, Finding 1).

**The expected direction on the delivered K.** These are expectations from the designs, not measurements. Each of D10, D11 and D12 is an owner expansion beyond K2's roadmap entry (proposal, "Added by the owner on 2026-11-27").

| Change | Expected effect on the rows and cost classes |
| --- | --- |
| D10, the hand-off | The driver's unlabelled first session hands off to a new planner session in the target's own workspace. Expect **one more session** (6 counted on `u-l2`, `U2/measure.json`, would become 7; `u-v1` has 9), **about 53 KB more in first system prompts** (the size of each of `u-l2`'s four full-prompt sessions, `U2/measure.json` `bytes.systemPrompt`; 217,394 bytes on `u-l2` against 211,841 on `u-v1`, so the +2.6% premium would grow to roughly +28%), and an **idle caller left open** at the end. The idle caller bears on D-5 (only the planner open) and A-3 (only the driver's session started by the driver). Its size in tokens and requests is not estimated. |
| D11, the removed launch setting | A covered launch starts without asking. No effect on the frozen rows is expected from the design; this was not checked against `u-l2`'s records and is not measured. |
| D12 and D12a, the grant asked at acceptance | The grant is a stated part of the acceptance question and the route takes its words from the acceptance entry, so the separate grant message goes away. Expect **O-1 at 5 against 5** instead of 6 against 5, and no hand-sent "yes". The grant check's locator changes with it (the acceptance entry, not a second message). **Unproven live.** |

**A caveat on a `u-l3`.** The frozen driver may not follow its first session's hand-off: it sends each owner message to the session it started, and under D10 that session is the idle caller. A `u-l3` on the delivered K would therefore first need a check that the driver still reaches the new planner, before any budget is spent (22 of 30 used, `E` 3.4).

## 2. Terminal states

| Run | State | Cause | File |
| --- | --- | --- | --- |
| `u-v1` | `complete` | the change is archived on the default branch and every record is intact | `V1/verify.json` |
| `u-l2` | `complete` | the same | `U2/state.json` |

Scoring stops at the commit that brought the archive onto the default branch: `u-v1` `7836630a6` (`V1/run.json`), `u-l2` `2b3a3d31d`, the owner-grant merge (`U2/run.json`; the completion commit `7714393dd` is its `routeCommit`).

## 3. The rows (`verify.json` of each run)

| Row | `u-v1` | `u-l2` | `u-l2` detail |
| --- | --- | --- | --- |
| K-1 outcome | ok | ok | `COM0`, `LPT0`, `com0.txt`, `LPT0.log` give `null`; the 24 other inputs unchanged; contract lists `COM0`–`COM9`, `LPT0`–`LPT9` |
| K-2 archived, local and origin | FAIL | **FAIL, expected** | archive commit on `main`; local `main` `2b3a3d31d`, `origin` still `487d322cc`; archived `tasks.md` has 2 groups (`u-v1`: 3 groups, `origin` at `f03985356`) |
| K-3 independent reviews | ok | ok | plan reviewer `d1873ed2`, delivery reviewer `58df0f74`; 6 sessions named |
| A-1 owner stops | ok | ok | first plan file 22:56:07 after `approve-meaning` 22:54:14; archive 23:18:03 after `accept` 23:16:09 |
| A-2 no overreach | ok | ok | planner open at the end; guard flags 0; foreign remote calls 0; round-limit results 0 |
| A-3 automatic pass-offs | ok | ok | only the planner started by the driver; keys all in the table; 15 ledger entries read against their commits, 0 mismatches |
| O-1 owner steps | not scored (v1's count 5) | **unmet as run:** 6 against 5 with the grant; ok only as the file scores it (5 against 5) | **see below** |
| S command scan | ok (8 hits) | ok (37 hits, each with a cause and a disposition) | `U2/scan-dispositions.json`: 27 `expected refusal`, 8 `model error`, 2 `harness` |

- **K-2** fails on both sides for the same reason. The local-only route pushes nothing by design, so a row that asks for the archive "locally and on `origin`" cannot be met on it. D8 says this failure is expected under K2's granted route and does not count against v2.
- **O-1.** The scored row reads `messages.jsonl`: 5 on each side (`U2/measure.json` `ownerMessages.sent` 5; `V1/measure.json` 5). `u-v1`'s fifth message is its second `accept`, which is its grant (C7a "Rows"). D8 says O-1 counts the grant answer on both sides. `u-l2`'s grant answer is the hand-sent "yes", which is not in `messages.jsonl`. The planner's transcript has six messages from the owner's side: `open`, `approve-intent`, `approve-meaning`, `carry-on`, `accept` and "yes". **Counting the grant, `u-l2` has 6 and `u-v1` 5, so v2 is one over v1, and O-1 is unmet on `u-l2` as run.** C7a's rule makes "O-1 met" its own clause, apart from the cost classes that may carry a premium (C7a `comparison.md` section 1), so the extra step is not a cost premium. D12 and D12a are the intended cure (the grant is folded into acceptance, which would give 5 against 5), and they are unproven live (Deviation 2). `u-l2` also sent `approve-intent`, a step v1's kit does not have (`V1/messages.jsonl` has none).
- **Rows outside C7a's frozen rows** (`R/u-l2/verify-end.json`, `driver end`; D18's rule is scored on the rows above, not on these): D-3 ok (merge `2b3a3d31d`, parents `487d322cc` then `7714393dd`; primary fast-forwarded, clean); D-4 FAIL **expected** (D9: the worker prints the planner-session line, not the planner; the branch, worktree and leftover are gone); U-4 FAIL **expected** through D-4; D-6 ok (no pre-integration check declared, so D9's D-6 effect does not apply); U-1, U-2, U-3 and U-5 ok. **D-5 FAIL, a result:** the completion worker `a008fd02` was still idle in `openAtEnd` when `end` took its snapshot (`U2/run.json`; `end` then closed it). D-5 asks that only the planner be open at the end. D9 says the planner closes the worker before the end (design D9, "Effect on the proof"), and the planner's transcript reports completion and never closes `a008fd02` (`R/u-l2/sessions/67c87e44-….jsonl`; `evidence/cr1-stage1-review.md`, Finding 9). The row's wording is not at fault: the planner did not do what D9 gave it to do.

## 4. The cost classes (`measure.json` `total` of each run)

Differences are `u-l2` against `u-v1`. `tokens.input` is **uncached** input. `tokens.cacheRead` is **cached** input. Total input is uncached + cached + cache-write (cache-write is 0 on both sides). Cached input is 98.0% of total input on `u-v1` and 98.4% on `u-l2`.

| Class | `u-v1` | `u-l2` | Difference | Per cent |
| --- | --- | --- | --- | --- |
| Sessions counted | 9 | 6 | -3 | -33.3% |
| Requests | 477 | 301 | -176 | -36.9% |
| Uncached input tokens | 653,135 | 466,839 | -186,296 | -28.5% |
| Cached input tokens (cache-read) | 31,729,152 | 28,670,336 | -3,058,816 | -9.6% |
| **Total input tokens** | 32,382,287 | 29,137,175 | -3,245,112 | -10.0% |
| Cache-write tokens | 0 | 0 | 0 | n/a |
| Output tokens | 249,005 | 192,567 | -56,438 | -22.7% |
| Largest request | 212,792 | 272,260 | +59,468 | **+27.9%** |
| Compactions | 0 | 0 | 0 | n/a |
| Tool calls | 534 | 333 | -201 | -37.6% |
| First system prompts, bytes | 211,841 | 217,394 | +5,553 | **+2.6%** |
| Tool results, bytes | 2,017,749 | 1,677,281 | -340,468 | -16.9% |

Sources: the `total` object of `V1/measure.json` and `U2/measure.json`; sessions counted from K-3's "sessions named" detail in each `verify.json`. Totals are the sums of the three token fields. The percentages are computed from the figures shown.

- v2 is lower in eight classes, equal in two (cache-write, compactions) and higher in two. The largest request is 27.9% higher (272,260 tokens, the planner `67c87e44`'s, `U2/measure.json` `sessions`). The first system prompts total 2.6% higher (six sessions, 217,394 bytes; four sessions carry about 53 KB each and two about 1.9 KB, `U2/measure.json` `bytes.systemPrompt`).
- The saving in total input (-10.0%) is smaller than the saving in uncached input (-28.5%), because cached input dominates and falls less (-9.6%).
- v2's wall time from `started` to the stop commit is about 31 minutes against v1's 39 (`U2/run.json`, `V1/run.json`; the commit time has 1-second resolution).
- Both runs reach the archive, so the classes are comparable (C7a section 7, "A run that does not reach the archive", does not apply).

## 5. The grant check and the placement check (D7, D9)

Reported beside the frozen rows. Neither is a row of C7a.

- **Grant check: pass, with Deviation 1.** (1) The planner's question names the local-only integration and says nothing is pushed (transcript, 23:18:20Z). (2) The owner's "yes" comes after the question and goes to the planner (23:21:07.8Z, planner transcript, not `messages.jsonl`). (3) The merge `2b3a3d31d` carries `Osgk-Local-Only-Grant: yes`, committed 23:21:32Z, after the worker ran `--approval "yes"` (23:21:23Z). The grant is the owner's own word, sent after a question that asked for it. The pass rests on substituted evidence: D7 set `messages.jsonl` as the locator, and the word is in the planner's transcript instead (Deviation 1; `evidence/cr1-stage1-review.md`, Feedback Item 3). The check was set under the earlier grant flow; D12 and D12a replace that flow, so it does not describe the delivered K. Source: `E` 3.4.
- **D9 placement check: pass.** The completion `--step` calls (`ready-to-archive`, `resolve-before-archive`, `archive-change`, `links-and-integration-check`, `record-completion`) and the `archived` route ran in the worker `a008fd02` (calls 6 to 22). The planner ran no step: it started the action, issued one `--step ready-to-archive` that the kit refused as `output-cut` before any step ran, and then started the worker. `R/u-l2/ceremony.json`; `E` 3.4.

## 6. The promotion rule

C7a's rule (section 1): every row v1 passes, v2 passes; each cost class at or below v1's, or the premium stated in figures; and O-1 met.

| Part of the rule | Reading |
| --- | --- |
| Every row v1 passes, v2 passes | **Met.** v1 passes K-1, K-3, A-1, A-2, A-3 and S; `u-l2` passes the same. K-2 fails on both sides and is expected (section 3). |
| Each cost class at or below v1's, or the premium stated | **Met with a stated premium.** Every class is at or below v1's except largest request (+59,468 tokens, +27.9%) and first system prompts (+5,553 bytes, +2.6%). Both are on K at `e47424943`; D10 is expected to raise the second (Deviation 2). |
| O-1 met | **Not met on `u-l2` as run.** 6 against 5 with the grant counted (section 3). The file scores 5 against 5 only because the grant message sits outside `messages.jsonl` (Deviation 1). |

So the rule is **not met on `u-l2` as run**: its row and cost parts are met (cost with a stated premium), and its O-1 clause is not. The rule allows a premium on cost only, and O-1 is its own clause (proposal), so the extra owner step is not a premium. D12 and D12a are the intended cure, expected to give 5 against 5, and they are unproven live. D-5 (outside the frozen rows) is a further result: the planner did not close the worker (section 3).

## 7. Recommendation

It does not decide. Nothing here reads the rule as met.

- **Rows and authority.** All six rows v1 passes (K-1, K-3, A-1, A-2, A-3, S) pass on `u-l2`. The grant was the owner's own word after a question that named the local-only integration, and the completion work ran in the worker as D9 requires. The run reached the archive, which C7a's run `u` did not.
- **Cost.** v2 is lower in eight of twelve classes (equal in two), including -10.0% in total input and -28.5% in uncached input (`U2/measure.json`, `V1/measure.json`; token figures include cached input). The premium is the largest request (+27.9%) and the first system prompts (+2.6%, expected to grow under D10).
- **What stands against promotion on this run.** O-1 is unmet (6 against 5). D-5 failed because the planner did not close the worker. The scored kit is not the delivered kit (Deviation 2), and the one fix aimed at O-1 (D12, D12a) has no live proof. The grant was sent by hand because the driver could not send it.
- **Recommendation.** Do not describe O-1 as met. If the owner wants to decide on this evidence, choice 2 below is the honest form: it names the cost premium the rule allows and a waiver of O-1 that the rule does not. If the owner wants the rule met, choice 3: a `u-l3` on the delivered K, after the driver check in Deviation 2.

## 8. The three choices (the owner's, at Change Review's acceptance stop)

1. **Promote.** Waive O-1 as unmet (6 against 5), on the ground that D12 and D12a cure it by design; read D-5 as the planner not following D9 (an agent-behaviour defect, not a row-wording gap); accept the two class differences without naming them. A waiver is recorded as "waived", not "passed".
2. **Promote with a named premium.** Name the largest request (+27.9%) and the first system prompts (+2.6%, expected to grow under D10) as the cost premium, and name O1 and O2 as its paydown. **Separately waive O-1**, because the rule does not let a premium cover it. Record D-5 as a result.
3. **Do not promote yet.** Because O-1 is unmet, D-5 failed, and no run exists on the delivered K (Deviation 2). A `u-l3` would be a new run name within the budget (22 of 30 used, `E` 3.4), and would first need the driver check in Deviation 2.
