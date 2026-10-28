<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): the frame's template proposal applied: the "Roadmap reconciliation" section and its line are removed (the item's delivered status is derived from this entry's existence, `sequence-status`, M4); the body is the proposal's: binding and checkpoints, archive, integration, publication, cleanup, and the recovery facts after an abnormal stop. Properties: none declared. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: completion
record: change-ledger
change: <name>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>

## Binding and checkpoints
The initial binding (repository, change, branch, tip at entry) and the checkpoints the result relied on.

## Archive
The archive location and the synchronization outcome.

## Integration

## Publication

## Cleanup

## Recovery
Only after an abnormal stop. For dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, the failed operation and the recovery owner.
