# Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again

## Why it matters
The owner's yes to the Meaning is kept only in the uncommitted start record until the plan written route commits it. Any restart of planning between `govkit open` and that route loses it, and the owner is asked again for text they already approved. This breaks "the owner is stopped only to approve what is wanted, to approve the plan and to accept the change" and rule 2 (a decision counts once committed). The owner rated it serious.

## What was seen
Plan profiles: `govkit open profiles --approved "approve. …"` at 2026-12-07 19:12 made the worktree. A new planning session then ran `govkit start planning profiles`; the rewritten `.govkit/worktrees/profiles/.govkit/drafts/plan-profiles/.start.json` holds `approved`, `yesFor`, `yesWhole` and `check` as absent. The restart builds the record afresh (`govkit/bin/lib/action.mjs`, the `record` built near line 408 and written by `updateStart(dir, () => record)` near line 457) and keeps firstLook, usage0, hands, receipts and independent, but not the yes. `route` then finds no `started.approved` (action.mjs near line 768) and asks for `--owner`; the agent re-ran the check and put the whole plan to the owner again.

## Owner's words
"yes to both. this is a series defect."

## Possible approach
Commit the owner's yes when `govkit open` runs (a plan-ledger approval entry on the change branch), so nothing approved lives only in the start record; or at least carry `approved`, `yesFor`, `yesWhole` and `check` across a restart of the same action, as firstLook is. Add a test: open, restart planning, route plan written without --owner succeeds. Also look for other fields a restart drops (deliverCheck is kept only when recomputed).

## Not checked
Whether other actions' restarts lose owner decisions the same way; whether `--fresh` should drop the yes.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
- authority: yes to both. this is a series defect.
- base: ee6aa1001
- summary: Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again
- for: owner-approvals
- seen-in: profiles
- project: none
- status: taken
- note: taken: simple-revision-no-extra-stop (the owner said: Yes)
