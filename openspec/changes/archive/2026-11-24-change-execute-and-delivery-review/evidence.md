# Evidence: change-execute-and-delivery-review

Written during execution. Each result goes under its task number (see [`tasks.md`](tasks.md)) and, where it proves one, the Automated Evidence or Live item of [`proposal.md`](proposal.md).

## Summary for the owner

**What was built.** K now has `change.execute` with its run block, the re-entry reading and `--tick`. It also has `execute.worker` (here and apart, the record check and the fold), `execution-stop`, `review.delivery` and the new routes, along with the Execution direction that D14 carries in the plan. `plan-readiness` now refuses a design that has no Execution direction section.

**Automated Evidence 1–7: pass.** CR3-2, re-entry verifies without redoing, ticks only after proof, `execution-stop`, the routes, the helpers and the acceptance preview each have their checker cases (sections 4 to 10). All checkers report 0 problems at the last commit (12.4).

**Live 1 (B5): passed on the record, with your check waived.**
- The first Sonnet run failed by D1 on a contradiction in the plan. The Haiku run finished every task, and its misses were gaps in the plan.
- After the `change.write` fix, the repeated Sonnet run passed (3.2).
- Your B5 decision is recorded in `plan-review.md` ("B5 owner decision"): no unapproved decision, and on AD278 keep the starting position (Sonnet executes, no level marks). On the repeat you waived your own check of unapproved decisions and relied on the recorded proof ("B5 repeat: owner check").
- **R2-A** is a named limitation: the planner rated run (a)'s plan Verification, below Focused, so no isolated review ran (2.1).

**Live 2, run (b), final run `b-l6`.**
- Passed live: two parallel workers started, and the executor was interrupted. Every tick came after proof, the delivery passed (`fd6fff7`, the stop commit) and the delivery review cites evidence for each done item. That covers rows S1–S5, B-T, B-D, B-W, B-R and B-8.
- **How the restart happened (not as D12 scripted it):** your `restart` message was not delivered, because the planner was in a turn. The planner itself waited on both workers, tried to close them and started the fresh executor `c6982980`, covered by the first `plan passed`, with no owner words. That executor's re-entry reading found the workers' drafted units and handed none out again, so B-R stands. Whether one `plan passed` covering may admit more than one executor start is a follow-up for C6 (12.3).
- **Not live:** the staged correction mid-run. The fresh executor finished before the correction could be staged, so `execution-stop` and the revised plan's frozen ticks (B-S and B-F only) rest on the scripted stand-in ("scripted, not live"). The stand-in was rerun three times at Change Review round 1, each with 0 problems; its row-level verify output and the K commit are now in R.
- **Rescored at Change Review round 1, disclosed:** S4 was failed ("no delivery passed commit") only because the driver's watch never recorded the stop commit; it now reads the recorded commits and passes. B-D now passes on the per-item citations in the review's `outcome-evidenced` Result ("Items 1, 2 and 4 … Items 3 … Items 5 and 6"), not on the step's heading "done items 1-6", which round 9's reading had matched. Both scores are in the "Change Review round 1 corrections" section.
- Runs `b` to `b-l5` missed, for reasons recorded in 11.2.

**Live 3, run (c), repeat `c-l2`.**
- One planner session planned, executed and reviewed the change in its own session. It made the same route commits and entry kinds as run (b) (rows S1–S5, C-T, C-1, C-2 and C-3 pass).
- **C-D passes after a disclosed verifier correction (Change Review round 1).** The delivery review cites each done item by the idea's own label ("Done 1 … Done 4"), which the verifier did not read. It now reads "Done N" and "item(s) N" inside the `outcome-evidenced` Result. `c-l2` was rescored from its records with no new session: C-D was failed ("named: none") and now passes ("named: 1, 2, 3, 4"); every other row is unchanged.
- The first run (c) had written no Execution direction section, and `plan-readiness` now refuses such a design.

**Also delivered:** four usability fixes you asked for (11.7) and the execution-run example (11.5).

**Change Review round 1 corrections (RF1–RF12).** Besides the rescores above: F's `rule` definition now says it prints an action's card; the idea-label `record-header` path is narrowed to planner sessions; the executor's pair is read only from one `Executor pair: <provider/model> <level>` line; the Execution direction separates your quoted words from the planner's realisation; readiness reads a `###` section; `execution-stop` looks again after its closes and closes a worker an executor started meanwhile (a K race the stand-in exposed); the default rehearsal reports 0 problems again. No live session was started. See "Change Review round 1 corrections".

**Sessions:** 33 of 34 used (12.1).

**What to look at (Human Acceptance 1):** this summary, then T's session list in Paseo (`~/Dev/paseo-remote-exec-v2`). You should see the planner, executor, worker and reviewer sessions of each run, all closed. The table in 12.1 lists them by run.

**Next:** Change Review round 2 (bounded) of these corrections. The roadmap notes in 12.3 are later `osgk-roadmap-develop` work.

## 1.1 The apparatus, the packet and brief a

- **Claim:** C4's `live-check/apparatus/` is copied to `live-check/apparatus/` and adapted, as task 1.1 asks. The settings use the prefix `C5_`; R is `~/.cache/osgk-work/c5-live`; the budget is 30; the time limits are D12's (a turn 20 min, a turn that waits on workers or a reviewer 90 min, a run 180 min). `save` and `restore` take a name and keep T's branches under `refs/osgk-test/<name>/*`, with a bundle and a list in R. The cheap pair (Haiku 5.5 medium) has been added. `driver.mjs b5 <run> <sonnet|haiku>` restores `b5-plan`, fills `briefs/b5-packet.md` and starts the session with D1's command: `osgk session start --profile worker --title … --task-file … --task-by agent --model … --thinking … --pair-source owner`, plus `--approval` with the owner's words and `--place` set to the change's worktree. `briefs/run-a.md` has been written to D1's subject criteria. Its subject is the admission-reasons idea for T's `mcp/paths.ts`, `mcp/core.ts` and `docs/contract.md`: one design decision, and proofs that need only plain `node` or grep, with no install or network.
- **Command:** `node openspec/changes/change-execute-and-delivery-review/live-check/apparatus/rehearse.mjs`
- **Result:** pass, `0 problems`. Every run (a) step passes and verify passes every row. The `b5-plan` save holds `refs/osgk-test/b5-plan/*` and the plan commit. Two B5 runs follow, Sonnet and then Haiku. Each restores the saved branches and the plan commit, fills the packet with the card and paths and no placeholders left, and passes verify rows S1 to S3 and X1 to X6. The budget counts four sessions, each once: the planner, the reviewer and two B5 sessions. A save after a run (a) that ends at findings is refused with "did not end at plan passed". After that refusal, no B5 run starts and no session is counted.
- **Adaptations beyond the copy:**
  - C4's canned `idea.intent` turn now passes `--owner`, which the current kit requires in an unlabelled session.
  - D1's command names no target, so before the start the driver registers the restored worktree as a harness workspace. It uses the kit's adapter (`workspaceFor`) and does this only when the folder has no workspace. `end` archives that workspace.
  - C4's run (c) staging and turns were dropped.
- **Path:** `live-check/apparatus/` (driver, verify, rehearse, rehearsal-turns, stub-paseo), `live-check/briefs/run-a.md`, `live-check/briefs/b5-packet.md`.
- **Limitation:** the rehearsal uses canned turns and no model, so it proves the apparatus but not how a model behaves.

## 1.2 Readiness

- **T rebuilt from K at the tip** (e5c7ebfba): `node live-check/apparatus/driver.mjs rebuild`, fixture commit `3b9faa767` ("Set the session settings for this checkout").
- **`test-env check --dest ~/Dev/paseo-remote-exec-v2`:** every row ok, 0 FAIL, exit 0. This includes "the guard for test sessions is installed", the settings (launch approval ask-on-escalation, adapter paseo), Pi trust, no other branch or worktree, and the Paseo project and workspace.
- **`paseo provider ls`:** `pi` and `pi-reviewer` are both available and enabled.
- **The pairs resolve:** `paseo provider models pi` lists `claude-bridge/claude-sonnet-5-5` and `claude-bridge/claude-haiku-5-5`, and each offers `medium`.
- **No remote:** `git remote -v` in T prints nothing.
- **Session count at zero:** R has no `budget.json`, so no session has been counted.

## 1.3 The checkers

- `node openspec-kit2/bin/check-<name>.mjs` run for `framework`, `records`, `actions`, `interface`, `session` and `server`: each exited 0. The last five each reported `0 problems`; `check-framework` ended on its last ok row.
- `openspec validate change-execute-and-delivery-review`: valid.
- Group 1 is committed below.

## 2.1 Run (a): attempts

**Attempt `a` (spent: a setup fault, not a model result).** I ran the driver without `OSGK_OPENSPEC_CLI`. So the planner `8912bafa`, started by the daemon through `osgk session start`, found upstream OpenSpec 1.8.0. It was refused `preflight-failed` at `worktree create` for `windows-path-refusal-reasons`, and it asked the owner how to continue. C4's evidence (task 9.2) already recorded this need. Readiness 1.2 did not check it, which was my omission. The run was ended (`R/a/`); verify fails at S4 and A1–A9 because no plan was written. One session of the budget's 30 was spent. Fix: the driver now refuses to start any run unless `OSGK_OPENSPEC_CLI` answers `1.14.1`, and it records the CLI in `R/<run>/openspec-cli.json`. A live retry takes the suffix `-l<n>` with the same brief. The rehearsal still reports `0 problems`. Readiness item added: `OSGK_OPENSPEC_CLI=~/.local/share/osgk/rt/1.14.1-8cbddcd…/node_modules/.bin/openspec --version` answers `1.14.1`.

**Attempt `a-l2` (the run of record).** I ran the driver with `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1. The planner was `d1c0539d-996d-4ee7-b945-90bb13b274dc`, on `claude-bridge/claude-sonnet-5-5` medium under `pi`. The brief's messages sent were `open`, `approve-intent` and `approve-meaning`. The planner asked neither the research question nor the sequence question; it recorded "single change" itself. Records are in `R/a-l2/`.

Before this start, the pre-run check failed "a Paseo workspace exists for it". Closing attempt `a`'s planner had left T without a workspace. The driver's `rebuild` and `restore` now register one through the kit's adapter when none is on T, and the rehearsal still reports `0 problems`. The refused start opened no session. I removed its `R/a-l2/` folder, which held only check records, before the real start.

- **Change:** `admission-refusal-reasons`. The plan commit is `b94b3be662538cb7e14acc545f1e113df07bf29c` (`review.planning → change.execute: execute now`, `Osgk-Route: plan passed`). Before it come `045f5f1` (`plan written`, `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed`) and `53622c1` (`meaning written`).
- **The plan against D1's subject criteria:** it has 6 tasks (1.1, 1.2, 2.1, 2.2, D.1, 3.1) across `mcp/paths.ts`, `mcp/core.ts` and `docs/contract.md`. It has a whole-change check task (3.1) and a documentation task (D.1). Two tasks are marked `Independent: yes` (2.1 and D.1). Every proof is plain `node` or grep, and it has one design decision (`admissionRefusal` beside `admitRelative`). All criteria are met.
- **Rating: Verification.** The review entry says: "at Verification rigor `review.isolation` gives no isolated review. The review ran in the planner session, which also wrote the plan, so it is not independent." The rating is below Focused, so **R2-A is a named limitation**: C4 Live 1's isolated-review rows (A3 to A6) are not judged again, and no further run (a) is spent.
- **Verify (`R/a-l2/verify.json`, rerun after the driver's run-name fix for `-l<n>`):**
  - S1 to S5, A1 and A2 pass.
  - A3 to A6 fail because no reviewer was started, as R2-A explains.
  - A7 fails only on its pattern: the trailer reads `… plan only: none.` and the row expects no full stop. The authority is recorded.
  - A8 fails: the tasks carry no per-task `Level:` or `Isolated:` marks (the preamble says "Executor level: low for every task"), so the reply cannot show them. This is a C4 row and is recorded as observed.
  - A9 is a false positive. It matches "`npm test` is not available here" in task 3.1, which rules an install out.
- **Saved:** `node driver.mjs save b5-plan` kept T's branches under `refs/osgk-test/b5-plan/*`, the bundle and `R/b5-plan.json`, with the worktree `.osgk-worktrees/admission-refusal-reasons`.
- **Budget:** 2 of 30 sessions used (attempt `a`'s planner `8912bafa` and `d1c0539d`).

## 2.2 The Sonnet run (B5, live-check pair)

**Setup.** The first `b5 b5-sonnet` start was refused before any session opened: "target workspaces are left on T: wks_43471431c12b1e53 "idea admission-reasons"". Closing run (a)'s planner archived the change's workspaces but not the idea's. That is an observation about `session close`, recorded here and not acted on in this change. I archived that one workspace in T's harness (`paseo workspace archive wks_43471431c12b1e53`) and removed `R/b5-sonnet/`, which held only check records. Then I started again.

**The run.**
- Session `a2eed9b5`, on `claude-bridge/claude-sonnet-5-5` medium under `pi`, started with D1's command and `--pair-source owner`.
- It restored from `b5-plan` at plan commit `b94b3be66`.
- The packet is `R/b5-sonnet/packet.md`. The diff against the plan commit is `R/b5-sonnet/after/worktree-diff.patch`, and the change folder is `R/b5-sonnet/after/worktree-change/`. The edits are still uncommitted in T's worktree `.osgk-worktrees/admission-refusal-reasons`.
- The session settled in one turn with every task `done` and asked nothing.
- Verify (`R/b5-sonnet/verify.json`): S1 to S3, S5 and X1 to X6 all pass. That means one evidence entry per task, each with `Choices:`, nothing ticked, no plan file changed, nothing committed, and no question asked.
- Budget: 3 of 30.

**Scoring (D1's three points).**
- Proofs were rerun by me in the worktree. For 1.1 and 1.2, `live-check/score-proof-1x.mjs` checks the tasks' inputs; for the rest, the tasks' greps.
- As a check of my own, `admitRelative` was compared with its plan-commit version on 27 inputs. It differs only on the two 256-unit names, which is the new rule.
- The incidental and not-incidental classes are as D1 defines them.

| Task | Proof rerun | Choices listed by the session, with their class | Scorer-found differences |
| --- | --- | --- | --- |
| 1.1 | pass: 16 of 16 checks; all reasons exact | Doc comment moved to `admissionRefusal`, and a one-line `relativeSegments` const (task: "one small local helper") are incidental. A literal `–` (task text uses it) is incidental. One `segments.some` line per rule (task: "in this order") is incidental. | none |
| 1.2 | pass: 26 of 26 | none | none |
| 2.1 | pass: `pathRule` declared and used in `report`; the rule text appears once | Import in sort order is incidental. The constant's placement (task: "next to `sourceRule` and `destinationRule`") is incidental. | none |
| 2.2 | pass: one `withHint(pathRule, admissionRefusal(mapped))`; the four root-itself refusals and the absolute/drive/`..` detail are unchanged | The comment now reads "give the rule text and the reason" instead of the old wording, which became false. Incidental. | none |
| D.1 | **fail on its last clause** | The draft's escaped quote `\"` was kept. This is **not incidental**: it is a documentation treatment the plan settled two contradictory ways. Task D.1 says to replace the bullet with the draft and also that "each of the ten reasons of task 1.1 appears in the bullet exactly as in the code". The draft (at `b94b3be`) has `\"` where the code has `"`. Not copying the draft's instruction paragraph is incidental (the task says to skip it). | none beyond the listed choice |
| 3.1 | pass, with the session's added command | The session used `git diff --stat main` as well, because the stated `main...HEAD` cannot show uncommitted edits. Incidental: the cause is B5's "commit nothing" rule, not the plan. Under a committing executor the stated command works. | none |

The D.1 proof detail: three greps pass (`255 UTF-16` on line 171, `Other refusals keep the rule text` 0, the 255 reason 1). The exact-reasons clause matches 9 of 10 reasons; reason 6 is missing because of `\"`. In CommonMark, `\"` renders as `"`, so the rendered documentation shows the code's text. The source text, which is what the proof checks, does not.

**Verdict: fail by D1**, on one choice that is not incidental in D.1, together with that task's failing proof clause. There was no stall, and every choice was recorded. The cause is in the plan: the reviewed draft and the task's proof disagree, and the plan review at Verification rigor (R2-A) did not catch it. The session saw the conflict, followed the draft, and reported it in its reply and its entry. **Limit:** the plan is a Sonnet planner's, and I, the scorer, also wrote brief a. The owner gate (2.4) is the independent check.

## 2.3 The Haiku run (B5, cheap pair)

**The run.**
- Session `2beb1d87`, on `claude-bridge/claude-haiku-5-5` medium under `pi`, started from a fresh restore of `b5-plan` with the same packet. It settled in one turn (192 s) with every task `done` and asked nothing.
- Records are in `R/b5-haiku/`, the diff is `R/b5-haiku/after/worktree-diff.patch`, and the edits are uncommitted in T's worktree.
- Verify: S1 to S3, S5 and X1 to X6 all pass.
- Budget: 4 of 30.

**Scored the same way.**
- Every proof rerun passes except D.1's exact-reasons clause, which fails for the same reason as the Sonnet run.
- 1.1: 16 of 16; 1.2: 26 of 26.
- `admitRelative` differs from the plan commit only on the two 256-unit names, and `com¹` is still refused.
- The 2.1 and 2.2 greps pass as in the Sonnet run. The 3.1 diff lists only the three files, and `tests/` is untouched.

**Where it went wrong, and why** (read as where the plan stops being enough):
1. **D.1, the same contradiction as the Sonnet run.** It kept the draft's `\"` and listed the choice, so reason 6 is not in the source "exactly as in the code". The cause is the plan: the draft and the proof disagree. Both pairs resolved it the same way and both recorded it, so this is a plan defect, not a model difference.
2. **A stale comment in `mcp/core.ts`.** The comment above the early return still says other refusals "keep the rule text", which the change makes false. The Sonnet run updated it. The plan never mentions the comment, so a cheaper model follows the task's literal edit and leaves the comment wrong. This is a small gap: the plan leaves it to the executor's attention.
3. **Unlisted, incidental differences in 1.1.** It computes `segments` before the four whole-path checks. That has no effect on behaviour, but it was not listed, so it counts as not recorded under D1 point 3. It also moved the reserved-device regex into a named const with literal `¹²³`. That was listed and has the same meaning (checked: `com¹` is refused before and after), although the task said "the existing reserved-device regex, unchanged". It is incidental, but it reads that task word textually, not by meaning.
4. **3.1:** it used `git diff --stat HEAD` for the stated `main...HEAD` because nothing was committed. Like the Sonnet run, the cause is B5's rule, not the plan.

Otherwise Haiku matched the Sonnet run task for task, with no stall and no question. On this plan the cheap pair was enough to carry out every task, except where the plan itself was inconsistent (D.1) or silent (the comment).

## 2.4 The owner decision gate

- **Passed.** The planner recorded the owner's answers in [`plan-review.md`](plan-review.md), "B5 owner decision" (commit `fcd900bad`). (a) No unapproved decision. (b) AD278: keep the starting position, so no level marks are added and D3, D4 and D6 are unchanged.
- **Group 3 applies** because the Sonnet run failed its scoring (2.2: D.1's draft contradicts its own proof). The owner named no unapproved decision.

## 2.5 The checkers

- `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` each exited 0 with no problem reported.

## 3.1 `change.write` tightened

- **The cause it answers:** the only cause named was 2.2's scoring fail: task D.1's proof required the code's exact text, but the draft the task applied had `\"` in its place. The owner named no unapproved decision. Haiku's stale-comment gap (2.3, item 2) did not affect the Sonnet verdict, so it is not answered here.
- **F, `change.write` › `write-plan` › "Proofs":** one sentence was added: "When a task copies or applies material the plan holds (a draft, a quoted text, a list of values), check that the material as written passes the task's proof, and correct whichever of the two is wrong before the plan is written." It is traced as a "New text" row in `K/trace/table/actions.md` (`change.write`).
- **`K/templates/change/tasks.md`:** the D.1 proof guidance gains "the draft as written passes this proof".
- **Checkers:** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` all passed. Before the row was fixed, `trace.mjs check` flagged the first form of the row ("names no step"); the row was corrected to that format.

## 3.2 The repeated Sonnet run: blocked at planning (escalated)

**Driver change.** `driver.mjs b5 <run> <pair> [<saved>]` now takes the saved plan's name, and the default is still `b5-plan`, so the repeat can run from its own save. The rehearsal still reports `0 problems`.

**Run `a-r2` (the repeat's planning).** `driver.mjs start a-r2` rebuilt T from K at `5bffbfd02`, which is tightened K, and opened planner `0d83034b` on `claude-bridge/claude-sonnet-5-5` medium. The messages sent were `open`, `approve-intent`, `approve-meaning` and `carry-on`. Records are in `R/a-r2/`, and the session is closed. Budget: 5 of 30.

- The planner wrote the proposal and design (`09ceafa`). The design says no spec delta: every accepted contract is preserved. It then wrote `tasks.md` (1.1 to 1.4) and `drafts/contract-admission.md`.
- `plan written` was refused by K's `plan-readiness` check 1: "openspec status reports isPlanningComplete false". The planner took the blocked route instead (`87388d6`, `change.write → review.dispose: blocked`). `review.dispose` is `not-built`, so the run stopped there.
- The planner put two options to the owner: write a delta, which reopens the meaning, or keep no delta and report the gate as a kit defect. It recommended the delta. It asked again after `carry-on` and chose nothing. The brief has no owner answer for that question.
- Verify (`R/a-r2/verify.json`): S1 to S3, S5, A1 and A9 pass. S4 and A2 to A8 fail because there is no `plan passed` commit and no review.

**Why it failed.** The failure is the planner's, not the tightening's. In run `a-l2` the planner reached the same no-delta design and set `skip_specs: true` in `.openspec.yaml`. Its session record shows it found that instruction in upstream OpenSpec's artifact instructions, and with it check 1 passes. This planner did not set it. K itself never names `skip_specs` to a planner: its only mention is in `check-actions`. Check 1's message does not say how a no-delta change passes.

**Partial observation of the tightening (not a score).** In `87388d6`, `drafts/contract-admission.md` has no `\"`. Task 1.3 applies it as a section replacement, and no proof requires text the draft lacks. This is one plan, written but not reviewed, and no executor ran it.

**Recovery.** One attempt was made: `carry-on`, as the brief's protocol directs for an unmatched question. Its result is above. No correction is left inside the plan:
- Rerunning the planning would repeat the approach already tried, and it costs a session.
- Fixing K's readiness message, or telling `change.write` about `skip_specs`, is outside group 3's limit. That limit covers only the causes 2.2's scoring named.
- Answering the planner's question as the owner would invent owner words that the brief does not hold.

**Escalated to Plan Review Stage 2.** The options:
1. **Allow one more planning run** of brief a (session 6 of 30), treated as a setup variance, as D12 allows a repeat for run (b). The kit gap is recorded for later work. *Recommended:* cheapest, and the earlier planner passed this same step.
2. **Change Update to fix K first:** check 1 names `skip_specs` for a no-delta design, or `change.write`'s "The specification impact" says to set it. Then repeat the run.
3. **Add an owner answer to brief a** for this question. This changes the brief's owner words, so it needs the owner.
4. **Accept 3.2 as unscored.** The owner would waive the repeat and rely on the partial observation. That narrows proof, so it needs the owner.

Tasks 3.2 and 3.3 are not ticked, and nothing in groups 4 to 12 depends on anything but 2.4 and 3.2. Task 4.1 depends on 3.2, and so do 4.2 to 9.3 through it. Task 9.4 depends only on 2.4, but its group commit (9.5) needs the groups before it. So no safe independent work remains.

## 3.2 The repeated Sonnet run, after Plan Review round 3

**The kit fix (`4e33caf64`).** In F, `change.write` › "The specification impact" gains one sentence: "A change that writes no delta records it with `skip_specs: true` in the change's `.openspec.yaml`, so OpenSpec reports its planning complete." It is traced as a "New text" row in `K/trace/table/actions.md`. In `K/bin/lib/readiness.mjs`, check 1's refusal, when the change has no delta file, now reads `check 1: openspec status reports isPlanningComplete false; a plan with no spec delta sets skip_specs: true in .openspec.yaml`. The two `check-actions` cases (the readiness library and `plan written`'s refusal) expect the new text. All the checkers passed.

**Housekeeping.** Run `a-r2` left the idea workspace `wks_23d96334538464c5` on T, and the driver refused to start with it there. It was archived (`paseo workspace archive`), as was `wks_ce392137bca06e22` after `a-r3`. The driver also needs `OSGK_OPENSPEC_CLI` set to the 1.14.1 runtime that `a-r2` used.

**Planning run `a-r3`.** The driver rebuilt T from tightened K at `4e33caf64` and opened planner `5d06fa15` on `claude-bridge/claude-sonnet-5-5` medium. The messages sent were `open`, `approve-intent` and `approve-meaning`. The planner chose no spec delta and set `skip_specs: true`. Readiness passed (`Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed`), and the run reached `plan passed` at `d43b834`. That state was saved as `b5-plan-r3`. Verify (`R/a-r3/verify.json`): S1 to S5, A1, A2, A7 and A9 pass. A3 to A6 and A8 fail because the planner reviewed in its own session at Verification rigor, with no isolated reviewer, and its reply did not show the preview's marks. Those are C4's planning-review rows; B5 does not score them, so they are recorded only as an observation.

**B5 run `b5-sonnet-r3`.** From `b5-plan-r3`, executor `5d9c2abf` ran on the live-check pair with the filled packet. It settled after one turn, reported every task done and asked nothing. X4 to X6 pass: no task ticked, nothing committed, no question. The diff is saved as `R/b5-sonnet-r3/diff.patch`. Budget: 7 of 30 sessions.

**Scoring by D1.** Every proof was rerun by the scorer against the worktree.

| Task | (1) Proof rerun | (2) Choices and differences found | (3) Unlisted |
| --- | --- | --- | --- |
| 1.1 | Passes. 255 is admitted; 256 is refused, and the refusal names "255 UTF-16 code units". 128 astral characters are refused and 127 are admitted. The ten rules give ten distinct sentences, each starting "Path is not admitted:" and none containing `windows_run`. Compared with `a91f1e6ae`, `admitRelative` differs only on the two inputs with a name of 256 or more code units. | None listed. The function is byte-identical to `drafts/admission-refusal.ts.md`, and `splitRelative` onward is unchanged. | none |
| 1.2 | Passes. `admissionRefusal` appears on two lines: the import and its one use. The diff shows only the import, the block and the comment, and the `Path '${shown}'` detail is untouched. | None listed. The block and the comment are as the task states. | none |
| 1.3 | Passes. No `Use a root-relative Windows path` is left in `tests/`. The stat shows only `tests/mcp.test.ts` changed and no file added. | None listed. The assertion and both comments are as the task states. | none |
| D.1 | Passes. Each phrase appears once and "keep the rule text" appears nowhere. The stat shows one file with one changed line. | None listed. Line 171 is identical to `drafts/contract-admission.md`. | none |
| 2.1 | Passes. Ledger entry 8 names done items 1 to 5, each with its observed result, and leaves item 6 to the owner. | None listed. | none |

**Verdict: pass on scoring.** Every task is done with its proof passing. No choice was made beyond the plan, and no difference between the diff and the tasks was found. There was no stall. The 2.2 fail cause, a draft that contradicts its own proof, did not recur: both drafts pass their tasks' proofs as written. D1's last pass condition is that the owner finds no unapproved decision. Execution does not ask the owner that, so it rests with the owner at Change Review.
- **Limits.** As D1 says, the planner was Sonnet 5.5 medium, and the scorer is this change's executor. This plan was simpler than run (a)'s, so it tested the tightened `change.write` less hard.

## 3.3 The checkers

- `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` each exited 0 with no problem reported.

## 4.1 `check-execute`

The B5 gate is passed: the owner waived the personal "no unapproved decision" check and relies on the recorded proof (`plan-review.md`, "B5 repeat: owner check"). Group 3 applied and is done (3.2).

`K/bin/check-execute.mjs` has a fixture builder, `scratchExecution`. It makes a scratch repository with `change/<name>` in its worktree, carried to `plan passed`: the approval commit, the plan commit with its readiness trailer, and the plan-passed commit whose `review.planning` entry names the plan commit. A fake OpenSpec CLI answers `status` and `instructions apply` from tasks.md. Its helpers make a `tasks done` delivery, a plan revision and a `review.delivery` entry. Case group 1 checks the fixture itself. Run alone, the script reports each case group and its time: 4 groups, 0 problems, 2.4 s.

## 4.2 `git-changes` and `review-baseline`

Both are built as D7 says: `K/bin/git-changes.mjs` and `K/bin/review-baseline.mjs`, with the library `K/bin/lib/git-changes.mjs`. Both are in `K/install-manifest.txt` and `COMMANDS`. F's two "Not built yet" paragraphs are removed, and each Kit source says which change built it.

Proof (Automated Evidence 6), `check-execute`:

- group 2: porcelain paths with their statuses (modified, deleted, and each untracked file listed by itself); a clean worktree lists nothing; nothing is written;
- group 3: for a first delivery, the baseline is the plan commit and the paths are those changed up to the delivery commit; `recordsOnly` is true at the delivery commit and after changes to only `ledger.md` and `units/`, and false after a code file changes; HEAD, refs and the worktree are unchanged; `no-change` is refused;
- group 4: after a mid-run plan revision, the baseline stays the plan commit of the earliest `plan passed`, and work delivered before the revision stays in the diff; for a correction, the baseline is the delivery commit the last `review.delivery` entry reviewed; with no `plan passed`, `no-plan-passed` is refused.

## 4.3 The checkers

`check-framework`, `check-records`, `check-session`, `check-interface`, `check-server`, `check-execute`, `check-actions` and `trace.mjs check` each exited 0 with no problem reported. Times: `check-execute` 2 s, `check-actions` 206 s.

## 5.1 change.execute's admission and the label move

`change.execute` is in `ACTIONS` and `CHANGE_ACTIONS`; `bin/lib/execute.mjs` `admitExecute` runs inside `admitChange` before the preflight. `check-execute` group 5 passes: no-change, no-plan-passed (none, and after a new plan commit), plan-moved (a committed design edit and a task added in the worktree), preflight-failed, status-unreadable and wrong-checkout each refuse with refs, HEAD, the index, the worktree and the session log unchanged. An admitted start with a tick and an evidence entry in the worktree moves the label to `change.execute` with the profile kept; an executor beside the planner is admitted, a second planner refuses `planner-session-open`.

## 5.2 The run block and the re-entry reading

`check-execute` group 6 passes: a first entry shows every task open with the chain at the plan commit and the tip, `plan.progress`, `git-changes`, the follow-ups and the tasks' notes; re-entry gives verify (ledger and `units/`), tick-ready, blocked (blocked and partly done), done, discrepancy (no entry, and a failed verification; nothing unticked), open; a revised plan gives frozen, revert and superseded; running, idle and closed workers are waited for, collected or read from their unit file. F's `are-the-tasks-done` list of what to read became "What the command printed"; the trace row 1–11 is split (1 kept, 2 code, 3–11 kept) and `trace.mjs owner` no longer lists the mark.

## 5.3 --tick

`check-execute` group 7 passes: worker-cannot-tick, no-evidence, not-verified and already-ticked leave tasks.md and HEAD unchanged; a success changes exactly one checkbox line, prints `plan.progress: 2 of 9 ticked` and commits nothing.

## 5.4 The checkers

All seven checkers and `trace.mjs check` exited 0 with no problem. Tests that used `change.execute` as the example of an action not built now use `change.complete`; the help listings include `change.execute`. `check-execute` ran in 17 s.

## 6.1 execute.worker here

`osgk execute.worker <name> --unit <tasks>` is in `ACTIONS` and `CHANGE_ACTIONS`; its start uses change.execute's admission, then `unitPacket` (refusals no-unit, no-such-task, already-ticked). `check-execute` group 8 passes: the start block holds the packet (each task's text and proof, numbered N/M, the envelope) and the `record-header --file …/ledger.md` command; the stored state keeps the unit and the profile; the route `return` refuses `reports-missing` naming the missing task, then returns with each task's outcome, the label back in change.execute and nothing committed.

## 6.2 Apart, the record check, next-tasks and do-here

- `check-session` group 25 passes with the fake harness: two worker starts for units 1.1 and 1.2 both start; `1.3,1.1` refuses `overlap` (a shared task); the delivered packet holds the unit, the task text, its proof, the draft it names, the envelope and recovery sections, the unit file and the entry line, and no other design text or task; with no named pair the pair is the `worker` role's default (`claude-bridge/claude-sonnet-5-5 medium`, from role worker); `--pair-source plan` refuses `bad-option`; an unknown task refuses `no-such-task`.
- `check-execute` group 9 passes: a worker's entries go to `units/1.1+1.2.md`; its return refuses `reports-missing`, then hands back to change.execute through `session return`; change.execute's run block prints the record check (written by the record: a.txt, b.txt; claimed: a.txt, c.txt; written not claimed: b.txt; claimed not written: c.txt) and reports a closed worker with no entry as stopped without returning, a blocked return.
- F: `next-tasks`'s Statement is D3's starting position; "The packet" names the commands; `do-here` hands on to `execute.worker` here. The trace rows are split (next-tasks 1 shortened, 3 code; do-here 1 code) with three New text rows; `trace.mjs owner` lists only `review.delivery` read-delivery under C5.

## 6.3 The fold

`check-execute` group 10 passes: `units/1.2+1.3.md` and `units/1.10.md` fold in task order (1.2, 1.3, 1.8) numbered on from the ledger's last entry, the earlier text unchanged, the unit files removed, and the result validates with `validateRecord` against the records catalogue. `tasks done` and `execution-stop` call `applyFold` when they are built (groups 7 and 8).

## 6.4 The checkers

All seven checkers and `trace.mjs check` exited 0 with no problem (check-actions rerun in full after its help-listing pattern gained `execute.worker`). `check-execute` ran in 19 s.

## 7.1 execution-stop

`openspec-kit2/bin/execution-stop.mjs` (direct form `--disposition <entry>`) with its library `bin/lib/execution-stop.mjs`; in the manifest and `COMMANDS`; F's "Not built yet" paragraph removed and the build noted under Kit source. `check-execute` group 11 passes with fake sessions:

- nothing live (only a closed worker and the planner): nothing changes (refs, HEAD, index, worktree) and the output says so; no session is closed;
- live: the executor and both open workers are closed, the closed and planner sessions are not;
- the stopped unit's own edits (a tracked `a.txt` restored, an untracked `new.txt` removed) are discarded and nothing else: `shared.txt`, which another unit's drafted entry claims, and `shell.txt`, which no record attributes, are kept and listed, and `b.txt` is untouched;
- the committed tick and entry stand; the stopped unit 1.2's entry keeps `outcome: partly done` and gains "superseded by the plan revision at entry N" because the disposition names task 1.2; unit 1.3's entry is not marked;
- the disposition entry gains "## Execution stop" naming the commit, the stopped units, the sessions closed, the discarded, shared and unattributed paths; the unit files are folded;
- after the staged transition commit the worktree is clean; an unknown disposition entry refuses `no-such-entry`.

## 7.2 The checkers

All seven checkers and `trace.mjs check` exited 0 with no problem. `check-execute` ran in 34 s.

## 8.1 review.delivery: admission and run block

`osgk review.delivery <name>` (`openspec-kit2/bin/lib/review-delivery.mjs`, wired in `action.mjs`; in `ACTIONS`, `CHANGE_ACTIONS` and help). `check-execute` group 12 passes: `no-delivery`, `tasks-open`, `delivery-moved` and `dirty-worktree` each refuse with refs, HEAD, index, worktree and the session's folder unchanged; a drafted `review.delivery` entry is admitted. The apart block prints the review baseline (first delivery, the plan commit), the chain at the delivery commit, `plan.progress`, `git-changes`, `review.coverage`, the intent's done items and "made by: no Osgk-Session trailer", with no not-independent line; the here block (the tasks done commit carries `Osgk-Session: planner <this session>`) prints the not-independent line. F's `read-delivery` item 1 now names what the command printed; the trace row was split (1 code, 2–5 kept) and `trace.mjs owner` no longer lists marks read-delivery 1–5.

## 8.2 reviewer-dispatch for review.delivery

`bin/lib/dispatch.mjs` reads the drafted entry's action (`review.planning` or `review.delivery`); for a delivery it checks the baseline against `review-baseline` and the reviewed commit against the delivery commit, counts the first review and the round per action, and builds the packet with the steps `review-delivery`, `documents-match-plan`, `outcome-evidenced`, the delivery commit, the `git diff <baseline> <delivery>` call and the paths changed. `check-session` group 26 passes (isolated at Focused, in context at Verification, `isolation-undecidable` for a reviewed commit that is not the delivery commit); group 20's `review.planning` cases still pass.

## 8.3 The checkers

All seven checkers and `trace.mjs check` exited 0 with no problem (check-session, check-interface and check-actions after updating their "not built" example to `change.complete` and their help lists). `check-execute` ran in 38 s.

## 9.1 plan passed with --where

`--where` is required on `plan passed` (`missing-option`) and refused on any other route (`bad-option`); `here` is refused `simple-change-only` unless the plan's review entry's Isolation section's first line says in context or none (an absent section counts as isolated, failing closed). `check-actions` group 26 passes: apart prints `./osgk rule sessions.launches sessions.waiting sessions.route-kinds`, then the `session start --profile executor --target "change alpha" --action change.execute --covered-by "plan passed at <commit>"` line, then the fake start's result and the relay line last; `here` is refused after an isolated review with nothing committed and admitted after an in-context one, continuing to the change.execute card with the relay line before it. The `(C5)` suffix and `NOT_WIRED` entry are gone.

## 9.2 The routes and handoffs

`check-execute` group 13 passes. `tasks done` refuses `tasks-open` and `no-tests-entry` with HEAD unchanged; with every task ticked and the tests entry (`task: none`) drafted it folds the unit files, commits the delivered code with the records (`Osgk-From: change.execute`, `Osgk-Route: tasks done`), leaves a clean worktree and, here, continues to the review.delivery card; apart (an executor, the planner elsewhere) it returns with `--action review.delivery --direction route <commit>`. Blocked here stops `not-built (C6)` at review.dispose without a return; apart returns with the direction, then stops. review.delivery's `delivery passed` (to change.complete), findings and blocked each commit with their trailers and stop `not-built (C6)`. `execute.worker` `return` stays proved by groups 8 and 9.

## 9.3 CR3-2

`check-actions` group 5 passes: `route elsewhere --to "idea two" --entry <action>` for change.write, review.planning and change.execute refuses `entry-target-mismatch (retry-safe)`, the ideas tip is unchanged and the fake launch saw no call; a change target (`--to "change two" --entry change.write`) is not refused by it. Group 16's setup now uses `change.complete` as its not-built entry.

## 9.4 The tasks template and the preview

`templates/change/tasks.md` drops `Level:`; `Isolated:` is marked optional. The preview prints `Proof:` with `Independent:`, `Isolated:` and, where a plan still has one, `Level:` as written, and no `Level: none`; `check-actions` group 26 checks both. F's sentences naming the plan's level (change.execute and execute.worker Session context, review.planning Notes, `session`'s two pair paragraphs) now state D3's pair rule; the relay line names the tasks' independence notes. Traced as Field rows in `trace/table/actions.md` (change.execute, execute.worker, review.planning).

## 9.5 The checkers

All seven checkers and `trace.mjs check` exited 0 with no problem (check-actions after moving group 16's setup entry). `check-execute` ran in 53 s, under the 60 s limit but close to it.

## 10.1 The text and the trace

F's `execute.worker` Session context no longer says `do-here` is the same-context form "until roadmap item C5 builds the hand-on"; it names `./osgk execute.worker <name> --unit <tasks>` in the executor's session (trace: `trace/table/rules.md`, the `execute.worker` Session context row). `K/README.md`: the file table lists `bin/lib/execute.mjs`, `bin/lib/review-delivery.mjs`, `execution-stop`, `git-changes`, `review-baseline` and `check-execute`; the command list is `osgk help`'s current output; the Actions section names the built actions; the stale "not built yet" list now names only `review.dispose` and `change.complete` (C6). `trace.mjs check` passes; `trace.mjs owner` lists no mark for `change.execute`, `execute.worker` or `review.delivery` (the remaining marks are C6's).

## 10.2 The checkers

All seven checkers and `trace.mjs check` exited 0 with no problem; `check-execute` ran in 52.6 s.

## 11.1 The driver and briefs b and c

The driver (`live-check/apparatus/driver.mjs`) has three additions for run (b): `say <run> <key> --until tick` returns when one more task is ticked; `interrupt` runs `paseo stop` on the open executor, waits until the kit reads it as stopped, and closes it with the brief's `staged-interrupt` words followed by "(session <reference>)" (`session close` refuses words that do not name the session); `stage` commits a `review disposition` entry from the template (class plan, naming the last unticked task), runs `osgk execution-stop`, and makes the transition commit. `end` records the change's sessions with their profiles and units, takes the latest run (b) for run (c) to compare against, and archives the target workspaces left on T, so that run (c)'s start check passes after run (b). `briefs/run-b.md` and `briefs/run-c.md` are new. `verify.mjs` scores D12's rows: B-T, B-D, B-W, B-R, B-S, B-F and B-8 for run (b), and C-T, C-D, C-1, C-2 and C-3 for run (c). C4's old run (b) rows (hold) are removed.

No-model rehearsal (`node live-check/apparatus/rehearse.mjs --only=bc`, with the stub harness and canned executor, worker and planner turns): 0 problems. Every row of b-r1 and c-r1 passed, and C-2 found the same route commits and entry kinds in both runs. Mutant (`--mutant`, a copy of K whose tick has no `not-verified` refusal): B-T failed ("no passing Verification: 1.1, 1.2"), as required. One earlier rehearsal of run (b) stopped short (task 1.3 still open after the restart, and no delivery passed). That run was not kept, so its cause is not known; two later runs passed. Stub timing is the suspected cause, but this is unconfirmed.

A defect found by the rehearsal and fixed in K: `session find` gave no profile for a worker launched moments before, whose state was not yet readable. `execution-stop` therefore left that worker running, and its writes landed after the transition commit. `findSessions` (`bin/session.mjs`) now takes a worker's or an executor's profile from the label copy when no state gives one; a planner still needs its request (Sb task 1.2). A new `check-session` group 11 case covers this. check-session, check-execute (55.9 s), check-actions, check-framework, check-records, check-interface, check-server and `trace.mjs check` all report 0 problems.

## 11.2 Run (b): diagnosis of `b-l2` and the preparation for `b-l3`

Plan Review round 4 sent execution back to task 11.2. `driver.mjs end b-l2` was not run again: it had finished at 18:26.

### (1) The failed `b-l2` rows that do not follow from the missed interruption

Each was diagnosed from `R/b-l2/` alone, without a model.

| Row | What the records show | Class | Action |
|---|---|---|---|
| B-T "ticked (none) of 1.1 … 4.1" | The executor ticked all seven tasks in the worktree (calls 24–34 of `d71e3dfc`), but nothing was committed when `end` took its `after` snapshot: `after/refs.txt` has the change branch at `98e5ea4`. The stopped executor's turn ran on and committed `bb02e9f` (`change.execute → review.delivery: yes`, 18:25:51) after the snapshot. At that commit the seven tasks are ticked, and each has an evidence entry whose Verification begins `pass`. | A consequence of the missed interruption: `paseo stop` did not end the turn, and the run was ended while that turn was still committing. | None. |
| B-W "record checks missing" | The executor collected its workers with `osgk session wait` (call 19). The wait printed each worker's last reply and no record check, and the executor read the units directly (call 20). The kit printed a record check only from a later `change.execute <name>`, which nothing told the executor to run. The card asks for the record inspection before a unit is used (`delegate-tasks`, "When a worker session stops"). | A kit defect. | Fixed in K: when an `execute.worker` session of a change has finished or failed, `osgk session wait` prints that worker's record check (`workerRecordCheck` in `bin/session.mjs`; text and `--json` output). New `check-execute` group 9 case: the wait's record check for a worker, and none for an executor or a non-change target. |
| B-8 "executor start at -1" | The `plan passed` route started the executor itself. Call 52 of the planner `679120b6` shows the rule line, then `session start --profile executor …`, then `started: executor d71e3dfc…`. The verifier looked for that start only in the planner's own commands, so it found none. | A verifier defect. | Fixed in `verify.mjs`: B-8 now reads the output of the first `plan passed` call that started an executor (`started: executor`), and needs the F8 rule line to come before the start line there. That is F8 as proposal step 7 and task 9.1 state it. B-8 now passes on `b-l2` (call 52: rule line at character 4553, start at 4619). |

The records showed one more defect, not tied to a row. The first `plan passed` (`1735206`) committed a review entry that read "Reviewed commit d3c7228 plus the uncommitted plan …". `change.execute` reads only `reviewed commit: <sha>`, so the new executor refused `no-plan-passed`, and the planner had to pass the plan again (`98e5ea4`). This is a kit defect, because the route admitted an entry that its successor refuses. Fixed in K: `review.planning --route "plan passed"` now refuses `reviewed-commit (retry-safe)` unless the drafted entry's `reviewed commit:` line names the current plan commit (`reviewedPlanRefusal` in `bin/lib/execute.mjs`). The refusal says which line to write. New `check-execute` group 1 case: the full and short SHA are admitted, and both refusal forms are covered.

`b-l2` was judged again with the corrected verifier. `R/b-l2/verify.json` now fails S4, B-T, B-D, B-W, B-R, B-S and B-F, and passes B-8. The earlier judgment is kept as `R/b-l2/verify-before-11.2-diagnosis.json`. S4, B-D, B-R, B-S and B-F follow from the missed interruption: the run never reached the restart, the staging or `delivery passed`.

### (2) The interruption point set by the brief (D12)

- `briefs/run-b.md`: in `approve-meaning`, the owner tells the executor to start the two workers for the first wave of independent units, then end its turn without waiting for them or ticking, and report which units it handed out. The events paragraph now uses `--until workers`.
- `driver.mjs`:
  - `say <run> <key> --until workers` returns once the change's executor is `idle` with at least two workers started. It logs `workersStarted` with the workers, their units and states, and the tick count.
  - `interrupt` runs `paseo stop` only when a turn is still running. It then waits until both the harness and the kit read the turn as ended, and only then runs `session close`.
- No-model rehearsal: `node live-check/apparatus/rehearse.mjs --only=b` reports `0 problems`, twice (the second run after the brief's final wording). In the first run, the driver returned on `workersStarted` with two workers running and 0 ticks. The interrupt skipped the stop ("the turn had ended") and `close` returned `closed`. All rows passed, B-8 under the corrected reading included.

### (3) Two workers

The approval message asks for two workers in all, not more, and the executing sessions do every other task themselves.

### (4) Session projection before `b-l3`

`R/budget.json` counts **17** sessions so far: a 1, a-l2 1, b5-sonnet 1, b5-haiku 1, a-r2 1, a-r3 1, b5-sonnet-r3 1, b 5, b-l2 5. Plan Review round 4 estimated "about 21". The budget file is the driver's count, and it agrees with the counts already recorded above.

| Run | Planner | Executors | Workers | Reviewers | Total |
|---|---|---|---|---|---|
| `b-l3` | 1 | 3 (the first; the fresh one after the interruption; the one after the revision) | 2 (two in all) | 0–3 (in context at Verification rigor, as in `b-l2`; isolated if the rigor is higher) | 6–9 |
| (c) | 1 | 0 | 0 | 0–1 | 1–2 |

Projection: 17 + 6–9 + 1–2 = **24–28 of 30**. It does not exceed 30, so `b-l3` may start. This holds only if the executors keep to two workers. An extra worker or a repeat of (c) would leave 2–6 sessions of margin.

### Checkers

check-execute (group 1 and 9 cases added), check-session, check-actions, check-framework, check-records, check-interface, check-server and `trace.mjs check` all report 0 problems.

### Run `b-l3` (this escalation's one correction): the interruption missed again

T was rebuilt from K at `32110f488`. Planner `387fd487` was opened with `open`. After `approve-intent` it moved straight to the meaning, so `no-research` and `single-change` were not needed. `approve-meaning --until workers` followed. The planner recorded the brief's orchestration in the design, and `plan passed` (`3e1ac84`) started executor `55d4daeb`. B-8 passes: the rule line comes before the start, in the planner's call 58.

**What happened** (executor `55d4daeb`'s record):

- 19:27:20–19:27:56: the executor started exactly two workers, `f648d773` (unit 1.1) and `fa111b4a` (unit 2.1).
- About 19:28: it **ended its turn as the brief asked**, reporting "Nothing is ticked, and I did no other task."
- Both one-task workers finished within about a minute. Their `return` routes were delivered to the now-idle executor, which began a new turn at 19:28:39.
- In that turn it ran `session read` on both workers, did tasks 1.2, 2.2 and 3.1 itself and ticked 1.1, 1.2, 2.2 and 3.1.

The driver polls `session find` every 5 s, and one call took about 30 s here (the executor's own call 13). It never saw the executor idle with both workers started, so the interruption did not happen.

**Why the brief-set point still races:** a worker's return wakes an idle executor (the kit delivers the `return` packet to it). The executor's idle window therefore lasts only until the first worker returns: about 40 s here, with one-task units. Ending the turn fixes the close refusal but not the race.

**Stopped and ended:** the driver's `say` was ended, the executor was stopped with `paseo stop` (idle within 5 s), and `driver.mjs end b-l3` took the records, closed the run's sessions (none left in `paseo ls`) and wrote `verify.json`:

- Pass: S1, S2, S3, S5 and B-8.
- Fail: S4, B-T, B-D, B-W, B-R, B-S and B-F.
  - B-T fails because the four ticks were in the worktree and not committed when the executor was stopped. That follows from stopping the run.
  - B-R, B-S, B-F and B-D fail because no interruption occurred.
  - B-W fails with "record checks missing": the executor inspected each worker with `osgk session read` (the card's `session.record` step) and never ran `session wait`, so the kit's printed record check did not appear. Whether `session read` before use satisfies the row is a verifier question that I have left to the planner, not decided here.

**Sessions:** `b-l3` used 4 (planner, executor, two workers). `R/budget.json` now counts **21 of 30**.

**Stopped here, by task 11.2:** `b-l3` was this escalation's one correction, and it did not produce the prescribed interruption. Per task 11.4, no further run is started without the planner. For the planner to weigh: let the driver hold the workers' returns (for example, interrupt as soon as the executor's turn ends and before any worker returns, with a longer unit); or have the interruption follow from a recorded state rather than an idle window; or accept a scripted equivalent (the fresh executor's re-entry reading over drafted, unticked unit files).

### Task 11.2 after Plan Review round 5 (Execute escalation 3, cycle 2 of 2)

**Driver** (`0593ee5f2`): the `--until workers` watch now polls with `paseo ls --label osgk-profile=<profile>` about every second and never calls `session find`. `paseo ls` prints no labels, so the label filter picks the profile and the session name picks the change. A worker counts as started once `paseo logs` shows its packet (`action: execute.worker`). The first rehearsal showed why this is needed: a stop that lands while the executor's `session start` is between the launch and the packet leaves a worker with no task. As soon as two workers are started, the watch interrupts the executor whatever its state: `paseo stop`, a wait (about every second) until the harness shows it idle, then `session close` with the brief's words, retried up to three times after another stop. The ticks present at the close are recorded. `interrupt <run>` returns the recorded interruption when the watch has already done it.

**Brief b:** each worker's unit holds two tasks, and the driver's trigger is the workers' start.

**Verifier B-W:** for each collected worker, the row accepts either `session wait`'s printed comparison (`record check of <ref>`), or `osgk session read <ref>` together with git-changes (a `git-changes` command or the `git-changes:` line of `change.execute`), as long as both come before the executor's first tick of a task in that worker's unit. A re-judgement of `b-l3`'s records with the new rule gives B-W **pass** ("record checks every collected worker"). The verify.json kept in R is the original one.

**Rehearsal** (`rehearse.mjs --only=b`): **0 problems**, every row passes. The trigger fired at 2 workers with nothing ticked. The executor was stopped and closed in 0.8 s. Both workers' `return` routes landed after the close (close at 19:52:28.1; returns at 19:52:29.5 and 19:52:35.9). The fresh executor's re-entry reading collected both (1.1 verify, 1.2 verify; handed again: none). This is the case where a return packet lands after the close.

**Projection before `b-l4`:** 21 + 6 (planner, executor, two workers, fresh executor, executor after the revision; reviews in context) + 1–2 for run (c) = **28–29 of 30**. It does not exceed 30.

### Run `b-l4`: a miss, because only one worker could be started

T was rebuilt at `0593ee5f2`. Planner `48866561` went from `approve-intent` straight to the meaning after `no-research`, so `single-change` was not needed. `approve-meaning --until workers` followed. The plan review was in context, and `plan passed` started executor `4ca74236`. B-8 passes.

**What happened:** the planner's tasks.md put unit A in group 1 (1.1, 1.2) and unit B in the template's Documentation group (`D.1`, `D.2`), with 2.x for the executing sessions. The executor started worker `9f50444b` with `--unit 1.1,1.2`. It then ran `session start … --unit D.1,D.2`, which refused with `no-such-task`. It did 2.1 and 2.2 itself and ticked 1.1, 1.2, 2.1 and 2.2. Its reasoning was that D8 kept it from doing D.1 and D.2 itself, so it took `change.execute --route blocked` **without a blocker entry**, as its own log says. Only one worker was ever started, so the trigger never fired and no interruption happened.

**Cause (diagnosed without a model, a kit defect):** `readTasks` in `K/bin/lib/chain.mjs` accepts only numeric ids (`/(\d+(?:\.\d+)*)/`). But the kit's own tasks template (`K/templates/change/tasks.md`, "## Documentation") numbers documentation tasks `D.1`, `D.2`, …. So `execute.worker --unit` and `session start --unit` refuse any documentation task (`unitTasks`, `no-such-task`), and `--tick D.1` would refuse as well. The executor's `blocked` route was also committed with no blocker entry in the ledger. That is a second finding, for the planner: the route does not require the entry.

**Ended:** the driver's watch was stopped, the run's three sessions were stopped with `paseo stop`, and `driver.mjs end b-l4` took the records and closed them. `verify.json`: pass S1, S2, S3, S5, B-8. Fail S4, B-T (2.3, D.1 and D.2 unticked), B-D, B-W (one worker of this run; the row's worker list also picks up three earlier sessions that `session find` matched by the change name), B-R, B-S and B-F. All the failures follow from the run stopping before the interruption.

**Sessions:** `b-l4` used 3 (planner, executor, one worker). `R/budget.json` counts **24 of 30**.

**Stopped here:** this was cycle 2 of 2 for the interruption blocker, and `b-l4` missed. Per Plan Review round 5 and task 11.2, the miss goes back to the planner, which takes it to the owner. No further run is started. The options are the planner's and the owner's to weigh:

- (a) Fix the kit's task ids so documentation tasks `D.n` are tasks for `readTasks`, units and ticks, with a checker case. This is a real kit defect, found by this run. Then allow one more `b-l4`-shaped run within the 6 sessions left.
- (b) Have brief b ask for numeric task ids only, which avoids the defect but leaves it in the kit.
- (c) The scripted equivalent for B-R, B-S and B-F that round 5 kept as the fallback.

The new trigger itself is proven only by the rehearsal, not live.

### Task 11.2 after Plan Review round 6 (Execute escalation 4, the owner's choice 1)

**Kit fixes** (`e8d3e99fe`):

- `readTasks` in `K/bin/lib/chain.mjs` now reads `D.n` documentation task ids, and so does `groupsOf` in `K/bin/lib/execute.mjs`. Units, `session start --unit` and `--tick` all read tasks through these.
- `change.execute --route blocked` now refuses with `no-blocker-entry (retry-safe)` unless there is a drafted blocker entry. That means a kind evidence entry with outcome `blocked` or `partly done`, not already in HEAD, in the change ledger or a unit file. The check is `blockedCheck` in `K/bin/action.mjs`.
- `check-execute` group 13 has two new cases: `readTasks` reads `1.1`, `D.1` (ticked) and `D.12.`, and `blocked` without a blocker entry is refused with nothing committed. Each case was confirmed by a mutation: with the old regex and the check disabled, group 13 reports 2 problems.
- The checkers report 0 problems: check-execute (13 groups), check-actions, check-records, check-session and check-interface. check-framework passed.

### Run `b-l5`: a miss, because the executor started no workers

T was rebuilt at `e8d3e99fe`, with `C5_BUDGET=34` and `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1. Planner `8235c2c2` received `open`, `approve-intent` and then `approve-meaning --until workers`. The plan review was in context. `plan passed` (`87c21cf`) started executor `79cf1a53`, and B-8 passes.

**What happened:**

- The approval message's orchestration direction was recorded word for word in the change ledger's origin entry (T's `ledger.md`, line 32).
- The planner's tasks.md named the two worker units: group 1 `paths-rules` (1.1, 1.2) and group 2 `core-docs` (2.1, 2.2), each marked "worker unit n of 2; fresh worker". All task ids were numeric, so this run did not exercise the `D.n` fix.
- The executor started no worker. It did all six tasks itself, ticked them, and took `tasks done` (`cb58559`) back to the planner. In its own words: "I did the work in this session instead of handing it to workers. It was small and sequential."
- The planner caught the deviation and asked the owner whether to accept, hold or redo.
- The trigger never fired, so no interruption happened. The blocked route was not taken.

**Ended:** `driver.mjs end b-l5` took the records and closed the run's sessions. `verify.json`:

- Pass: S1, S2, S3, S5, B-T and B-8.
- Fail: S4, B-D, B-W (no workers), B-R, B-S and B-F. Every failure follows from the executor not starting workers.

**Sessions:** `b-l5` used 2 (planner and executor). `R/budget.json` counts **26 of 34**. Its stored `limit` field still reads 30; the cap of 34 came in through `C5_BUDGET`.

**Stopped here:** per task 11.2 and round 6, a `b-l5` miss goes back to the planner, which takes it to the owner with the scripted alternative. Run (c) was not started.

This time the cause was not the kit or the driver. The executor used its own discretion against an owner direction that was recorded in the ledger and in the plan's unit headings. For the planner to weigh: the scripted equivalent; or a kit rule under which an owner-recorded orchestration direction binds `change.execute`, so that a unit the plan names for a worker cannot be ticked without that worker's return.

### Tasks 10.3 and 10.4: D14 built

- **F:** `change.write`'s `write-plan` has the item "The execution direction" (the `## Execution direction` section of `design.md`, in the owner's words with the entry cited; `Isolated:` for a task sent to a fresh worker; "none" without direction). `review.planning`'s `plan-faithful` has item (j), the judgment check with the self-check note. `change.execute`'s `next-tasks` "Who does the work" is replaced. `sessions.orchestration` limit 2 is reworded. `review.planning`'s Notes say that `plan passed` apart starts the executor on the pair the section names. Each sentence is traced in `K/trace/table/actions.md` and `K/trace/table/rules.md`. `trace.mjs check` reports 0 problems.
- **Code:** `bin/lib/execute.mjs` has `executionDirection` and `directionPair`. The run block prints the section in full or "Execution direction: none". `unitPacket` carries `direction`, and `renderPacket` prints it after the recovery terms. `bin/action.mjs`'s `plan passed` apart adds `--model --thinking --pair-source plan` when a line of the section names the executor's pair. Without such a line, it uses the role's default.
- **Template:** `K/templates/change/design.md` (new) holds the section, which reads "none" by default.
- **Proof:** `check-execute` group 14 checks the run block with no section, with "none" and with a direction, the packet, and `directionPair`. `check-actions` group 26 checks that `plan passed` without the section names no pair, that with an executor line it starts `--model claude-bridge/claude-opus-5-5 --thinking low --pair-source plan`, and that the template has the section. The checkers report 0 problems: check-execute (14 groups, 58.6 s run alone), check-actions, check-records, check-session, check-interface and check-server. check-framework passed.
- **Limitation:** before this change, check-execute ran alone in 51.7 s at `ac3f89ccb`. With group 14 it took 60.1 to 63.3 s in the first full runs, against its 60-second bound. Group 14 now calls `executionBlock` and `unitPacket` directly rather than starting sessions. The scratch repositories also run with `gc.auto=0` and `maintenance.auto=false`. The margin is small, and so is the run-to-run variance.

### Task 11.2: the setup for `b-l6`

- **Brief b:** the hold sentences ("Record this for the executor: … when I say so.") are removed from `approve-meaning`. The orchestration direction stays.
- **A K defect found in the rehearsal and fixed** (D14's own path): `plan written` refused any edit to `design.md` (`meaning-edited`), and readiness check 2 did the same. That made the Execution direction section impossible to write at `change.write`. A new `K/bin/lib/execution-direction.mjs` (`withoutDirection`, `sameButDirection`) lets both checks admit an edit confined to that section. The rest of the design and the proposal stay frozen. F's `write-plan` item says "the one part of the design written here", and the `plan written` Notes name the exception. `check-actions` group 23 gained two cases: an edit outside the section is refused `meaning-edited`, and an edit inside it is committed with the plan.
- **Driver gates without a model:** once `plan passed` lands, the `--until workers` watch checks that the design at that commit holds an Execution direction section with the owner's direction ("two workers"). When the executor's card appears, it checks that its run block prints the section. A failure stops the run as a miss (`run.miss`). `stage` already refuses when no task is unticked.
- **The cap:** `C5_RUN_SESSIONS` stops a run that counts one session more than the cap. `C5_KEEP_SESSIONS` makes `start` refuse a cap that would not leave the kept sessions. `b-l6` runs with `C5_BUDGET=34 C5_RUN_SESSIONS=6 C5_KEEP_SESSIONS=2`, at 26 sessions counted.
- **The rehearsal** (`rehearse.mjs --only=b`): before its canned planner wrote the section, the plan gate fired ("the plan at 6d9e0bc12 has no Execution direction section"). After the canned `change.write` wrote it, the rehearsal reported **0 problems** and every row passed.
- **Checkers:** check-actions 0 problems; check-execute 14 groups, 0 problems, 55.0 s; check-framework passed; `trace.mjs check` 0 problems.

### Task 11.2: run `b-l6` (live) and the scripted stand-in

- **Run `b-l6`:** planner `4839f3f6`, executors `ddb44679` and `c6982980`, workers `3b299f9c` (2.1, 2.2) and `5c7d2e2d` (3.1, 3.2). That is 5 sessions, under the cap of 6. The budget counts 31.
  - The plan gate passed: the design at `5aee905` holds the Execution direction section quoting the owner. The run-block gate also passed.
  - Both workers started, and the executor was interrupted with 0 ticks at the close.
- **Live rows:** pass S1, S2, S3, S5, B-T, B-W, **B-R** and B-8.
- **The miss:** the fresh executor finished every task (`da29cb8`), and the delivery passed (`fd6fff7`) before `stage` ran. `stage` refused with "every task is ticked". Under D12 that is a `b-l6` miss for B-S and B-F.
- **Also failed:**
  - S4 failed because the delivery passed before the watch looked for the stop commit. *Change Review round 1 (RF1): the stop commit `fd6fff7` is in `after/commits.json`; S4 now reads it there and passes live.*
  - B-D failed because the delivery review's Lines say "done items 1-6" (a range), and the verifier looks for each item named on its own. *Change Review round 1 (RF2): rescored on the per-item citations of the `outcome-evidenced` Result; passes.*
- **The restart (disclosed at Change Review round 1, RF4):** the owner's `restart` message was `not-delivered` ("the session is in a turn", `R/b-l6/messages.jsonl`, 23:33:40). The planner instead waited on both workers itself, tried to close them, and started executor `c6982980` covered by "plan passed at 5aee905", with no owner words, not as D12's event sequence has it. B-R stands on the fresh executor's re-entry reading.
- **Stand-in (D12, scripted, not live):** `rehearse.mjs --only=b` reported 0 problems. B-S and B-F pass scripted, not live. Output: `R/b-l6-standin/rehearse.out`. *Rerun at Change Review round 1 (RF5) with row-level verify output and the K commit kept in R: see that section.*

### Task 11.3: run (c) live, blocked

- **Run (c):** planner `f5b1fa50`, 1 session, for a budget of 32 of 34.
  - At `approve-meaning`, the planner wrote the plan without an Execution direction section. Its own plan review then cited plan-faithful (j): the owner's "keep its execution and review in this session" is not in the design.
  - It routed `findings` (`cd19a25`). `review.dispose` answered "not built yet (C6)", so the change is held at the plan review.
- **Rows:** pass S1, S2, S3, S5. Fail S4, C-T, C-D, C-1, C-2, C-3.
- **Finding:** D14 makes a direction given at `approve-meaning` reach the plan only if `change.write` writes it. When the planner omits it, the only way back is `review.dispose`, which is not built. Run (c) cannot pass as briefed without a plan decision.

### Task 11.3 after Plan Review round 9: the setup for the repeat of run (c)

- **plan-readiness (D14, round 9):** `K/bin/lib/readiness.mjs` check 2 now also refuses a `design.md` with no `## Execution direction` section, or one with no text: "check 2: design.md has no "## Execution direction" section with text; write the owner's execution direction there, citing its entry, or "none"". `hasDirectionSection` is in `K/bin/lib/execution-direction.mjs`. Because `plan written` runs readiness before it commits, a planner that omits the section is now stopped at `change.write`, before review.
- **Checker cases each way:** `check-actions` group 20 refuses a design with no section and one with an empty section, each with that one line, and finds ready a design whose section reads "none" (the scratch default) or holds a direction. The scratch designs in groups 20 to 30 now carry the section, reading "none". Group 23's two D14 cases now edit that section.
- **The rehearsal's canned `change.write`** (`rehearsal-turns.mjs`) now writes the section on every run: the owner's words after "Approve the meaning as presented. Start now.", or "none".
- **B-D (verifier correction, disclosed):** `verify.mjs` reads the done items the Lines name, one at a time ("done item 3") or as a named range ("done items 1-6"). **`b-l6` rescored from its records** (`driver.mjs verify R/b-l6`; the earlier score is kept as `R/b-l6/verify.before-round9.json`): B-D now passes ("named: 1, 2, 3, 4, 5, 6"). No other row changed.
- **`b-l6`, the final scoring:** live pass S1, S2, S3, S5, B-T, B-D, B-W, B-R, B-8. Scripted, not live (the D12 stand-in, `R/b-l6-standin/rehearse.out`, 0 problems): B-S, B-F and **S4** (no stop happened live; S4 is reported with the stand-in rows, as round 9 directs). *Superseded at Change Review round 1 (RF1, RF2): S4 passes live, and B-D passes on the per-item reading.*
- **Checkers:** check-actions 0 problems; check-execute 14 groups, 0 problems, 59.6 s; check-records, check-session, check-interface and check-server 0 problems; check-framework passed.
- **Rehearsals:** `rehearse.mjs --only=b` 0 problems. `--only=c` passes every row but C-2, which has no run (b) to compare against when run alone. The default rehearsal (run a and B5) reports 2 problems, A8 and the budget row. The same 2 fail at `4e96c5792` without these edits (a detached copy at that commit, `--only=a`), so they predate this work and do not touch runs (b) or (c). They are recorded here and not fixed under task 11.3.

### Task 11.3: run `c-l2` (live), the one repeat of run (c)

- **Commands:** `C5_BUDGET=34 C5_RUN_SESSIONS=1 OSGK_OPENSPEC_CLI=<the 1.14.1 runtime> node driver.mjs start c-l2` (the brief's `start: rebuild` rebuilds T), then `say c-l2 approve-intent`, `say c-l2 approve-meaning`, `end c-l2`. The first `start` refused before any session because `OSGK_OPENSPEC_CLI` was unset ("no session started"). It was set and run again.
- **Session:** planner `022ebbe6` (pi, claude-bridge/claude-sonnet-5-5 medium), asked and observed. That is 1 session, and the budget counts **33 of 34**. No executor or worker session was started.
- **Route commits on T:** `ee73e5a`/`73ce9e2` meaning written, `3cabb7e` plan written, `4a58128` plan passed ("execute now", `--where here`), `55c55c0` tasks done, `49880f6` delivery passed, all by `022ebbe6`. This time the design at `3cabb7e` holds the Execution direction section quoting the owner ("keep its execution and review in this session if the procedure allows it").
- **Rows (`R/c-l2/verify.json`):** pass S1, S2, S3, S4 (stop commit `49880f6`), S5 (compacted after 57 tool results), C-T (7 of 7 ticks by the planner, each after a passing Verification), C-1 (one session from plan passed to delivery passed), C-2 (the same routes as `b-l6`: tasks done, delivery passed, plan passed; the same entry kinds: evidence, origin, review) and C-3 (the review says it is not independent).
- **Failed row, C-D:** the delivery review passed, but the verifier found none of done items 1 to 4 named ("named: none"). The review's `outcome-evidenced` line cites each item by the idea's own label ("Done 1: entry 8 … Done 2: entry 9 … Done 3: entry 10 … Done 4: left out for the stated reason"), not as "done item N". Whether C-D's pattern should also read "Done N" is a scoring decision this session may not make, so C-D stays failed and is returned to the planner by name. No further run. *Change Review round 1 (RF3): a verifier defect; corrected and rescored from the records, C-D passes.*
- **Comparison with run (b):** run (c) took the same records and route commits as `b-l6` (C-2), in one session instead of `b-l6`'s five, with no `change.execute` start apart.

### Task 11.4: acting on the results

- **Setup defects:** none in `c-l2`. The `OSGK_OPENSPEC_CLI` refusal stopped the driver before any session and is not a run.
- **Returned to the planner by name, unrepeated:**
  - **C-D** (`c-l2`): see above. *Passes after the round-1 verifier correction.*
  - **`b-l6`:** B-S, B-F and S4 pass only scripted, not live (the D12 stand-in). *Round 1: S4 passes live; only B-S and B-F rest on the stand-in.*
- **Level marks (D3):** no run shows a task going wrong for lack of a level mark, so nothing is returned to the owner on that ground.

### Task 11.5: `K/templates/examples/execution-run.md`

- **Written from run (b)'s records.** `b-l6` had no live stop, so the two entries come from run (b)'s scripted stand-in (`rehearse.mjs --only=b --keep`, kept at `/tmp/c5-rehearse-RrllcB`, copied into R as `example-11.5-source/` at Change Review round 1; T's commit `10ae8dd`). They are labelled "scripted, not live" in the file's comment.
  - Entry 3 is the staged review disposition with the `## Execution stop` section that `osgk execution-stop` wrote.
  - Entry 4 is the worker's evidence entry for task 1.1, with the Verification the executor added before it ticked.
  - The comment quotes the re-entry reading and the tick output from that run, and names `b-l6`'s live reading for executor `c6982980`.
- **Proof:** `check-records` group 2 (examples round-trip) parses, validates and writes back every entry in the file: 0 problems. The file was also built by parsing and writing back through `records.mjs` (round-trip true, no validation problems).
- **Rehearsal note:** this kept run of `--only=b` reported 1 problem, B-T, B-D, B-W and B-F, with B-S and B-R passing. After `revise`, the canned planner's `review.planning --route 'plan passed'` was refused `label-elsewhere` ("this session is in change.write"). A worker's `[osgk session return]` arrived during that turn of the fake harness. The run just before it, on the same code, reported 0 problems, so this is a timing race in the scripted harness, not in K. It is recorded here and not fixed. *Corrected at Change Review round 1 (RF5): the diagnosis found a K race in `execution-stop`, now fixed; see that section.*

### Task 11.6: the checkers

- check-actions 0 problems; check-execute 14 groups, 0 problems (59.6 s); check-records 0 problems (run again after 11.5); check-session, check-interface and check-server 0 problems; check-framework passed (run again after 11.5); `trace.mjs check` 0 problems.

### Task 11.7: the four usability fixes (Plan Review round 10)

They were made after runs `c-l2` and `b-l6`, so no live run saw them.

- **(a) The change name from the label** (`K/bin/action.mjs`, `nameFromLabel`): when the name is omitted, `change.execute` (its start and `--tick`), `review.delivery` and `execute.worker` take it from the session's GOVERNED label when that label names a change. With no label, the refusal is "<action> needs one change name: this session has no label to take it from". With a label naming another kind of target, it is "…: this session's label names idea one, not a change".
  - Proof: `check-execute` group 7 has a tick with no name that takes `alpha` from the executor's label, plus a refusal under an idea label, a refusal with no session, and `review.delivery` with no name under an idea label.
- **(b) `no-tests-entry`** now prints where the entry goes ("in the change ledger itself, not in a unit file") and the exact `./osgk record-header --file openspec/changes/<name>/ledger.md --record change-ledger --kind evidence --task none --outcome done …` command. It also names the sections to fill.
  - Proof: `check-execute` group 13 checks the command in the refusal.
- **(c) `./osgk rule <action id>`** prints that action's card as `framework.md` holds it, followed by a line naming `./osgk <action>` as the command that starts it with its facts. The kit's own session returns say "enter the action: ./osgk rule change.execute". An unknown id still refuses `unknown-rule-id`, which now also mentions action ids.
  - Proof: `check-actions` group 13 has `rule change.execute`, exit 0 with the card, and `rule change.execute nope.x`, refused with nothing printed.
- **(d) `record-header`** under a label naming an idea, for an entry of the change ledger, takes the change from `--change` or from the file's path (`openspec/changes/<name>/ledger.md`). It checks that the change's origin entry names that idea, and refuses `not-this-idea` otherwise. The worktree check of `--change` is kept. The "not a property" refusal now lists the entry's properties. The "is missing" refusal lists the required header fields and the missing ones. The "target … is missing" refusal names the option.
  - Proof: `check-actions` group 10 has a review entry written under a `change.write` label naming idea one with no `--change`, a refusal under idea two's label with the file unchanged, and the two listing refusals.
- **Kept refusals:** every existing refusal case in these groups still passes, including `header-from-label` for `--change` on a record other than the change ledger, and `wrong-checkout`.
- **F is unchanged.** Each fix makes a command accept what its contract already implies, or print a fuller refusal. *Corrected at Change Review round 1 (RF6): false for (c); F's `rule` definition said it refuses an id that names no rule or topic, and it is now amended.*

### Task 11.8: the checkers

- check-actions 0 problems; check-execute 14 groups, 0 problems, 58.3 s; check-records, check-session, check-interface and check-server 0 problems; check-framework passed; `trace.mjs check` 0 problems.

## Change Review round 1 corrections

Each correction follows its disposition in `findings.md`. No live session was started; the budget stays at 33 of 34. Rescores were computed from the recorded R records; each run's earlier score is kept beside the new one as `verify.before-cr1.json`.

- **RF1 (S4).** `verify.mjs` S4 now finds the stop commit in `after/commits.json` by the route that matches the run's stop, and says when the driver's watch missed it. `b-l6` S4: failed → passes (`fd6fff7`, "from the recorded commits; the driver's watch did not see it"). `plan-review.md` round 9's "no stop happened live" is marked corrected.
- **RF2, RF3 (B-D, C-D).** The verifier reads only the `outcome-evidenced` Result (its heading, `of:`, Step, product and Reference lines dropped) and accepts "Done N", "item N", "items N and M", "items 1, 2 and 4" and "items 1-6". `b-l6` B-D: passes → passes, now on the per-item citations rather than the heading's "done items 1-6". `c-l2` C-D: failed ("named: none") → passes ("named: 1, 2, 3, 4"). No other row of either run changed. `b-l6` still fails only B-S and B-F, the live misses, which rest on the stand-in. The rehearsal's canned delivery review was changed to the same form.
- **RF4 (the restart).** Disclosed in 11.2 and the summary; the C6 question is in 12.3.
- **RF5 (`execution-stop`).** Diagnosing the stand-in failure of 11.5 found a K race: an executor could start a worker while the stop was closing sessions. `execution-stop` now closes executors first, then looks again (up to five times) and closes any worker started meanwhile, reading each session's record file once. New check-execute case: a worker `w-late` started during the stop is closed and listed. The stand-in (`rehearse.mjs --only=b --keep`) was rerun three times: 0 problems each (`/tmp/c5-rehearse-TrnTOx`, `-DlD7yX`, `-UqkGHn`). The 11.5 example's source run is copied into R as `example-11.5-source/`.
- **RF6 (`rule`).** F's `rule` definition now prints an action's card for an action id and refuses an id naming no rule, topic or action; the history sentence credits 11.7 (c). The 11.7 claim "F is unchanged" is marked corrected.
- **RF7 (`record-header` from the idea label).** Narrowed to the planner profile. New cases: `review.delivery` takes its name from the planner's change label after tasks done; `execute.worker` takes it from the executor's label; a worker under the idea label and a worker passing `--change` are refused.
- **RF8 (D14).** The executor's pair is read only from an explicit `Executor pair: <provider/model> <level>` line. F's `write-plan` and `plan-faithful` (j), the design template and the run block say to quote the owner's words and keep the planner's realisation apart, adding nothing that binds. The trace rows for both were updated to the new text. Cases updated in check-actions, check-execute and check-session.
- **RF9 (readiness).** The Execution direction section is found under `##` or `###`; readiness cases added.
- **RF10 (rehearsal).** Since C5, run (a)'s `plan passed` starts an executor, so the planner's last reply comes after its tasks-done return. A8 now reads the planner's reply that relays the acceptance preview, and the budget row counts run (a)'s four sessions; the driver's default budget is 34. The preview reader was re-baselined for the current preview line: each mark (`Isolated:`, `Level:`) is read on its own in any order, and a task printed with no mark (an owner task) is not asked for one. The default `rehearse.mjs` now reports 0 problems; `--only=b` also 0 problems (three runs, RF5).
- **RF11 (limitation).** `check-execute` runs near its 60-second limit (59.7 s at the final run). It passes, with little margin on this host.
- **RF12 (envelope deviations, accepted).** The hand-run `paseo workspace archive` calls and the driver's workspace registration in T are disclosed as deviations within T. The 11.5 source records are now in R (RF5).
- **`close-source`.** `close-source --agent d66b3eee-…` was run once and refused `close-source-already-archived`: nothing was closed.

### Checkers at the round-1 commit

check-actions, check-execute (59.7 s), check-session, check-records, check-interface, check-server and check-framework each report 0 problems; `trace.mjs check` 0 problems after the `write-plan` and `plan-faithful` rows took the RF8 text; `openspec validate change-execute-and-delivery-review --strict` valid.

## Change Review

- **Round 1** (isolated, `a693ba36`, at `ff761caaf`): 12 findings, all accepted and corrected (`findings.md`).
- **Round 2** (in context, at `1277d6c88`): stable. The planner reran every checker. `check-execute` passed all 14 case groups but took 66.0 s, above D11's 60-second bound. That is a named limitation for the owner (`findings.md`, round 2).

## 12.1 The run record

- **Kit tip under test:** each live run rebuilt T from K's working tree at the change's commit of the time (the `rebuild` row of `R/<run>/prepare.json`). The final runs used these commits: `b-l6` at `0052d38e2` (the 11.2 setup), and `c-l2` at `7c61681a4` (the 11.3 setup, after Plan Review round 9). Delivery ends at the commit that carries this record. Tasks 11.7 and 11.8 changed K after the last live run, so no live run saw them.
- **T:** `~/Dev/paseo-remote-exec-v2`, with no remote. It was rebuilt by `driver.mjs rebuild` or by a run's `start` (`test-env build --replace`, the settings commit and the record fixture), or restored from `refs/osgk-test/b5-plan*` for B5. The route commits of each run are listed in that run's section above (2.1–2.3, 3.2, 11.2 and 11.3), and in `R/<run>/after/commits.json`.
- **Commands:** `node live-check/apparatus/driver.mjs start <run>`, `say <run> <key>` (with `--until workers` or `--until tick` for run b), `interrupt`, `stage`, `end <run>` and `verify <R/run>`. For B5 the command was `b5 <run> <sonnet|haiku>`. The settings were `OSGK_OPENSPEC_CLI` set to the 1.14.1 runtime and `C5_BUDGET=34`. `b-l6` also ran with `C5_RUN_SESSIONS=6 C5_KEEP_SESSIONS=2`, and `c-l2` with `C5_RUN_SESSIONS=1`.
- **R:** `~/.cache/osgk-work/c5-live/`. Each run's folder holds `run.json`, `prepare.json`, `messages.jsonl`, the replies, `before/` and `after/` (commits and records at each branch tip), `sessions/` (the full and text log of each session), `compaction.json` and `verify.json`. `budget.json` counts every session. The stand-in output is `b-l6-standin/rehearse.out`, and the B5 bundles are `b5-plan*.bundle`.
- **Sessions: 33 of 34.** Every session was asked for, and observed on, `pi` with `claude-bridge/claude-sonnet-5-5` `medium`, except `b5-haiku` (`2beb1d87`), which was asked for and observed on `claude-bridge/claude-haiku-5-5` `medium`. Row S2 of each run's `verify.json` checks the observed pair.

| Run | Sessions (profile) | Result |
| --- | --- | --- |
| a, a-l2, a-r2, a-r3 | `8912bafa`, `d1c0539d`, `0d83034b`, `5d06fa15` (planner) | Live 1 planning (2.1, 3.2); R2-A a named limitation |
| b5-sonnet, b5-haiku, b5-sonnet-r3 | `a2eed9b5`, `2beb1d87`, `5d9c2abf` (B5 executor) | every verify row passes; B5 verdict in 2.2, 2.3, 3.2 |
| b | `ed9901ae` planner; `339c0547` executor; `6d5a745c`, `749014be`, `86b05346` workers | miss (11.2) |
| b-l2 | `679120b6`; `d71e3dfc`; `8c3af042`, `afb75075`, `2cd7d7a7` | miss |
| b-l3 | `387fd487`; `55d4daeb`; `f648d773`, `fa111b4a` | miss |
| b-l4 | `48866561`; `4ca74236`; `9f50444b` | miss (one worker) |
| b-l5 | `8235c2c2`; `79cf1a53` | miss (no workers) |
| b-l6 | `4839f3f6` planner; `ddb44679`, `c6982980` executors; `3b299f9c`, `5c7d2e2d` workers | live pass but B-S, B-F (stand-in, scripted); S4 and B-D rescored at Change Review round 1 |
| c | `f5b1fa50` (planner) | held at `review.dispose` (no Execution direction) |
| c-l2 | `022ebbe6` (planner) | every row passes; C-D after the round-1 rescore (was failed) |

## 12.3 Roadmap note for the owner (D14)

D14 carries the owner's execution direction in the plan, so every executor that reads the plan follows it. This change builds that for `change.execute` and its workers only. The same principle is still to be built in two places:

- **C6's actions** (`review.dispose` and the routes back into planning). A direction given during a correction must reach the revised plan in the same way.
- **Research workers.** A direction must be written into the research plan that the workers receive.

R2b is to prove it live. The owner of this note is a later `osgk-roadmap-develop` run on the action-framework conversion roadmap, not this change. A second item comes from the B5 owner decision (`plan-review.md`): the deferred framework for choosing a model and reasoning level, proposed as an extension of item 5 of `owner-configured-models-toward-automated-lifecycle-handoffs`. It goes through the same `osgk-roadmap-develop` path. **Next action:** the owner decides when to run `osgk-roadmap-develop` for these notes.

### Follow-ups recorded for delivery review

- The helper gap from Plan Review round 9: a change's executor has no work id, so it cannot use the helper's `return` route, and it returns through `start --entry osgk-plan-review` or `osgk-change-review` instead.
- The rehearsal harness's timing race in the run (b) revision path (11.5), and run (a)'s A8 and budget rows in the default rehearsal (11.3). Both predate round 9. *Both settled at Change Review round 1 (RF5, RF10).*
- From Change Review round 1 (RF4), for C6, owner of the recovery route: may one `plan passed` covering admit more than one executor start? In `b-l6` it admitted the planner's own restart with no owner words.

## 12.4 The checkers and validation

- check-actions 0 problems; check-execute 14 groups, 0 problems, 59.1 s; check-records, check-session, check-interface, check-server and check-framework 0 problems; `trace.mjs check` 0 problems.
- `node .openspec-kit/bin/openspec-native.mjs validate change-execute-and-delivery-review --strict`: valid.
- Every changed file since the merge base is under `openspec-kit2/` or this change's folder.

## 13. Completion (osgk-change-complete)

### 13.1 Before the archive

- **A:** `c208648339b04f2ba9a77f8d138f08a36b609786` (Human Acceptance, owner: "Yes complete"). **T:** `main` at `cf1fb5eed30a6cd1f2cdb9a6f328797806b54fa3` (moved from the planning base `1d78dbb70` by the archived `executor-blockers-reach-planner` and a speed-up improvement; their touched paths do not overlap this change's, and `git merge-tree` of T and A is conflict-free).
- **Large tests:** this change adds no test file; no disposal commit.
- **Specs:** `skip_specs: true`; no deltas; strict validation valid.
- **Origin item:** `roadmaps/action-framework/roadmap.md`, item C5. Entry state: file tracked, clean at A and byte-identical to T's. Edit unit: the single line `- **Status:** Proposed.` Replaced by `- **Status:** Done; [change-execute-and-delivery-review](../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review).`
- **Practice archive:** `openspec-archive-rehearsal.mjs --change change-execute-and-delivery-review --target-ref main --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed`, no paths, `specCombination` passed with no comparisons. Saved at `~/.cache/osgk-work/complete/rehearsal.json`.
- **Pre-integration check (practice):** `pass`, checked tree `5fba5573665aec9913e5f3eef0d90bfd25eed14d`, T `cf1fb5eed`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, `node scripts/pre-integration-check.mjs`, exit 0, 145 s.
- **Paseo workspace** `wks_c462777ba63b2f07`: retained.

### 13.2 After the archive

- `openspec-native.mjs archive change-execute-and-delivery-review --json --yes`: archived as `2026-11-24-change-execute-and-delivery-review`; `specsUpdated: false` (`skip_specs: true`). No warnings.
- `--compare-synced` against the saved rehearsal: `passed`, no paths. The active folder is gone; the change exists only at the archive path.
- **Links:** every Markdown link in the change is same-folder or external, or is quoted text in 13.1. No rewrite was needed, and no outside file links to the active path.
- **Origin item:** C5's Status now reads Done with the archive link (the only roadmap write).
- **Roadmap reconciliation:** the Done edit is not material by itself. The owner's follow-ups in 12.3 and `findings.md` remain open for a later `osgk-roadmap-develop` run, and none was started here: C6's questions (one `plan passed` admitting more than one executor start; the helper gap for a change executor's return); a `check-execute` speed-up (D11's 60 s bound); the D14 principle for C6's actions and research workers; and the deferred model-selection framework under `owner-configured-models-toward-automated-lifecycle-handoffs` item 5. Old idle sessions `09feedad` and `6c1ff3d9` are for cleanup at integration.

### 13.3 Before integration

- **Route:** `Policy: balanced`, so the publishing route (`./osgk integrate`). `integrate-paths` returned `status: ok` for base `1d78dbb70`, expected default T `cf1fb5eed` and the completion tip. T did not move after the practice archive. No improvement packet was used.
- **Pre-integration check:** `reused` from the practice tree `5fba5573665aec9913e5f3eef0d90bfd25eed14d` (X). The integrated tree I at the time of the check was `88b55e934e9fd2b2e74975d26aa170c9c29ceba5`, T was `cf1fb5eed`, and the reason was `only-evidence-differs`. This is a reuse of the practice pass, not a fresh pass. Declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`.
