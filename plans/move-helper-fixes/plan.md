# Plan: move-helper-fixes

Items: move-helper-reads-dividers-and-empty-branches
Risk: high: the move deletes, in another project, each branch it counts as holding nothing, so a wrong test could delete unfinished work there; both fixes also relax a refusal.
Openness: middle: the divider fix has one answer, but there were a few ways to decide that a branch holds nothing and what the refusal should offer.
Reach: low: one part, the move helper with its tests and guide, which no other part of the kit depends on.

## Executive summary
- The move helper stops calling a spec unreadable because of a `---` divider line standing on its own after a scenario; the line is left out and nothing else about reading a spec changes.
- The helper decides whether a branch is unfinished by a trial merge instead of by counting commits: a branch whose merge into the main branch would change nothing holds nothing, and is treated like a merged branch everywhere.
- A branch counts as holding work whenever the trial merge would change something, would conflict or cannot be run, so a doubt never leads to a deletion. Today a failed check counts as merged; that is closed too.
- The refusal for a branch that holds work says how much it holds and names the three ways out: finish it under the old kit, park it, or have it deleted on the owner's yes.
- In practice: four dagster-etl specs become readable and a fifth keeps one line to decide; adr-production's stopped branch is let go. Nothing is written in either project, and no move is run.

## Parts affected
- `.agents/skills/move-from-old-kit/`: the helper reads a divider line and tests a branch by a trial merge; its guide says the same in the places that describe what is refused and which branches are deleted · used by: an agent moving a project from the old kit, on the owner's word; no other part of the kit calls it and no release holds it
- `tests/govkit/move-from-old-kit.test.mjs`: new cases for a divider and for branches that hold nothing or hold work in different ways · used by: the kit's test run
- `capabilities/distribution.md`: the move requirement gains three scenarios, written at acceptance by the kit · used by: readers of the requirements
- Evidence read: the saved survey of dagster-etl and a fresh one, the branches of adr-production and dagster-etl, the log review of the moves of 2026-12-07 (`govkit/audit/log-review-20261207-moves.md`), the follow-up taken up, and a trial of seven branch cases in a throwaway repository (research #36)

## Actions that need a yes
- none: every task writes only on this change's own branch. The surveys of dagster-etl and adr-production that show the result only read those projects.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Reading a spec | the helper's spec reader, in a scenario, when no step is open | a line that is exactly `---` is skipped; every other line is read as today |
| "Holds work" | set once in the survey for each `change/` branch | true unless a trial merge into the main branch is clean and gives the main branch's own content; false only then |
| Every use of the commit count to decide something | changes in flight, the survey's branch line, the rename check, the ask's two branch lists, the parked follow-up, the delete-or-rename at the finish | each reads "holds work" instead, so a branch is never both deleted and counted as unfinished |
| The survey's branch line | one line per branch | three kinds: merged; holds nothing the main branch lacks (with its commit count); holds work (commits and files changed) |
| The refusal for an unfinished change with a branch | the check's message | adds how much the branch holds and the third way out: delete it on the owner's yes, then survey again |
| The guide | the error table and the two passages on which branches the finish deletes | one rule, the same as the code; a divider is named as not refused |

## Simpler alternatives considered
- Leave merge commits out of the count: not chosen, because a merge commit can carry hand-made changes, and the trial showed this test then calls real work "nothing".
- Compare the branch with the point where it left the main branch: it frees the adr-production branch and needs no recent git, but it answers a different question from "would merging change anything" and picks one of several starting points when branches were merged back and forth. Not chosen for a test that leads to a deletion.
- Change only the refusal's wording: not chosen, because the owner would still be asked to approve deleting a branch that holds nothing.

## Decisions

### Where a divider is skipped
- **Choice:** only a line that is exactly `---` (spaces at its ends aside), inside a scenario, when no step is open, which is where all 23 dividers in dagster-etl sit.
- **Why:** there a skipped line changes nothing the move writes, since blank lines in that place are already dropped (research #36).
- **Rejected:** other divider forms and other places, and removing every `---` line before reading; no project to move needs them, and each would change what is written.

### How "holds nothing" is decided
- **Choice:** a trial merge of the branch into the main branch (`git merge-tree --write-tree`), which touches no file: clean, and the result equal to the main branch's content, means the branch holds nothing. Everything else means it holds work: a different result, a conflict, a failed command, or a git older than 2.38.
- **Why:** of the five tests tried on seven cases it is the only one that never said "nothing" for real work, including a merge with hand-made changes and work that was merged and later reverted (research #36). It also frees a branch whose work reached the main branch by a squash or a rebase, which is the same fact.
- **Rejected:** counting non-merge commits and patch comparison (`git cherry`), which both called real work "nothing" in the trial.

### One value for every use
- **Choice:** the survey sets one "holds work" value for each branch, and every place that today compares the commit count with zero reads it. The commit count stays for display only.
- **Why:** seven places read the count independently; changing some would let a branch be deleted and still be asked about.
- **Rejected:** changing the count itself to zero for an empty branch, which would make the survey say "merged" of a branch that is not.

### A doubt counts as work
- **Choice:** when the trial merge cannot be run, the branch holds work. Today a failed count reads as zero, so as merged.
- **Why:** the deletion is the only step here that can lose something.
- **Rejected:** refusing the whole move on a failed check; the owner can still park or finish the change.

## Risks and assumptions
- Assumes: the projects to move run git 2.38 or later (checked: this host has 2.43.0; an older git makes every unmerged branch count as work, as today).
- Assumes: a clean trial merge that gives the main branch's own content means the branch holds nothing the main branch lacks (checked: seven cases tried in research #36, one instance each; a partial revert was not tried).
- Risk: the test wrongly says "nothing" and the finish deletes a branch with work → the report gives each deleted branch's last commit and how to make it again, the ask lists every branch to be deleted before the owner's yes, and the tests cover a real commit, a merge with hand-made changes and a conflict.
- Risk: a divider is skipped where it mattered → it is skipped only where a blank line is already dropped, and the specs that were readable before read the same with and without their dividers (checked in research #36).

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | Changes in flight | Unchanged: a change with real work still stops the move until it is finished or parked. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | A branch that holds nothing | The survey of adr-production shows `change/glossary-file-name-matching` as holding nothing the main branch lacks, and no longer lists it as a change in flight. | owner |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | A branch that holds work | The survey of dagster-etl still shows its two branches with real work as unfinished, with how much each holds; the refusal for such a branch names the three ways out. | owner |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | Specs become capabilities | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | A divider line in a spec | The survey of dagster-etl no longer lists the four specs stopped only by dividers, lists one line for file-resolver-sharepoint, and lists the other three unreadable specs as before. | owner |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | Specs that are better regrouped | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | A spec that looks out of date | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | History is kept | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | Unfinished wants | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | The old kit is replaced | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | Places that call the old kit | Unchanged. | proof |
| move-helper-reads-dividers-and-empty-branches | A project on the old kit can be moved to govkit | The report | Unchanged: a deleted branch is reported with its last commit, also when it was deleted because it held nothing. | proof |

## Not included
- Other unreadable lines (requirement text inside a scenario, an `- **OR**` line, other headings): they stay refusals.
- Other divider forms, and a `---` inside a scenario's lines, a requirement's text or a purpose.
- A change that is in flight because of its folder, whatever its branch holds: it is still finished or parked.
- Any edit in dagster-etl or adr-production, and their moves.
- The other open follow-ups about the move; the plan session-orchestration touches none of these files.

## Research relied on
- `#36`: only the spec reader must change for dividers, and all 23 real dividers sit where a skip changes nothing; seven places read the commit count; the trial merge is the one test of five that never called real work "nothing"; in the two projects it frees exactly one branch and keeps the two with real work.

## Tasks

### Tests

- A spec whose scenarios are followed by a `---` line, with blank lines round it, reads with no problem and gives the same requirements and scenarios as the same spec without the line; and a `- **OR**` line and prose after a blank line in a scenario are still problems in a spec that also has dividers · a later change to the reader refuses dividers again, or the skip swallows a line that should stop the move · two direct calls of the spec reader on inline text, in-process, beside the existing reader case in `tests/govkit/move-from-old-kit.test.mjs` · task 1
- Each kind of branch gets the right verdict in a survey: a branch holding only a merge of the main branch, a branch whose commit was squashed into the main branch, and a branch whose work was merged and whose main branch then moved on, hold nothing; a branch with a real commit, a branch whose merge commit carries a hand-made file, a branch whose merge would conflict, and a branch for which the trial merge fails, hold work · the deletion of a branch with real work in another project, the one loss this change could cause · one new case that builds one temporary repository with these branches and reads the survey; a temporary repository is needed because the verdict is git's own (the existing fixture of this file is the same kind), and it is removed by the file's existing cleanup · task 2
- A branch that holds nothing is not a change in flight, is listed in the ask among the branches to be deleted with its last commit, is deleted at the finish and reported with its last commit; a branch that holds work is still renamed and its parked follow-up still names it · a use of the old count left behind, so that a branch is deleted and still asked about · the merge-only branch added to the existing fixture's finish case, whose assertions on the two existing branches stay · task 2
- The refusal for an unfinished change with a branch says how many commits and files the branch holds and names the three ways out · the owner is again stopped with no way out · one row in the existing table of refusals, matching the three ways as machine-read parts of the message are not available, so the row checks the count and the word for each way and no full sentence · task 2
- No testing guide names a size or budget for this file beyond `tests/TESTING.md` (60 s for a file alone); the new cases add one temporary repository and a handful of git calls, a few seconds. The surveys of dagster-etl and adr-production are shown to the owner at acceptance and are not tests.

### Documentation

- `.agents/skills/move-from-old-kit/SKILL.md` · the agent that runs a move · users · which lines in a spec stop the move and that a lone `---` after a scenario does not; one rule, said once and pointed to from the other passage, for which branches the finish deletes (those a merge into the main branch would not change) and which it renames; what the owner can decide for a branch that holds work, the deletion on their yes included, and that the survey is run again after it; that the test needs git 2.38 or later and what happens without it · task 3

### 1. A divider line after a scenario is skipped
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs` (`readSpec`, the scenario branch and `closeScenario`), `tests/govkit/move-from-old-kit.test.mjs` (the case "a spec the move cannot rewrite is named, and every later step refuses the project")
Actions: none
- 1.1 `tests/govkit/move-from-old-kit.test.mjs`: the two reader cases of the Tests section: a spec with dividers reads clean and equal to the same spec without them; an `- **OR**` line and prose after a blank line are still problems beside dividers
- 1.2 `.agents/skills/move-from-old-kit/move.mjs`: in a scenario, when no step is open, a line that is exactly `---` once its end spaces are trimmed is skipped and raises no problem; every other line is read as before, and a `---` anywhere else is treated as before
- 1.3 `.agents/skills/move-from-old-kit/move.mjs`: the comment above the reader says that such a line is skipped
Proof: `node --test --test-name-pattern "divider" tests/govkit/move-from-old-kit.test.mjs` passes, and the existing case "a spec the move cannot rewrite is named" still passes in the same run of `node --test --test-name-pattern "cannot rewrite|divider" tests/govkit/move-from-old-kit.test.mjs`
Where: a worker

### 2. A branch is unfinished only when a merge would change something
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs` (`survey` where the branches and the changes in flight are set, `surveyText`'s branch line, `problemsOf`'s loops over the changes in flight and the branches, the ask's two branch lists, `finish`'s parked follow-ups, its delete-or-rename loop and its report lines, `tryGit`, `lastCommit`), `tests/govkit/move-from-old-kit.test.mjs` (`oldProject`, the survey case, "refuses each broken rule, naming what is wrong", the finish case)
Actions: none
- 2.1 `tests/govkit/move-from-old-kit.test.mjs`: the cases of the Tests section for the verdicts, for the uses of the verdict, and for the refusal
- 2.2 `.agents/skills/move-from-old-kit/move.mjs`: the survey gives each `change/` branch one verdict, holds work or not. A branch with no commit the main branch lacks holds none. Otherwise it holds none only when `git merge-tree --write-tree <main> <branch>` exits 0 and its tree is the main branch's tree; a different tree, a conflict, any other exit, a failed command and a failed commit count all give "holds work". For a branch that holds work the survey also keeps how many files differ from the point where it left the main branch
- 2.3 `.agents/skills/move-from-old-kit/move.mjs`: every place that compares the commit count with zero to decide something reads the verdict instead: the changes in flight, the check for an existing `old-kit/` branch, the ask's lists of branches to delete and to rename, the parked follow-up's branch, and the delete-or-rename at the finish. No place decides from the count
- 2.4 `.agents/skills/move-from-old-kit/move.mjs`: the survey's branch line says one of three things: merged into the main branch; so many commits, and a merge into the main branch would change nothing; so many commits and files not on the main branch
- 2.5 `.agents/skills/move-from-old-kit/move.mjs`: the ask's heading for the branches to be deleted and the report's heading for the deleted ones are true of both kinds (merged, or a merge would change nothing), and still say the last commit is given so that a branch can be made again
- 2.6 `.agents/skills/move-from-old-kit/move.mjs`: the two refusals for a change in flight that has a branch (neither finished nor parked; called finished while in flight) say how many commits and files the branch holds and name the three ways out: finish it under the old kit, park it with the owner's words, or, when the owner says nothing in it is wanted, delete the branch on their yes and run the survey again. A change in flight by its folder alone keeps today's message
Proof: `node --test --test-name-pattern "holds|refuses each broken rule|deletes the merged" tests/govkit/move-from-old-kit.test.mjs` passes: the new verdict case, the refusal table and the finish case
Where: a worker
Profile: normal-planner: a wrong verdict deletes a branch in another project, and the refusal's wording is what the owner reads

### 3. The guide says the same as the code
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/SKILL.md` (the survey's list of branches, the passage on `finish` in the steps, the passage on changes in flight, the passage on what `finish` does, the error table rows `unreadable-spec` and `check-refused`, the undo recipe), `.agents/skills/move-from-old-kit/move.mjs` as tasks 1 and 2 left it
Actions: none
- 3.1 `.agents/skills/move-from-old-kit/SKILL.md`: the points of the Documentation section are made: the `unreadable-spec` row names what stops a spec and that a lone `---` after a scenario does not; the rule for which branches are deleted is stated once, as the code has it, and the other passage points to it; the passage on changes in flight says what the owner can decide for a branch that holds work
Proof: `grep -c "already in the default branch's history" .agents/skills/move-from-old-kit/SKILL.md` prints 0, and `grep -n "merge-tree\|would change nothing" .agents/skills/move-from-old-kit/SKILL.md` prints at least one line
Where: a worker
Profile: strong-architect: it writes the guide's wording, which agents follow when they move a project
