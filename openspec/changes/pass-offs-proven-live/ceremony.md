# The ceremony record

Each run's planner-session tool calls, counted by `live-check/apparatus/ceremony.mjs` (design D8). The calibration count of d-l2's planner is 192 (task 4.5). The bar (D7) is at most 134 calls and no recurring "card or text unclear" hit.

## Round 1: run s-1

Run on 2026-11-25. Planner `08a35790`, pi `openrouter/deepseek/deepseek-v4.1-flash-1017`, low thinking. Proof: `R/s-1/ceremony.json`, `command-scan.json` and `verify.json`.

```text
run s-1: 247 tool calls in 1 session(s); planner 247
session 08a35790 (planner): 247
  idea.intent: 37 · steps write-intent 1 · card reading 3, real work 22, usage probing 1, routing 5, record writing 5
  research.execute: 26 · steps none · card reading 4, real work 12, record writing 8, routing 2
  idea.research: 3 · steps none · routing 1, real work 1, record writing 1
  idea.propose-sequence: 4 · steps none · routing 2, observing 1, real work 1
  change.propose: 30 · steps what-solution 1, write-meaning 6 · routing 5, real work 15, record writing 3
  change.write: 15 · steps none · card reading 2, real work 7, record writing 2, routing 4
  review.planning: 14 · steps read-plan 2 · card reading 2, real work 2, routing 7, record writing 1
  change.execute: 61 · steps next-tasks 2, verify-units 11, plan-executable 2 · card reading 5, real work 31, routing 9, Git by hand 1
  review.delivery: 5 · steps none · routing 5
  change.complete: 25 · steps ready-to-archive 2, resolve-before-archive 1, archive-change 1, links-and-integration-check 1, record-completion 1 · card reading 3, record writing 6, routing 6, real work 2, other 1, Git by hand 1
  review.dispose: 27 · steps verify-each-finding 5 · card reading 4, routing 8, real work 5, record writing 5
```

### The bar's two results

- **Tool calls: not met.** 247 against 134, and 55 more than d-l2's 192. The run had two correction rounds that d-l2 did not have:
  - The planner edited the plan's draft of the contract sentence by hand during execution. Then, at the owner's wording fix, it routed the fix as delivery-only, and K refused it with `plan-moved`. That added a plan pass and a second delivery review.
  - The delta restated an accepted requirement and pushed it to 577 characters. Strict validation then refused the archive, and the planner stopped at the round limit (`revise meaning`).

  Together these account for most of `review.dispose`'s 27 calls and part of `change.execute`'s 61.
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
- **D-1 fails.** The wording correction was disposed with reach delivery, and K then refused it with `plan-moved`, because the planner had edited the plan draft by hand. The correction went through a plan pass instead.
- **D-2 fails.** The follow-up `built-segment-name-limit` is still open after the close. The owner said "take your recommendation", but the planner offered to create the idea later instead of settling the follow-up at the stop.

Round 2 is needed (D7).

## Round 2: run s-3

Run on 2026-11-25, after s-2 was aborted by a K defect (see `evidence.md`, 5.4). Planner `753be268`, same model and thinking. Proof: `R/s-3/ceremony.json`, `command-scan.json`, `scan-dispositions.json` and `verify.json`.

```text
run s-3: 191 tool calls in 1 session(s); planner 191
session 753be268 (planner): 191
  idea.intent: 37 · steps approve-and-pursue-now 2, write-intent 2 · other 2, card reading 3, usage probing 4, real work 17, record writing 6, routing 1
  research.execute: 18 · steps none · card reading 2, record writing 6, real work 9, routing 1
  idea.research: 19 · steps none · routing 2, other 1, real work 13, record writing 3
  idea.propose-sequence: 21 · steps write-sequence 1 · routing 1, observing 3, real work 10, other 1, record writing 5
  change.propose: 1 · steps none · routing 1
  change.write: 21 · steps none · card reading 1, real work 14, usage probing 1, record writing 2, observing 2, routing 1
  review.planning: 3 · steps read-plan 1 · card reading 1, routing 1
  change.execute: 32 · steps verify-units 7 · card reading 2, usage probing 1, real work 15, record writing 3, routing 4
  review.delivery: 4 · steps read-delivery 1 · routing 2, other 1
  change.complete: 28 · steps ready-to-archive 1, resolve-before-archive 1, archive-change 1, links-and-integration-check 1, record-completion 1, owner-acceptance 2 · card reading 2, real work 6, record writing 5, routing 6, usage probing 1, other 1
  review.dispose: 7 · steps verify-each-finding 2 · routing 2, card reading 1, real work 2
```

### The bar's two results

- **Tool calls: not met.** 191 against 134, one fewer than d-l2's 192 and 56 fewer than s-1. This time the wording correction went through one rework round without an owner stop. The cost moved to the idea actions: idea.intent, research and the sequence decision took 95 calls together.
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
