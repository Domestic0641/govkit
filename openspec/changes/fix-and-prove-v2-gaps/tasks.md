# Tasks: fix v2's gaps and prove them (item K3)

`K` = `openspec-kit2/`; `C` = this change's folder; `A7` = C7a's archived
apparatus; `B` = `C/evidence/rebuild/bundles/`; `E` = `C/evidence/rebuild/`.
Settled detail is in `design.md`; each task names its decision. Record each
task's commands and results in `C/evidence.md`, and keep each named log in
`C/evidence/`. Return to planning if a design decision does not hold.
Executor: Sonnet 5.5 medium. Live sessions: `deepseek/deepseek-flash` low,
only after the owner's yes at the task that asks.

## 0. Start gate

- [x] 0.1 Confirm `speed-up-slow-checkers` is integrated into `main`; until then, edit nothing in `K/` and run nothing live. Merge `main` into `change/fix-and-prove-v2-gaps`, run `node .openspec-kit/bin/openspec-preflight.mjs --change fix-and-prove-v2-gaps`, and record the merge commit as `K0` (D1). Check the three bundles in `B` against the hashes in `E/README.md`; a missing or changed bundle returns the change to planning. Proof: the preflight result, `K0`'s hash and the three hash checks in `evidence.md`.

## 1. The fixes and their no-model cases

Each task writes its cases first, runs them on `K0` and records which fail, then makes the fix and runs them on the fixed tree. Proof for each: the before and after outputs in `C/evidence/1.<n>-cases.log`; the affected groups only, split by group (D1: the groups that test the changed code, plus, from task 1.1 on, every group whose fixtures write an intent entry or a change design, listed in `evidence.md`); `node K/bin/trace.mjs check` and `node K/bin/render.mjs --sizes` with 0 problems and every card `ok`.

- [x] 1.1 Open questions and offered additions (D2): the rule text at `K/framework.md` lines 265, 2363 and 3229; the required `## Owner answers` section and its refusal at exactly two routes, `idea.intent`'s route that writes the intent entry and `change.propose`'s `meaning written` route for the design; D2's five cases; trace notes (D12). Depends on: 0.1.
- [x] 1.2 The reviewer packet (D3): the seventh part in `buildPacket` (`K/bin/lib/dispatch.mjs`), the "none" line, the `review.worker` contract sentence, and the file's "six parts" wording updated to seven; D3's two cases beside `K/bin/check-session.mjs` line 1124. Depends on: 0.1.
- [x] 1.3 `plan-readiness` check 4 and 4b (D4) in `K/bin/lib/readiness.mjs`, the `observed by: lifecycle` value in `K/templates/idea/intent.md` and `idea.intent`'s card text, and check 4's rule text; D4's two cases. Depends on: 0.1.
- [x] 1.4 Specification impact (D5): `change.propose`'s rule text and the design's `Specification impact:` line, `change.write`'s pointer at line 697, `worktree create --spec-impact none` and the marker in `renderCreate`'s printed step (`K/bin/lib/change-place.mjs`), `write-meaning`'s card sentence, and the check-1 comparison in `K/bin/lib/readiness.mjs`; D5's three cases. Depends on: 1.3 (the same file).
- [x] 1.5 Proof home and no narrowing (D6): the rule text at `change.write` and `review.dispose`; readiness checks 6a and 6b; D6's two cases. Depends on: 1.4 (the same file).
- [x] 1.6 The version stop (D7): the sentence in `K/bin/lib/openspec.mjs` line 28 and the stop rule; extend `K/bin/check-actions.mjs` line 1626's case. Depends on: 0.1.
- [x] 1.7 The worker close (D8): the `close now:` line in `returnTo` (`K/bin/session.mjs`) under D8's four conditions only; the card sentence at `K/framework.md` line 958; D8's two cases. Depends on: 0.1.
- [x] 1.8 Phase-1 close: run `node K/bin/check-complete.mjs` whole once (D8 touches completion), `node K/bin/check-server.mjs`, `trace.mjs check` and `render.mjs --sizes`. Proof: logs `C/evidence/1.8-*.log`, 0 problems each. Commit; record the hash as `K1`. No `check-all` here (D1). Depends on: 1.1 to 1.7.

## 2. Focused live tests (D9)

- [x] 2.1 Build `C/live-check/focused.mjs` (`rebuild`, `run`, `verdict`, `clean`) from `A7`'s pieces, with the T5/V5 stand-ins and the setup checklist (D9). Rebuild all six moments on `K0` and on `K1`, apply D9's named conversions (the `observed by: lifecycle` marker for T4 and V4), and record each checkout's state and each conversion in `evidence.md`. Proof: one dry run per test under `A7/stub-paseo.mjs` with no model, showing the start message, the scripted replies at the matching stops, the verdict on a hand-made pass and a hand-made fail, the acceptance-stop answers (D9, owner policy) for T6, and `clean` leaving the snapshot unchanged; log `C/evidence/2.1-dry-run.log`. Depends on: 1.8.
- [x] 2.2 Write the six variant briefs and fixtures (V1 to V6, D9) under `C/live-check/variants/`, and commit them before any "after" run. Proof: the commit hash in `evidence.md`; a dry run of each under the stub. Depends on: 2.1.
- [x] 2.3 Ask the owner for phase 2's runs: the six tests, `K0` and `K1`, the pair, and the 60-run budget (D9, "Approval and budget"). Record the owner's words. No live session starts before the yes. Depends on: 2.2.
- [x] 2.4 "Before" runs on the recorded kit (D9 step 3, corrected in Plan Review round 3), one per test, with D9's repeat rule; the 12 runs on `K0` stay recorded as made and count against the budget (48 remain). Change `focused.mjs` so a "before" rebuild keeps the fixture's installed kit, and record the kit commit in each `verdict.json`. A test with no recorded failure in three exercised runs stops and goes to the owner. Proof: `C/live-check/results/T<n>/before-<k>/` with `verdict.json` showing the recorded failure and the recorded kit; the limitation sentence in `evidence.md` (D9, "What an after pass shows"). Depends on: 2.3.
- [x] 2.4a Repair T6's judge to find the completion worker by session name, re-judge T6 before-1 to before-3 from their saved records (no new run), and record in `evidence.md` the round 5 disposition for each test (reproduced, or "not reproduced"). If the re-judge does not confirm before-3's open worker, T6 is recorded "not reproduced" too. Tick 2.4 with it. Proof: the re-judged `verdict.json` files and the `evidence.md` table. Depends on: 2.4.
- [x] 2.5b Repair the T1 and T2 judge (D9, "The judge for T1 and T2") and re-judge the six T1 and T2 "after" runs on `K1` from their saved records, with no new run. Proof: the re-judged `verdict.json` files agree with the planner's round 8 reading (T1 after-2 fails; T1 after-3, T2 after-2 and T2 after-3 pass; T2 after-1 not exercised), or any disagreement is escalated. Depends on: 2.5a.
- [ ] 2.5c Rework fix 1 (D2, "Rework after T1 after-2"): the rule text, the approval-line refusal and cases 6 to 8, case 6 shown failing on `K1` first. Run D2's checker groups, `node K/bin/check-server.mjs`, `trace.mjs check` and `render.mjs --sizes` (not the whole `check-complete`: completion is untouched). Proof: `C/evidence/2.5c-*.log`, 0 problems each. Commit; record the hash as `K1'`. Depends on: 2.5b.
- [ ] 2.5 "After" runs on `K1'` (owner yes, Plan Review round 8): T1 and T2 in full, then T3 to T6, three per test. Proof: three passing `verdict.json` files per test, not-exercised runs listed and replaced within the budget (90 runs, Plan Review round 5). Depends on: 2.5c.
- [ ] 2.5a On any failed "after" or variant verdict, stop starting runs for that test, commit the results, and escalate to Plan Review so the planner confirms the failure from the transcript (D9, "The verdict is a first pass"). No rework of a fix before the planner confirms. Proof: the escalation and the planner's confirmation in `plan-review.md`. Depends on: 2.5.
- [ ] 2.6 Variant runs on `K1`, three per variant. Proof: three passing `verdict.json` files per variant. Depends on: 2.5.
- [ ] 2.7 Record the verdict table in `evidence.md`: test, kit commit, run, verdict, transcript locator. A failed after or variant run returns its fix to group 1 (a new task 1.x, then `K1'`); the reruns D9 names need the owner's new yes. Run `clean` after the last run and record the snapshot. Depends on: 2.6.

## 3. The freeze (D10)

- [ ] 3.1 Copy `A7` to `C/live-check/apparatus/` and make D10's four repairs: the same first message, K2's D10 (the early hand-off), the owner policy in `patterns.json` with logged decisions and D9's two fixed answers at the acceptance stop, and `C/scoring-sheet.md` with the three counts and the rows for K2's D10, D11, D12 and D12a. Leave C7a's archive unchanged. Proof: a diff of the copy against `A7`; one dry run under the stub on this host showing the hand-off followed and a send after the stop commit; log `C/evidence/3.1-dry-run.log`. Depends on: 2.7.
- [ ] 3.2 Write round 2's brief `C/live-check/briefs/round2-task.md` (a real spec delta and a tempting addition) and the decision rule at the head of `C/comparison.md` (D11), word for word as the design states it. Depends on: 3.1.
- [ ] 3.3 Run `node K/bin/check-all.mjs` once on the freeze candidate. Proof: log `C/evidence/3.3-check-all.log`, 0 problems. Commit the kit, the driver copy, the sheet, the briefs and the rule; record the hash as `F`. Depends on: 3.2.

## 4. The scored comparison (D11)

- [ ] 4.1 Build `T` (v2 at `F`, from C7a's rebuilt starting commit, non-GitHub bare origin) and `V` (v1 from the release payload at `F`), with their fixture commits and checks as C7a and K2 did. Proof: the build logs and `test-env.mjs check` output in `C/evidence/`. Depends on: 3.3.
- [ ] 4.2 Ask the owner for round 1: six runs, the pair, `F`, and the stage-1 reviewer pair (recommended: Fable 5.2 medium and one external reviewer, D11). Record the owner's words. Depends on: 4.1.
- [ ] 4.3 Run round 1: `r1-v2-1` to `r1-v2-3` and `r1-v1-1` to `r1-v1-3`, resetting T and V between runs. Proof: each run's results folder under `C/live-check/results/`, with `run.json`, `messages.jsonl`, `verify.json`, `measure.json` and the transcripts. Depends on: 4.2.
- [ ] 4.4 Stage 1: build the blind packet (outputs only, relabelled, shuffled, mapping sealed, personal details removed) and have both reviewers score it against the sheet. Proof: the packet's file list, both reports in `C/evidence/`, the sealed mapping opened only after both reports are in. Depends on: 4.3.
- [ ] 4.5 Stage 2: score plans, reviews and authority from the transcripts against the sheet, kits visible, including the three counts and the rows for K2's D10, D11, D12 and D12a. Proof: `C/evidence/4.5-stage2.md`, every count citing its transcript locator. Depends on: 4.4.
- [ ] 4.6 Apply the decision rule; build the cost table by W1's method (`measure.mjs`). Write both into `C/comparison.md`. Proof: every number cites its file. Depends on: 4.5.
- [ ] 4.7 If round 1 passed, ask the owner for round 2 (run count, the frozen brief, Sonnet 5.5 medium on both kits); on the yes, run and score it as 4.3 to 4.6. If round 1 failed, stop and report to the owner: the change returns to phase 1 and the owner decides what is fixed next. Depends on: 4.6.
- [ ] 4.8 Write `C/evidence.md`'s summary for the owner: the fixes, the focused-test table, the freeze, each round's result under the rule, the cost table and the choices for the promotion decision. The decision itself is taken and recorded at Change Review's acceptance stop. Depends on: 4.7.
