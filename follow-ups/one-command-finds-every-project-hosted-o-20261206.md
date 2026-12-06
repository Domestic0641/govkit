# One command finds every project hosted on govkit, updates them all, and merges the updated main into their active change branches

## Why it matters
Each project is updated one at a time, by hand, from inside it. With five projects a new release would mean five visits, and a change already open in a project would stay on the old kit until someone merged main into it.

## What was seen
The owner, 2026-12-06, after govkit-v0.1.2 was released and before the first project was moved.

## Owner's words
"Oh yeah another follow up - command to identify all gk hosted projects on this host or even in GitHub , upgrade them all at once and merge upgraded main to their active chnage branches"

## Possible approach
Not decided. Parts to weigh when planned: finding the projects (folders on this host that hold govkit/install.json; or repositories on GitHub that hold it); updating each (govkit update, then a commit on its main branch, which today nothing does); merging main into each open change branch and its worktree; one report listing each project, its old and new version, and anything refused.

## Not checked
Today govkit update refuses while a change is open in the project, and it commits nothing; this follow-up needs both to change or be worked around. Whether updating a project on GitHub that is not checked out here is wanted (it needs a clone, a push and so the owner's say). What happens when a merge into a change branch conflicts.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: Oh yeah another follow up - command to identify all gk hosted projects on this host or even in GitHub , upgrade them all at once and merge upgraded main to their active chnage branches
- base: f024ec231
- summary: One command finds every project hosted on govkit, updates them all, and merges the updated main into their active change branches
- for: distribution
- seen-in: direct work
- status: taken
- note: taken: projects-stay-current (the owner said: Yes)
