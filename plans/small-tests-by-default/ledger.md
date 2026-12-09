# Plan ledger: small-tests-by-default

---

entry: 1
kind: approval
record: plan-ledger
plan: small-tests-by-default
action: planning
route: plan written
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: Yes
base: bce831416
summary: After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the 
approved: meaning
checked: 2026-12-09T12:56:06.627Z
recorded: 2026-12-09T12:59:53.279Z

## Approved
The Meaning part of plans/small-tests-by-default/plan.md as checked (fingerprint 5bbeb9a57a27).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?**

- Recommended: only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference; the whole check's time is shown beside it against the target, not as a difference.
- Other options, not recommended: the whole check against the last run, since it is mostly noise; running the default branch's check again at each delivery, since it doubles the check's cost.
- Why: untouched files cancel out, so the host's load moves the figure far less; the whole-run figure swung from 222 to 512 s on similar code.

**2. Should the shipped example and helper be for Node only now, with a Python one offered as a follow-up for dagster-etl, or should this change also ship a Python example?**

- Recommended: Node only; a follow-up offers the Python example and helper for dagster-etl, where its own check can run it.
- Other options, not recommended: both now: an untested example drifts, and installing pytest needs its own yes.
- Why: the kit's own check can run and keep the Node example working; a Python example here would run in no check and would need pytest installed on this host.

### How it will be built

- After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the test files it touched.
- The delivery check also lists every test file over its time limit. A file this change added or changed that is over its limit is raised as a finding the review must settle: trim the file, or let it stand, and then it is listed for you to allow when you accept the change.
- A slow file the change did not touch does not hold the change; a follow-up naming it is offered once, not again by every later change.
- The limit per file is a project setting (60 s here, as the testing guide says). A project with no limit, or whose tests give no time per file, keeps today's single line.
- The kit gets each file's time by asking the test runner for it: a small reporter for Node's test runner ships with the kit, and this repository's check uses it. Python projects can do the same later with their runner's own options; dagster-etl's check runs its tests inside its own script, so it gets the per-file figures only when it opts in.
- The testing standard gains three short rules (a decision is a plain function with file, git and clock work at the edge; no test sleeps on the real clock; a test that needs a real repository or service says why) and still ends about 590 bytes shorter, by removing four passages an earlier audit marked for removal.
- A small working example of a fast test, a fake-clock helper to copy and the times reporter ship with every release in a new examples folder, and the standard points to it.
- Nothing fails or stops a change for being slow: a slow file is reported and settled at review.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Times | the project's check | the kit names a file in an environment variable; the runner's reporter writes each test file's seconds there; with no file, nothing changes |
| Limit | `check.file_limit` in the project settings | whole seconds; absent means no per-file lines |
| Mechanical check | the delivery-review entry | under the project check line: the whole time against the target, and each file over the limit with its time, marked new, changed or old |
| Finding | the delivery-review draft and the route `passed` | an open line for each new or changed file over the limit; `passed` refused until it is settled corrected (trimmed) or accepted (left over) |
| Follow-up | the records branch | one per old file over its limit, skipped when one for that file is already offered or open |
| Baseline | `plans/<name>/test-times.json`, committed with the delivery review | each change's per-file times; the newest one on the default branch is the baseline of the next change |
| Owner's text | acceptance and simple-work report | the check's time against the target, the seconds added or saved on the files the change touched, and each file accepted over its limit, which the yes allows |
| Released | `govkit/examples/` | `test-times.mjs` (reporter), `clock.mjs` (fake clock), `small.test.mjs` (example) |

Kit text proof (`govkit/standards/testing.md`, 7,889 B before, about 7,300 B after):

| Sentence | Added or removed | Why no command or record can hold it | Bytes |
|---|---|---|---|
| "A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository." | added | how code is shaped is judged at planning and review; no command can tell a decision from wiring | +150 |
| "A test does not sleep on the real clock: it is given the time, or a fake clock." | added | telling a wait from a timed command needs a reader | +80 |
| "A test that needs a real repository or service says why no in-memory test proves its claim." | added, replacing "unless it says why no small test proves its claim" in the same paragraph | the reason is judged by the reviewer | +47 net |
| One sentence pointing to the examples folder (`govkit/examples/`) for the fast test, the fake clock and the times reporter | added | a pointer is the only way the standard's reader finds a shipped file; the files themselves hold the example | about +100 |
| "Carried over whole from the old kit's rule … the delivery review." (opening, two sentences) | removed | history and old names; no reader needs them | -219 |
| "A timeout catches a hang; a slow test or run is reported, never failed." | removed | the delivery check now reports slow files and enforces the hang stop | -82 |
| "**Cheap checks stay light.** …" (three sentences) | removed | said by "Tests earn their cost" and the new rules | -297 |
| "Consult it with the executable inventory, … " and "Plan a guide update only when …" | removed | old-kit terms and a rare case; the guide says when it changes | -367 |

Growth: about -590 B net; nothing raised, so no limit needs your word. The cards that print the standard shrink by the same amount, and their limits are lowered.

### Simpler alternatives considered

- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

### Risks and assumptions

- Assumes: Node's test runner reports each event with its file and duration, and a reporter can sum them per file (checked: research trial on two files, Node 22.23).
- Assumes: the reporter also runs on Node 20.11, which CI uses; only Node 22 is on this host, the reporter does nothing without the environment variable, and the first CI run after the merge shows it (not checked)
- Risk: a file's time in the run is its tests' time only, without process start-up, and depends on what runs beside it → the report says "in the run"; the limit is judged on this change's own figures at acceptance.
- Risk: the first deliveries flag several old files over 60 s in the run → each gives one follow-up, offered once and not repeated while it is open; nothing is held.
- Risk: a change to a shared helper (as test-budget made) slows many files without any of them being "changed" → the whole time is shown against the target, and the old files over get follow-ups.
- Assumes: a file written into the plan's folder at the delivery review is committed by the next route with the ledger; if it is not, the per-file times go into the ledger entry instead and the baseline is read from there (not checked)
- Risk: the change's own check runs with the reporter before the baseline exists → the first change shows no "added or saved" figure, and says the baseline is missing.
- Risk: the open plan kit-text-changes-show-proof edits nearby lines of the route code and the settings file → whichever merges second takes the other's text and lowers the size limits again; neither changes what the other does.

### The ratings

- Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
- Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
- Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what a release ships to every project on the kit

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
- time-each-test-file-on-a-quiet-host-or-t-20261209 · Time each test file on a quiet host, or twice, before the owner decides on the files over their limit (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-tes-20261209 · the project's check ran long in plan test-budget: 245.4 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209 · the project's check ran long in plan kit-text-principles: 342.8 s, expected 300 s (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-delivery-check-reports-a-proof-as-fa-20261209 · The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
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
