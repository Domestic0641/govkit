# After an accepted change the kit could not remove the change's worktree and branch: ignored caches (.pytest_cache, __pycache__, .venv) and its own .govkit/hand folder counted as uncommitted or untracked

## Why it matters
The owner is told the worktree, branch and workspace are removed at acceptance, and they are kept; the planner has to remove them by hand.

## What was seen
dagster-etl plan repair-checks-after-move, 2026-12-09, govkit v0.1.8: route completion accepted printed 'kept: …/worktrees/repair-checks-after-move (uncommitted or untracked: .pytest_cache/…)' and 'kept: change/repair-checks-after-move (used by worktree)'. git status --ignored showed only ignored caches and .govkit/. Removed by hand with git worktree remove --force and git branch -d, after copying .govkit/hand to the main folder.

## Owner's words
none yet

## Possible approach
Treat git-ignored files and the kit's own .govkit folder as removable at cleanup; keep a worktree only for tracked changes or untracked files that are not ignored.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a257f9-1957-72ab-9e29-321deac7deb2
- authority: none needed
- base: aab88376a
- summary: After an accepted change the kit could not remove the change's worktree and branch: ignored caches (.pytest_cache, __pycache__, .venv) and its own .govkit/hand folder counted as uncommitted or untracked
- for: new capability
- seen-in: direct work
- project: dagster-etl
- status: open
- note: open: Keep the follow ups
