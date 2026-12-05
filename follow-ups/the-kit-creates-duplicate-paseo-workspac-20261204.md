# The kit creates duplicate Paseo workspaces for one change and for main, and does not clean them up.

## Why it matters
The owner's workspace list fills with duplicates that nothing removes.

## What was seen
Plan stale-item-in-lists: the owner's Paseo list showed 'main' twice and 'stale-item-in-lists' twice under osgk-minimal. The command printed two workspace ids for the change: wks_39af6659a43be30a at 'start planning' in the primary checkout, and wks_ba611dd5e3818602 at 'open' and at each hand-over in the worktree.

## Owner's words
"none of the workspaces got created duplicate workspaces and it never Clean them up."

## Possible approach
One workspace for a change, reused from start to completion; completion's cleanup removes every workspace the change made.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-04
- session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
- authority: none of the workspaces got created duplicate workspaces and it never Clean them up.
- base: 7e630ff63
- summary: The kit creates duplicate Paseo workspaces for one change and for main, and does not clean them up.
- for: new capability
- seen-in: stale-item-in-lists
- status: dropped
- note: dropped: Yes (asked: mark as dropped, because it was fixed directly on 2026-12-04 in commit 0c455bffb)
