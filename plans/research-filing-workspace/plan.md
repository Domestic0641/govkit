# Plan: research-filing-workspace

Items: research-filing-workspace
Risk: low: Localized one-line checkout lookup repair in draftsOf, preserving the matching-action guard and covered by an isolated regression test.
Openness: low: draftsOf must resolve the same change worktree that planning uses at the meaning stage; no design choice.
Reach: low: Touches only govkit/bin/lib/hand.mjs and its regression test in tests/govkit/hand-return.test.mjs.

## Parts affected
- `govkit/bin/lib/hand.mjs`: update `draftsOf` so that when a change is at the `meaning` stage (as well as `open`), it looks for the started action's drafts in the change's worktree rather than the primary checkout, while keeping the primary checkout lookup for the `intent` stage and preserving the matching-action guard (`live`). · used by: `govkit/bin/lib/hand.mjs` (`takeIn`, `markFailed`), `govkit/bin/govkit.mjs` (`hand wait`, `next`).
- `tests/govkit/hand-return.test.mjs`: add a targeted regression test covering taking in a valid research report for a change at the `meaning` stage (worktree exists, plan not yet approved), verifying it files into the change workspace's planning drafts without restarting planning, and verifying a report with no matching started action is still refused as `not-started`. · used by: `node --test tests/govkit/hand-return.test.mjs`.
- Evidence read: `govkit/bin/lib/hand.mjs` (`draftsOf`, `takeIn`), `govkit/bin/lib/target.mjs` (`draftDir`), and `tests/govkit/hand-return.test.mjs`; no other records or logs bear on this localized lookup fix.

## Actions that need a yes
- none: only edits to `govkit/bin/lib/hand.mjs` and `tests/govkit/hand-return.test.mjs` inside the change's own branch.

## Kit text proof
not applicable: no kit text changes.

## Tasks

### 1. Repair research draft lookup at the meaning stage and add regression test
Realizes: research-filing-workspace
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/target.mjs`, `tests/govkit/hand-return.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/hand.mjs`: `draftsOf` resolves the drafts checkout to the change's worktree when `stageOf(repo, t)` is `meaning` or `open` (not `intent`), and to `primaryTop(repo)` at the `intent` stage, preserving the matching-action `live` guard and updating the comment above `draftsOf`.
- 1.2 `tests/govkit/hand-return.test.mjs`: add a regression test that hands and takes in a valid research report for a change at the `meaning` stage (worktree created, plan not yet approved, planning started in the change workspace), asserting the report is filed into the change workspace's planning drafts without restarting planning, and asserting a report is still refused with `not-started` when no matching planning action is started in that workspace.
Proof: `node --test tests/govkit/hand-return.test.mjs` exits 0 with the new meaning-stage research filing regression test passing.
Where: a worker
Profile: cheap-executor: small mechanical two-file fix and regression test whose proof is a single command-run test file.
