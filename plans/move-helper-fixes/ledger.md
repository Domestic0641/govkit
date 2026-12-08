# Plan ledger: move-helper-fixes

---

entry: 1
kind: approval
record: plan-ledger
plan: move-helper-fixes
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: Approve
base: 8bde219f4
summary: The move helper stops calling a spec unreadable because of a `---` divider line standing on its own after a scenario; the line is left out and nothing else abou
approved: meaning
checked: 2026-12-08T03:35:49.946Z
recorded: 2026-12-08T03:35:59.928Z

## Approved
The Meaning part of plans/move-helper-fixes/plan.md as checked (fingerprint c44b941812b2).
## Shown to the owner
### How it will be built

- The move helper stops calling a spec unreadable because of a `---` divider line standing on its own after a scenario; the line is left out and nothing else about reading a spec changes.
- The helper decides whether a branch is unfinished by a trial merge instead of by counting commits: a branch whose merge into the main branch would change nothing holds nothing, and is treated like a merged branch everywhere.
- A branch counts as holding work whenever the trial merge would change something, would conflict or cannot be run, so a doubt never leads to a deletion. Today a failed check counts as merged; that is closed too.
- The refusal for a branch that holds work says how much it holds and names the three ways out: finish it under the old kit, park it, or have it deleted on the owner's yes.
- In practice: four dagster-etl specs become readable and a fifth keeps one line to decide; adr-production's stopped branch is let go. Nothing is written in either project, and no move is run.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Reading a spec | the helper's spec reader, in a scenario, when no step is open | a line that is exactly `---` is skipped; every other line is read as today |
| "Holds work" | set once in the survey for each `change/` branch | true unless a trial merge into the main branch is clean and gives the main branch's own content; false only then |
| Every use of the commit count to decide something | changes in flight, the survey's branch line, the rename check, the ask's two branch lists, the parked follow-up, the delete-or-rename at the finish | each reads "holds work" instead, so a branch is never both deleted and counted as unfinished |
| The survey's branch line | one line per branch | three kinds: merged; holds nothing the main branch lacks (with its commit count); holds work (commits and files changed) |
| The refusal for an unfinished change with a branch | the check's message | adds how much the branch holds and the third way out: delete it on the owner's yes, then survey again |
| The guide | the error table and the two passages on which branches the finish deletes | one rule, the same as the code; a divider is named as not refused |

### Simpler alternatives considered

- Leave merge commits out of the count: not chosen, because a merge commit can carry hand-made changes, and the trial showed this test then calls real work "nothing".
- Compare the branch with the point where it left the main branch: it frees the adr-production branch and needs no recent git, but it answers a different question from "would merging change anything" and picks one of several starting points when branches were merged back and forth. Not chosen for a test that leads to a deletion.
- Change only the refusal's wording: not chosen, because the owner would still be asked to approve deleting a branch that holds nothing.

### Risks and assumptions

- Assumes: the projects to move run git 2.38 or later (checked: this host has 2.43.0; an older git makes every unmerged branch count as work, as today).
- Assumes: a clean trial merge that gives the main branch's own content means the branch holds nothing the main branch lacks (checked: seven cases tried in research #36, one instance each; a partial revert was not tried).
- Risk: the test wrongly says "nothing" and the finish deletes a branch with work → the report gives each deleted branch's last commit and how to make it again, the ask lists every branch to be deleted before the owner's yes, and the tests cover a real commit, a merge with hand-made changes and a conflict.
- Risk: a divider is skipped where it mattered → it is skipped only where a blank line is already dropped, and the specs that were readable before read the same with and without their dividers (checked in research #36).

### The ratings

- Risk: high: the move deletes, in another project, each branch it counts as holding nothing, so a wrong test could delete unfinished work there; both fixes also relax a refusal.
- Openness: middle: the divider fix has one answer, but there were a few ways to decide that a branch holds nothing and what the refusal should offer.
- Reach: low: one part, the move helper with its tests and guide, which no other part of the kit depends on.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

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
plan: move-helper-fixes
action: plan-review
route: findings
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: ef8b1557e
summary: The plan is sound in approach and ratings, but two of its claims are not true as written: the trial merge writes git objects into the project it surveys (so the acceptance surveys are not read-only), and a branch deleted for holding nothing can be made again from its last commit only until git prunes it (about two weeks), which the risk relies on.
reviewer: independent · claude-bridge/claude-opus-5-5
level: challenge
meaning-unchanged: yes

## Read
- Commit ef8b1557e (the plan). The packet: purpose distribution, item move-helper-reads-dividers-and-empty-branches with its changed R5 scenarios, requirements now of distribution, research #36, the plan.
- Also read in the repository: `.agents/skills/move-from-old-kit/move.mjs` lines 25-90 (`readSpec`), 195-265 (survey, `surveyText`), 340-420 (`refuseUnreadable`, `problemsOf`), 460-472 (the ask's branch lists), 565-625 (`finish`, `lastCommit`, report, undo text); `tests/govkit/move-from-old-kit.test.mjs` lines 95-105 (fixture), 177-262 (survey, reader and refusal-table cases), 415-440 (finish case); `.agents/skills/move-from-old-kit/SKILL.md` lines 60-75, 100-112, 192-211; `tests/TESTING.md` head; `ls /home/ubuntu/Dev/adr-production/openspec/changes` (only `archive`). One throwaway repository under /tmp, git 2.43.0, to see whether `git merge-tree --write-tree` writes objects (it does: 9 → 10 objects).

## Do the tasks carry the whole meaning and nothing more?
- Scenarios to tasks: "A divider line in a spec" → task 1; "A branch that holds nothing" and "A branch that holds work" → task 2 (2.2-2.6); the guide → task 3; the unchanged scenarios need no task. Nothing in the tasks goes beyond the item.
- Parts affected lists the skill folder, the test file and `capabilities/distribution.md`; every file a task changes (`move.mjs`, `SKILL.md`, the test file) is in it. `govkit/trace.md` already lists the skill under R5 and needs no change.
- The seven reads of the commit count named in research #36 match the code: 211 (in flight), 260 (survey line), 414 (old-kit collision), 467-468 (ask lists), 607 (parked follow-up), 610 (delete or rename). Task 2.3 names each. The report heading at 620 and undo text at 621 are covered by 2.5.
- The adr-production change `glossary-file-name-matching` has no folder under `openspec/changes/` (only `archive` is there), so it is in flight by its branch alone and the item's "You will see" for it can hold.
- Proofs are single named-pattern runs of one file, small. Two depend on test names the tasks do not fix: task 1's pattern "divider" and task 2's pattern "holds" match only if the new cases are named with those words (see note 3).
- Where lines: tasks 1 and 3 by a worker, task 2 on the normal planner with a stated reason; right for the risk.
- Task 2 makes the trial merge write objects into the surveyed project (see finding 1).

## Are the Tests and Documentation sections sound?
- Tests: each case names the behaviour, the regression it guards and its method; the verdict case uses one temporary repository, justified because the verdict is git's own, and the file's existing cleanup removes it. The finish case keeps its existing assertions and adds the merge-only branch. The refusal row checks the count and one word for each way out, not whole sentences, which fits the standard on text assertions. Sizes fit `tests/TESTING.md` (60 s per file).
- The existing survey case asserts `S.branches.map(b => [b.name, b.ahead, b.worktree])`; the plan keeps `ahead` for display, so it stays true.
- "A branch for which the trial merge fails" needs a way to make it fail in a test; a branch with unrelated history makes `merge-tree --write-tree` refuse (see note 4). Worth saying so the worker does not fake git.
- Documentation: one file, `SKILL.md`, its reader (the agent that runs a move), kind (users) and points are named. The points cover the three places that disagree today (lines 71, 197 and the 209 row). The undo recipe (226-227) should also carry the time limit of finding 2 once settled.

## Are the stated risks true, and what was left out?
- "Assumes git 2.38 or later": true on this host (2.43.0); an older git gives a failed command, which the plan counts as work. Holds.
- "A clean trial merge equal to main's content means the branch holds nothing": supported by research #36 for seven cases; a partial revert was not tried, but a partial revert leaves main differing from the branch's change, so the merge would bring it back and say "work". Holds.
- "Risk: the test wrongly says nothing → the report gives each deleted branch's last commit and how to make it again": only partly true. Today every deleted branch has no commit off main, so its commits stay reachable forever. Under the change a deleted branch may hold commits no other ref reaches (a merge-only branch, a squashed branch's own commits). Deleting the branch also deletes its reflog, so `git gc` may prune those commits after `gc.pruneExpire` (two weeks by default). The undo "make each deleted branch again at its last commit" then fails. For a right verdict only history and messages are lost; for a wrong verdict, the work itself. See finding 2.
- Left out: the trial merge writes a tree object (and blobs for a non-trivial merge) into the surveyed project's object store. Observed: one new object after one `merge-tree --write-tree`. The plan says the test "touches no file" and that the acceptance surveys of dagster-etl and adr-production "only read those projects", with no action needing a yes. See finding 1.
- Left out, minor: the survey's fingerprint (`surveyFingerprint`, JSON of the survey) gains new fields, so a project applied under the old helper and finished under the new one stops with `survey-changed`. Harmless (it stops, it does not delete), and no project is known to be mid-move; note 5.

## Can the tasks deliver the meaning and serve the purposes?
- Yes, subject to the two findings. One verdict read in every place removes the split where a branch is deleted and still asked about. The refusal names the three ways out, which answers the log review's complaint. The divider skip in scenario mode after a blank line changes no output, as `readSpec` drops blank lines there (line 78) and `capabilityText` writes only WHEN and THEN.
- R5's existing scenarios stay true: "Changes in flight" still stops for real work; "The report" still gives each deleted branch's last commit. The update requirement's "A leftover branch" scenario is about `update`, not the move, and is untouched. The purpose's success ("no project's own files are ever changed by it") is about install and update; finding 1 is about the plan's read-only claim, not the purpose.

## Is the research enough to judge the approach?
Yes. Research #36 reads every surface the meaning touches (reader, the seven reads, refusals, tests, guide, requirement), measures both real projects (23 dividers in 5 specs, three unmerged branches), and compares five tests on seven cases with outside practice (git-delete-squashed, git-trim). The decision for merge-tree rests on that trial. The one question it did not ask is what deleting an off-main branch does to the ability to make it again (findings 2) and whether merge-tree writes to the repository (finding 1); both were checked here and need no further research.

## Is there a better way the plan did not list?
- The three listed alternatives are fairly rejected: counting non-merge commits fails the evil merge; comparing with the merge base answers a different question; changing only the wording keeps the owner's needless yes.
- Not listed: keep a branch that holds nothing instead of deleting it (rename it to `old-kit/<name>` as the others, or keep its tip under a ref outside `refs/heads/`). It removes the deletion risk entirely, and with it the reason for the high risk rating, at the cost of a leftover branch. The item chose deletion with the owner, so this is offered as one way to settle finding 2, not as a change in its own right.
- Not listed: run the trial merge with a temporary object directory (`GIT_OBJECT_DIRECTORY=<temp>` with `GIT_ALTERNATE_OBJECT_DIRECTORIES=<the project's objects>`), removed afterwards, so the survey writes nothing in the project. Tried here on the throwaway repository: the project's object count did not change. One way to settle finding 1.
- What would make the approach fail: a git older than 2.38 on a host (then every unmerged branch counts as work, as today, so it fails safe), and the gc window of finding 2.

## Is the plan's level right?
- Risk high: agree. The move deletes branches in other projects on the verdict; a wrong verdict loses work there.
- Openness middle: agree. The divider fix had one answer; the branch test had several candidates, compared in research.
- Reach low: agree. The helper is used only by the move, no other part calls it, and no release holds it.
- Route: the full path with a challenge-level plan review fits these ratings.

## What could be improved
- The SKILL.md error-table row for `check-refused` does not list the "neither finished nor parked" and "called finished" refusals, and the `unreadable-spec` row omits headings, repeated titles and scenarios outside a requirement · why: an agent reading the guide cannot tell every reason the move stops · seen: SKILL.md lines 209 and 211, research #36 · for: distribution

## Findings
- [corrected] The trial merge writes objects into the surveyed project: `git merge-tree --write-tree` added one object to a throwaway repository's store, so the survey is no longer read-only and the acceptance surveys of dagster-etl and adr-production would write into those projects, while the plan says the test "touches no file", the surveys "only read those projects" and no action needs a yes. Either run it against a temporary object directory (tried: the project's store did not change) and have the verdict test assert the store is unchanged, or name the write as an action needing the owner's yes · evidence: this review's trial, git 2.43.0; plan sections "Decisions › How holds nothing is decided" and "Actions that need a yes" · touches: tasks · why: Owner: "1 agree": the trial merge writes to a temporary store, and a test checks the project's store is unchanged
- [corrected] A branch deleted for holding nothing can be made again from its last commit only until git prunes it: under the change such a branch may hold commits no other ref reaches, deleting the branch deletes its reflog, and `git gc` may prune them after `gc.pruneExpire` (two weeks by default). The plan's mitigation for a wrong verdict and the item's "so it can be made again" rest on that undo. Settle by keeping such branches' tips under a ref (or renaming them as the others), or by saying the time limit in the report, the undo text, the guide and the risk · evidence: move.mjs 609-611 and 621; SKILL.md 226-227; plan "Risks and assumptions" · touches: meaning · why: Owner: "2 rename then but also post upgrade ask user which to keep": empty branches are renamed, and the report asks which to keep
- [note] Task 2.6 changes the text of two refusals that the existing table matches by regex (`change in flight open-one is neither finished nor parked`, `change open-one is still in flight`); the added counts must not break those rows, or the rows are updated with the plan's new case · evidence: test file 242-243
- [note] The task proofs match by test name ("divider", "holds"); tasks 1.1 and 2.1 should name the new cases with those words, or the proof runs nothing new · evidence: plan tasks 1 and 2, Proof lines
- [note] A failing trial merge for the verdict test can be made with a branch of unrelated history, which `merge-tree --write-tree` refuses without `--allow-unrelated-histories`; the survey line for such a branch must cope with an unknown file count · evidence: git-merge-tree documentation; plan task 2.4
- [note] The survey's fingerprint gains the new fields, so a move applied under the old helper stops at finish with `survey-changed`; it fails safe and no project is known to be mid-move · evidence: move.mjs `surveyFingerprint`, `finish`

---

entry: 3
kind: approval
record: plan-ledger
plan: move-helper-fixes
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: Yes
base: 467f2aec0
summary: The move helper stops calling a spec unreadable because of a `---` divider line standing on its own after a scenario; the line is left out and nothing else abou
approved: revised meaning
re-check: in context: plan review findings 2.1 and 2.2
checked: 2026-12-08T03:43:01.152Z
recorded: 2026-12-08T03:45:44.549Z

## Approved
The Meaning part of plans/move-helper-fixes/plan.md as checked (fingerprint feac3e80a9f2).
## Shown to the owner
### How it will be built

- The move helper stops calling a spec unreadable because of a `---` divider line standing on its own after a scenario; the line is left out and nothing else about reading a spec changes.
- The helper decides whether a branch is unfinished by a trial merge instead of by counting commits: a branch whose merge into the main branch would change nothing holds nothing, and no longer counts as a change in flight anywhere.
- A branch counts as holding work whenever the trial merge would change something, would conflict or cannot be run, so a doubt never leads to a deletion. Today a failed check counts as merged; that is closed too.
- A branch that holds nothing is not deleted: it is renamed `old-kit/<name>` like a branch with work, so nothing can be lost, and the move's report lists these branches and asks the owner which to keep; the others are deleted only on that yes. Only branches already fully merged are deleted, as today.
- The refusal for a branch that holds work says how much it holds and names the three ways out: finish it under the old kit, park it, or have it deleted on the owner's yes.
- In practice: four dagster-etl specs become readable and a fifth keeps one line to decide; adr-production's stopped branch is let go. Nothing is written in either project, and no move is run.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Reading a spec | the helper's spec reader, in a scenario, when no step is open | a line that is exactly `---` is skipped; every other line is read as today |
| "Holds work" | set once in the survey for each `change/` branch | true unless a trial merge into the main branch is clean and gives the main branch's own content; false only then |
| Every use of the commit count to decide something | changes in flight, the survey's branch line, the rename check, the ask's two branch lists, the parked follow-up, the delete-or-rename at the finish | each reads "holds work" instead, so a branch is never both deleted and counted as unfinished |
| The survey's branch line | one line per branch | three kinds: merged; holds nothing the main branch lacks (with its commit count); holds work (commits and files changed) |
| The refusal for an unfinished change with a branch | the check's message | adds how much the branch holds and the third way out: delete it on the owner's yes, then survey again |
| The guide | the error table and the two passages on which branches the finish deletes | one rule, the same as the code; a divider is named as not refused |

### Simpler alternatives considered

- Leave merge commits out of the count: not chosen, because a merge commit can carry hand-made changes, and the trial showed this test then calls real work "nothing".
- Compare the branch with the point where it left the main branch: it frees the adr-production branch and needs no recent git, but it answers a different question from "would merging change anything" and picks one of several starting points when branches were merged back and forth. Not chosen for a test that leads to a deletion.
- Change only the refusal's wording: not chosen, because the owner would still be asked to approve deleting a branch that holds nothing.

### Risks and assumptions

- Assumes: the projects to move run git 2.38 or later (checked: this host has 2.43.0; an older git makes every unmerged branch count as work, as today).
- Assumes: a clean trial merge that gives the main branch's own content means the branch holds nothing the main branch lacks (checked: seven cases tried in research #36, one instance each; a partial revert was not tried).
- Risk: the test wrongly says "nothing" for a branch with work → the branch is renamed, never deleted by the move, and the owner decides after the move whether to delete it; a branch deleted later can be made again from its last commit only until git prunes it (about two weeks), which the report says.
- Risk: a divider is skipped where it mattered → it is skipped only where a blank line is already dropped, and the specs that were readable before read the same with and without their dividers (checked in research #36).

### The ratings

- Risk: high: the move decides, in another project, which branches count as holding nothing, so a wrong test could hide unfinished work there; both fixes also relax a refusal.
- Openness: middle: the divider fix has one answer, but there were a few ways to decide that a branch holds nothing and what the refusal should offer.
- Reach: low: one part, the move helper with its tests and guide, which no other part of the kit depends on.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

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
revised meaning; changed since the last approval: Risk, Executive summary, Parts affected, Actions that need a yes, Decisions, Risks and assumptions, How each scenario is shown
## Follow-ups read
- windows-change-approval-does-not-recogni-20261207 · Windows change approval does not recognise govkit changes (open when the Meaning was checked)
- the-move-helper-treats-a-branch-holding-20261207 · The move helper treats a branch holding only a merge commit as unfinished work and blocks the move, and its refusal names no way out (open when the Meaning was checked)
- project-check-runs-without-installed-dep-20261207 · Project check runs without installed dependencies; say so (open when the Meaning was checked)
- follow-ups-filed-by-the-move-are-labelle-20261207 · Follow-ups filed by the move are labelled 'seen in direct work' (open when the Meaning was checked)
- a-project-updated-to-a-release-that-know-20261207 · A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys (open when the Meaning was checked)
- a-change-to-the-move-helper-landed-while-20261207 · A change to the move helper landed while another project's move was in flight and changed what that move needs; improvements the owner approved were left out while the report said all were done (open when the Meaning was checked)
- when-the-fifth-project-has-moved-from-th-20261206 · When the fifth project has moved from the old kit, remove the move skill's folder, its tests and the requirement that describes the move (open when the Meaning was checked)
- the-project-settings-reader-has-no-test-20261206 · The project settings reader has no test of its own (open when the Meaning was checked)
- the-move-s-survey-could-list-every-place-20261206 · The move's survey could list every place that names a path under `openspec/`, `roadmaps/` or `improvements/`, and names of the old kit in capitals (open when the Meaning was checked)
- the-move-from-the-old-kit-carries-a-proj-20261206 · The move from the old kit carries a project's old model choices into its govkit settings (open when the Meaning was checked)
- git-store-mjs-and-install-mjs-now-import-20261206 · git-store.mjs and install.mjs now import each other (open when the Meaning was checked)
- finish-gives-no-account-of-what-it-alrea-20261206 · `finish` gives no account of what it already did when a later step fails (after the branch commit, the records or some renames), unlike `apply` (open when the Meaning was checked)
- an-update-skips-a-project-whose-main-che-20261206 · An update skips a project whose main checkout has a running agent, not only a change with one (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: move-helper-fixes
action: plan-review
route: passed
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 4fe2597f5
summary: In-context re-check of the revision against findings 2.1 and 2.2: both are carried into the tasks and tests; passed
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes

## Read
Commit 4fe2597f5: plans/move-helper-fixes/plan.md; items move-helper-reads-dividers-and-empty-branches; purposes distribution; the inputs printed by the start.

## Do the tasks carry the whole meaning and nothing more?
Checked the revised tasks against findings 2.1 and 2.2: step 2.2 runs the trial merge on a temporary store; step 2.3 deletes only fully merged branches and renames every other; step 2.5 has the report list the empty renamed branches and ask which to keep. Every scenario still has its task, the files named exist, and the proofs are unchanged single test runs. Nothing beyond the owner's two answers was added.

## Are the Tests and Documentation sections sound?
Checked: a new assertion that the project's object store is unchanged; the finish case checks an empty branch is renamed, not deleted, and named in the report's question; the guide entry names its file, reader and the new points (delete-or-rename rule, the after-move ask).

## Are the stated risks true, and what was left out?
The deletion risk now rests on the owner's yes after the move, and the two-week pruning limit is stated where it still applies; true. No other risk is opened by the revision.

## Can the tasks deliver the meaning and serve the purposes?
Read the revised item and plan: the changed scenario "A branch that holds nothing" is realized by steps 2.3 and 2.5; the other scenarios of the move requirement stay true.

## Is the research enough to judge the approach?
Yes: research 36 and the first reviewer's trial of a temporary object store.

## Is there a better way the plan did not list?
None beyond the options already put to the owner at finding 2.2.

## Is the plan's level right?
Yes: the ratings are unchanged; risk stays high.

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: move-helper-fixes
action: execute
route: delivered
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 92b6148a6
summary: Task 1 done: a lone `---` line in a scenario with no step open is skipped by the spec reader; two new tests cover it.
task: 1
outcome: done
worker: tasks-20261208034630 · claude-bridge/claude-sonnet-5-5

## Done
- `.agents/skills/move-from-old-kit/move.mjs` (`readSpec`): in a scenario, when no step is open, a line that is exactly `---` after trimming end spaces is skipped; all other lines are read as before. The comment above the reader now says so.
- `tests/govkit/move-from-old-kit.test.mjs`: two new cases beside the existing reader case. "a divider line after a scenario is skipped, and the spec reads equal to the same spec without it" and "a divider does not hide an OR line or prose after a blank line".

## Proof observed
`node --test --test-name-pattern "cannot rewrite|divider" tests/govkit/move-from-old-kit.test.mjs`: 3 tests, 3 pass, 0 fail (the two new cases and the existing "cannot rewrite" case). passed

## Differs from the task
no. A `---` directly after a step line with no blank line between is still read as a continuation of that step, as before ("no step is open" is read as: after a blank line or a scenario heading).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: move-helper-fixes
action: execute
route: delivered
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 92b6148a6
summary: The move helper decides whether a change/ branch holds work by a trial merge into the main branch, and every use reads that verdict
task: 2
outcome: done
worker: tasks-20261208034914 · claude-bridge/claude-opus-5-5

## Done
- `.agents/skills/move-from-old-kit/move.mjs`: new `branchVerdict` gives each change/ branch `{ahead, merged, work, files}`. `merged` means no commit the main branch lacks. Otherwise the branch holds nothing only when `git merge-tree --write-tree <main> <branch>` exits 0 and its tree is the main branch's tree. A different tree, a conflict, any failure (unrelated history included) and a failed or unreadable count all give work. The trial merge writes to a temporary object store (`GIT_OBJECT_DIRECTORY` = a mkdtemp folder, with the project's store as `GIT_ALTERNATE_OBJECT_DIRECTORIES`), which is removed in `finally`. `files` is the number of files changed from the merge base to the branch, or null when there is no merge base. `tryGit` now takes an optional env.
- The changes in flight, the existing `old-kit/` branch check, the ask's lists, the parked follow-up's branch, and the delete-or-rename at the finish now read `merged` or `work`; no place decides from the count any more. Only `merged` branches are deleted; every other branch is renamed `old-kit/<name>`.
- The survey's branch line now gives one of three readings: "merged into main"; "N commit(s), and a merge into main would change nothing"; or "N commit(s) and M file(s) not on main", where an unknown count reads "an unknown number of".
- The ask adds a list, "Branches to be renamed (n) that hold nothing main lacks …, kept until you say which to keep". Under "Left for you", the report lists those renamed branches with their last commits. It asks which to keep, says the others can then be deleted, and says a deleted branch can be made again from its last commit for about two weeks. `finish` also returns `empty`.
- The two refusals for a change in flight with a branch now give its commit and file counts and name the three ways out. The message for a change in flight with only a folder is unchanged.
- `tests/govkit/move-from-old-kit.test.mjs`: one new survey case, "each change/ branch holds work or not by a trial merge …", with nine branches (merge-only, squashed, squashed then main moved on, already merged; real, evil merge, conflict, unrelated, the fixture's own). It checks each verdict, the in-flight list, the unknown file count, the branch lines, and that the project's object files are the same before and after. The refusal table gets one new row for the size and the three ways; the two existing rows still match. The finish case adds a merge-only branch `change/empty-one`: the ask lists it, it is renamed and not deleted, and the report's question names it with its last commit. The assertions on the two existing branches stay.

## Proof observed
`node --test --test-name-pattern "holds|refuses each broken rule|deletes the merged" tests/govkit/move-from-old-kit.test.mjs` gave tests 4, pass 4, fail 0 (about 5 s). The first run failed on the new refusal row: the in-flight entry stored the count under the wrong field name, so it read "an unknown number of commit(s)". After that fix the run above passed. passed

## Differs from the task
no. Detail: "fully merged" (deleted) is the stored `merged` flag, set in the survey from a successful count of zero. The decisions read that flag, not the count. The survey's "lists what an old-kit project holds" case is not covered by the Proof and was not run, as the testing standard says. Its assertions read only fields that still exist (`ahead`, and name/folder/branch of the in-flight entries).

## Actions that needed a yes
none

## What could be improved
- `git-store.mjs` treats `merge-tree` as a call that may change refs, so each trial merge clears the command's git memo · why: surveys of projects with many branches repeat their read-only git calls · seen: govkit/bin/lib/git-store.mjs askOnly/afterCall, while adding the trial merge · for: new

## Findings
- [note] The survey's `S.branches` entries gain `merged`, `work` and `files`, and the in-flight entries gain `ahead` and `files`, so the survey fingerprint changes. A move applied under the old helper would stop at finish with survey-changed (as plan review note 4 expects) · evidence: move.mjs surveyFingerprint, finish

---

entry: 7
kind: evidence
record: plan-ledger
plan: move-helper-fixes
action: execute
route: delivered
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 92b6148a6
summary: The move guide now says what the helper does about dividers in specs and about branches: one rule for which branches are deleted and which renamed, the owner's three ways for a branch that holds work, and the question about renamed empty branches after the move.
task: 3
outcome: done
worker: tasks-20261208035150 · claude-bridge/claude-fable-5-2

## Done
One file, `.agents/skills/move-from-old-kit/SKILL.md`; its reader is the agent that runs a move; it is documentation for users. Nothing else was touched.

- New section "The `change/` branches": the one statement of the rule, as a table of the three verdicts the code gives (fully merged: deleted, last commit in the report; holds nothing, by the trial merge `git merge-tree --write-tree`: not in flight, renamed, listed apart in the ask, asked about in the report; holds work, when the trial merge would change something, conflict or cannot be run: in flight, renamed). It says a doubt counts as work, that the trial merge writes nothing into the project, that it needs git 2.38 or later, and that with an older git every branch not fully merged counts as holding work.
- Step 6 and the passage on what `finish` does no longer state the rule; both point to that section. The survey's list of branches names the three verdicts and points to it.
- Step 7: when the report lists renamed branches that hold nothing, the agent asks the owner which to keep and deletes the others only on their yes, and only those they name.
- "Changes in flight": what counts as in flight (a folder, or a branch that holds work), and the owner's three ways for one: finish under the old kit, park, or delete the branch on their yes and run the survey again (a folder still keeps the change in flight). "Live work" points to it instead of repeating it.
- Refusals table: `unreadable-spec` names every problem the reader raises and says a lone `---` after a scenario, with a blank line before it, is a divider that is left out; `check-refused` says the refusal for a branch that holds work gives how much it holds and the three ways out.
- Undo recipe: a renamed empty branch deleted on the owner's answer is made again from the last commit the report gives.

Each claim was checked against `move.mjs` as tasks 1 and 2 left it (`readSpec`, `branchVerdict`, `problemsOf`, `askText`, `finish`).

## Proof observed
`grep -c "already in the default branch's history" .agents/skills/move-from-old-kit/SKILL.md` printed 0, and `grep -n "merge-tree\|would change nothing" .agents/skills/move-from-old-kit/SKILL.md` printed one line (223, the "holds nothing" row). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] A `---` line directly under a step line, with no blank line between, is not skipped by the reader: it is joined to that step's text ("… ---") and raises no problem. The guide describes only the divider after a blank line, which is what the plan names · evidence: `.agents/skills/move-from-old-kit/move.mjs` `readSpec` (the divider skip applies only when no step is open; otherwise the continuation branch runs)
- [note] The report's line on renamed empty branches says a deleted one can be made again "for about two weeks"; the guide does not repeat that figure, as it depends on the project's git settings · evidence: `move.mjs` `finish`, the "Left for you" lines
