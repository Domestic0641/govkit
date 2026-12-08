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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: card-lines-kept
action: plan-review
route: passed
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: none needed
base: 1e048b7d6
summary: The plan holds: at base 1e048b7d6 exactly four step lines are still lost (execute.md:17, worker.md:23-25), the two tasks deliver both scenarios, and the three ratings are right. No open finding; five notes, the main ones that the worker card has no Records heading for the new test's boundary and that the plan still calls one-place-and-owner an open change although it merged before this base.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
The packet whole (purpose and requirements of records, item card-lines-kept, research report 54, the plan, the worker card, rules and standards). In the repository at 1e048b7d6: `govkit/bin/lib/framework.mjs` (`STEP_PARTS`, `newStep`, `parse`, `stepLines`, `serialize`, `check`), `govkit/bin/lib/render.mjs` (`renderCard`, `wholeCard`), `govkit/bin/check-cards.mjs`, `govkit/cards/execute.md` and `worker.md`, `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `govkit/trace.md` (section records), `govkit/rules/ratings.md`, `govkit/records/plan.md` (the task template), `govkit/docs/placement.md` (start), the git log. No test was run. One throwaway script outside the repository (`/tmp/clr/scan.mjs`) re-applied the reader's step tests to the six cards and compared each card's Procedure source with the card printed in full.

## Do the tasks carry the whole meaning and nothing more?
Yes.
- Scenario "A step line the reader does not know": task 2 (2.1 the three refusals, 2.3 the note, 2.4 the message). Scenario "The kit's own cards": task 1 (the four lines) and 2.2 (the comparison of source with printed card). Nothing in the tasks goes beyond the meaning.
- Parts affected lists every file a task changes: `framework.mjs`, `execute.md`, `worker.md`, `trace.md`, `framework.test.mjs`, `render.test.mjs`. Step 2.5 may change one more test, but only if one fails; I searched `tests/govkit/` for the text of the four lines, of the two steps and for `newStep`/`serialize` of a card and found no test that compares those cards' text or a whole step object, so none is expected.
- The files and places named exist: `execute.md:17` under `read-tasks`, `worker.md:23-25` under `do-unit`, the step branch of `parse` (now lines 154-163), `newStep` (103), the per-step checks in `check` (from 293), the helper `withEdit` in `framework.test.mjs`, the section records in `trace.md` (line 95). One named heading does not exist: see note 1.
- Each task can be done from the repository as written. Task 1 as opening text works with the reader as it is: a 3-space line with no "- " before the first field is appended to the step's text and printed above the fields. Task 2's proof needs task 1 done first: see note 3.
- Proofs: task 1 is two prints and the cards' check, short. Task 2 is two test files of 66 and 189 lines, in-process; short, and its "fail when 2.3 is taken out" clause shows what it claims.
- Both tasks go to a worker; no Where line keeps one here. The strong architect for task 1 is right by the project's rule for card wording.

## Are the Tests and Documentation sections sound?
Yes, with note 1.
- Tests: each of the two tests names one behaviour, its regression risk and why its method is the cheapest; both are small and in-process and use the helper already in the file; neither matches prose words. The plan says the project has no testing guide. The first is written before the code (2.1 "written first"). The second is not redundant with the check: it alone catches a printer that leaves out a kept line and a line written before the first step, which the reader's note does not cover.
- I ran the comparison of 2.2 as a script: apart from the four lost lines, the only source lines not on the printed card letter for letter are field lines the printer re-forms (`Invokes`, `Passes`, `Expects` on the execute and planning cards). The plan's "for a field line, its field as printed" covers them, so the test can be written by form.
- Documentation: `govkit/trace.md`, reader "whoever checks the kit", kind policy, point stated; the file and its section exist and the table there has no row for the new requirement. Sound.

## Are the stated risks true, and what was left out?
- "Exactly four lines are lost": true, and rechecked at this base, which matters because the research was done at b59c31deb and one-place-and-owner has merged since with many hunks in `planning.md` and `completion.md`. The script found the same four lines and no other, and no "- " line joined to opening text.
- "one-place-and-owner changes none of these files": overtaken. That change is merged (d01ba68fb is the parent of this plan's base), so there is no collision left to avoid. The plan's risk "when it merges, it brings a line now refused" has not come true: its merged cards hold no such line. See note 2.
- "No test compares the whole printed text of the execute or worker card or a packet" (the plan says not checked): I checked by search and found none; the existing edits in `framework.test.mjs` and `render.test.mjs` that use the execute card rely on the `Blocked if:` and `Invokes:` lines, which task 1 leaves as they are.
- "A project's own cards are refused after an update": the damage is limited as claimed. `check` is called only by `check-cards.mjs` and the tests, not by `start`, `route` or `hand`, so a refused card stops a check and no running work.
- Left out by the plan: task 2 depends on task 1 (note 3), and a line written in a Procedure before its first step stays dropped with nothing said by the check (note 4). Neither changes the outcome.
- Research against the repository: the reader, printer and check are as report 54 describes them; I found no surface it missed.

## Can the tasks deliver the meaning and serve the purposes?
Yes. The reader's three silent drops inside a step (an unknown field name, a line that fits neither continuation rule, a carried-on line under a list field) are the three cases 2.1 tests and 2.3 notes, so the check will refuse what the item's first scenario describes, and name card, step and line in the form the other step messages have. With the four lines as opening text, the printed execute and worker cards and the worker's packet (which prints the card in full through the same `stepLines`) show them. The item's "You will see" lines are met. The purpose of records is served in the sense the owner approved in the item (what the kit's text says is what the agent is told), and the check goes by form, as requirement R3 of records asks of commands. Requirements R1 to R4 of records stay true: nothing in the work touches how a record is committed, completed, checked or kept safe. The requirement "Some actions always need the owner's yes" (authority) names `cards/worker.md` and `cards/execute.md` in the trace as serving it; today those lines do not reach the agent, so this work makes that row true and weakens nothing.

## Is the research enough to judge the approach?
Yes. Report 54 rests on the code read line by line and on two scripts, and it sets out the three ways (the check refuses, the reader keeps, both) with what each changes and breaks; every decision in the meaning traces to it. Its three "not checked" items that bear on the plan (a test comparing card text, a `deepEqual` on a step, the state of the other change) I checked myself, above, and none overturns it. Its only weakness is its age: it predates the merge of one-place-and-owner, and the plan did not re-run the scan at its own base. The re-run shows the same result, so no question is left to answer first. Looking outside the repository would add nothing: the question is about this reader alone.

## Is there a better way the plan did not list?
No better way found.
- The three listed alternatives are rejected for true reasons: lines alone leaves the fault open; keeping unknown lines as text prints them above the fields (the printer has no place for them) and hides a mistyped field name; a scan outside the reader repeats `parse`'s rules.
- Not listed: have the printer keep such a line in its place as a free "note" line of the step. It needs an ordered list of mixed lines in the step, where the printer now prints fourteen fields in fixed order; more code in reader, printer and `serialize` for four lines. Not better. (note 5)
- Not listed: note dropped lines for the whole card (before the first step, Records, Routes) in one list on the document. About the same code and a wider guarantee, but the item leaves Records and Routes out by the owner's approval, and test 2.2 already covers the Procedure before step 1 for the kit's cards. Offered as a follow-up below.
- Not listed: keep the "- " marker on the four lines. It cannot work for the worker lines: "- A task:" has the form of a field and would be refused. The plan's choice is the only form that keeps the wording.
- What would make the approach fail: a reader path inside an open step that still drops a line without noting it. Step 2.3 is worded by exclusion ("every non-blank line ... that is not taken as ..."), which closes that, and 2.2 would show it for the kit's cards.

## Is the plan's level right?
All three agree with my own rating, and so does the route (beyond simple, a fresh plan review, the owner accepts).
- Risk low: agree. Reverting undoes all of it; a mistake shows at once in the kit's card tests and on the printed cards; the work adds a check and weakens none, so no floor applies. What rides on it is that workers are at last shown the stop before an action that needs a yes; the wording is already approved text and is kept. `check` does not run inside `start`, `route` or `hand`, so a too-strict check cannot stop work under way here or in another project.
- Openness middle: agree. The request allows a few answers, as the research sets out.
- Reach middle: agree. I weighed high, since the card reader is loaded by every command that prints a card; but the reader's change adds a note and leaves what it gives the printer unchanged, and the parts whose behaviour changes are the check and two cards. Middle or high, the path and the profiles would be the same.

## What could be improved
- The planning-only test "every field line the card source gives a step of the planning card is one the parser knows" (`tests/govkit/render.test.mjs:154`) proves nothing of its first half once the check refuses an unknown field on every card; remove that half or the test · why: a test is kept only while no other proves its behaviour · seen: plan review of card-lines-kept · for: records
- The reader drops, with nothing said, a line before a Procedure's first step and any line of a card's Records or Routes section that has no known form; none exists today, and no check would report one · why: the same fault as the step lines, one section over · seen: plan review of card-lines-kept, `framework.mjs` parse lines 164-185 · for: records
- The follow-up `the-planning-card-s-also-at-this-stop-li-20261207` is still open though the line was repaired on 2026-12-07 (report 54 says so); set it done with the owner's word · why: an open follow-up that is already done is read again at each planning · seen: research report 54 · for: planning
- A plan written after another change merged still relied on research from before that merge without a re-check; planning could re-run a report's mechanical scan when the base has moved · why: here the result held, but nothing made the planner look · seen: plan review of card-lines-kept · for: research

## Findings
- [note] Step 2.2 bounds the source "between its Procedure and Records headings", but `govkit/cards/worker.md` has no Records heading (Procedure is followed by Routes), and it is the card holding three of the four lines; the test must end at the next card heading, whichever it is · evidence: `govkit/cards/worker.md` lines 13-30; the same slice in the existing test at `tests/govkit/render.test.mjs:155` would run to the end of the file for this card
- [note] The plan calls one-place-and-owner an open change (Risks and assumptions, Not included, and the limit in 2.2 to add at the end of the file and change no other line), but it merged before this plan's base; the statements are out of date and the limits are no longer needed, though keeping them harms nothing · evidence: `git log`: d01ba68fb "completion: accepted (plan one-place-and-owner)" is the parent of 1e048b7d6
- [note] Task 2 can pass its proof only after task 1's card edits are in the worktree (2.1 expects no message for the kit as it stands, and 2.2 fails on the four lines); the plan gives the order only by the task numbers, and the two tasks go to different workers because their profiles differ, so hand task 1 first and task 2 when it is back · evidence: plan tasks 1 and 2; `govkit/cards/execute.md` step `hand-tasks` ("Hand the next group when the last one is back")
- [note] A non-blank line in a Procedure before its first step is in no open step, so 2.3 does not note it and the check does not refuse it; only test 2.2 would show it, and only for the kit's own cards. It is outside the item's first scenario ("a step of a card holds a line"), so nothing need change · evidence: `govkit/bin/lib/framework.mjs` parse, lines 157 and 163 (`step &&`)
- [note] Alternative not listed: a free note line of a step, kept and printed in its place. Not better: it needs ordered mixed lines in the step, the printer and `serialize`, for four lines that read well as opening text · evidence: `govkit/bin/lib/framework.mjs` `stepLines` lines 201-212 (fields printed in fixed order)

---

entry: 3
kind: evidence
record: plan-ledger
plan: card-lines-kept
action: execute
route: delivered
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: none needed
base: 527a572b6
summary: The four lost step lines now print: one on the execute card and three on the worker card are opening text of their steps; trace.md has the row for "A card reaches the agent whole".
task: 1
outcome: done
worker: tasks-20261208201249 · claude-bridge/claude-fable-5-2

## Done
- 1.1 `govkit/cards/execute.md`, step `read-tasks`: the line on a returned action not approved moved from under "Blocked if" (old line 17) to the end of the step's opening text (now line 16), above the field line; its list marker removed, wording kept. No other line changed.
- 1.2 `govkit/cards/worker.md`, step `do-unit`: the three lines (a task's actions, a task's proof, a review runs no test) moved from between "Ref" and "Mutates" to the end of the step's opening text (now lines 22-24), above "Ref", in their order; list markers removed, wording kept. No other line changed.
- 1.3 `govkit/trace.md`, section records: a new last row "A card reaches the agent whole". Reader: whoever checks the kit. Kind: policy that shaped the code. Point: the requirement is served by the card reader (`parse`), which notes each step line it does not keep, and the schema check (`check`) in `bin/lib/framework.mjs`, with the tests in `tests/govkit/framework.test.mjs` and `tests/govkit/render.test.mjs`.

## Proof observed
- `node govkit/bin/render.mjs execute`: step 1 (`read-tasks`) prints "A returned action not approved (…) is a blocker for the planner: take `findings`. The executor never approves it." above "- Blocked if:".
- `node govkit/bin/render.mjs worker`: step 2 (`do-unit`) prints the three lines ("A task: the actions on its "Actions:" line…", "A task: run its Proof…", "A review: run no test…") in that order above "- Ref:" and "- Mutates:".
- `node govkit/bin/check-cards.mjs`: ends "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The new row of `govkit/trace.md` describes the reader's note of unkept lines, the check's refusal and the two tests as task 2 will build them; none exists in the worktree yet, so the row is true only once task 2 is delivered. The delivery review should check the row against task 2's code, the function names `parse` and `check` included · evidence: `govkit/trace.md` section records, last row; `govkit/bin/lib/framework.mjs` `parse` (lines 151-158, a step line of no known field is dropped without a note)
- [note] Each moved line is kept as one long line, not rewrapped to the cards' usual width, so that its wording and the "no other line changes" limit are plain in the diff · evidence: `git diff govkit/cards/execute.md govkit/cards/worker.md`

---

entry: 4
kind: evidence
record: plan-ledger
plan: card-lines-kept
action: execute
route: delivered
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: none needed
base: 527a572b6
summary: The reader now notes each step line it does not keep, the check refuses it naming the card, step and line start, and a new test shows every card's Procedure lines print.
task: 2
outcome: done
worker: tasks-20261208201335 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/framework.test.mjs` (2.1, written first): one test that edits a copy of execute.md three ways (unknown 3-space field, 3-space "- " line with no field form after a field line, 5-space line under Ref) and expects a message naming card and step; and `check` on the kit as it stands returns none.
- `tests/govkit/render.test.mjs` (2.2): one test added at the end; for each card, every non-blank source line from `**Procedure:**` to the next bold field heading (so worker.md, which has no Records heading, ends at Routes) is on the card printed in full, by form (opener by label, field line by field name, other lines by trimmed text).
- `govkit/bin/lib/framework.mjs` (2.3, 2.4): `parse` gives each step `unkept: []` and pushes the trimmed text of any non-blank line in an open step that is dropped (unknown field name, or no other branch takes it); `check` gives one message per noted line: `<card>: step \`<label>\` has a line the reader does not keep: "<first 60 chars>"`. `serialize` and the printer are unchanged.

## Proof observed
`node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs`: 24 pass, 0 fail. With the framework.mjs change reverted, the new framework test fails (6 pass, 1 fail); restored afterwards. Also `tests/govkit/plan.test.mjs`, `records.test.mjs` (184 pass) and `node govkit/bin/check-cards.mjs` (no problems). The full suite was not run (it exceeds 2 minutes here). passed

## Differs from the task
No. No other test needed correction. The task 1 card edits were already in the worktree (uncommitted), as the plan review noted.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] A non-blank line indented under a step but dropped is noted only inside an open step; lines before the first step are still unnoticed by `check` (as the plan review noted) · evidence: `govkit/bin/lib/framework.mjs` parse, `step &&` guard
