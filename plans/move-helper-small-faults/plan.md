# Plan: move-helper-small-faults

Items: move-helper-small-faults
Risk: high: the finish step it edits commits, files records and deletes or renames branches in another project, and a move is in flight, so a mistake would land in that project
Openness: low: each of the four faults has one obvious answer, and the follow-ups name it
Reach: low: from the parts list: only the move skill, its tests and one scenario; nothing else in the kit depends on the skill

## Executive summary
- The move's guide will say that pushing anything a move made (the project's main branch or its records) needs your own words naming that push, each time.
- When the finish step of a move fails after it has changed something, it will say what it had already done and how to undo it, as the apply step does today.
- Follow-ups a move files will read "seen in move-from-old-kit" in place of "seen in direct work".
- The guide's table of refusals gets the missing ones (a change called finished that is still in flight, an unknown step, a finish that failed), and a check fails when the helper can give a refusal that has no row.
- A move already applied and not yet finished goes on as before: the finish step checks the same things and refuses nothing new. Only the label on its follow-ups and its message at a failure differ.
- Left out: picking a failed finish up where it stopped, any push by the helper, and relabelling follow-ups already filed.

## Parts affected
- `.agents/skills/move-from-old-kit/SKILL.md`: a sentence on pushing where the guide speaks of the merge; the table of refusals completed; a line on what to do after a finish that failed · used by: the agent that moves a project
- `.agents/skills/move-from-old-kit/move.mjs`: the finish step keeps an account of what it did and gives it when a step fails; the label on the follow-ups it files · used by: every move, run from this repository's files on disk (the move of dagster-etl now)
- `tests/govkit/move-from-old-kit.test.mjs`: a finish made to fail after its commit, the label of the follow-ups, and the table against the helper's refusals · used by: the project's check
- `capabilities/distribution.md`: one scenario added to the requirement for the move, at acceptance · used by: the kit's requirements
- Evidence read: research report of this change (the six parts, with lines); the log review of the moves of 2026-12-07 (`govkit/audit/log-review-20261207-moves.md`); the follow-up audit of 2026-12-08 (parts 3 and 4, and the full read); the four follow-ups taken up and the follow-up on a helper change landing during a move.

## Actions that need a yes
- none: the work edits three files of this repository and adds one scenario; it writes into no other project, pushes nothing beyond the kit's own merge under the publishing setting, installs nothing and touches no Windows host.

## What changes where

| Part | Where | What changes |
|---|---|---|
| The guide | where it says nothing is merged or pushed, and at the step "The merge is a separate yes" | a push of the main branch or of the records made by a move needs the owner's words naming it, each push |
| The guide | the table of refusals | words for "called finished but still in flight" in the row for a refused proposal; a row for an unknown step; a row for a finish that failed, saying to undo and start again |
| The helper | the finish step | each change it makes is noted as it is made; a failure after the first change is reported as one refusal (`finish-failed`) that lists them and gives the undo commands |
| The helper | where it files follow-ups | the label is `move-from-old-kit` |
| The tests | the finish tests | one failing finish, the label, and the table compared with the helper's refusal codes |

## Simpler alternatives considered
- Guide text only for the failure account (tell the agent how to inspect the project after a broken finish): not chosen, because the helper is the only one that knows which step it reached, and the follow-up asks for what apply already does.
- Add only the "called finished" words to the table and no check: not chosen, because the research found one more refusal with no row, and without a check the table drifts again with the next helper change.
- For the label, this is the simplest way: one word changes.

## Decisions

### What the follow-ups are labelled
- **Choice:** `move-from-old-kit`, the skill's own name.
- **Why:** it is a valid label, it says where the follow-up came from, and the kit's own follow-ups about the move already carry it.
- **Rejected:** the path under `history/` that each follow-up points to: the follow-up's text already gives it, and a path is not a valid label.

### What a failed finish does
- **Choice:** it stops where it failed, reports what was done and how to undo it, and does not try to undo or resume by itself.
- **Why:** this is what apply does; an automatic undo would delete and rename branches in another project on the helper's own judgment.
- **Rejected:** a finish that can be run again to pick up where it stopped: it would have to get past its own checks of the project's state, which a half-done finish no longer meets; that is a larger change than these faults call for.

### Nothing new is checked at finish
- **Choice:** no new refusal for a proposal and no new field in the survey.
- **Why:** the finish step runs every proposal check again and compares the whole survey, so either would refuse a move that is applied and not yet finished (research report of this change, part 5).
- **Rejected:** having the helper look for unpushed commits and name them in its ask: useful, but it changes the survey and so stops a move in flight.

### How the table is kept true
- **Choice:** a test compares the refusal codes the helper can raise with the codes in the table's first column.
- **Why:** codes are fixed tokens that programs and agents match on; the check reads no prose.
- **Rejected:** a row for each of the about thirty problems a refused proposal can list: the helper's message lists them itself, and the row will say so.

## Risks and assumptions
- Assumes: a moving session runs the helper from this repository's files on disk, so the move of dagster-etl meets the new finish step as soon as this is merged (checked: the guide's run line and the helper's imports, research part 5; whether that move is between apply and finish now was not checked, as no other project is read)
- Assumes: text, the label and the failure message enter neither of the two fingerprints the finish step compares (checked: research part 5, read from the code, not run)
- Assumes: a finish can be made to fail after its commit in a test by a real fault, with no new option on the finish step; the task that writes the test settles it, and if it cannot, the test uses the smallest seam and the review sees it (not checked)
- Risk: the new handling hides or changes an error of the finish step in a project being moved → a successful finish runs the same steps in the same order, the existing finish tests must pass unchanged, and a fresh reviewer reads the delivery because risk is high.
- Risk: a move filed its follow-ups before the merge and others after, so one project shows both labels → only the label differs; nothing reads it to decide anything for a moved project.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| move-helper-small-faults | A project on the old kit can be moved to govkit | Changes in flight | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | A branch that holds nothing | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | A branch that holds work | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | Specs become capabilities | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | A divider line in a spec | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | Specs that are better regrouped | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | A spec that looks out of date | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | History is kept | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | Unfinished wants | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | The old kit is replaced | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | Places that call the old kit | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | The report | Nothing new: the scenario is unchanged and the move behaves as it does today | proof |
| move-helper-small-faults | A project on the old kit can be moved to govkit | A finish that fails part-way | When the last step of a move breaks after it has changed something, its message lists what was already done and gives the commands that undo it | proof |

## Not included
- Picking a failed finish up where it stopped.
- Any push, or any look for unpushed commits, by the helper.
- Relabelling follow-ups that earlier moves filed.
- The rule and the documents that describe the label "direct work": they stay as they are; the move's label is a name, which they already allow.
- Anything in `govkit/bin/lib/`, which the open plan `one-place-and-owner` is changing: this change reads it and edits none of it.

## Research relied on
- `#53` the question and `#54` its report: the helper never pushes and the guide names only the merge; the finish step has no account and cannot be run twice after a failure; the label is one literal that no test pins; the table lacks two refusals and no test compares it; only a new proposal check or a new survey field can refuse a move in flight.

## Tasks

### Tests

- A finish that fails after its commit on the move's branch refuses with the code `finish-failed`, and its message names the commit as done, names no later step as done, and holds the commands that undo what was done; the project's main branch is where it was · a later edit of the finish step drops the account or reports steps that did not happen, in another project · one case in the finish tests on the file's existing temporary project, made to fail by a real fault (the project's records branch checked out in a second worktree, which the records commit refuses), so the finish step gets no test-only option; it checks the code and the listed steps as separate machine-read parts (one line per step done), not sentences · task 1
- Every follow-up a finish files has the label `move-from-old-kit` · the literal is changed back or a new filing path forgets it · one assertion on the stored field in the existing successful finish case, no new project · task 1
- The existing finish cases pass unchanged in their assertions · the new handling changes what a successful finish does · they already exist · task 1
- Every refusal code the helper's source can raise (each code given to its stop function, `check-refused`, and each `…-failed` code it builds directly) stands in backticks in the first column of the guide's table of refusals · a helper change adds a refusal and the guide is not told · the codes are fixed tokens that agents match on, so comparing them is a structural check; it reads two files in-process and no prose · task 2
- No testing guide sets a budget for this file beyond `tests/TESTING.md` (60 s for a file alone; it takes about 17 s today). The new cases add one worktree and a few git calls.

### Documentation

- `.agents/skills/move-from-old-kit/SKILL.md` · the agent that runs a move · users · that a push of the project's main branch or of its records branch after a move is never part of the move's yes or of the merge's yes and needs the owner's own words naming that push, each time, said once near the top and pointed to from the step on the merge; in the table of refusals: the proposal row also names a change called finished that the survey still shows in flight and says its list is of examples, the helper's message giving every problem; a row for `unknown-step`; a row for `finish-failed` saying to read what was done, undo it with the commands given, and start again from apply; the undo section says the same for a finish that failed part-way · task 2

### 1. A failed finish says what it did, and the move's follow-ups name the move
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs` (`apply`'s `done` list and its catch, about lines 552-595; `finish`, about lines 606-655, with its `file` helper and the report's undo line; `stop`, `refused` and the command-line wrapper), `tests/govkit/move-from-old-kit.test.mjs` (`refuses`, `oldProject`, the `apply` case that fails through the `kit` option, the suite `finish`), `govkit/bin/lib/refusal.mjs`, `govkit/bin/lib/git-store.mjs` (`commitFiles`, read only: where it refuses a records branch that is checked out)
Actions: none
- 1.1 `tests/govkit/move-from-old-kit.test.mjs`: the two cases of the Tests section for this task: the failing finish, whose name holds the words "fails part-way", and the label assertion in the existing successful finish case
- 1.2 `.agents/skills/move-from-old-kit/move.mjs`: the finish step notes each change as it makes it: the commit on the move's branch with its short id, the purposes committed on the records branch, each follow-up filed by its id, each branch deleted with its last commit, each branch renamed with both names, the worktree removed
- 1.3 `.agents/skills/move-from-old-kit/move.mjs`: when anything from the commit on the move's branch onwards throws, the finish step throws one refusal with the code `finish-failed` and the class `stop`: the first line of the cause; then what was done before it failed, one line each, or that nothing was; then the commands and steps that undo exactly what was done (remove the worktree when it is still there, delete the move's branch, rename each renamed branch back, make each deleted branch again at its last commit, drop the purposes and the follow-ups named from the records branch); then that the move starts again from apply. It does not say that nothing was written. It undoes nothing itself
- 1.4 `.agents/skills/move-from-old-kit/move.mjs`: everything before the commit on the move's branch is as today: the same checks in the same order with the same refusals, no new problem for a proposal, no new field in the survey or in the state file; a finish that succeeds makes the same changes in the same order and prints the same report
- 1.5 `.agents/skills/move-from-old-kit/move.mjs`: every follow-up the finish step files is stored as seen in `move-from-old-kit`
Proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
Where: a worker
Profile: normal-planner: the finish step changes branches and records in another project, and a move in flight will run it; a wrong edit there is the risk this plan is rated high for

### 2. The guide names the push, and its table has every refusal
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/SKILL.md` (the opening lines on what no step does, about lines 14-22; steps 5 to 8, about lines 63-85; the table of refusals, about lines 232-250; the undo section after it), `.agents/skills/move-from-old-kit/move.mjs` as task 1 left it (every `stop(` code, `refused`, `apply-failed`, `finish-failed`, `unknown-step`, the problem for a change called finished in `problemsOf`), `tests/govkit/move-from-old-kit.test.mjs`, `capabilities/authority.md` (the requirement on the actions that always need the owner's words, read only)
Actions: none
- 2.1 `tests/govkit/move-from-old-kit.test.mjs`: the case of the Tests section for this task, whose name holds the words "refusal table"
- 2.2 `.agents/skills/move-from-old-kit/SKILL.md`: the points of the Documentation section are made, each once; no other passage of the guide changes
Proof: `node --test --test-name-pattern "refusal table" tests/govkit/move-from-old-kit.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes the guide's wording, which agents follow when they move a project
