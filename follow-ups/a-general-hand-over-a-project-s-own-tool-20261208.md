# A general hand-over a project's own tool can call: start a worker on a card the caller supplies, in a folder and on a model the caller names, tell the calling session when it ends, and return the result to a file the caller names (asked for by dagster-etl's etl-change)

## Why it matters
dagster-etl's etl-change toolkit lost its session launch when the old kit was removed (launch, work-card return and project worktree start called session-handoff.mjs and paseo-workspace.mjs). The owner wants etl-change to reuse the way govkit orchestrates workers rather than keep a second set of session-starting code. Until this exists etl-change launch cannot start a worker or reviewer.

## What was seen
dagster-etl research for plan etl-change-off-old-kit at 81cb00269 (2026-12-08): govkit hand starts only its five fixed units for an open govkit plan and files the result into that plan's ledger; the launcher (bin/lib/launch.mjs, hand.mjs) has no documented interface for project code; model choice follows govkit models, not a caller's; there is no command for a worktree on an arbitrary branch such as project/<name>; there is no counterpart of mark-planner, the launch-approval setting or return --work-id.

## Owner's words
"can we have etl change reuse govkit mechanics? the way that govkti orcehstrates workers? ... A"

## Possible approach
A command such as govkit hand --card <file> --cwd <folder> --result <file> [--model --thinking --minutes --title], outside any plan, that reuses the finish notice, the timed check, the profiles and the cost line, and leaves the caller's records to the caller. Decide also whether the kit offers a worktree for a caller-named branch. The dagster-etl side (etl-change adopting it) stays an open follow-up there: first-govkit-change-after-the-move-move-20261208.

## Not checked
How large the change to hand.mjs and launch.mjs is; whether govkit next can file a result that belongs to no plan; behaviour on a host without Paseo.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a257f9-1957-72ab-9e29-321deac7deb2
- authority: can we have etl change reuse govkit mechanics? the way that govkti orcehstrates workers? ... A
- base: aab88376a
- summary: A general hand-over a project's own tool can call: start a worker on a card the caller supplies, in a folder and on a model the caller names, tell the calling session when it ends, and return the result to a file the caller names (asked for by dagster-etl's etl-change)
- for: new capability
- seen-in: direct work
- project: dagster-etl
- status: taken
- note: taken: general-hand-over (the owner said: A [to: approve this item now and plan it; then this session scopes the SDK sequence as its own planning])
