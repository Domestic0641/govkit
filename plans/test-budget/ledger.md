# Plan ledger: test-budget

---

entry: 1
kind: approval
record: plan-ledger
plan: test-budget
action: planning
route: plan written
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: Yes
base: 029ea74bf
summary: The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
approved: meaning
checked: 2026-12-09T04:55:07.325Z
recorded: 2026-12-09T04:55:13.146Z

## Approved
The Meaning part of plans/test-budget/plan.md as checked (fingerprint 305771889564).
## Shown to the owner
### How it will be built

- The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
- The costly starting states the slow tests rebuild for every case (a project with approved items, an opened and planned change) are built once per run and copied for each case.
- Tests stop waiting on the real clock; where a wait cannot go without changing the kit's code, it is cut as short as it can be.
- Cases that only check the exact wording of cards or messages, and cases that repeat another case's proof, are removed; each removal is listed with the test that still covers its behaviour.
- The check's expected time in the project's settings is set to the guide's 3 minutes, so the two agree.
- At the end you get each file's time and the whole check's time against the limits; any file still over its limit (likely the two that do real merges and clones) is put to you to trim or to allow over.
- The kit's own code does not change, and nothing about how changes are checked or reported changes: that is the next two items.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Starting states | the shared test helpers | a project with approved items, and an opened and planned change, are built once per test run and copied into each case's scratch folder |
| Real waits | the delivery-check tests | the sleeps and the lock held on the real clock go, or are cut to the shortest the kit's code allows |
| Wording-only and repeated cases | the slow files (complete-merge, hand-packets, deliver, hand-rereview, action-corrections, complete-clones-and-checks) and the case pinning a rule's heading | removed, each listed with the test that still covers its behaviour |
| Time limits | the testing guide and the project's settings | one set of numbers: whole check 180 s expected, stopped at 720 s; each file 60 s alone |

### Simpler alternatives considered

- Raise the limits to what the suite takes today (300 to 500 s): rejected; the item asks for the guide's limits, and every change would keep paying the wait.
- Move the slow files out of the check into a separate lane: rejected; new lanes are outside this item (the next item excludes them too), and the files would still run before each merge.
- Fix only the slowest file: rejected; the item notes one file alone leaves the check over its limit, since six files are over 60 s.

### Risks and assumptions

- Assumes: a copied starting state behaves like a freshly built one for the cases that use it (checked: report 88, all 46 cases of the packet tests passed on copies).
- Risk: copies reuse the same commit ids and dates in every case and could hide a fault that depends on them differing → cases that check ids, dates or a folder's own path keep the fresh build, and the whole suite must pass.
- Risk: a removed case was the only proof of a behaviour → each removal is listed with the test that still covers it, and the delivery review checks that list.
- Assumes: the real waits in the delivery-check tests can be removed or cut without changing the kit's code (not checked)
- Risk: a wait cannot be cut without a kit code change → it stays as short as the code allows, and its time is on the list put to you.
- Risk: helper work and removals do not bring the whole check to 180 s (report 88 expects about 150 s off a single-file sum of 805 s) → you get the whole check's time and each file still over, and decide to trim them or allow them over.
- Risk: times on this shared host vary from run to run → the load is stated with the times, and the limits are judged on a single run.

### The ratings

- Risk: middle: removing tests or changing shared setups could silently drop a check every later change relies on, and a lost proof would not show at once; it is undone by reverting the change
- Openness: middle: the item fixes the aim and the means, but how far to share setups, which cases go and how to take out the real waits leave several workable answers
- Reach: middle: the kit's whole test folder, its testing guide and the check setting in govkit.yaml, which every change runs before it merges; no kit code changes

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-packet-for-a-plan-review-printed-onl-20261208 · The packet for a plan review printed only the first research entry the plan relies on (62) and left out 63 to 67 and 20, so the reviewer had to find them on the records branch (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-task-as-dif-20261208 · The mechanical check flags a task as "differs from the task" whenever the evidence's answer is more than a bare "no", even when the answer starts "No." and only adds context (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
