# Proposal

## Why

Agents still spend many calls and minutes on steps a command could do. In the six changes measured on 2026-12-01 (research for idea `action-framework`, entries 21, 22, 24 and 25): finishing a change took 73 polling calls and 142 minutes, because `change.complete` runs its five steps one call at a time and its background check must be polled with `sleep`; agents ran 279 git commands by hand, largely to see what a route committed, and re-entered an action 84 times only to see task state; the start of a change needs its origin and `became` records typed by hand after `worktree create`; and drafted exact edits (about 50 KB over four changes) are retyped at execution. `osgk measure` gives cost and time but not commits by kind, tool calls by class, review rounds and open lines, or a change's size, so cost cannot be compared per unit of size (follow-ups `2026-11-30-governance-commit-volume`, `2026-11-30-review-rounds-plan-and-governance-drivers`, `2026-12-02-cost-per-unit-difficulty`). And `sequence-status` does not follow "As in version N, item M", so an item's fields written in an earlier version are lost (follow-up `2026-12-02-sequence-status-item-1-still-wrong`). This is sequence item 9, fewer mechanical steps (sequence version 10).

## What Changes

- After the owner's yes at the acceptance question, `change.complete` can run its mechanical steps with one command: in order, reporting once, and stopping at the first refusal or at a pre-archive check that failed or needs judgment. It waits inside the call for its own pre-integration check for up to about 100 seconds; if the check is still running it says so, and the same command run again continues where it stopped, so no agent polls with `sleep`. Completion becomes a single call once the check itself is short, which idea `coding-and-testing-standards` owns (follow-up `2026-12-02-completion-check-too-long`). The run-once archive, the link-divergence stops and the acceptance question stay.
- Every route's output names the commit or commits it made and the changed paths.
- A `--status` option of the change actions prints task state and the next step without the card.
- `worktree create`, at `change.propose`, also drafts the change ledger's origin entry and the idea's `became` disposition from the approved values; the agent writes only their judgment. The meaning-approval stop stays.
- A command applies a change's drafted exact edits (`drafts/framework-edits.md` before-and-after pairs) all or nothing, refusing an old text not found exactly once.
- `osgk measure` also reports commits by kind (records only, code only, mixed), tool calls by class, review rounds and open lines per review action (counted; the cause of each finding is left to the planner's reading), and the change's size (code lines changed, files, tasks, design decisions, spec deltas) with cost per unit of size.
- `sequence-status` follows "As in version N, item M" to the version that holds the item's fields.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The command contracts and rule text in `.openspec-kit/` change; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/` (the action command, the completion, route, change-place, measure and state libraries, `worktree`, a new edit-applying command) and their check cases.
- `.openspec-kit/framework.md` and the cards rendered from it.
- No effect outside this repository before completion.
