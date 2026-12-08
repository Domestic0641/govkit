# Plan ledger: move-helper-small-faults

---

entry: 1
kind: approval
record: plan-ledger
plan: move-helper-small-faults
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: yes to all.
base: b59c31deb
summary: The move's guide will say that pushing anything a move made (the project's main branch or its records) needs your own words naming that push, each time.
approved: meaning
checked: 2026-12-08T17:19:27.907Z
recorded: 2026-12-08T20:09:55.040Z

## Approved
The Meaning part of plans/move-helper-small-faults/plan.md as checked (fingerprint 7a5aefdc4f8a).
## Shown to the owner
### How it will be built

- The move's guide will say that pushing anything a move made (the project's main branch or its records) needs your own words naming that push, each time.
- When the finish step of a move fails after it has changed something, it will say what it had already done and how to undo it, as the apply step does today.
- Follow-ups a move files will read "seen in move-from-old-kit" in place of "seen in direct work".
- The guide's table of refusals gets the missing ones (a change called finished that is still in flight, an unknown step, a finish that failed), and a check fails when the helper can give a refusal that has no row.
- A move already applied and not yet finished goes on as before: the finish step checks the same things and refuses nothing new. Only the label on its follow-ups and its message at a failure differ.
- Left out: picking a failed finish up where it stopped, any push by the helper, and relabelling follow-ups already filed.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The guide | where it says nothing is merged or pushed, and at the step "The merge is a separate yes" | a push of the main branch or of the records made by a move needs the owner's words naming it, each push |
| The guide | the table of refusals | words for "called finished but still in flight" in the row for a refused proposal; a row for an unknown step; a row for a finish that failed, saying to undo and start again |
| The helper | the finish step | each change it makes is noted as it is made; a failure after the first change is reported as one refusal (`finish-failed`) that lists them and gives the undo commands |
| The helper | where it files follow-ups | the label is `move-from-old-kit` |
| The tests | the finish tests | one failing finish, the label, and the table compared with the helper's refusal codes |

### Simpler alternatives considered

- Guide text only for the failure account (tell the agent how to inspect the project after a broken finish): not chosen, because the helper is the only one that knows which step it reached, and the follow-up asks for what apply already does.
- Add only the "called finished" words to the table and no check: not chosen, because the research found one more refusal with no row, and without a check the table drifts again with the next helper change.
- For the label, this is the simplest way: one word changes.

### Risks and assumptions

- Assumes: a moving session runs the helper from this repository's files on disk, so the move of dagster-etl meets the new finish step as soon as this is merged (checked: the guide's run line and the helper's imports, research part 5; whether that move is between apply and finish now was not checked, as no other project is read)
- Assumes: text, the label and the failure message enter neither of the two fingerprints the finish step compares (checked: research part 5, read from the code, not run)
- Assumes: a finish can be made to fail after its commit in a test by a real fault, with no new option on the finish step; the task that writes the test settles it, and if it cannot, the test uses the smallest seam and the review sees it (not checked)
- Risk: the new handling hides or changes an error of the finish step in a project being moved → a successful finish runs the same steps in the same order, the existing finish tests must pass unchanged, and a fresh reviewer reads the delivery because risk is high.
- Risk: a move filed its follow-ups before the merge and others after, so one project shows both labels → only the label differs; nothing reads it to decide anything for a moved project.

### The ratings

- Risk: high: the finish step it edits commits, files records and deletes or renames branches in another project, and a move is in flight, so a mistake would land in that project
- Openness: low: each of the four faults has one obvious answer, and the follow-ups name it
- Reach: low: from the parts list: only the move skill, its tests and one scenario; nothing else in the kit depends on the skill

After your yes: the plan's tasks are written, a fresh reviewer reviews it, then it is built and checked by a fresh session, and you are asked to accept it.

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
