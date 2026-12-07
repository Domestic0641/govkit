# Review of `risky-effects-and-hold` (item `risky-actions-need-a-yes`)

Read-only review. Sources: `plans/risky-effects-and-hold/plan.md` and `ledger.md` (entries 1–16), `bin/govkit measure`, the pi logs of 9 sessions.
Limits: I did not collect every kit error code (only those I saw), and I did not read each worker's thinking.

## 1. Cost, time, owner's messages
- `measure`: $13.45, 8 sessions, 2h19m elapsed, 15 owner messages, 5 review entries. Split: planning $7.41 (55%), reviews $2.90 (22%), tasks $2.08 (15%), research $1.06 (8%).
- The planner itself said "about $10.50" at completion (planner 21:10:11). That differs from the measure's $13.45. It is the same cost-reporting gap as the open follow-up `the-cost-measure-gives-a-change-s-own-sh-20261207` (seen again).
- Planner session: 162 turns, 18:51–21:10. About 2h19m of the 2h19m was planner time. Roughly 1h of it was before the first plan existed (the open conversation about what the item means, 18:51–19:17).
- Owner messages in the planner log (counts as the owner sent them):
  - 19:00 correction, 19:09 question, 19:11 request for a sample, 19:15 "A", 19:17 "approve.", 19:23 "worker is done. why did you stop", 19:28 "approve.", 19:36 "reviewer is done… why are you stopping and then losing the reviewer", 19:50 question, 19:53 "yes.", 20:02 "yes", 20:25 "was there no parked option already? … why is this hold issue causing so much difficulty", 20:27 Fable question, 20:27 "yes", 21:09 "yes".
  - Five of the 15 are complaints or "why" questions (19:23, 19:36, 19:50, 20:25, 19:09), not decisions.
- Test-suite and project-check runs:
  - Full project check (`node --test tests/govkit/*.test.mjs`) ran in the delivery reviews: entry 13 (326 s, failed on 2 tests), entry 15 (230 s, passed), and once more in the completion check (`route completion … accepted --check`, 20:58, then the merge at 21:09:47 ran the check again; the record shows the 20:58 run was reused or repeated — I did not confirm which). Needed: entries 13 and 15 each once. The second delivery-review run was needed because task 7 changed tests.
  - Workers ran only named test files: task 1–5 session 27 runs of `node --test`/`check-cards` (20:30–20:39), about 10 of them re-runs of `check-route`/`open`/`plan` tests while fixing the ending text (20:30:54, 20:31:29, 20:32:05, 20:32:45, 20:33:16, 20:33:49, 20:34:17, 20:34:47). One of those 20:30:17 was a bare `node --test tests/govkit/plan.test.mjs` before any change was known to fail. Task 6: 3 runs. Task 7: 7 runs (20:51:14–20:51:44), of which 3 were the same named-test run repeated and the whole-file run (42 pass) was extra to the task's named proof.
  - Planner session ran no `node --test` of its own except the kit's own checks. Reviewers (plan reviews) ran none.
  - The guide says one run; here the full check ran 3 times (two needed). Better than the levels change (7 runs).

## 2. Stops for the owner
| Time | What was asked | Length | Owner's answer |
|---|---|---|---|
| 18:53 | Proposal with a sample ask | 6,002 chars | 19:00 correction (155 chars, typos) |
| 19:00 | Revised list of 6 actions | 1,796 | 19:09 question "why a new yes hold option? simple work yes" |
| 19:09 | Why a hold | 1,679 | 19:11 asked for a sample |
| 19:11 | Sample approval | 3,133 | 19:15 "A" |
| 19:16 | Item written up, ask | 4,545 | 19:17 "approve." (20 s later) |
| 19:26 | Plan ask | 5,873 | 19:28 "approve." |
| 19:36 | Review 1 result (findings) | 2,275 | 19:50 owner question |
| 19:56 | Revised plan, new yes needed | 6,316 | 20:02 "yes" |
| 20:05 | Review 2 result | 2,104 | 20:25 question (20 min gap) |
| 21:03 | Acceptance | 4,938 | 21:09 "yes" |
- Asks that repeated text already seen: the plan ask at 19:26 (5,873) and the revised ask at 19:56 (6,316) repeat the item and sample already agreed at 19:11–19:17; the owner had to read the whole again (same shape as open follow-up `after-the-owner-s-feedback-on-an-ask-the-20261207`).
- The owner had to correct or ask twice:
  - 19:23 "worker is done. why did you stop" and 19:36 "reviewer is done… why are you stopping and then losing the reviewer. it should return to you". The planner stopped and waited for the owner to say the worker was done. At 20:05 the planner wrote "This time I waited for it". Two owner nudges the kit should not need (see 4.4).
  - 19:50 "if I pre-approved the actions, why would the worker have to stop?" The plan had the worker stopping for actions the owner had approved. This was a real design fault in the first plan, found by the owner and not by review 1.
  - 20:25 "was there no parked option already? im confused why this hold issue is causing so much difficulty." It cost two review rounds (see 3).
- Approvals wider than the owner's words or for text not shown:
  - Entry 16 (completion) lists 6 scenarios "confirmed by owner" and 2 "not observed: the owner accepted with 'yes' without this being shown". The two not shown (What was done is checked; Simple work) are the honest part. But the other rows say "confirmed by owner", on one "yes" to a message the planner said showed samples (planner 21:09:38 thinking). The record is honest about the gap but the owner's one "yes" still closes 14 rows that rest only on tests — not on the owner's words.
  - Entry 3/5 re-checks: "yes" (20:02) covered a revision that went beyond the findings (the `re-check` line says so). It was shown, so not wider than shown. Seen again: the re-check line is weak (open follow-up `the-re-check-line-of-a-revised-meaning-n-20261207`).
  - 20:27:00 the owner asked "should we get Fable medium to review or are you confident"; at 20:27:19 owner said "yes" (3 chars). The planner's ask had offered a Fable review for about a dollar. The delivery reviews that followed ran on Opus (entries 13, 15 "claude-opus-5-5"). So either the "yes" meant the plan approval or the Fable question was left unanswered. The record does not say which. Unclear; I would call this an ambiguous yes (small).

## 3. Reviews
- Plan review 1 (entry 2, 01a251fb, opus, 25 turns, $1.35, 19:29–19:33): findings, including 2.1 (new section "Actions that need a yes" not added to `PROTECTED` in `plan.mjs`) — real, settled "corrected". It did not catch the 19:50 owner point (worker stops for pre-approved actions).
- Correction round 1: a revised plan, a new ask (6,316 chars) and a new yes (19:56–20:02). About 20 min and a refused re-check at 19:55:46 (`draft-invalid`, "a revised meaning needs its re-check: line").
- Plan review 2 (entry 4, 01a25219, opus, 14 turns, $0.65, 20:02–20:04): 3 findings (where the hold is recorded; opening a change makes no commit; hold after a revision; plus the later yes on the simple path 4.1–4.3). All real as read in the ledger. Correction round 2: planner reverted part of the design (20:27) and had the owner's yes on a plan again (entry 5 recorded 20:28:03). The 20-minute gap 20:05–20:25 was the planner revising; the owner asked at 20:25 why it was so hard.
- Plan review "passed" (entry 6, same context) only after the revision.
- Delivery review 1 (entry 13, 01a25244, opus, 14 turns, $0.90): one real finding — the project check failed on 2 tests that pin templates (`record.test.mjs:289`, `records.test.mjs:172`); neither named by any task. Two notes (trace.md names `stays-within-plan`; `Options:` line stale) — real. Correction round: task 7, 8 turns, $0.11, plus second delivery review 15 (passed, 230 s check). Total cost of the round about $0.11 + ~$0.4 review share; time about 5 min. Cheap.
- The 5 findings across the three reviews: all real. None false.
- Entry 11's own task-5 finding ("`stays-within-plan` runs only for simple work") was real and corrected by task 6.
- The plan's task list did not name the template-pinning tests, so the delivery review found them. Same shape as open follow-up `the-planner-is-shown-for-each-file-a-tas-20261207` (seen again): the planner is not shown which tests pin a file.

## 4. Friction with the kit
1. Refusals/errors seen:
   - `draft-invalid (retry-safe)` at 19:55:46: "a revised meaning needs its re-check: line". The message said what was missing. Matches open follow-up `the-re-check-line-of-a-revised-meaning-n-20261207`.
   - A 20:05 inline script "stopped partway and wrote nothing" (agent-made edit script, not a kit refusal; the assertion that guards each edit worked).
   - Workers' packet: no refusals seen in the 3 task sessions.
2. Sessions reading kit source to learn a format or find a place:
   - Planner 18:52:05 (`ls govkit/bin govkit/bin/lib`, `wc -l`, cat) to learn where asks are composed; again 19:28:33 and 19:54:24 (`grep` for `open`/`approved` in `action.mjs`, `govkit.mjs`).
   - Task worker 01a25231 read source for most of its 73 calls: `plan.mjs` 1–140 and 380–929 (20:29:02–03), `level.mjs` and `govkit.mjs` whole (20:35:18), `action.mjs`, `hand.mjs`. A worker is expected to read code to change it, so this is mostly needed. Not needed: grep for earlier plans and items (20:38:53–20:39:10, `git show records:items/…`, grep of capabilities) — the packet did not hold the requirement text, so the worker searched for it (about 10 calls, 1 min).
   - Plan review 2 read `govkit.mjs` and `action.mjs` to check how `go` is wired (20:02:55).
3. Kit output piped, cut or sent to a file:
   - `bin/govkit start planning` was 46,406 chars/542 lines (planner read whole, as the card says). `start delivery-review` sent to `/tmp/rev7/dr.txt`, `dr2.txt` and `start completion` to `co.txt` (planner 20:41:38, 20:51:55, 20:56:02), each with `head`/`grep` after. `route completion … --check` sent to `/tmp/rev7/acc.txt` and `route … accepted` to `merge.txt` (21:09:47) and read through `tail -15` and `grep`. So the card rule "read whole" was not followed for those outputs (the delivery-review card is long). I did not measure their sizes.
   - `bin/govkit record show … | head -60` (21:09:34), `help follow-up | head -20`.
   - `bin/govkit rule ratings` 7,512 chars (read whole).
4. Text typed that the command could have written:
   - The planner typed the plan's tasks section as a long inline Python script three times (19:25:36, 19:29:22, 19:54:44/19:55:35) and again at 20:05:00, 20:05:15, 20:27:50, 20:40:50, 20:50:51 (tasks 6 and 7 appended to `plan.md` by `cat >>`). Each is a full task block (Realizes, Where, Read, Actions, steps, proof). The kit has no command to add or revise one task; the open follow-up `on-the-simple-path-the-plan-draft-s-task-20261207` is only about the Where line.
   - Workers typed their `result.md` as a heredoc (20:40:13 for 5 tasks, 20:41:25, 20:51:44), with `entry: ?` headers and `route: pending`. The packet has a "Result to fill" section but the worker rebuilt the headers with a Python lambda. Seen again as `a-worker-s-result-with-one-blank-line-to-20261207` in kind (the result format is fragile).
   - The planner's own delivery-review sections file (20:55:59, python regex) and the completion ledger (21:09:43, a Python script that wrote the "observed:" text of every scenario by hand).
5. Hand-overs and waits:
   - Planner told the owner "worker is done" only after the owner asked (19:23). The planner stopped, and for about 6 minutes (19:17–19:23) the owner could not get the result without nudging; 19:30–19:36 again for the reviewer (about 3–6 min after the reviewer finished at 19:33:13, ending with the owner's 19:36 nudge). Seen again: the open follow-up `when-the-session-that-takes-in-a-request-20261207` is about the strategy hand-over, not this. It is not covered by any open follow-up I found: "a planner stops after starting a worker and does not come back when the worker's result is ready" (see 7.1).
   - Planner was unreachable while it worked: the planner was running a long step (the check at 20:58–21:03, about 5 min; the `route completion --check` with timeout 900) during which the owner could not talk to it. The planner stopped at 21:03:58 for acceptance, so the wait was not owner-visible except as latency.
   - Delivery review and tasks were handed by `hand --unit` and the planner waited with `hand wait`; I did not time each.

## 5. Sessions and workspaces
- 9 sessions, all on 2026-12-07 (names from Paseo): planning cfeb4913 (log 01a251d8-d7a6), research 1d4b3acc (01a251f0, sonnet), plan review 73b4801a (01a251fb) and 2d0e9d34 (01a25219), execution 0076e0bc (01a25231, tasks 1–5), 7a3b7bb5 (01a2523d, task 6), dc67b497 (01a25246, task 7), delivery review e0f83985 (01a25244), and the strategy session 9650aa15 (not counted by measure).
- Planner and research sat in the main folder `/home/ubuntu/Dev/osgk-minimal`; reviews, tasks, delivery review sat in `.govkit/worktrees/risky-effects-and-hold`.
- The planner folder also held other sessions the same hour that are not part of this change (levels handoff 01a251d8-c7cb, two scratch trials, two no-tools prompts, a haiku trial) — the cost measure could not count them, and the measure's `sessions: 8` count is correct for this plan. Whether each was closed I did not check (`paseo ls` was not run beyond reading the saved list).

## 6. Follow-ups
- Filed by this change: one — `the-options-line-of-a-card-step-is-not-c-20261207` (seen in risky-effects-and-hold, for records): the `Options:` line is not checked against the choices the Ask offers. Source: entry 13 "What could be improved". It is open.
- The planner told the owner two follow-ups were kept open ("the step options check and the research reference check", 21:10:11). Only the first appears in the open list. The "research reference check" I could not find under any name. Entry 16 says "Follow-ups raised: none", which does not match (the options one was raised by entry 13).
- Open follow-ups that already cover things seen here: `what-the-agent-says-to-the-owner-at-the-20261207`, `the-re-check-line-of-a-revised-meaning-n-20261207`, `the-planner-is-shown-for-each-file-a-tas-20261207`, `the-cost-measure-gives-a-change-s-own-sh-20261207`, `a-worker-s-packet-says-to-run-only-the-n-20261207`, `after-the-owner-s-feedback-on-an-ask-the-20261207`.

## 7. Defects and optimisation, most valuable first
1. **The planner stops after starting a worker or reviewer and does not return when the result is ready; the owner has to say "worker is done" (19:23) and "reviewer is done" (19:36).** Evidence: owner messages 19:23:48, 19:36:01; planner 20:05 "This time I waited". Size: medium. Covered? No open follow-up found.
2. **The first plan had the worker stop for actions the owner had already approved; review 1 missed it and the owner found it (19:50).** Cost: one extra ask, two more reviews ($0.65 + revision). Evidence: ledger entries 2–5, owner 19:50:23. Size: medium (review standard: the plan review checks each approved-action path end to end). Covered? No.
3. **The planner types whole task blocks into `plan.md` through Python/heredoc scripts, 8 times, and the plan has no command to add or revise a task.** Evidence: planner 19:25:36, 19:29:22, 19:54:44, 20:05:00, 20:05:15, 20:27:50, 20:40:50, 20:50:51. Size: medium. Covered? Only partly (`on-the-simple-path-the-plan-draft-s-task-20261207`).
4. **Repeated asks.** The plan ask (5,873) and revised ask (6,316) repeat 4,500+ chars the owner approved 10 minutes earlier. Size: medium. Covered: `after-the-owner-s-feedback-on-an-ask-the-20261207` (seen again).
5. **Completion records "confirmed by owner" for 14 scenarios on one "yes", though the planner knows two were not shown.** The honest "not observed" text is good; the rest remains unproven by the owner's words. Evidence: entry 16. Size: small. Covered? Partly by `what-the-agent-says-to-the-owner-at-the-20261207`.
6. **Completion's "Follow-ups raised: none" while one was raised, and a second named to the owner is not on the list.** Evidence: entry 16 vs entry 13, planner 21:10:11. Size: small. Covered? No.
7. **Planner cost says ~$10.50, measure says $13.45; the measure includes other work the planner session did.** Covered: `the-cost-measure-gives-a-change-s-own-sh-20261207` (seen again).
8. **Template-pinning tests were found by the delivery review, not the plan.** Evidence: entry 13 finding 13.1. Size: small. Covered: `the-planner-is-shown-for-each-file-a-tas-20261207` (seen again).
9. **Large outputs sent to files and read with head/grep despite "read whole".** Evidence: planner 20:41:38, 20:51:55, 20:56:02, 20:58:12, 21:09:47. Size: small. Covered? No (the delivery-review card is the long one).
10. **Worker typed result headers by hand.** Evidence: worker 20:40:13, 20:41:25, 20:51:44. Size: small. Partly `a-worker-s-result-with-one-blank-line-to-20261207`.
11. **Worker re-ran the same failing test files 8 times while fixing one ending text in three test files.** Evidence: worker 20:30:54–20:34:47. Size: small (about 4 min). Covered? No; a worker is told to run the named tests, which it did.
12. **The packet does not carry the requirement the task realises, so the worker searched for it** (about 10 calls, 20:38:53–20:39:10). Size: small. Covered? No.
13. **The `Options:` line is not checked against the ask.** Covered: `the-options-line-of-a-card-step-is-not-c-20261207` (this change filed it).
14. **An owner "yes" at 20:27:19 to a two-part message (Fable review? plan approval?) is ambiguous in the record.** Size: small. Covered? No.
15. **The project check on the completion path ran twice (20:58 `--check` and the merge at 21:09).** Covered: `the-check-before-the-merge-reuses-a-full-20261207` (seen again, if the second run was not reused; I did not confirm).

## Five-line summary
1. Cost $13.45 in 8 sessions (planner 55%), 2h19m, 15 owner messages, 5 of which were complaints or "why" questions.
2. Two review rounds on the plan, one on delivery; all 5 findings real; the plan round cost two extra yes asks and about 45 min.
3. Biggest faults: the planner stopped after starting a worker or reviewer and the owner had to nudge twice; the first plan's design fault (stop for pre-approved actions) was found by the owner, not review.
4. Seen again: repeated asks, weak re-check line, cost measure mismatch, tests that pin templates found late; the planner typed plan tasks by script 8 times.
5. One follow-up filed (Options line), the record says none, and a second one named to the owner is not on the list.
