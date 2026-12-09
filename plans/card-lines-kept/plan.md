# Plan: card-lines-kept

Items: card-lines-kept
Risk: low: Reverting the change undoes all of it, the kit's own card tests show a mistake at once, and it adds a check and removes none
Openness: middle: The request allows a few answers: the check refuses the line, the reader keeps it, or both
Reach: middle: One part that others depend on (the card reader and its check) and two cards

## Executive summary
- The check of the cards will refuse any step line that the card reader would not show an agent, and will name the card, the step and the line.
- The reader keeps a note of each such line instead of dropping it without a word; it shows nothing new on a card.
- The four lines lost today are rewritten in their cards so that they print: one on the execute card (a returned action not approved goes to the planner) and three on the worker card (actions that need a yes, how to run a proof, no test in a review). Their wording stays; only their form changes.
- A new test compares every step line of every card's source with the printed card, by form and not by words, so a lost line fails the kit's own check.
- The planning card is not touched: its "Also at this stop:" line was repaired on 2026-12-07 and prints whole.

## Parts affected
- `govkit/bin/lib/framework.mjs`: the reader of a card's steps notes each step line it does not keep, and the schema check reports each one · used by: every command that prints or checks a card (the card printer, the cards' check, the hand-over packets, the routes)
- `govkit/cards/execute.md`: the one lost line of step `read-tasks` is rewritten in a form the reader keeps · used by: the session that runs execute
- `govkit/cards/worker.md`: the three lost lines of step `do-unit` are rewritten in a form the reader keeps · used by: every worker's packet
- `tests/govkit/framework.test.mjs`: tests that a card with an unknown step line is refused and a sound one is not · used by: the project's check
- `tests/govkit/render.test.mjs`: one test added at the end of the file, that every step line of every card's source is on the printed card · used by: the project's check
- `govkit/trace.md`: one row for the new requirement, naming the reader's check and the tests that serve it · used by: whoever checks the kit; no agent loads it
- Evidence read: research report 54 (the reader's rules line by line, a mechanical scan of all six cards that found exactly four lost lines, the tests, and what the open change one-place-and-owner touches); the full read of open follow-ups `govkit/audit/open-follow-ups-20261208-fullread.md` (section 1 item 1, rows 29 and 40); the follow-up `a-line-of-a-card-s-step-that-starts-with-20261208`.

## Actions that need a yes
- none: the work edits files on its own branch only; the merge and push at the end go by the project's publishing setting.

## What changes where
| Part | Where | What changes |
|---|---|---|
| The card reader | `govkit/bin/lib/framework.mjs`, the step branch of `parse` (about lines 154-164) and `newStep` | a step line that is not a known field, a continuation of a text field, or opening text is noted on its step with its text, in place of being dropped |
| The schema check | `govkit/bin/lib/framework.mjs`, `check` (beside the per-step checks, about line 301) | one message for each noted line: the card, the step, the start of the line |
| The execute card | `govkit/cards/execute.md` line 17, step `read-tasks` | the line on a returned action not approved becomes part of the step's opening text, wording kept |
| The worker card | `govkit/cards/worker.md` lines 23-25, step `do-unit` | the three lines (actions on the always-yes list; a task's proof; no test in a review) become part of the step's opening text, wording kept |
| The trace table | `govkit/trace.md`, section records | a row for "A card reaches the agent whole" |
| Tests | `tests/govkit/framework.test.mjs`; the end of `tests/govkit/render.test.mjs` | refusal of an unknown step line, of a carried-on line under a list field, and none for a sound card; every source step line is on the printed card |

## Simpler alternatives considered
- Rewrite the four lines only: not chosen, because the next line written the same way would be lost again and nobody would be told.
- Have the reader keep any unknown line as step text and add no check: not chosen, because the line would print above the step's fields, out of its place, and a mistyped field name would pass as text for good.
- Scan the card files in the cards' check, apart from the reader: not chosen, because it would repeat the reader's rules in a second place that can drift from them.

## Decisions
### The check refuses; the reader does not guess
- **Choice:** the reader notes each step line it does not keep, and the schema check refuses a card that has one.
- **Why:** a line that is not a known field is either a mistyped field or text in the wrong form; only the card's writer knows which, so the kit says so and prints nothing it had to guess the place of. The schema check already runs in the kit's tests and in the cards' check, so the refusal needs no new command.
- **Rejected:** keeping the line as text in the reader (it moves on the card and hides mistyped fields); a second scan outside the reader (two sets of rules).

### The four lines become opening text
- **Choice:** each of the four lines is written as part of its step's opening text, with its wording kept and its leading "- " dropped.
- **Why:** the opening text is the one place of a step that takes free sentences and always prints; none of the four is a value of a known field.
- **Rejected:** carrying the execute line on under "Blocked if:" (it tells the executor to take the findings route, which is not the blocked route); a new field for such notes (more reader and printer code for four lines).

### The check goes by form
- **Choice:** the check and the tests decide by the shape of a line (its indent, its marker, whether its name is a known field) and by comparing source lines with printed lines whole.
- **Why:** the owner asked for structural checks, never matching of prose words.
- **Rejected:** a test that looks for the four lines by their words.

## Risks and assumptions
- Assumes: exactly four step lines are lost today, in `execute.md` and `worker.md`, and none in the other cards, the rules or the preamble (checked: research report 54, by a script that applied the reader's own tests to every card and a second that compared source with the parsed cards).
- Assumes: the open change one-place-and-owner changes none of `framework.mjs`, `execute.md`, `worker.md` or `framework.test.mjs`, and in `render.test.mjs` only lines 49-55 (checked: research report 54, from the diff of its branch against main at b59c31deb; it has moved on since, not checked again).
- Assumes: no test compares the whole printed text of the execute or worker card or of a worker's packet; the tasks are written from those tests, and one that does is changed in the same task (not checked)
- Risk: the open change one-place-and-owner, when it merges, brings a card line of the kind now refused → its merge check fails on that line and names it, which is the wanted outcome; the line is repaired there.
- Risk: a project's own cards or rules for an action hold such a line and are refused after its next update → the message names the card, the step and the line, and the repair is one line.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| card-lines-kept | A card reaches the agent whole | A step line the reader does not know | A card given a step line that is not a known field is refused, with the card, the step and the line named | proof |
| card-lines-kept | A card reaches the agent whole | The kit's own cards | The printed execute card shows the line on a returned action not approved, and the printed worker card shows the three lines on actions, proofs and reviews | owner |

## Not included
- The planning card and its "Also at this stop:" line: already repaired (2026-12-07), and the open change one-place-and-owner is editing that card.
- The card printer `govkit/bin/lib/render.mjs`: not changed; the open change one-place-and-owner edits it.
- Lines of a card's Records and Routes sections: none is lost today.
- Cards installed in other projects: they get this with their next update.

## Research relied on
- `#54`: exactly four step lines are lost (execute.md:17, worker.md:23-25), the reader drops them at two places with nothing said, the schema check sees only what the reader kept, and none of the files to change is touched by the open change one-place-and-owner.

## Tasks

### Tests

- A card with a step line that is not a known field, and one with a carried-on line under a list field, are each refused with the card and the step named; a sound card gives no message · a later edit of the reader's step branch drops a line without noting it · three edits of a copy of the kit through the helper already in the file, in-process, are the cheapest faithful way · task 2
- Every non-blank line of every card's Procedure source is on that card as printed in full (compared whole, by form: its text with the indent removed, or, for a field line, its field as printed) · a card line written in a form the reader loses, or a printer change that leaves a kept line out · it reads the six card files once and prints each card once, with no fixture · task 2
- The project has no testing guide or time target yet; this standard alone applies. The existing test that the kit's cards pass the schema check becomes the proof that no step line of the kit is lost.

### Documentation

- `govkit/trace.md` · whoever checks the kit · policy that shaped the code · the requirement "A card reaches the agent whole" is served by the reader's note of unkept lines and the schema check · task 1

### 1. The four lost lines are written so that they print
Realizes: A card reaches the agent whole
Read: `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/bin/lib/framework.mjs`, `govkit/trace.md`, `govkit/docs/placement.md`
Actions: none
- 1.1 `govkit/cards/execute.md`: the line of step `read-tasks` on a returned action not approved (line 17) is part of the step's opening text, above the step's field lines, with its wording kept and no list marker; no other line changes
- 1.2 `govkit/cards/worker.md`: the three lines of step `do-unit` (lines 23-25: a task's actions, a task's proof, a review runs no test) are part of the step's opening text, above the step's field lines, in their order, wording kept, no list marker; no other line changes
- 1.3 `govkit/trace.md`: the section records has a row for "A card reaches the agent whole", naming the reader and schema check in `bin/lib/framework.mjs` and the tests in `tests/govkit/framework.test.mjs` and `tests/govkit/render.test.mjs`
Proof: `node govkit/bin/render.mjs execute` prints the line of 1.1 in step 1 and `node govkit/bin/render.mjs worker` prints the three lines of 1.2 in step 2, each above the step's field lines; `node govkit/bin/check-cards.mjs` ends "no problems"
Where: a worker
Profile: strong-architect: it edits cards, where the form of each line and its place in the step decide what an agent is told

### 2. The reader notes a step line it does not keep, and the check refuses it
Realizes: A card reaches the agent whole
Read: `govkit/bin/lib/framework.mjs`, `govkit/bin/check-cards.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `govkit/cards/execute.md`, `govkit/cards/worker.md`
Actions: none
- 2.1 `tests/govkit/framework.test.mjs`: tests, written first, that `check` on a copy of the kit returns a message naming the card and the step when a step is given (a) a 3-space "- " line whose name is not a known field, (b) a 3-space "- " line that has no field form, placed after a field line, (c) a 5-space line under a list field such as Ref; and returns none for the kit as it stands. No test matches the words of a card's prose
- 2.2 `tests/govkit/render.test.mjs`: one test added at the end of the file, and no other line of the file changed: for every card, every non-blank source line between its Procedure and Records headings is on the card printed in full, compared by form as the Tests section says
- 2.3 `govkit/bin/lib/framework.mjs`: in the step branch of `parse`, every non-blank line inside an open step that is not taken as a step opener, a known field, a continuation of a text field or opening text is noted on its step with its text, in place of being dropped; a new step starts with none noted; what `serialize` and the printer give for a card is unchanged
- 2.4 `govkit/bin/lib/framework.mjs`: `check` gives one message for each noted line, in the form of its other step messages: the card, the step, and the start of the line
- 2.5 (no file): if another test fails because a step now carries the noted lines or because the printed execute or worker card changed, that test is corrected in this task and named in the evidence
Proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` passes, and the tests of 2.1 fail when the change of 2.3 is taken out
Where: a worker
