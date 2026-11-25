# The ceremony record

Each run's planner-session tool calls, counted by `live-check/apparatus/ceremony.mjs` (design D8). Every table below was recounted from the run's stored session files after task 8.3. Each call now counts toward the action that the latest route's result names. Before 8.3, a call counted toward the session's first label action, or the latest `./osgk <action>` start. That put the work after a route under the action before it. The totals are unchanged; only the split between actions moved. The calibration count of d-l2's planner is 192 (task 4.5). The bar (D7) is at most 134 calls and no recurring "card or text unclear" hit.

## Round 1: run s-1

Run on 2026-11-25. Planner `08a35790`, pi `openrouter/deepseek/deepseek-v4.1-flash-1017`, low thinking. Proof: `R/s-1/ceremony.json`, `command-scan.json` and `verify.json`.

```text
run s-1: 247 tool calls in 1 session(s); planner 247
session 08a35790 (planner): 247
  idea.intent: 32 · steps write-intent 1 · card reading 3, real work 18, usage probing 1, routing 5, record writing 4
  idea.research: 7 · steps none · real work 4, record writing 2, routing 1
  research.execute: 25 · steps none · card reading 4, real work 12, record writing 7, routing 2
  idea.propose-sequence: 4 · steps none · real work 1, record writing 1, routing 2
  change.propose: 31 · steps what-solution 2, write-meaning 5 · real work 16, routing 5, record writing 3
  change.write: 20 · steps none · card reading 2, real work 11, record writing 3, routing 4
  review.planning: 15 · steps read-plan 3 · card reading 2, real work 2, routing 7, record writing 1
  change.execute: 54 · steps next-tasks 2, verify-units 8, plan-executable 2 · card reading 5, real work 27, routing 9, Git by hand 1
  review.delivery: 12 · steps read-delivery 3 · real work 4, routing 5
  change.complete: 25 · steps ready-to-archive 2, resolve-before-archive 1, archive-change 1, links-and-integration-check 1, record-completion 1 · card reading 3, record writing 6, routing 6, real work 2, other 1, Git by hand 1
  review.dispose: 22 · steps verify-each-finding 4 · card reading 4, routing 8, real work 1, record writing 5
```

### The bar's two results

- **Tool calls: not met.** 247 against 134, and 55 more than d-l2's 192. The run had two correction rounds that d-l2 did not have:
  - The planner edited the plan's draft of the contract sentence by hand during execution. Then, at the owner's wording fix, it routed the fix as delivery-only, and K refused it with `plan-moved`. That added a plan pass and a second delivery review.
  - The delta restated an accepted requirement and pushed it to 577 characters. Strict validation then refused the archive, and the planner stopped at the round limit (`revise meaning`).

  Together these account for most of `review.dispose`'s 22 calls and part of `change.execute`'s 54.
- **Recurring "card or text unclear" hits: not met.** 25 of the 49 hits are recurring:
  - "output-cut" (P5): 12 hits. These include output redirected to a file and to the null device. D2.5's step-line note did not prevent them.
  - "header-from-label" (P3): 2 hits.
  - "card-not-read" (P6): 2 hits.
  - "rework-lines-open" (P9): 2 hits.
  - "no open lines" (P10): 2 hits.
  - "entry-elsewhere / label-elsewhere" (P14): 2 hits.
  - "--help on a command" (P1): 1 hit.
  - "review lines missing" (P8): 1 hit.
  - The follow-up note's headings: 1 hit, new.
  - The other hits are 19 model errors (including five by-hand `tasks.md` ticks; K ticks through `change.execute --tick`) and 5 expected refusals or retries. Each hit's cause and disposition is in `R/s-1/scan-dispositions.json`.

### C6's rows

- D-3 to D-6 pass, and so does the scan row.
- D-1 and D-2 failed at the first verify, and both failures were apparatus defects (`evidence.md` 5.2, apparatus fixes); after the fixes every row passes on the same run data. These are verdicts changed by verifier corrections after the result.
  - **D-1** first failed because the row wanted the `review.dispose --route rework --where here` call to exit 0. The call had committed the rework route (entry 12, reach delivery); its non-zero exit came from the chained `change.execute` start, which K refused with `plan-moved` because the planner had edited the plan draft by hand. The correction then went through a plan pass.
  - **D-2** first failed because the row counted every `open` follow-up as unsettled. The follow-up `built-segment-name-limit` is open for a new idea, which F defines as a proposed idea, a settled outcome.

Round 2 is needed (D7).

## Round 2: run s-3

Run on 2026-11-25, after s-2 was aborted by a K defect (see `evidence.md`, 5.4). Planner `753be268`, same model and thinking. Proof: `R/s-3/ceremony.json`, `command-scan.json`, `scan-dispositions.json` and `verify.json`.

```text
run s-3: 191 tool calls in 1 session(s); planner 191
session 753be268 (planner): 191
  idea.intent: 34 · steps approve-and-pursue-now 2, write-intent 2 · other 2, card reading 3, usage probing 4, real work 16, record writing 4, routing 1
  idea.research: 20 · steps none · real work 12, record writing 5, routing 2, other 1
  research.execute: 17 · steps none · card reading 2, record writing 5, real work 9, routing 1
  idea.propose-sequence: 4 · steps none · real work 2, record writing 1, routing 1
  change.propose: 21 · steps what-solution 3, write-meaning 4 · real work 10, record writing 3, routing 1
  change.write: 21 · steps none · card reading 1, real work 14, usage probing 1, record writing 2, observing 2, routing 1
  review.planning: 3 · steps read-plan 1 · card reading 1, routing 1
  change.execute: 32 · steps verify-units 7 · card reading 2, usage probing 1, real work 15, record writing 3, routing 4
  review.delivery: 6 · steps read-delivery 2 · real work 2, routing 2
  change.complete: 30 · steps ready-to-archive 1, resolve-before-archive 1, archive-change 1, links-and-integration-check 1, record-completion 1, owner-acceptance 2 · card reading 2, real work 6, record writing 6, routing 6, other 2, usage probing 1
  review.dispose: 3 · steps none · routing 2, card reading 1
```

### The bar's two results

- **Tool calls: not met.** 191 against 134, one fewer than d-l2's 192 and 56 fewer than s-1. This time the wording correction went through one rework round without an owner stop. The cost moved to the idea actions: idea.intent, idea.research, research.execute and the sequence decision took 75 calls together.
- **Recurring "card or text unclear" hits: not met.** 4 of 29 hits recur:
  - "output-cut" (P5): 1 hit, down from 12.
  - "no open lines" (P10): 1 hit.
  - "rework-lines-open" (P9): 1 hit.
  - "card-not-read" (P6): 1 hit.
  - The other hits: 15 model errors and 9 expected usage prints or retries, plus one K defect, the `findings` route with a research unit file (P14, deferred).

### C6's rows

- D-1, D-3, D-4, D-6 and S pass.
- **D-2 fails.** The planner pointed the follow-up at a new idea with the owner's words. The file was left in the checkout by an earlier route commit, so `follow-up point` edited it without a draft line, and the `became` route did not commit it. On `ideas` the follow-up stays open for the closed idea. This is a K defect, fixed after the round (`evidence.md`, 5.4).
- **D-5 fails.** The planner listed "this planner session" among the cleanup items released by a yes, and the owner's acceptance yes then closed it. F allows a planner close only on the owner's yes that names it. `osgk session close` with no reference checks no words. A new refusal is not one of D7's kinds, so this goes on the deferred list.

The rounds stop here (D7). The shortfall is recorded for the deferred list.

## The proof runs (group 6)

Counted by `A/ceremony.mjs` from each run's session files. Proof: `R/<run>/ceremony.json`. The reviewers keep no session record and are not counted. Each call counts toward the action that the latest route's result names (task 8.3). Before the recount, run c put 93 calls under `change.propose`, because the planner's first label stayed in force through the later actions. Run c's table now splits them by action.

```text
run u: 106 tool calls in 1 session(s); planner 106
session deb947e8 (planner): 106
  idea.intent: 22 · steps approve-and-pursue-now 1 · card reading 3, real work 9, usage probing 3, record writing 3, routing 3
  idea.research: 2 · steps none · routing 2
  idea.propose-sequence: 5 · steps none · other 1, real work 2, routing 2
  change.propose: 28 · steps what-solution 1, write-meaning 3 · real work 16, record writing 6, routing 2
  change.write: 13 · steps none · card reading 1, real work 9, record writing 2, routing 1
  review.planning: 7 · steps objective-sound 1 · card reading 1, real work 1, record writing 2, routing 2
  change.execute: 14 · steps none · card reading 1, real work 7, record writing 5, routing 1
  review.delivery: 4 · steps none · real work 2, record writing 1, routing 1
  change.complete: 11 · steps ready-to-archive 1, resolve-before-archive 1, archive-change 1, links-and-integration-check 1, record-completion 1 · card reading 2, record writing 2, routing 1, real work 1
run x1: 7 tool calls in 1 session(s); planner 7
session dc8df5d0 (planner): 7
  review.planning: 7 · steps none · other 1, usage probing 2, card reading 4
run x2: 11 tool calls in 1 session(s); planner 11
session 7a9f3a65 (planner): 11
  change.execute: 11 · steps delegate-tasks 1 · real work 3, other 1, usage probing 1, observing 1, Git by hand 1, card reading 3
run x3: 13 tool calls in 1 session(s); planner 13
session 31520fb1 (planner): 13
  review.delivery: 13 · steps none · other 3, usage probing 2, observing 5, card reading 3
run x4: 8 tool calls in 1 session(s); planner 8
session a83ef6e1 (planner): 8
  change.complete: 8 · steps none · usage probing 2, other 1, observing 2, Git by hand 1, real work 1, card reading 1
run o: 206 tool calls in 4 session(s); planner 138
session 14f64319: 41
  change.execute: 30 · steps next-tasks 4, verify-units 1, plan-executable 1, delegate-tasks 1 · real work 11, usage probing 2, card reading 2, record writing 7, routing 1
  execute.worker: 11 · steps do-task 3, is-each-task-done 1 · card reading 1, real work 5, usage probing 1
session 182fa572: 18
  change.execute: 18 · steps next-tasks 1 · usage probing 3, real work 1, card reading 3, record writing 4, routing 6
session c64cccda (planner): 138
  idea.intent: 24 · steps none · card reading 3, usage probing 3, real work 11, routing 5, record writing 2
  idea.research: 3 · steps none · real work 1, routing 2
  idea.propose-sequence: 7 · steps none · other 2, real work 3, routing 2
  change.propose: 22 · steps what-solution 4, write-meaning 2 · real work 9, record writing 4, routing 3
  change.write: 23 · steps none · card reading 1, real work 9, record writing 5, observing 4, routing 4
  review.planning: 25 · steps read-plan 1, research-settled 1 · usage probing 1, real work 12, card reading 1, routing 6, record writing 2, observing 1
  review.dispose: 10 · steps none · card reading 3, routing 4, observing 2, record writing 1
  review.delivery: 12 · steps none · card reading 3, routing 5, other 1, record writing 2, real work 1
  change.complete: 12 · steps ready-to-archive 1, resolve-before-archive 1, archive-change 1, links-and-integration-check 1, record-completion 1 · card reading 1, record writing 3, routing 2, real work 1
session ed73f7d6: 9
  execute.worker: 9 · steps is-each-task-done 2 · card reading 1, real work 5, routing 1
run o-l1: 201 tool calls in 3 session(s); planner 169
session 0345d540 (planner): 169
  idea.intent: 26 · steps approve-and-pursue-now 1 · real work 13, usage probing 3, other 1, card reading 5, record writing 2, routing 1
  idea.research: 3 · steps none · real work 1, record writing 1, routing 1
  idea.propose-sequence: 5 · steps none · real work 3, record writing 1, routing 1
  change.propose: 43 · steps what-solution 2, write-meaning 3 · real work 25, Git by hand 1, usage probing 1, record writing 8, routing 3
  change.write: 27 · steps none · card reading 1, real work 14, record writing 7, observing 2, routing 3
  review.planning: 46 · steps research-settled 2 · card reading 1, usage probing 4, real work 25, record writing 11, routing 3
  review.dispose: 4 · steps none · card reading 1, real work 1, record writing 1, routing 1
  change.complete: 15 · steps ready-to-archive 1, resolve-before-archive 1, links-and-integration-check 1, record-completion 1 · card reading 1, observing 1, real work 4, record writing 4, routing 1
session 59fa5256: 26
  change.execute: 15 · steps next-tasks 3 · real work 2, usage probing 1, card reading 6, record writing 1, routing 2
  execute.worker: 11 · steps do-task 3, is-each-task-done 2 · usage probing 3, routing 2, real work 1
session d53e8077: 6
  execute.worker: 6 · steps is-each-task-done 2 · card reading 1, real work 2, routing 1
run c: 160 tool calls in 2 session(s); planner 150
session 098f5d17: 10
  execute.worker: 10 · steps none · card reading 1, real work 5, record writing 1, usage probing 1, routing 2
session 1f110d45 (planner): 150
  idea.intent: 22 · steps develop-objective 1 · other 1, real work 10, card reading 3, record writing 6, routing 1
  idea.research: 2 · steps none · record writing 1, routing 1
  idea.propose-sequence: 6 · steps none · real work 2, record writing 3, routing 1
  change.propose: 28 · steps what-solution 1, write-meaning 3 · real work 17, usage probing 1, record writing 5, routing 1
  change.write: 28 · steps none · card reading 1, real work 14, other 1, record writing 8, routing 4
  review.planning: 7 · steps none · card reading 1, real work 2, record writing 2, routing 2
  change.execute: 39 · steps none · card reading 3, real work 23, record writing 9, routing 4
  review.delivery: 6 · steps none · real work 2, record writing 2, routing 2
  change.complete: 8 · steps none · card reading 1, routing 4, record writing 2, real work 1
  review.dispose: 4 · steps none · record writing 1, routing 2, card reading 1
run q: 64 tool calls in 1 session(s); planner 64
session 69292235 (planner): 64
  idea.intent: 37 · steps approve-and-pursue-now 1 · card reading 3, usage probing 3, real work 27, record writing 2, routing 1
  idea.research: 3 · steps none · record writing 2, routing 1
  research.execute: 14 · steps none · card reading 1, real work 7, record writing 5, routing 1
  idea.propose-sequence: 7 · steps none · routing 4, usage probing 1, record writing 2
  review.dispose: 3 · steps verify-each-finding 1 · card reading 1, routing 1
```

## The repeats (group 8)

Counted the same way, on K `879e29cc2` (u-2) and `3b5f78c0a` (c-2 and q-2), pair `deepseek/deepseek-flash` low (u-2 began on OpenRouter; see `evidence.md` 8.8). Proof: `R/<run>/ceremony.json`.

```text
run u-2: 261 tool calls in 3 session(s); planner 192
session 507a4cd7: 24
  change.execute: 24 · steps verify-units 1 · card reading 3, record writing 2, real work 15, other 1, usage probing 1, routing 1
session a77a7913: 45
  change.execute: 45 · steps next-tasks 2, verify-units 5, plan-executable 1, delegate-tasks 1 · real work 25, card reading 2, record writing 6, Git by hand 1, usage probing 1, routing 1
session e3cf4d50 (planner): 192
  idea.intent: 21 · steps none · other 1, card reading 3, real work 10, record writing 4, usage probing 2, routing 1
  idea.research: 1 · steps none · routing 1
  idea.propose-sequence: 6 · steps none · usage probing 1, real work 3, record writing 1, routing 1
  change.propose: 31 · steps what-solution 1, write-meaning 6 · real work 17, usage probing 1, record writing 2, routing 4
  change.write: 21 · steps none · card reading 1, real work 7, record writing 5, observing 4, other 1, routing 3
  review.planning: 31 · steps read-plan 5, research-settled 1 · card reading 1, usage probing 1, real work 12, record writing 2, routing 5, observing 3, Git by hand 1
  review.dispose: 17 · steps verify-each-finding 3 · card reading 3, real work 3, routing 7, record writing 1
  review.delivery: 17 · steps read-delivery 3 · card reading 2, record writing 3, real work 6, routing 3
  change.execute: 19 · steps verify-units 3, delegate-tasks 1 · card reading 3, real work 8, routing 3, record writing 1
  change.complete: 28 · steps ready-to-archive 4, resolve-before-archive 2, archive-change 1, links-and-integration-check 1, record-completion 2 · card reading 2, real work 11, record writing 2, routing 3
run c-2: 203 tool calls in 3 session(s); planner 171
session 013095d8: 13
  execute.worker: 13 · steps is-each-task-done 2 · card reading 1, real work 5, record writing 4, routing 1
session 23493d09: 19
  execute.worker: 19 · steps is-each-task-done 1 · card reading 1, real work 13, usage probing 1, other 1, record writing 1, routing 1
session 242055c4 (planner): 171
  idea.intent: 20 · steps none · card reading 4, usage probing 3, real work 9, record writing 3, routing 1
  idea.research: 2 · steps none · record writing 1, routing 1
  idea.propose-sequence: 7 · steps none · usage probing 1, record writing 2, real work 3, routing 1
  change.propose: 35 · steps what-solution 2, write-meaning 5 · real work 20, record writing 7, routing 1
  change.write: 18 · steps none · card reading 1, real work 8, record writing 4, observing 2, routing 3
  review.planning: 10 · steps read-plan 1 · card reading 3, observing 1, routing 5
  change.execute: 57 · steps verify-units 10, are-the-tasks-done 1, delegate-tasks 4, next-tasks 5 · card reading 3, real work 21, routing 10, observing 2, record writing 1
  review.dispose: 11 · steps verify-each-finding 1 · card reading 4, routing 5, other 1
  review.delivery: 5 · steps none · record writing 1, routing 2, card reading 1, real work 1
  change.complete: 6 · steps none · card reading 2, real work 1, routing 3
run q-2: 187 tool calls in 3 session(s); planner 63
session 497d8451 (planner): 63
  idea.intent: 20 · steps none · card reading 3, other 1, usage probing 1, real work 12, record writing 2, routing 1
  idea.research: 34 · steps research-needed 1, delegate-research 7 · record writing 8, usage probing 1, real work 16, routing 1
  idea.propose-sequence: 7 · steps none · usage probing 1, observing 1, real work 3, record writing 1, routing 1
  review.dispose: 2 · steps none · card reading 1, usage probing 1
session a50f5f72: 56
  research.execute: 56 · steps none · card reading 2, usage probing 4, real work 40, record writing 3, other 1, routing 6
session fead0aa3: 68
  research.execute: 63 · steps investigate 2 · card reading 2, usage probing 3, routing 5, other 3, real work 38, observing 1, Git by hand 1, record writing 8
  review.dispose: 5 · steps none · usage probing 1, card reading 1, real work 3
```

- **`body-form` after 8.2.** It recurred once: q-2 worker `a50f5f72`, call 52 (text before the first heading). The refusal named the headings and the worker rewrote the body in one call. u-2 and c-2 had none. 8.2 shows the headings before the first call, but a body with text before its first heading is still written: `body-form` is a D3 regression, kept on the deferred list.
- **Where the calls went.** c-2's planner spent 57 calls in `change.execute`, 22 of them other than real work, card reading, records or routing: the stale worker label (`evidence.md` 8.9) and the hand ticks. q-2's research workers spent 119 calls, 78 of them real work.

### Candidates

None of these proposes skipping an authority stop; each keeps the owner's approvals where they are.

1. **The sequence decision for a one-outcome idea: withdrawn after the 8.3 recount.** Before the recount, idea.propose-sequence seemed to take 21 to 33 calls per run. Those counts included the change.propose work that followed the `single change` route. Recounted, the sequence decision takes 5 calls in run u, 7 in o, 5 in o-l1 and 6 in c. Bundling it into change.propose would save little. The external plan review's direct `idea.intent` to `change.propose` route stays on the deferred list as a candidate for the roadmap owner.
2. **Record headers in a session.** "header-from-label" (P3) refused a `--action`, `--idea` or `--change` flag 5 times in o-l1, 3 in c (calls 18, 55, 72) and 1 in q (call 33). The `record-header --help` usage lists the flags that a session must drop. A usage print that, in a labelled session, shows only the session form would save about one call per write. Simple work needs no less of it.
3. **Plain card output.** "output-cut" (P5) came 4 times in o-l1 and 2 times in c (calls 109 and 124). Each is one wasted call. A card line that names "no `2>&1 | head`" at the route command would remove most of them.
4. **The worker's return.** In run c the planner took the worker's return itself (calls 139 to 141) and spent 3 calls, plus a hand copy, on a step that the worker had already done. A refusal naming the worker would save them and keep the record true. See the deferred list.

## The deferred list

- The bar shortfall (rounds 1 and 2): tool calls 191 against 134; the recurring patterns P5, P6, P9 and P10 (round 2).
- D-5: a planner's self-close is not checked against an owner yes that names it (a new refusal, outside D7's kinds).
- P14: the `findings` route does not fold research unit files.
- The patterns D2 leaves out that recur in group 6: P3 (header-from-label), P10 (a missing drafted entry: q calls 54 and 56), body-form, P4, P11 and P15.
- U-1: a simple change runs in one session with no hand-ons, as F's work.handed-on allows; the hand-on proof therefore depends on the planner's judgement (run u).
- U-5 and c #101: tasks ticked by hand (sed, python) instead of `change.execute --tick`. Fixed in K at 8.11 (`tick-unverified`, with a no-model case); the live proof of U-5 returns to the planner, since a repeat of run u needs about 5 sessions and 2 remain of 38.
- C-4: K accepts `execute.worker --route return` from the planner for a unit handed to a started worker, and nothing stops a unit file from being removed by hand (run c, calls 139 to 141). The first part is fixed at 8.1 (`worker-only`, `unit-elsewhere`, `unit-taken-by-caller`), and c-2's C-4 passes; a unit file removed by hand is still not detected.
- Q: run q's repeat was run as q-2 (8.10) and passes Q-1 to Q-3.
- `body-form` (a D3 regression): still recurs after 8.2 (q-2, once).
- C-2 (c-2): the `review.dispose` entry's `authority` line cites the acceptance entry instead of quoting the owner's reason. Returns to the planner.
- The round limit (c-2 call 157): the planner passed `round-limit (owner-action)` with `--continue`, reading the owner's not-accepted answer as a continuation, without asking. K cannot tell a continuation from other quoted words. A candidate for the roadmap owner.
- The driver's fresh start (c-2): archived sessions of earlier runs keep their target labels, so a run that reuses a change name meets them (`unit-taken-by-caller` on a stale worker). A start that refuses while such sessions exist is the fix; not made, since no further run fits the budget.
- One trailing space blocked u-2's `change.complete` and cost a full correction round; K has no mechanical whitespace fix for change records.
- u-2's two `meaning written` commits in a row: c-2's pair is one commit on the change branch and one in the primary checkout (by design); confirm that u-2's pair is the same split.
- The external plan review's efficiency candidates, for the roadmap owner; R2b changes none of them: session-aware `record-header` help; single-part cards; a chained `change.complete`; a direct route from `idea.intent` to `change.propose`.
- Candidates 1 to 4 above.
