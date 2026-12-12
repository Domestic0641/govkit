# Plan ledger: temporary-test-budgets

---

entry: 1
kind: approval
record: plan-ledger
plan: temporary-test-budgets
action: planning
route: plan written
date: 2026-12-12
session: 01a26826-82b7-768a-808b-ae57e8dae29c
authority: Yes
base: 10aa4c2fa
summary: Temporarily raise this project’s test budgets
approved: what is wanted
checked: 2026-12-12T02:48:38.923Z
recorded: 2026-12-12T02:48:46.088Z

## Approved
What is wanted: the item temporary-test-budgets, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Two reversible project settings; slower checks can go longer before warning, no tests removed.
- Openness: low: Both values and the restoration point are specified.
- Reach: low: One project configuration, no shared code or interfaces.

### Item 1 of 1: Temporarily raise this project’s test budgets

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: keep reporting test times against realistic temporary budgets.
- Objective: Owner's time: reduce repeat approvals for timing variations.

**Why**

Passing checks repeatedly need timing exceptions even when the code is unchanged.

**What changes**

- Raise the per-file limit from 60 to 150 seconds.
- Raise the suite target from 180 to 360 seconds.
- Keep measuring times and flagging overruns. Restore the original values when the in-memory testing work is delivered, as a separate settings edit.

**Why this is the least that does it**

Both limits are exceeded independently. Changing just two values keeps every test and the existing checks.

**You will see**

- A 125-second file and a 288-second suite are within budget.

**Not included**

- No automatic reset, test changes, monitoring changes or changes to other projects.

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.3-astra · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Temporarily raise this project’s test budgets (temporary-test-budgets).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Apply now on the simple path to avoid repeat timing approvals.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-com-20261212 · the project's check ran long in plan completed-session-starts-planning: 287.3 s, expected 180 s (open when the Meaning was checked)
- use-the-recorded-approval-in-bounded-rev-20261211 · Use the recorded approval in bounded review packets (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-rev-20261211 · the project's check ran long in plan review-first-plan-commits: 266.3 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-car-20261211 · the project's check ran long in plan cards-trimmed: 248.1 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-app-20261211 · the project's check ran long in plan approval-comparison-defect: 261.5 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-pla-20261210 · the project's check ran long in plan planning-redesign: 252.3 s, expected 180 s (open when the Meaning was checked)
- parseplan-reads-only-the-first-bullet-of-20261210 · parsePlan reads only the first bullet of Research relied on, omitting all other cited research entries from review packets (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- time-each-test-file-on-a-quiet-host-or-t-20261209 · Time each test file on a quiet host, or twice, before the owner decides on the files over their limit (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-project-s-own-rules-in-govkit-yaml-d-20261209 · The project's own rules in govkit.yaml do not reach fresh reviewers or task workers: the packets carry none (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-tes-20261209 · the project's check ran long in plan test-budget: 245.4 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-sma-20261209 · the project's check ran long in plan small-tests-by-default: 283 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209-2 · the project's check ran long in plan kit-text-changes-show-proof: 311.1 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209 · the project's check ran long in plan kit-text-principles: 342.8 s, expected 300 s (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-packet-of-a-re-review-carries-only-t-20261209 · The packet of a re-review carries only the first research report the plan cites; the others (here 118 and 119) are read from the records branch by hand (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-delivery-check-reports-a-proof-as-fa-20261209 · The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds (open when the Meaning was checked)
- the-delivery-check-reads-the-check-setti-20261209 · The delivery check reads the check setting from the change's own branch, and `readDefaultConfig` is called nowhere, so a change can alter the command, expected time or limit it is checked against (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- run-the-project-s-full-check-in-the-back-20261209 · Run the project's full check in the background so the delivery review can start while it runs (open when the Meaning was checked)
- remember-the-owner-s-allowing-of-a-test-20261209 · Remember the owner's allowing of a test file over its limit (for example a list in the settings), so that later changes touching that file do not raise the same finding again (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-plan-review-packet-carried-one-of-the-20261209 · A plan-review packet carried one of the research reports the plan relies on (87) and not the other (88), nor the two written for its tasks (91, 92) (open when the Meaning was checked)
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

---

entry: 2
kind: evidence
record: plan-ledger
plan: temporary-test-budgets
action: execute
route: delivered
date: 2026-12-12
session: 01a26826-82b7-768a-808b-ae57e8dae29c
authority: none needed
base: 5b2fe84e2
summary: Raised the temporary per-file and check timeout budgets in govkit.yaml.
task: 1
outcome: done
worker: tasks-20261212024856 · openai-codex/gpt-6-luna

## Done
Changed `govkit.yaml`: `check.timeout` is 360 and `check.file_limit` is 150; all other bytes are unchanged.

## Proof observed
Ran the prescribed `git show HEAD:govkit.yaml | perl ... | cmp - govkit.yaml` byte comparison; exit zero, passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: temporary-test-budgets
action: delivery-review
route: passed
date: 2026-12-12
session: 01a26826-82b7-768a-808b-ae57e8dae29c
authority: none needed
base: 37622696b
summary: Only the two approved limits changed; proof and suite passed.
reviewer: same context · gpt-6.3-astra

## Proofs run
- task 1 · `git show HEAD:govkit.yaml | perl -pe 's/^  timeout: 180$/  timeout: 360/;s/^  file_limit: 60$/  file_limit: 150/' | cmp - govkit.yaml` · exit 0 · 0 s
    (no output)

## Mechanical check
- Reused: the code is unchanged since the check at 37622696b; not run again: the proofs of task 1 and the project's check (--fresh runs everything again).
- Size: 1 file changed, +2 -2 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 269.1 s
    Time: 269.1 s in the run, against 360 s at growing; 891 tests
    Test files over 150 s: none
- Proof lines: task 1 ee95e98836cd
- Checked on: code 00eb9fb839e223cb08b123b3d82229b128b16e5f · default branch 10aa4c2fa979ee48ba84ea74580d6d3fa6fbf5a3 · project check passed
flags: none

## What was read and what the check flagged?
Read the item, plan, task 1 evidence, changed file list, diff and mechanical check; no flags.

## Is each task delivered as planned?
Yes. Task 1 diff shows timeout 180 to 360 and file_limit 60 to 150; byte comparison exited zero.

## Did anything unplanned change?
No, only those two lines in govkit.yaml.

## Was every action taken covered by an approval?
none taken

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Yes. Both limits match the item without changes to tests, reporting, other projects or automatic reset. Task and parts cover only govkit.yaml. These reversible fixed settings remain low on all ratings and preserve review requirements.

## Were the planned tests and documents made?
None planned. Existing 891 tests passed in 269.1 s; no file over 150 s.

## What could be improved
none

## Findings
none

---

entry: 4
kind: completion
record: plan-ledger
plan: temporary-test-budgets
action: completion
route: accepted
date: 2026-12-12
session: 01a26826-82b7-768a-808b-ae57e8dae29c
authority: Yes
base: fcccf29f0
summary: accepted on the owner's yes to what is wanted: temporary-test-budgets
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
- avoid-crediting-unrelated-test-count-cha-20261212 · offered · for review · Avoid crediting unrelated test count changes to a settings edit

## Not accepted
none

## Integrated
- Merged: fcccf29f0 (change/temporary-test-budgets) into main
- Requirements: no change
- Items delivered: temporary-test-budgets
