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
