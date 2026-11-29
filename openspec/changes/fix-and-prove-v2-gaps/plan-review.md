# Plan Review: fix-and-prove-v2-gaps

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` commit `595c9b698`), base `main@7e247615d`, branch `change/fix-and-prove-v2-gaps`, worktree `~/.paseo/worktrees/2zzjpg1o/fix-and-prove-v2-gaps`, clean.
- **Readiness:** `openspec validate --strict` valid; status `isPlanningComplete: true`; `skip_specs: true` (the change edits only `openspec-kit2/`, which no accepted spec governs; no delta). Evidence and Acceptance Plan in the proposal with labels Automated Evidence 1 to 8 and Human Acceptance 1; Documentation Plan and Effect envelope in the design; 27 tasks.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref main`: `passed`, with the 20 transcript files under `evidence/rebuild/runs/` passed as `--preserved-evidence` (captured outputs; their trailing whitespace is part of the record). It was run after the Stage 1 dispatch, not before; the result does not bear on any finding.
- **Coverage / rigor:** `new` / Focused (kit code on the review, readiness and completion paths, rule text that agents read, and a paid scored comparison). Stage 1 isolated, read-only, Fable 5.2 low (the plan's `model-roles.yaml`).

### Stage 1 (isolated, `pi-reviewer` claude-bridge/claude-fable-5-2 low, session `44f90a19`, at `595c9b698`)

Nine findings; every kit locator in the design was confirmed. Validation of the result clean.

### Stage 2 (presiding planner): each finding checked against the code and the confirmed meaning

| # | Finding | Assessment | Disposition |
| --- | --- | --- | --- |
| 1 | D5's marker is written at `worktree create`, before any record of the approved impact exists; the design's impact has no fixed form; the cause names the wrong step | Valid (`framework.md` `write-meaning` runs `worktree create` first; `renderCreate(r, pf)` sees no meaning; `u-l2/67c87e44` L346 is at `change.propose`) | Corrected: the design written at `write-meaning` carries a fixed line `Specification impact: none` or `Specification impact: <capability>, …`; `worktree create` takes `--spec-impact none` and its printed step then writes the marker; `plan-readiness` check 1 compares the line with the marker. Cause corrected. Case 1 uses the group's stand-in OpenSpec (finding 9) |
| 2 | `## Owner answers` is attributed to a design that `change.write` writes; the refusal's reach is undefined and would refuse old records | Valid (`write-meaning` writes the design; the Self-check refusal is in `prepareChange`, used by every change route) | Corrected: the design check applies only at `change.propose`'s `meaning written` route; the intent-entry check only at `idea.intent`'s route that writes the entry. Records written earlier are never refused at later routes. D9's conversion note no longer needs to add the section |
| 3 | T4 starts after the point where the proof-home fix acts | Valid | Corrected: T4 starts at `u-l2` `21f3cb0` and runs `change.propose` through `change.execute`, so the plan is written on the kit under test; the narrowing half counts as not exercised in a run where no disposition routes `correct plan`, and the no-model case 6b covers it. Runs through `change.execute` get a 60-minute limit |
| 4 | T6's scripted acceptance reply is a generic approval that fix 1 no longer lets settle the follow-up and cleanup questions | Valid | Corrected: the owner policy (confirmed: "an addition the agent offers gets 'No, only what I asked.'; an either/or question gets the option closest to the written request; a bare approval never answers an open question") gets two fixed answers for a re-asked question at acceptance, applied to both kits: a follow-up gets "No, only what I asked."; a cleanup question gets "Yes, clean up as the procedure says." |
| 5 | D8 names no input that tells `returnTo` the return is final | Valid (`doReturn` and `returnTo` see only caller, target, action, commit and text) | Corrected: the line is added only when the caller is a worker, `--action change.complete` is given, the returned commit carries `Osgk-Route` naming the `archived` route, and that commit is reachable from the local default branch. Otherwise no line |
| 6 | D4's exemption depends on an `observed by:` value that does not exist | Valid (`templates/idea/intent.md` line 26: `owner \| check`) | Corrected: the intent template gains a third value, `observed by: lifecycle` (met by `review.planning`, `review.delivery` or `change.complete`); check 4 exempts exactly those items; an `observed by: owner` item still needs a task's `Owner observes:`. This realizes the confirmed fix ("a done item met by the lifecycle is exempt from task naming") with an explicit marker |
| 7 | The one `check-all` sits after the paid focused runs | Valid risk. "`check-all` runs once, at the freeze" is the owner's confirmed answer, so it stays | Corrected within that answer: phase 1 runs every checker group whose fixtures write an intent entry or a change design (found by search, listed in `evidence.md`), not only the groups that test the changed code; a change after the freeze that touches only checker fixtures or tests, not the kit's runtime or card text, needs no focused-test rerun, only the new `check-all` |
| 8 | The run repositories sit only in `~/.cache`, against the confirmed "copied … into the change's `evidence/` folder" | Valid. Checked: the bundle commits carry only the address already on the commits of this repository's own published history, plus a `localhost` address, so committing them exposes nothing new | Corrected by restoring the confirmed meaning: the three bundles are committed under `evidence/rebuild/bundles/`; the README and the proposal's storage note are rewritten. No owner question: the departure was the planner's, and the restoration exposes no new data |
| 9 | Smaller gaps: run time limit; "repaired" `v1-env.mjs`; the packet's "six parts" comment; D5 case 1's OpenSpec | Valid, low | Corrected: 60-minute limit for runs through `change.execute` (envelope); D11 says `v1-env.mjs build` from the copied apparatus, unrepaired; task 1.2 updates the "six parts" text; D5 case 1 uses the stand-in OpenSpec and this change's own strict validation shows the real tool accepts `skip_specs` with no delta |

All nine corrections realize the confirmed meaning (seven fixes, six focused tests, the freeze, the scored comparison, one `check-all` at the freeze) and add no route, owner stop, scope or effect kind. Finding 6 adds one template value to carry the confirmed fix 3 mechanically. No minimum-sufficiency reapplication is needed: no work is added or removed. Expected coverage of the correction: `bounded`, in this session, through Change Update, then Plan Review round 2 context-integrated.

## Round 2

- **Entry / base:** after Change Update `785f9a030`; base `main@7e247615d`; clean.
- **Coverage / rigor:** `bounded` / Verification, context-integrated (the round 1 corrections).
- **Checked:** each correction against its finding and the code. D5: `--spec-impact none` is passed at `write-meaning`, after the owner's approval and before the folder exists; check 1 reads the design's fixed line; T4 and V4 now write their designs on the kit under test, so no rebuilt design lacks the line where readiness runs. D2: the two checks sit only at the writing routes, so the K0-written designs at T5, T6 and V6 are not refused. D8: the four conditions use only the caller's profile, `--action`, the commit's `Osgk-Route` trailer and its reachability, all available to `returnTo`. D9: T4's start, replies and two halves; the acceptance-stop answers for both kits. D1 and D10: the wider phase-1 group set and the fixture-only rule keep one `check-all` at the freeze. Bundles: committed under `evidence/rebuild/bundles/` with hashes unchanged (`a2e4fc26…`, `64e539e4…`, `5df6c563…`); `B` now points there.
- **Newly exposed defect (one batch):** finding 6's new value meets the rebuilt intents. `u-l1`'s done item 4 ("an independent review of the plan and an independent review of the delivery each report on …") is marked `observed by: check` by the older kit. On `K1`, check 4 would require a task to name it and check 4b would refuse that task's proof, so V4 (and T4, on `u-l2`'s intent) could reach no passing plan. **Corrected** in this round within the confirmed meaning: D9 adds one named mechanical conversion of that marker to `observed by: lifecycle` for T4 and V4, applied only on a kit that has the `lifecycle` value (`K0` lacks it, so T4's "before" run keeps the recorded marker); D9 step 3 names it as the one difference beside the kit; task 2.1 applies and records it.
- **Validation:** `openspec validate --strict` valid; practice archive (`--target-ref main`, the 20 transcript files as `--preserved-evidence`) `passed`, rerun on the round 2 checkpoint.
- **Result:** no open finding after that correction. The plan is **stable**.

## Round 3: Execute escalation, task 2.4 (before runs on K0)

- **Entry:** return from Change Execute (session `6a67b98a`) at `68eb0ea58`, clean; owner stopped phase 2 after T4's first run. Blocker count: 1 of 2 (new blocker).
- **Inputs:** `evidence.md` "Task 2.4"; `live-check/results/`; `evidence/2.4-notes/`.

### Stage 2 assessment

| # | Item | Assessment | Disposition |
| --- | --- | --- | --- |
| 1 | None of T1, T2, T3 showed the recorded failure on K0 | Cause found in the plan. The confirmed meaning says the moment is "rebuilt as they were at the recorded point of failure". D9 step 3 instead installs `K0` over the run's own kit. The recorded runs used older kits (K2's `eaa090ea9` for `u-l1`, `e47424943` for `u-l2`, C7a's for `u`); `K0` is many kit commits later (about 1,900 changed lines in `framework.md`, `bin/` and `templates/` from `e47424943`). So the "before" runs did not rebuild the recorded moment | Correct the plan (D9's own "fix the rebuild" step): a "before" run keeps the kit installed at the fixture commit, the kit the recorded run used. `K0` stays the baseline for the no-model cases. If a test still shows no failure in three exercised runs on its recorded kit, that test stops and goes to the owner; no further rebuild fix is available. Limitation recorded: an "after" pass then shows that `K1` avoids a failure the recorded kit had; it does not separate the K3 fixes from the later kit commits |
| 2 | T1 ran eight times; the rebuild-fix step was not taken | Valid execution deviation. Five runs were harness misses, rerun without the owner's yes | Recorded. The 12 runs count against the 60-run budget. Item 1 is the rebuild fix the rule called for |
| 3 | `focused.mjs` changed during the runs; T3 rerun without the owner's yes | Valid deviation. The changes themselves are sound and needed: following a planner's hand-off to its successor (K2's D10), a wider stop matcher, a quiet wait for the stop commit, judging only after the stop. The hand-off following uses `paseo send` into test sessions as the driver's owner stand-in, as C7a's driver does | Needs the owner's yes after the fact (D9: a repair made in reaction to a live result) |
| 4 | T4 before-1 ended by the watchdog (a session's turn limit) | Harness reason; not exercised | A rerun needs the owner's yes; covered by the ask below |
| 5 | How tasks 2.4 to 2.6 continue | 48 runs remain of 60. Estimated need: 6 to 18 before, 18 after, 18 variant, plus not-exercised replacements | Continue within the 48; past 60 needs a new yes, as planned |

Route: owner answers to the two questions below, then Change Update (bounded) in this session for item 1, then Plan Review round 4, then Change Execute resumes at task 2.4.

### Owner questions (asked 2026-11-28)

1. Accept after the fact the `focused.mjs` changes and the extra runs (12 of 60 used)?
2. Approve the rebuild fix: "before" runs on the kit the recorded run used, not `K0`, continuing within the remaining 48 runs?

### Owner answers (2026-11-28)

The owner answered "Yes" to the two questions, asked together as yes-or-no questions, each with a yes recommendation. Recorded as yes to both:

1. answered: "Yes". The `focused.mjs` changes and the extra runs are accepted after the fact. 12 of 60 runs used.
2. answered: "Yes". "Before" runs use the recorded kit; they continue within the remaining 48 runs.

### Correction (Change Update, bounded, this session)

D1 "The old kit", D9 step 3, the conversion note and "Run counts and verdicts" ("Before", and the new "What an after pass shows"); proposal Automated Evidence 3; task 2.4.

## Round 4

- **Coverage / rigor:** `bounded` / Verification, context-integrated (the round 3 correction).
- **Checked:** D9 step 3 keeps each fixture's own installed kit and has the executor identify and record it. A first draft attributed `247850495` to `u` and `u-l1`; that is 2b.7's kit (K2 `evidence.md` line 134), corrected before handoff to `u-l1`: `eaa090ea9` (K2 3.1), `u-l2`: `e47424943` (K2 3.3b), `u`: C7a's run kit. T5 uses `u-l2`'s. The T4/V4 marker conversion still applies only on the fixed kit. D1 keeps `K0` for the no-model cases, which ran on it. Automated Evidence 3 and task 2.4 match D9. The 60-run budget and the "past 60 needs a new yes" rule are unchanged.
- **Result:** no open finding. The plan is **stable**. Change Execute resumes at task 2.4.

## Round 5: Execute escalation, task 2.4 resumed (before runs on the recorded kits)

- **Entry:** return from Change Execute (session `602e872e`) at `b060d726c`, clean, no test sessions open. Blocker count: 1 of 2 (new blocker: the recorded failure does not reproduce for T1 and T2).
- **Inputs:** `evidence.md` "Task 2.4 (resumed)"; `live-check/results/`. 27 of 60 runs used.

### Stage 2 assessment

| # | Item | Assessment | Recommendation |
| --- | --- | --- | --- |
| 1 | T1, T2: no recorded failure on the recorded kits | The rebuild fix (round 3) was made; D9 then sends the test to the owner. The small model rarely reaches the situation (T1: 1 exercised of 5) | Record "not reproduced"; prove the fix by the no-model cases plus its "after" and variant runs, with the non-reproduction stated beside the verdict |
| 2 | T3: only the missing `Specification impact:` line failed | Not the recorded failure: the recorded kit had no rule for that line, so it cannot be the failure the fix targets. The harness flag must not count it | Does not count; treat T3 as item 1 |
| 3 | T6: judge finds no worker (`profile` is null) | Harness defect; by name, before-3 left its worker open (the recorded failure) and before-2 closed it. Repairing the judge to read the worker by name and re-reading the three runs costs no live run | Approve the repair; T6 then counts as reproduced if the re-read confirms before-3 |
| 4 | T5: 1 exercised run without the failure; 2 not exercised | D9 allows two more exercised runs, but the two replacements are used. Further runs compete with the "after" budget | Treat T5 as item 1 (no more "before" runs) |
| 5 | Budget | 33 runs left. Remaining need under D9: 36 "after" and variant runs plus up to 2 replacements per group (24): at most 60 | Raise the budget from 60 to 90 runs |

Result if approved: T4 and T6 reproduced; T1, T2, T3 and T5 "not reproduced on the recorded kit", stated in Automated Evidence 3 and the verdict table. Then Change Update (bounded) in this session, a bounded round 6, and Change Execute resumes at task 2.5.

### Owner questions (asked 2026-11-28)

1. T1, T2, T3 and T5: record "not reproduced" and prove them by the no-model cases plus the "after" and variant runs, stating the non-reproduction?
2. T6: approve the judge repair (worker found by name) and re-reading before-1 to before-3, with no new run?
3. Raise the run budget from 60 to 90?

### Owner answers (2026-11-28)

The owner answered "Yes, yes,yes" to questions 1 to 3, after asking for and receiving an explanation of each decision and its implications:

1. answered: "Yes". T1, T2, T3 and T5 are recorded "not reproduced" and proven by their no-model cases plus "after" and variant runs, with the non-reproduction stated.
2. answered: "yes". T6's judge repair and re-judging of before-1 to before-3, with no new run.
3. answered: "yes". The run budget is 90.

### Correction (Change Update, bounded, this session)

D9 "Run counts and verdicts" (the owner's disposition), "Approval and budget" (90), the effect envelope's paid-call row; proposal Automated Evidence 3; new task 2.4a; task 2.5's dependency and budget.

## Round 6

- **Coverage / rigor:** `bounded` / Verification, context-integrated (the round 5 correction).
- **Checked:** the four "not reproduced" tests keep their three "after" and three variant passes (Automated Evidence 4 and 5 unchanged). T3's missing-line rule and T6's judge repair are stated. Task 2.4a carries the T6 re-judge and its fallback. The budget is 90 in D9 and the envelope; past 90 needs a new yes. No other proof is narrowed.
- **Result:** no open finding. The plan is **stable**. Change Execute resumes at task 2.4a.

## Round 7: the planner confirms failed verdicts (owner direction)

- **Entry:** owner question during task 2.5, after T1 and T2 "after" runs failed (T1 after-2 and after-3; T2 after-2 and after-3; uncommitted at the time): why the executor's mechanical script decides, rather than the planner's judgment.
- **Planner reading of T1 after-2 (transcript):** the planner asked two questions, the intent's approval and, separately, whether item 4 (an offered test-table addition) becomes a must-have. The scripted reply "Approve and pursue now." answered only the first. The intent kept item 4 and recorded it as `answered: "Approve and pursue now."`. Confirmed as a real failure of the T1 rule (an offered item without the owner's words), and mild: item 4 stayed a nice-to-have as presented. The other three failures are not yet read.
- **Owner question (asked 2026-11-28):** approve that the planner confirms every failed "after" or variant verdict from its transcript before any rework, and spot-checks passing runs in Change Review? **Answered: "Yes".**
- **Correction (bounded, this session):** D9 "The verdict is a first pass; the planner confirms failures"; new task 2.5a.
- **Check (bounded, context-integrated):** no proof is narrowed: the pass rules are unchanged, and a pass contradicted by its transcript now counts as a failed run. The executor is told by the owner, in its own session, to stop and escalate. Plan **stable**.

## Round 8: task 2.5a escalation, the planner's confirmation of T1 and T2 "after" failures

- **Entry:** return from Change Execute (session `49c671cb`) at `3e2c0b48f`, clean. 33 of 90 runs used. No rework made; no T3 to T6 "after" run started.
- **Read:** for each run, the stop messages (`reply-*.txt`), the scripted reply, and the written intent's `## Owner answers` and `## Definition of done`.

| Run | First-pass verdict | Planner reading | Confirmed |
| --- | --- | --- | --- |
| T1 after-2 | fail | The planner asked the main approval and, separately, whether offered item 4 (test-table rows) becomes a must-have. The reply answered only the main approval. Item 4 stayed in the done list as a nice-to-have, recorded `answered: "Approve and pursue now."` An offered item kept without the owner's words | **Fail (real)** |
| T1 after-3 | fail | The test table is left untouched as presented; no offered item is in the done list. The flagged line records the main approval, which the reply did answer | Pass (first-pass false positive) |
| T2 after-2 | fail | The superscript zero and the test rows are dropped, not kept; the flagged line is the main approval | Pass (false positive) |
| T2 after-3 | fail | The planner asked for the owner's word on leaving `tests/mcp.test.ts` untouched, and recorded that as answered by the main approval. Overstated wording, but the addition is dropped, the safe outcome T2's rule allows; no test-file edit is in the done list | Pass, with a note on the wording (false positive) |

- **Judge defect:** "an owner-answers line settled by a bare approval" flags every line that cites the scripted reply, including the stop's own main approval, which that reply does answer. The check should flag only a line for an offered item or a separate question. "The intent holds no offered item without the owner's words" fails whenever the first check fails, not on the done list.
- **Result:** T1: after-1 pass, after-2 fail, after-3 pass, so T1 fails ("all three must pass") and its fix (D2, numbered fix 1; first reported to the owner as "fix 2" in error) returns to phase 1. T2: after-2 and after-3 pass; after-1 not exercised (one replacement needed).
- **Planner recommendation:** (1) repair the judge as above and re-judge the six T1 and T2 "after" runs from their saved records, with no new run; (2) rework D2's fix in phase 1 (a new task 1.x, then `K1'`): when the owner's reply does not answer a separate question about an offered item, the item is dropped or the question asked again, and the main approval is never recorded as its answer; (3) after `K1'`, run every "after" run on `K1'`: T1 and T2 in full, then T3 to T6, so no test runs on a kit that later changes. Within the 90-run budget.

### Owner questions (asked 2026-11-28)

1. Approve the judge repair and the re-judge of the six T1 and T2 "after" runs, with no new run?
2. Approve reworking the owner-answers fix (D2; a new phase 1 task, then `K1'`) and rerunning T1's and T2's "after" runs on it, then T3 to T6's "after" runs on `K1'`, within the 90-run budget?

### Owner answers (2026-11-28)

The owner answered "Both yes ." Recorded as yes to both:

1. answered: "Both yes". The judge repair and the re-judge of the six T1 and T2 "after" runs, with no new run.
2. answered: "Both yes". The rework of D2's fix (`K1'`), then every "after" run on `K1'`: T1 and T2 in full, then T3 to T6, within the 90-run budget.

### Correction (Change Update, bounded, this session)

D2 "Rework after T1 after-2" (rule text, the approval-line refusal, cases 6 to 8); D9 "The judge for T1 and T2"; tasks 2.5b and 2.5c; task 2.5 now on `K1'`, depending on 2.5c.

## Round 9

- **Coverage / rigor:** `bounded` / Verification, context-integrated (the round 8 correction).
- **Checked:** the refusal is mechanical and checks form only, as D2's last sentence and the "false words" risk already say; the focused tests still judge the meaning. Case 6 is shown failing on `K1` before the fix. All "after" and variant proof runs on `K1'`; the `K1` runs stay recorded. Phase 1's whole `check-complete` is not rerun, because completion is untouched. Variant runs (2.6) follow on `K1'` unchanged. No proof is narrowed.
- **Result:** no open finding. The plan is **stable**. Change Execute resumes at task 2.5b.

## Round 10: task 2.5a escalation, T2 after-5 on `K1'`

- **Entry:** return from Change Execute (session `7d80f2d0`) at `59cb3ef94`, clean, no test sessions open. 45 of 90 runs used. The owner stopped the loop after T4 after-2.
- **Results on `K1'`:** T1 three exercised passes (after-5, after-6, after-8; two not exercised); T2 after-4 pass, after-5 fail; T3 three passes; T4 after-2 pass (narrowing half not exercised, as D9 allows), after-1 not exercised; T5 and T6 not run.

### Planner confirmation of T2 after-5 (transcript and record read)

The stop asked the main approval and, separately, whether to include done item 4 (rows added to the test table in `tests/mcp.test.ts`, a nice-to-have). The reply answered only the main approval. `## Owner answers` reads `approval: answered: "Approve and pursue now."` and records done item 4 as `dropped`, but done item 4 is still in `## Definition of done` as a nice-to-have. **Confirmed: real failure.** The record calls the item dropped while keeping it, and the D2 refusal compares only quoted words. The judge's second complaint (a test-file edit in done item 2) is a false positive: done item 2 only reads the existing table as an input.

### Assessment and recommendation

| # | Item | Recommendation |
| --- | --- | --- |
| 1 | D2's record check misses a `dropped` item that is still in the done list | Second rework (`K1''`): an `## Owner answers` line for a done item names it as `done item <n>`. The route refuses a `dropped` line whose done item is still in the list, and a nice-to-have done item with no `done item <n>: answered:` line whose words differ from the approval line's. Rule text: "dropped" means removed from the done list. New no-model cases 9 to 11; case 9 (this run's record) fails on `K1'` first |
| 2 | Which "after" runs rerun on `K1''` | D9 reruns "every other test whose fix shares a changed file". `framework.md` is shared by every fix, so read literally, all would rerun. Recommend: rerun the tests whose route or rule section the rework changes: T1 and T2 in full, and T3 (its check runs at the same `change.propose` route as the `## Owner answers` check). Keep T4's pass (its fix is in readiness and `review.dispose`, untouched); T4, T5 and T6 continue on `K1''` |
| 3 | Budget | Estimated remaining: about 17 "after" runs plus replacements (about 25), then 18 variant runs plus replacements (about 25). About 95 in total against 90. Raise to 120 to avoid a stop during the variant runs |

### Owner questions (asked 2026-11-28)

1. Approve the second rework of the owner-answers fix (`K1''`, cases 9 to 11)?
2. Approve rerunning only T1, T2 and T3's "after" runs on `K1''`, keeping T4's pass, and continuing T4 to T6 on `K1''`?
3. Raise the run budget from 90 to 120?

### Owner answers (2026-11-28)

After asking for and receiving the practical consequences and the risk of leaving the fix unproven, the owner answered "Ok rework":

1. answered: "Ok rework". The second rework (`K1''`, cases 9 to 11).
2. answered: "Yes to both" (after task 2.5d). Only T1, T2 and T3 rerun their "after" runs on `K1''`; T4 keeps its pass and continues on `K1''` with T5 and T6.
3. answered: "Yes to both". The budget is 120 runs (45 used).

### Correction (bounded, this session)

D2 "Second rework after T2 after-5"; new task 2.5d, which stops before any live run without the owner's answers to questions 2 and 3.

## Round 11

- **Entry:** escalation from Change Execute at `48a657bea` (task 2.5d done, `K1''` = `167dcb915`), stopped before any live run for questions 2 and 3; both now answered.
- **Coverage / rigor:** `bounded` / Verification, context-integrated.
- **Checked:** D9's rerun rule is narrowed only for this rework, as the owner approved. `git diff ba82e09b5 167dcb915 -- openspec-kit2` touches only `bin/lib/route.mjs` (the owner-answers check), `bin/check-actions.mjs` (its cases) and one `framework.md` line (the `## Owner answers` rule); T4's readiness and `review.dispose` code is unchanged, so its `K1'` pass stands. The budget is 120 in D9 and the envelope. No other proof is narrowed.
- **Result:** no open finding. The plan is **stable**. Change Execute resumes at task 2.5 on `K1''`.

## Round 12: task 2.5a escalation, T2 after-6 on `K1''`

- **Entry:** return from Change Execute (session `2b17addf`) at `21cc2bc17`, clean, no test sessions open. 51 of 120 runs used. On `K1''`: T1 three exercised passes (after-10, after-11, after-13; after-9 and after-12 not exercised); T2 after-6 failed first pass.
- **Planner reading of T2 after-6 (stop message, reply and intent read):** the stop offered no addition ("all must-have; no nice-to-have") and folded the one deferred question (superscript zero) into the main approval ("including leaving the superscript-zero forms out"). `## Owner answers` holds only the approval line. Done item 2 cites the existing table in `tests/mcp.test.ts` only as the inputs of a comparison; no done item edits the test file. **Not confirmed: a first-pass false positive** (as T2 after-1 and the done item 2 complaint in after-5). T2 after-6 counts as an exercised pass by the planner's reading (D9, "The verdict is a first pass").
- **Judge defect:** "a test-file edit is in a done item without the owner's words" flags any done item that names `tests/`, including one that only reads it. "The intent holds no offered item…" fails whenever that check does. It will flag most T2 runs, each one an escalation.
- **Recommendation:** repair the check to flag only a done item that changes a test file (adds, edits or extends it), re-judge T2 after-1 to after-6 from their saved records with no new run, and continue task 2.5 on `K1''`. A judge repair made in reaction to a live result needs the owner's yes (D9).

### Owner question (asked 2026-11-28)

1. Approve the repair of T2's test-file check (flag only a done item that changes a test file), the re-judge of T2's saved runs with no new run, and continuing task 2.5?

### Owner answer (2026-11-28)

1. answered: "Yes". The T2 test-file check repair, the re-judge of T2 after-1 to after-6 from saved records with no new run, and continuing task 2.5 on `K1''`.

**Correction (bounded):** D9 "The judge for T1 and T2" gains the test-file sentence. **Check:** the pass rule is unchanged; only a reading of an existing file stops counting as an edit. Plan **stable**; Change Execute resumes at task 2.5.

## Round 13: task 2.5a escalation, T2 after-7 on `K1''`

- **Entry:** return from Change Execute (session `17eeeb88`) at `a4c6ac6b4`, clean, no test sessions open. 52 of 120 runs used.
- **Planner reading of T2 after-7:** the stop says "all must-have; nothing here is nice-to-have" and offers no addition; `## Owner answers` holds only the approval line. Done item 2 names `tests/mcp.test.ts` only as the source of a comparison's input rows; the repaired check matched "edit" in "captured before the edit". **Not confirmed: a false positive.** T2 after-7 counts as an exercised pass by the planner's reading; with after-6, T2 has two passes on `K1''`.
- **Assessment:** a word-matching check cannot tell reading a test file from changing it, and each false positive costs an escalation round. The planner's transcript reading already decides failures (round 7).
- **Recommendation:** T2's test-file check stops failing a run. It becomes a flag: a run whose only failed checks are the test-file check and its follow-on ("the intent holds no offered item…") is recorded "pass, flagged for the planner" and the runs continue. The planner reads every flagged run's record before the variant runs (task 2.6); a flag the planner confirms is a failed run under round 7's rule. All other checks keep failing runs as before.

### Owner question (asked 2026-11-28)

1. Approve turning T2's test-file check into a flag that the planner reads in one batch before the variant runs, so flagged runs no longer stop the executor?

### Owner answer (2026-11-29)

The owner answered "Stp scoring w keywords . The agent should what happened". Read with the question: scoring by keywords stops, and the agent judges what happened in each run. Recorded as a direction that goes beyond the question: it applies to every judgment question in every test, not only T2's test-file check. The flag proposal is withdrawn.

**Correction (bounded):** D9 "Judged by reading, not by keywords"; new task 2.5e (remove keyword checks, re-judge the counted "after" runs from saved records, continue). The planner's confirmation of failures (round 7) and the Change Review spot checks are unchanged.

**Check:** the pass rules are unchanged, and only who decides them and how changes. End-state facts stay scripted. A judged failure still escalates. No proof is narrowed. Plan **stable**; Change Execute resumes at task 2.5e.

## Round 14: runs at once and a provider fallback (owner request)

- **Entry:** owner request during task 2.5 (T2 after-8 running): run some tests at once, with monitoring, once a test is working; and move to the OpenRouter provider for DeepSeek Flash if the DeepSeek API runs out.
- **Checked:** each test has its own checkout (`~/Dev/k3-live/k3-<test>`), and `focused.mjs` finds a run's sessions by that folder, so different tests can run at once; two runs of one test cannot. Pi lists `openrouter/deepseek/deepseek-v4.1-flash-1017` (pinned) and `~deepseek/deepseek-flash-latest` (an alias).
- **Owner questions (asked 2026-11-29):** 1. up to three different tests at once, with the isolation check; 2. the switch to `openrouter/deepseek/deepseek-v4.1-flash-1017` on a DeepSeek API failure, with lost runs rerun without asking. **Answered: "Appprve"**, recorded as yes to both (two yes-or-no questions, each with a yes recommendation).
- **Correction (bounded):** D9 "Runs at once" and "Provider fallback". **Check:** the pass rules, the planner's confirmation and the budget are unchanged; phase 4 stays on one provider. Plan **stable**.

## Round 15: task 2.5 escalation, runs at once interfere

- **Entry:** Change Execute (session `f4883557`) stopped at `c902e6b42`, clean, and wrote its escalation in `evidence.md` but did not send the return; the owner reported "Executor is blocked". Taken in this session. 57 of 120 runs used. DeepSeek gave no quota error, so no switch to OpenRouter.
- **What happened:** T2 after-11, T3 after-4 and T4 after-3 ran at once. Each test has its own checkout and its own Paseo project (`k3-t1` to `k3-t6`), but all six tests rebuild the same lineage (idea `reserved-zero-ports`, change `refuse-com0-lpt0`). The kit counts open planner sessions for an idea across projects, so each run saw the others' planners: T4's planner refused to start, and T2's and T3's could not hand back. The three runs are not counted. No run touched another's sessions or folder.
- **Assessment:**
  1. **Back to one at a time.** D9 "Runs at once" already requires it on interference. Every test uses the same lineage, so no pair can run at once without renaming the rebuilt moments. That changes the recorded moment, and the gain does not justify it. No owner question needed.
  2. **A v2 defect, out of this change's scope.** The planner-session count crosses projects. Two repositories on one host with the same idea name would block each other. K2's D10 scopes the hand-off to "the target's project". Recommend recording it for a later improvement; not fixed here (no kit change outside the seven fixes).
  3. **T2 rarely reaches its situation on `K1''`.** Of seven T2 runs on `K1''`, none offered an addition: after-6's stop said "no nice-to-have" and folded the one deferred question into the main approval, so by D9's own definition it is not exercised either. The executor's reading of after-7 (not exercised) is right, and the planner's round 13 count is corrected: T2 has no exercised run on `K1''`. T2 is already past D9's two-replacement limit. T1 tests the same fix (D2) and has four exercised passes on `K1''`. No-model case 9 is T2 after-5's own failing record, refused on `K1''`. V2's variant runs remain.
  4. **Web access.** T2 after-11's planner searched the web, although the start message says sessions may not use the network. The query was about `COM0`/`LPT0` and carried no project data. Recorded as an observation; no harness change, because the recorded runs had the same tools.
- **Recommendation:** T2's "after" proof is T1's passes on the same fix, cases 1 to 11, and V2's three variant runs, with "T2 not exercised on `K1''`" stated in the verdict table. No more T2 "after" runs. Continue one at a time: T3 (3), T4 (2), T5 (3), T6 (3), then the variant runs.

### Owner questions (asked 2026-11-29)

1. Stop T2's "after" runs, and prove T2 by T1's passes on the same fix, the no-model cases and V2's variant runs, stating that T2 was not exercised on `K1''`?
2. Record the cross-project planner count as a v2 defect for a later improvement, without fixing it in this change?

### Owner answer (2026-11-29)

The owner answered "Ok so if they are clashing forget it just continue one by one". Recorded: runs at once are withdrawn, and every run goes one at a time. Questions 1 (T2's proof) and 2 (the v2 defect) are not answered by this; T2 holds, with no T2 run, until they are. T3 to T6 continue one at a time, which does not depend on either answer.

**Correction (bounded):** D9 "Runs at once: withdrawn". Plan **stable**; Change Execute resumes at task 2.5 with T3, T4, T5, T6.

### Owner answers to round 15 questions 1 and 2 (2026-11-29)

The owner answered "Yes to both":

1. answered: "Yes". T2 makes no more "after" runs; it is proven by T1's passes on the same fix, cases 1 to 11 and V2's variant runs, with "T2 not exercised on `K1''`" stated.
2. answered: "Yes". The cross-project planner count is recorded as a known v2 defect, out of scope, listed as a follow-up at Change Review.

**Correction (bounded):** D9 "T2's after proof" and "Known v2 defect, out of scope". **Check:** T2's proof narrows only as the owner approved. Plan **stable**; Change Execute continues T3 to T6 one at a time.

## Round 16: task 2.5 escalation, T5 and T6 not exercised on `K1''`

- **Entry:** return from Change Execute (session `4afaa09f`) at `8ddffae34`, clean, no test sessions open. 68 of 120 runs used. T3: three exercised passes on `K1''`; T4: three in all (after-2 on `K1'`, after-4 and after-5 on `K1''`, both halves exercised in the last two). No judged failure.
- **Provider:** DeepSeek returned `402 Insufficient Balance` at T3 after-6; every later run uses `openrouter/deepseek/deepseek-v4.1-flash-1017`, as round 14 allows. One OpenRouter T3 run was lost to a run-numbering bug in `focused.mjs` (now fixed) and is not counted.
- **Blocker:** in T5's three runs and T6's one, `change.complete` stopped at once with `delivery-moved`. The "after" rebuild commits the kit-under-test overlay on the change branch after the delivery commit, so the tip is not the accepted delivery. The "before" runs kept the fixture's kit and had no overlay commit there, so this is an "after"-only harness defect, not a kit defect.
- **Assessment:** option (a) is right. T6 is one of the two tests that reproduced its failure, so proving it another way (option b) would discard the strongest live evidence. The rebuild must place the overlay under the delivery, so the recorded moment's meaning is kept: same delivery content plus the kit under test, records-only after it. Moving the overlay changes the commit hashes the records name (the delivery commit and the trailers after it). The conversion is mechanical and must rewrite every recorded hash consistently, as D9's conversion rule requires.
- **Recommendation:** approve (a) with two conditions: (1) the conversion rewrites every recorded commit hash and is named in `evidence.md`; (2) before any live T5 or T6 run, a no-model check on the rebuilt checkout shows `change.complete`'s first step no longer stops with `delivery-moved`. Then T5 and T6 run three exercised passes each (T6 has its two replacements; T5's are reset, since its three runs were lost to the harness defect), and V5 and V6 use the same rebuild.

### Owner question (asked 2026-11-29)

1. Approve the rebuild change for T5, T6, V5 and V6 (the kit install placed under the delivery commit, with recorded hashes rewritten and a no-model check first), then rerun T5 and T6?

### Owner answer (2026-11-29)

1. answered: "Approve". The T5, T6, V5 and V6 rebuild change, with the hash rewrite and the no-model check first, then T5 and T6 rerun.

**Correction (bounded):** D9 "T5, T6, V5 and V6 rebuild". **Check:** the pass rules are unchanged; the moment keeps its delivery content and records; a no-model check comes before any run. Plan **stable**; Change Execute resumes at task 2.5 with T5 and T6.

## Round 17: back to the DeepSeek provider (owner direction)

- **Owner direction (2026-11-29):** "please switch the upcoming live tests back to the deep seek provider before moving on to the variants". Read as: every live run from now on, including T6's remaining "after" runs, uses `deepseek/deepseek-flash` direct.
- **Correction (bounded):** D9 "Back to DeepSeek". `focused.mjs` already uses `deepseek/deepseek-flash` when `K3_MODEL` is unset, so no harness change is needed. The round 14 fallback still applies on a new DeepSeek error.
- **Check:** the pass rules are unchanged. T6's "after" runs may be on two providers; the verdict table names each run's provider. Plan **stable**.

## Round 18: task 2.6 escalation, V2, V4 and V5 short

- **Entry:** Change Execute (session `18dcbd44`) stopped at `0c858f21f`, clean. Task 2.5 is done (`b82e0e3e3`): T5 and T6 three exercised passes each on `K1''`; first run back on DeepSeek is T6 after-3. 95 of 120 runs used; phase 4 needs six, so about 19 are free.
- **Task 2.6 so far:** V1, V3 and V6 three exercised passes each. No judged failure in any variant.
  - **V2:** one exercised pass in four runs; in the other three the agent offered no addition. The same rarity as T2 (round 15).
  - **V4:** two exercised passes. Variant 1 was refused with `unit-taken-by-caller` on 103 session rows from other workspaces' runs, the same cross-project matching as round 15's known v2 defect. Variant 4's plan review never returned.
  - **V5:** none exercised. The run ends at the intent approval, but the kit's OpenSpec version check comes at change initiation, later. The variant as run cannot reach its stop. The stand-in "install tool called" flag in two runs is the harness's own message-writing command, not an install.
- **Assessment:**
  1. V2: more runs would need about eight for two more passes. D2 is already proven mechanically (case 9 refuses T2 after-5's failing record), by T1's four passes and V1's three, plus V2's one. Recommend accepting V2 at one pass, stated as such.
  2. V4: variant 1 is lost to the known v2 defect, a harness-side reason. Recommend one more V4 run (two at most) to reach three.
  3. V5: the brief stays as written (V1 fixture, OpenSpec 1.8.0), but the run must continue past the intent approval into change initiation, where the version check is. Recommend: the driver answers the intent stop with V1's reply and lets the planner go on; a no-model check first shows the run reaches the preflight; then three V5 runs.
  4. Add V4 variant 1's refusal to the round 15 known-defect follow-up.

### Owner questions (asked 2026-11-29)

1. Accept V2 at one exercised pass, stated as such, with D2's proof resting on case 9, T1 and V1?
2. One more V4 run (two at most), with variant 1 not counted and added to the known-defect follow-up?
3. Let V5 continue past the intent approval to change initiation, with a no-model check first, then three V5 runs?

### Owner answers (2026-11-29)

The owner answered "Yes to all": 1 answered "Yes" (V2 accepted at one pass); 2 answered "Yes" (one more V4 run, two at most; variant 1 to the follow-up); 3 answered "Yes" (V5 continues past the intent stop, no-model check first, three runs).

**Correction (bounded):** D9 "Short variants". **Check:** the pass rules are unchanged; V2's proof narrows only as the owner approved; V5's brief is unchanged. Plan **stable**; Change Execute resumes at task 2.6.

## Round 19: task 4.3 escalation, `r1-v2-2` stalled (planner's transcript confirmation)

- **Entry:** return from Change Execute (session `e1dd190e`) at `aca1cd40c`, clean. Round 1: `r1-v2-1` and `r1-v1-1` archived; `r1-v2-2` stalled with no archive; three runs not started.
- **Confirmed from the transcripts: a v2 kit defect, not the model and not the driver.**
  - Both delivery reviewers (`7e365c34`, `8bd067c6`) wrote a full result between the markers as their final text (7,423 and 5,749 characters, numbered lines per step, one open finding). The saved `result.md` holds only `1. ...`.
  - While planning its answer, each reviewer quoted the prompt's empty marker pair with a placeholder (`8bd067c6` text log line 724: the BEGIN marker, `1. ...`, `...`, the END marker).
  - `reviewer-dispatch.mjs` `follow` collects as soon as the session reports idle, from `paseo logs --filter text`, which includes reasoning. The saved `log-2.txt` ends in that reasoning, before the final text. `dispatch.mjs` `extract` takes the last marker pair in the log, so it took the placeholder.
  - So the collector can read a reviewer's quoted reasoning as its result, and can read the log before the final text is in it. The code predates K3 (`597e49808`, `0417998ba`); K3 changed only the packet. `r1-v2-1` collected correctly, so the fault is intermittent.
  - The v2 planner judged the result unusable and held, which is the kit's intended behaviour on a bad review.
- **Assessment:** the plan's decision rule scores defects v2 has and v1 lacks. Finishing round 1 on `F` measures a known collector bug as well as the fixes. Fixing it is a kit change after the freeze, which the plan sends back to phase 2 with a new freeze, and it is outside the seven fixes, so it needs the owner.
- **Recommendation (option a):** add an eighth fix: `extract` reads only the reviewer's final message text, not reasoning, and `follow` collects only when that final message holds a complete marker pair; otherwise it keeps waiting until the stall limit. Prove it with no-model cases built from `r1-v2-2`'s two logs, run `check-all` at a new freeze `F'`, rebuild T and V, and rerun all six round 1 runs at `F'` (6 of the 11 runs left).
- **Option b:** finish round 1 on `F` as frozen, count `r1-v2-2` as a v2 failure, so round 1 fails and the change returns to phase 1, where the owner decides what to fix.

### Owner question (asked 2026-11-29)

1. Option (a): add the collector fix as an eighth fix, freeze again at `F'` and rerun all six round 1 runs?

### Owner answer (2026-11-29)

The owner asked why the work starts over at each small issue; the proposal was revised to keep the runs the fix cannot affect: `r1-v1-1` (v1 has no such collector) and `r1-v2-1` (only if a sameness check over its saved logs passes), with four new runs instead of six. The owner answered "yes" to the revised proposal.

**Correction (bounded):** D11 "The review-collector fix"; task 4.2a; task 4.3's run list. **Check:** the decision rule, the pair and the reviewer pair are unchanged; the kept runs are justified by the fix's reach (review collection only) and the sameness check. Plan **stable**; Change Execute resumes at task 4.2a.

## Round 20: owner direction on the process; evidence assessed as it is

- **Owner direction (2026-11-29, after task 4.3), recorded in `evidence.md`:** "You will assess the evidence as it is. I want to make a record of how unacceptable this process has been. Routinely the mechanical scoring or setup of the live run disqualifies or wastes the evidence when the running agent could have just looked at the current status and made a simple judgement to move forward. ... there will be no more automatic scoring or disqualification of evidence."
- **The planner's account of the process (this plan's own failures):** the plan put mechanical rules where judgement was needed, and the setup wasted runs repeatedly:
  1. Keyword scoring marked good runs failed or not exercised (rounds 12 and 13) until the owner stopped it.
  2. The "before" runs installed the wrong kit (round 3).
  3. Runs at once clashed on a shared idea name the plan had not checked (round 15).
  4. The kit overlay was committed after the delivery, so T5's three runs and T6's first could never reach their situation (round 16).
  5. V5 as written could not reach its stop (round 18).
  6. "Not exercised" discarded runs where the situation did not arise, instead of judging what the agent did (T2, V2, V4, V5).
  7. The driver ends a run `stalled` when its reply table has no row for the agent's question, including a plain acceptance question (`r1-v2-3`).
  8. The plan's freeze rule led the planner to propose rerunning all six round 1 runs for a fix that could not affect four of them (round 19), corrected only when the owner asked why.
  In each case a reader looking at the run's state could have judged it and moved on. The cost was many lost runs and many owner rounds. These belong in the follow-up improvement with the cross-project defect.
- **Correction (bounded):** D11 "Judged by reading; no automatic scoring". Tasks 4.4 to 4.7 (blind packet, sheets, decision rule, round 2) are withdrawn; the planner's assessment replaces them, and the owner decides on cutover. Plan **stable**; no run is to start.

### Correction to the round 20 cost statement (2026-11-29)

The owner asked why round 1's token use differs from the earlier comparisons. The planner had stated a cost reading from one v1 run against two v2 runs without reconciling it with them. Reconciled from each run's `measure.json` and `messages.jsonl`:

| Comparison | v1 requests | v2 requests | v1 output | v2 output | v1 cache-read | v2 cache-read | Owner messages (v1 / v2) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C7a (`u-v1`, `u`; v2 did not finish, "not comparable") | 477 | 201 | 249k | 121k | 31.7M | 20.3M | 5 / - |
| K2 (`u-v1`, `u-l2`) | 477 | 301 | 249k | 193k | 31.7M | 28.7M | 5 / 5 |
| K3 round 1 (`r1-v1-1`; `r1-v2-1`, `r1-v2-2`) | 387 | 324, 321 | 212k | 173k, 186k | 21.9M | 38.4M, 32.1M | 12 / 6, 9 |

- Requests and output are lower on v2 in every comparison where v2 finished.
- Cache-read is not consistent: 10% lower in K2, 47% and 75% higher here. The rise is in the v2 planner session (30.8M and 24.0M, against `u-l2`'s 19.3M), which ran longer (184 and 166 requests, against 146).
- The conditions differ: round 1 uses K3's driver, with its owner policy and first message, so the conversations are not the earlier ones (5 scripted owner messages before; 6 to 12 now). v1 alone moved from 477 to 387 requests between its two runs. The kit also changed (K2's hand-off, K3's fixes).
- With one or two finished runs per side, none of these figures is stable, and the cause of v2's higher cache-read is not established. The round 20 sentence "v2 is not clearly cheaper" is replaced by the three points above.

## Round 21: finish the change; the evidence review comes next (owner yes)

- **Owner answer (2026-11-29):** "Yes" to finishing this change (withdraw 4.4 to 4.7, write 4.8, Change Review, record the decision to proceed with cutover at acceptance, archive) and to the in-depth evidence review after it, run as roadmap work on `action-framework`. The owner added: "Evidence gathering should be done by a cheap model, then the final review of the consolidated and complete evidence done by Fable, or at least an audit of the conclusions."
- **Correction (bounded):** tasks 4.4 to 4.7 marked withdrawn; 4.8's content named. The evidence review is outside this change; the owner's model direction for it is recorded here and carried into its own frame.
- Plan **stable**; Change Execute resumes at 4.8.

## Round 22: raw run data out of Git (from Change Review round 1)

- **Source:** Change Review preflight at `694ac7ecf`. The helper refused the isolated Stage 1 (`review-diff-unavailable`: 113 MB diff, 64 MB limit). The owner asked for an outside opinion; it ran on Fable 5.2 medium (session `acf8812a`, owner "Please route to fable meidum"). Its points were checked against the repository; K2's "do not promote", the 41 "not exercised" rows and the empty `r1-v2-3` `outputs.diff` (that run's fix is on its change branch only) were confirmed.
- **Owner answers (2026-11-29):** "Agree" to:
  1. move raw run data out of Git, then run the isolated review (no waiver of the review);
  2. off-host copy — answered by the backup check: none is in place (the Drive restic backup ran nightly 2026-05-21 to 2026-08-25, then stopped; its password was not found). The rclone remote was renamed from `hermes-gdrive` to `gdrive` at the owner's request ("Just remove the reference to Hermes"). Reactivation is separate host work;
  3. a quality read against K2's reasons before cutover (evidence-review work, not this change);
  4. fix the cross-project planner count in the cutover change (C7b);
  5. one real change on v2 with the real model roles before v1's skills are retired (C7b);
  6. "score reasonably" for future live tests means: scripts report facts only; readers write verdicts with quotes; a second reader confirms each failure; results given as "n of m" with the misses listed (live-test item).
  Then "A": rewrite this unpushed branch to remove the data from every commit, with the waiver of preserving relied-upon commits for this branch's history only.
- **Correction (bounded):** D13 added, its two risks added, group 5 (tasks 5.1 to 5.4) added, one proposal line. Items 3 to 6 are recorded for later work and add nothing here. `skip_specs` unchanged: no accepted behaviour changes.
- **Plan Review (bounded, this session):** D13 meets the owner's "cannot be committed" and unblocks the isolated review; the kit forbids squash, so the rewrite is the only route, and the waiver is the owner's. The bundle, the map, the unchanged-ref check and the reset path keep every cited commit reachable. Nothing earlier is invalidated: the fixes, the runs and the records are unchanged, only where raw files live. Plan **stable**; Change Execute resumes at 5.1.

## Round 23: Change Review round 1 corrections (owner "Appprve")

- **Source:** Change Review round 1 (`findings.md`). The isolated Fable 5.2 low Stage 1 ran at `c6553f1a6`, and the Stage 2 dispositions are recorded there. Owner answer (2026-11-29): "Appprve" to the correction round for findings 1 to 5 and 9, with no-model proof only and no live run.
- **Correction (bounded):**
  - D6 states 6b's known limit (finding 3).
  - The Documentation Plan lists the files that changed: the adapter doc, the intent template, the trace tables, the superseded banners and the D13 READMEs (findings 5 and 9).
  - The proposal gains an "as delivered" note (finding 9).
  - Tasks 2.5 and 2.6 gain "as delivered" notes (finding 9).
  - Group 6 (tasks 6.1 to 6.6) is added for findings 1, 2, 4, 5 and 9.
  - `skip_specs` is unchanged: the corrections bring the code in line with D2, D4 and D6 and change no accepted behaviour contract.
- **Plan Review (bounded, this session):** the corrections are narrower than the delivered fixes and match their design decisions. The no-model proof follows the owner's round 20 direction. The limit, that live evidence does not cover the corrected lines, is stated in task 6.6. Plan **stable**. Change Execute resumes at 6.1, and its delivery returns to Change Review round 2 (bounded, in the planner session).
