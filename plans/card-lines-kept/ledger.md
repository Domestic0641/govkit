# Plan ledger: card-lines-kept

---

entry: 1
kind: approval
record: plan-ledger
plan: card-lines-kept
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: approve and begin.
base: b59c31deb
summary: Plan card-lines-kept approved: the check refuses a step line the reader would not show, and the four lost lines are rewritten so they print
approved: meaning
checked: 2026-12-08T17:19:27.827Z
recorded: 2026-12-08T20:09:17.066Z

## Approved
The Meaning part of plans/card-lines-kept/plan.md as checked (fingerprint 5d5a0ee9b6d7).
## Shown to the owner
### How it will be built

- The check of the cards will refuse any step line that the card reader would not show an agent, and will name the card, the step and the line.
- The reader keeps a note of each such line instead of dropping it without a word; it shows nothing new on a card.
- The four lines lost today are rewritten in their cards so that they print: one on the execute card (a returned action not approved goes to the planner) and three on the worker card (actions that need a yes, how to run a proof, no test in a review). Their wording stays; only their form changes.
- A new test compares every step line of every card's source with the printed card, by form and not by words, so a lost line fails the kit's own check.
- The planning card is not touched: its "Also at this stop:" line was repaired on 2026-12-07 and prints whole.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The card reader | `govkit/bin/lib/framework.mjs`, the step branch of `parse` (about lines 154-164) and `newStep` | a step line that is not a known field, a continuation of a text field, or opening text is noted on its step with its text, in place of being dropped |
| The schema check | `govkit/bin/lib/framework.mjs`, `check` (beside the per-step checks, about line 301) | one message for each noted line: the card, the step, the start of the line |
| The execute card | `govkit/cards/execute.md` line 17, step `read-tasks` | the line on a returned action not approved becomes part of the step's opening text, wording kept |
| The worker card | `govkit/cards/worker.md` lines 23-25, step `do-unit` | the three lines (actions on the always-yes list; a task's proof; no test in a review) become part of the step's opening text, wording kept |
| The trace table | `govkit/trace.md`, section records | a row for "A card reaches the agent whole" |
| Tests | `tests/govkit/framework.test.mjs`; the end of `tests/govkit/render.test.mjs` | refusal of an unknown step line, of a carried-on line under a list field, and none for a sound card; every source step line is on the printed card |

### Simpler alternatives considered

- Rewrite the four lines only: not chosen, because the next line written the same way would be lost again and nobody would be told.
- Have the reader keep any unknown line as step text and add no check: not chosen, because the line would print above the step's fields, out of its place, and a mistyped field name would pass as text for good.
- Scan the card files in the cards' check, apart from the reader: not chosen, because it would repeat the reader's rules in a second place that can drift from them.

### Risks and assumptions

- Assumes: exactly four step lines are lost today, in `execute.md` and `worker.md`, and none in the other cards, the rules or the preamble (checked: research report 54, by a script that applied the reader's own tests to every card and a second that compared source with the parsed cards).
- Assumes: the open change one-place-and-owner changes none of `framework.mjs`, `execute.md`, `worker.md` or `framework.test.mjs`, and in `render.test.mjs` only lines 49-55 (checked: research report 54, from the diff of its branch against main at b59c31deb; it has moved on since, not checked again).
- Assumes: no test compares the whole printed text of the execute or worker card or of a worker's packet; the tasks are written from those tests, and one that does is changed in the same task (not checked)
- Risk: the open change one-place-and-owner, when it merges, brings a card line of the kind now refused → its merge check fails on that line and names it, which is the wanted outcome; the line is repaired there.
- Risk: a project's own cards or rules for an action hold such a line and are refused after its next update → the message names the card, the step and the line, and the repair is one line.

### The ratings

- Risk: low: Reverting the change undoes all of it, the kit's own card tests show a mistake at once, and it adds a check and removes none
- Openness: middle: The request allows a few answers: the check refuses the line, the reader keeps it, or both
- Reach: middle: One part that others depend on (the card reader and its check) and two cards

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
none open
