# A planner's research result cannot be filed before the plan is approved: the kit looks for the start in the main folder, the drafts are in the change folder

## Why it matters
govkit next and the notice refuse a valid research result with not-started; the planner has to copy it into the drafts by hand and stop the hand-over as failed

## What was seen
govkit/bin/lib/hand.mjs draftsOf: stage not open uses primaryTop(repo), while start planning wrote .start.json in the change worktree; hand research-20261208214514

## Owner's words
none yet

## Possible approach
In draftsOf, look in the change worktree when one exists, whatever the stage

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a25799-613f-740c-a304-1ae0083ae1e9
- authority: none needed
- base: cd68e245b
- summary: A planner's research result cannot be filed before the plan is approved: the kit looks for the start in the main folder, the drafts are in the change folder
- for: new capability
- seen-in: direct work
- project: capture-priority-documents
- status: dropped
- note: dropped: Yeah (proceed with dropping the 6 obsolete/superseded follow-ups)
