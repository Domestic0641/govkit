# Plan: card-faults

Items: card-faults
Risk: low: A revert undoes all of it; a test or the first card printed shows a mistake; little rides on it, and no check or guard is weakened
Openness: low: Each fault has one obvious fix; the three that need a decision are left out
Reach: middle: A few parts that depend on each other: the card printer, which every action uses, the planning card, the plan template, and what three commands print

## Parts affected
- `govkit/cards/planning.md`: the instruction to put offered follow-ups to the owner becomes part of the ask of the first stop · used by: every start of planning
- `govkit/bin/lib/framework.mjs`: a step can be printed without its condition line · used by: the card printer and the card check
- `govkit/bin/lib/render.mjs`: a step that is due prints without its condition line, and the line naming the steps left out names the first look when no plan exists · used by: every start of an action
- `govkit/bin/lib/action.mjs`: the start says when the ratings are the first look's; the plan draft of simple work says a worker does each task; naming a drafted, unsubmitted item is refused with the way out; the evidence summary it writes uses the shared form · used by: the start, route, open and record commands
- `govkit/bin/lib/level.mjs`: the rating command says to start planning again when the first look makes the work simple · used by: `govkit level`
- `govkit/bin/lib/plan.mjs`: one function gives the summary of a task's evidence, without angle brackets · used by: the record and route commands
- `govkit/bin/lib/record-cmd.mjs`: the evidence draft's summary is written with that function · used by: `govkit record`
- `govkit/bin/lib/complete.mjs`: the report of simple work names each task once · used by: completion of simple work
- `govkit/records/plan.md`: the guidance on where a task is done says simple work always goes to a worker · used by: every plan draft
- `govkit/docs/what-every-record-asks.md`: the same guidance, as copied there · used by: readers of the guide
- `AGENTS.md`: the line on the capabilities folder gives no count · used by: every session in this repository
- `tests/govkit/`: cases for each fix in the render, plan, action-intent, open and complete-merge tests · used by: the project's check
- Evidence read: the fourteen follow-ups named in the request; the two trial logs of 2026-12-07 (`/tmp/levels-trial/round2/run1.log`, `run2.log`); `govkit/audit/scratch-test-20261207-fourth-log.md`; `govkit/audit/log-review-20261207-profiles.md`; each fault was looked for on `main` at e86f4b1b0 and the ten kept were found there

## Actions that need a yes
- none: the work edits files of this repository on the change's own branch only


## Tasks

### 1. The planning card and the card printer print what is true
Realizes: card-faults
Read: `govkit/cards/planning.md`, `govkit/bin/lib/framework.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/framework.test.mjs`
Actions: none
- 1.1 `govkit/cards/planning.md`: step `approve-intent` has no `- Also at this stop:` line; what it said is part of the step's Ask field, so the printed card shows it whole, after Options and Stop; the card check (`node govkit/bin/check-cards.mjs`) passes
- 1.2 `govkit/bin/lib/framework.mjs`: `stepLines` can leave out a step's When line when its caller asks; serialising a card is unchanged
- 1.3 `govkit/bin/lib/render.mjs`: a card printed for known conditions (the `follows` option) prints no When line under the steps it prints; with no conditions known the When line prints as today; the line naming the steps left out says the first look put the work on its path when the conditions come from the first look, and the plan's ratings otherwise
- 1.4 `govkit/bin/lib/action.mjs`: the conditions made from the first look (`lookFollows`) are marked as the first look's, and that mark reaches the card printer
- 1.5 `tests/govkit/render.test.mjs`: cases show that a due step prints no When line when conditions are known and prints it when none are, that the left-out line differs between first look and plan ratings, and that every field line the card source gives a step of the planning card is one the parser knows. An existing case that pins a line this task changes is brought in line. The checks are structural (fields, labels, presence of a line kind), not matches of sentences
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` passes, with the new cases
Where: a worker

### 2. The plan draft, the template and two commands say the next step
Realizes: card-faults
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/records/plan.md`, `govkit/docs/what-every-record-asks.md`, `govkit/bin/lib/plan.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/plan.test.mjs`
Actions: none
- 2.1 `govkit/bin/lib/action.mjs`: the plan draft made when the first look puts the work on the simple path has `Where: a worker` on its task, not the two-way placeholder; for other work the placeholder stays
- 2.2 `govkit/bin/lib/action.mjs`: when `record new <name> plan --items <id>` names an item whose draft exists and is not yet submitted, the refusal says so and gives the command that submits it (`govkit record submit <name> item --id <id>`)
- 2.3 `govkit/bin/lib/level.mjs`: the first look's output, when the ratings make the work simple, gives the command to start planning again (`govkit start planning <name>`); for other ratings it does not
- 2.4 `govkit/records/plan.md`: the guidance on the Where line says that simple work is always done by a worker and that `here` is for other work only
- 2.5 `govkit/docs/what-every-record-asks.md`: the copy of that guidance reads the same as the template
- 2.6 `tests/govkit/action-intent.test.mjs`: cases for the first look's output, checked by the presence or absence of the command it gives, not by its sentences
- 2.7 `tests/govkit/open.test.mjs`: cases for the Where line of a simple plan draft and for the refusal of a drafted, unsubmitted item (its code and the submit command it gives)
Proof: `node --test --test-name-pattern="level|first look|draft" tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs` passes, with the new cases
Where: a worker

### 3. The evidence summary is accepted as written, and the report names a task once
Realizes: card-faults
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `AGENTS.md`, `tests/govkit/plan.test.mjs`, `tests/govkit/complete-merge.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: one exported function gives the summary a task's evidence entry starts with, from the task's number and title, with any angle brackets of the title left out
- 3.2 `govkit/bin/lib/record-cmd.mjs`: the evidence draft's summary is written with that function
- 3.3 `govkit/bin/lib/action.mjs`: the route that fills an empty evidence summary uses the same function
- 3.4 `govkit/bin/lib/complete.mjs`: the report of simple work lists each task with its number once, whether or not the evidence summary already starts with it
- 3.5 `AGENTS.md`: the line on `capabilities/` (outside the section managed by govkit) gives no count of the capabilities
- 3.6 `tests/govkit/plan.test.mjs`: a case shows that the summary made from a title with angle brackets holds none and is not read as a placeholder
- 3.7 `tests/govkit/complete-merge.test.mjs`: a case shows that the report's line for a task holds the task's number once
Proof: `node --test --test-name-pattern="summary|simple work: the route merges" tests/govkit/plan.test.mjs tests/govkit/complete-merge.test.mjs` passes, with the new cases
Where: a worker
