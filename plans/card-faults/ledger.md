# Plan ledger: card-faults

---

entry: 1
kind: approval
record: plan-ledger
plan: card-faults
action: planning
route: plan written
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: Yes to all
base: e86f4b1b0
summary: Plan card-faults: ten small fixes to printed texts, in three tasks
approved: meaning
checked: 2026-12-07T23:33:59.200Z
recorded: 2026-12-07T23:38:49.423Z

## Approved
The Meaning part of plans/card-faults/plan.md as checked (fingerprint c7a2d915782c).
## Shown to the owner
### Wanted: Small faults in what cards, templates and commands print are fixed

**Why**

Trial runs and log reviews found small faults in what the kit prints: a broken sentence on the planning card, lines that are noise or name a plan that does not exist, messages that leave out the next step, and two stale texts. Each cost an agent a wrong reading or extra commands.

**What changes**

- The planning card prints whole and in its place the instruction to put offered follow-ups to the owner at the first ask. A step that is due prints without its condition line, and the line naming the steps left out names the first look when no plan exists yet.
- For simple work the plan draft's task says it is done by a worker, and the template's guidance says simple work is never done in the planning session.
- The rating command says to start planning again when the first look makes the work simple.
- Naming an item that is drafted and not yet submitted is refused with the words that it must be submitted first.
- The summary the kit writes for a task's evidence holds no angle brackets, so it is not refused as unfilled; the report of simple work names each task once; this repository's rules no longer give a count of the capabilities.

**Why this is the least that does it**

Each fix changes one printed text or one prefilled line, at the place that prints it. Anything less leaves a fault that was seen in a real run.

**Not included**

- Anchors for middle and high in the ratings rule, the meaning steps printing only after the change is open, and the purpose approval on a fresh install: each needs a decision of the owner's first, and stays an open follow-up.
- A check of a card step's options against its ask: the mismatch it named is already corrected, and such a check could only compare wording.
- The notice printed twelve times: the command prints it once for each run, on its normal output; the twelve were twelve runs.
- A word from the rating command that the ask must be checked again after a rating changes: it already says so.
- The reviewer line of the ratings rule, already rewritten by the profiles change; and the words "at any level" in the review requirement, which still hold for plans from before the ratings.

### Parts affected

- govkit/cards/planning.md: the instruction to put offered follow-ups to the owner becomes part of the ask of the first stop · used by: every start of planning
- govkit/bin/lib/framework.mjs: a step can be printed without its condition line · used by: the card printer and the card check
- govkit/bin/lib/render.mjs: a step that is due prints without its condition line, and the line naming the steps left out names the first look when no plan exists · used by: every start of an action
- govkit/bin/lib/action.mjs: the start says when the ratings are the first look's; the plan draft of simple work says a worker does each task; naming a drafted, unsubmitted item is refused with the way out; the evidence summary it writes uses the shared form · used by: the start, route, open and record commands
- govkit/bin/lib/level.mjs: the rating command says to start planning again when the first look makes the work simple · used by: govkit level
- govkit/bin/lib/plan.mjs: one function gives the summary of a task's evidence, without angle brackets · used by: the record and route commands
- govkit/bin/lib/record-cmd.mjs: the evidence draft's summary is written with that function · used by: govkit record
- govkit/bin/lib/complete.mjs: the report of simple work names each task once · used by: completion of simple work
- govkit/records/plan.md: the guidance on where a task is done says simple work always goes to a worker · used by: every plan draft
- govkit/docs/what-every-record-asks.md: the same guidance, as copied there · used by: readers of the guide
- AGENTS.md: the line on the capabilities folder gives no count · used by: every session in this repository
- tests/govkit/: cases for each fix in the render, plan, action-intent, open and complete-merge tests · used by: the project's check

### Tasks

1. The planning card and the card printer print what is true
   - step `approve-intent` has no `- Also at this stop:` line; what it said is part of the step's Ask field, so the printed card shows it whole, after Options and Stop; the card check (`node govkit/bin/check-cards.mjs`) passes
   - `stepLines` can leave out a step's When line when its caller asks; serialising a card is unchanged
   - a card printed for known conditions (the `follows` option) prints no When line under the steps it prints; with no conditions known the When line prints as today; the line naming the steps left out says the first look put the work on its path when the conditions come from the first look, and the plan's ratings otherwise
   - the conditions made from the first look (`lookFollows`) are marked as the first look's, and that mark reaches the card printer
   - cases show that a due step prints no When line when conditions are known and prints it when none are, that the left-out line differs between first look and plan ratings, and that every field line the card source gives a step of the planning card is one the parser knows. An existing case that pins a line this task changes is brought in line. The checks are structural (fields, labels, presence of a line kind), not matches of sentences
2. The plan draft, the template and two commands say the next step
   - the plan draft made when the first look puts the work on the simple path has `Where: a worker` on its task, not the two-way placeholder; for other work the placeholder stays
   - when `record new <name> plan --items <id>` names an item whose draft exists and is not yet submitted, the refusal says so and gives the command that submits it (`govkit record submit <name> item --id <id>`)
   - the first look's output, when the ratings make the work simple, gives the command to start planning again (`govkit start planning <name>`); for other ratings it does not
   - the guidance on the Where line says that simple work is always done by a worker and that `here` is for other work only
   - the copy of that guidance reads the same as the template
   - cases for the first look's output, checked by the presence or absence of the command it gives, not by its sentences
   - cases for the Where line of a simple plan draft and for the refusal of a drafted, unsubmitted item (its code and the submit command it gives)
3. The evidence summary is accepted as written, and the report names a task once
   - one exported function gives the summary a task's evidence entry starts with, from the task's number and title, with any angle brackets of the title left out
   - the evidence draft's summary is written with that function
   - the route that fills an empty evidence summary uses the same function
   - the report of simple work lists each task with its number once, whether or not the evidence summary already starts with it
   - the line on `capabilities/` (outside the section managed by govkit) gives no count of the capabilities
   - a case shows that the summary made from a title with angle brackets holds none and is not read as a placeholder
   - a case shows that the report's line for a task holds the task's number once

### The ratings

- Risk: low: A revert undoes all of it; a test or the first card printed shows a mistake; little rides on it, and no check or guard is weakened
- Openness: low: Each fault has one obvious fix; the three that need a decision are left out
- Reach: middle: A few parts that depend on each other: the card printer, which every action uses, the planning card, the plan template, and what three commands print

After your yes: it is built by a worker, checked, merged and published as the project's policy says, and you get a report.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: Small faults in what cards, templates and commands print are fixed (card-faults).
- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: evidence
record: plan-ledger
plan: card-faults
action: execute
route: delivered
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: none needed
base: c08b1d4d3
summary: task 1: The planning card and the card printer print what is true
task: 1
outcome: done
worker: tasks-20261207233854 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/cards/planning.md`: the `Also at this stop:` line of step `approve-intent` is now continuation text of its Ask field; the card check passes.
- `govkit/bin/lib/framework.mjs`: `stepLines(s, i, opts)` leaves out the When line when `opts.noWhen`; `serialize` is unchanged.
- `govkit/bin/lib/render.mjs`: with known conditions no When line prints under a step; the left-out line says "the first look put the work on" when `follows.source === 'look'`, else "the plan's ratings put it on".
- `govkit/bin/lib/action.mjs`: `lookFollows` adds `source: 'look'`, which reaches `renderCard` through the `follows` option.
- `tests/govkit/render.test.mjs`: two new cases (When line absent or present; left-out line differs by source; every field label in the planning card source is a known step part and the Ask holds the follow-up text). The existing case that compared the intent card with the no-conditions card now strips When lines first.

## Proof observed
`node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs`: 22 pass, 0 fail; `node govkit/bin/check-cards.mjs`: no problems. passed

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
kind: evidence
record: plan-ledger
plan: card-faults
action: execute
route: delivered
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: none needed
base: c08b1d4d3
summary: task 2: The plan draft, the template and two commands say the next step
task: 2
outcome: done
worker: tasks-20261207233854 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/action.mjs`: `draftPlan` writes `Where: a worker` when the first look makes the work simple; other work keeps the placeholder. `readyToPlan` refuses an item that has an unsubmitted draft file with the new code `item-not-submitted` (retry-safe), naming `govkit record submit <name> item --id <id>`.
- `govkit/bin/lib/level.mjs`: the first look's output gives `govkit start planning <name>` only when the ratings make the work simple, before the profile text.
- `govkit/records/plan.md` and `govkit/docs/what-every-record-asks.md`: the Where guidance says simple work is always done by a worker and `here` is for other work only; both read the same.
- `tests/govkit/action-intent.test.mjs`: a case on the presence or absence of the start-planning command for simple, middle-risk and open ratings.
- `tests/govkit/open.test.mjs`: cases for the Where line of a simple draft, the kept placeholder for other work, and the refusal code and submit command for a drafted unsubmitted item.

## Proof observed
`node --test --test-name-pattern="level|first look|draft" tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs`: 41 pass, 0 fail (with the new cases). passed

## Differs from the task
The refusal is raised in `readyToPlan`, so `open` refuses a drafted, unsubmitted item the same way as `record new plan`; before, both said the item was neither drafted nor wanted.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: card-faults
action: execute
route: delivered
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: none needed
base: c08b1d4d3
summary: task 3: The evidence summary is accepted as written, and the report names a task once
task: 3
outcome: done
worker: tasks-20261207233854 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/plan.mjs`: new export `taskSummary(n, title)`, giving `task <n>: <title>` with angle brackets and extra spaces removed.
- `govkit/bin/lib/record-cmd.mjs` (evidence draft) and `govkit/bin/lib/action.mjs` (route filling an empty evidence summary): both use `taskSummary`.
- `govkit/bin/lib/complete.mjs`: the simple-work report strips a leading `task <n>:` from the summary, so each task shows its number once.
- `AGENTS.md`: the `capabilities/` line no longer counts the capabilities.
- `tests/govkit/plan.test.mjs`: a summary made from a title with angle brackets holds none and is not a placeholder.
- `tests/govkit/complete-merge.test.mjs`: two cases (summary with and without the task prefix) show the report line holds `task 1` once.

## Proof observed
`node --test --test-name-pattern="summary|simple work: the route merges" tests/govkit/plan.test.mjs tests/govkit/complete-merge.test.mjs`: 6 pass, 0 fail (with the new cases). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: delivery-review
record: plan-ledger
plan: card-faults
action: delivery-review
route: passed
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: none needed
base: 8fd25d704
summary: passed: the three tasks are delivered as planned, inside the listed parts, with no action needing a yes and one note on the wider refusal
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 0.6 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 22 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 18.111056
      type: 'test'
      ...
    1..22
    # tests 22
    # suites 0
    # pass 22
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 518.551086
- task 2 · `node --test --test-name-pattern="level|first look|draft" tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs` · exit 0 · 21.5 s
    # Subtest: follows: a plan with a Review line and no ratings gives what its level means today
    ok 41 - follows: a plan with a Review line and no ratings gives what its level means today
      ---
      duration_ms: 1.255847
      type: 'test'
      ...
    1..41
    # tests 41
    # suites 0
    # pass 41
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 21428.821972
- task 3 · `node --test --test-name-pattern="summary|simple work: the route merges" tests/govkit/plan.test.mjs tests/govkit/complete-merge.test.mjs` · exit 0 · 8 s
    # Subtest: the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder
    ok 6 - the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder
      ---
      duration_ms: 0.758444
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7917.160894

## Mechanical check
- Size: 16 files changed, +100 -19 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 3): The refusal is raised in `readyToPlan`, so `open` refuses a drafted, unsubmitted item the same way as `record new plan`; before, both said the item was neither drafted nor wanted.
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/*.test.mjs` passed · 266.8 s
- Proof lines: task 1 b5429ea7b24b; task 2 8bbfbd291d06; task 3 96ab6fd4ea21
- Checked on: code f3b361e48cc6ec75c32d2fb823d68bf2e2811fca · default branch e86f4b1b0000090f012eb14eec4c035b0504a24f · project check passed
flags: differs from the task, task 2

## What was read and what the check flagged?
I read the mechanical check, the plan (Parts affected, Actions that need a yes, the three tasks), the evidence entries 2 to 4, the item, the requirements of planning and records, the list of changed files, and the whole diff c08b1d4d3..8fd25d704 apart from the plan's own ledger. The check shows all three proofs exit 0 (22, 41 and 6 passing), the project check passed, no changed file is unnamed and no named file is unchanged. It flagged one thing: task 2's evidence says it differs from the task, because the refusal of a drafted, unsubmitted item is raised in `readyToPlan` and so also reaches `govkit open`.

## Is each task delivered as planned?
- Task 1: yes. In `govkit/cards/planning.md` the "Also at this stop" text is now continuation of the Ask field of `approve-intent`; `stepLines` in `govkit/bin/lib/framework.mjs` takes `opts.noWhen` and `serialize` still calls it without options; `govkit/bin/lib/render.mjs` passes `noWhen` whenever conditions are known and the left-out line says "the first look put the work on" when `follows.source === 'look'`; `lookFollows` in `govkit/bin/lib/action.mjs` adds `source: 'look'` and its result is the `follows` given to `renderCard` (lines 480 to 502). The new render tests are structural (When-line presence, the left-out line differing by source, every step field label in the card source being one of `STEP_PARTS`, the Ask holding the follow-up text), and the existing intent-card case was brought in line by stripping When lines. Proof passed, 22 of 22.
- Task 2: yes. `draftPlanRun` writes `Where: a worker` when the first look's path is simple and keeps the placeholder otherwise; `readyToPlan` refuses with `item-not-submitted` (retry-safe) naming `govkit record submit <name> item --id <id>`; `setFirstLook` in `govkit/bin/lib/level.mjs` adds the line with `govkit start planning <name>` only for the simple path; the template and the guide read the same new Where guidance. Tests check presence or absence of the command and the refusal code, not sentences. Proof passed, 41 of 41. The difference the evidence names is judged below.
- Task 3: yes. `taskSummary` in `govkit/bin/lib/plan.mjs` drops angle brackets and extra spaces; `record-cmd.mjs` prefill and the route in `action.mjs` both use it; `simpleReport` in `complete.mjs` strips a leading `task <n>:` so the number shows once; the AGENTS.md line no longer counts capabilities and is outside the managed section. Tests cover the summary against the plan template's placeholders and the report line with and without the prefix. Proof passed, 6 of 6.

## Did anything unplanned change?
No. Every changed file is named by a task's steps or Read line, and `plans/card-faults/ledger.md` is the plan's own record. The only change beyond a task's words is task 2's refusal also reaching `govkit open`, since both commands go through `readyToPlan`; it is inside the item's "Naming an item that is drafted and not yet submitted is refused with the words that it must be submitted first", and replaces a message that was wrong (it said the item was neither drafted nor wanted). Recorded as a note.

## Was every action taken covered by an approval?
None taken. All three evidence entries say "none" under Actions that needed a yes; each task's Actions line is "none" and the plan's section says none. The diff touches only files of this repository on the change's branch.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Every changed file is in the plan's Parts affected (the tests under `tests/govkit/`). The ratings hold: each fix is one printed text or one prefilled line, a revert undoes it, and no check or guard is weakened; the new refusal adds a guard rather than removing one. No requirement is made untrue: the records requirement that a message gives the command that corrects it (records R2) is served better by the new refusal, and the requirement that a command judges form, not words (records R3), is untouched. The planning requirements are unaffected.

## What could be improved
none

## Findings
- [note] Task 2's refusal of a drafted, unsubmitted item is also raised by `govkit open`, because it sits in `readyToPlan`; this is inside the item and replaces a wrong message · evidence: govkit/bin/lib/action.mjs readyToPlan, evidence entry 3

---

entry: 6
kind: completion
record: plan-ledger
plan: card-faults
action: completion
route: accepted
date: 2026-12-07
session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
authority: Yes to all
base: e39fefef0
summary: accepted on the owner's yes at the plan: card-faults
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: e39fefef0 (change/card-faults) into main
- Requirements: no change
- Items delivered: card-faults
