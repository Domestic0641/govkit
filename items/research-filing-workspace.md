# File research in the planner’s change workspace

## Why
Before a plan is approved, Govkit can reject a valid worker report because it looks for the planning record in the main checkout rather than the change workspace. Restarting planning does not fix this.

## Contributes to
- sessions: returns research to the change workspace where its planner is already working.
- Objective: Owner's time — prevents planning from getting stuck waiting for a report that already arrived.

## What changes
- A valid research report for a change whose planner has started work before plan approval is taken into that change's planning drafts.
- Research started from the main checkout before a change exists continues to file as before.
- Filing still refuses a report if the matching action really is not started.

## Why this is the least
Correct where Govkit looks for the started action without changing how workers launch or which reports it accepts.

## You will see
- A targeted regression check shows a finished report being taken into the change workspace before plan approval, without restarting planning.

## Not included
- Changing session placement, relaxing report validation, or editing the blocked change's drafts manually.

## Depends on
none

## Capability: sessions
No requirement changes: this repairs the existing return of research to the started planning action in its own workspace.

## Follow-ups taken up
- at-the-meaning-stage-a-planner-in-the-ch-20261209
- a-research-result-handed-by-a-planner-at-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-11
- session: 01a26344-3664-7418-acb3-7f1119cac740
- authority: Yes
- base: 4e8488ecd42473e614608bc4a0abf41f2a53ea58
- summary: File research in the planner’s change workspace
- status: wanted
- note:
