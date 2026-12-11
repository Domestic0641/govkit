# Plan: accurate-reviewed-approval

Items: accurate-reviewed-approval
Risk: low: Reversible wording-only correction with focused regressions and unchanged gates.
Openness: low: The two states follow directly from existing valid task evidence.
Reach: middle: The approval command and its shared wording renderer are affected.

## Parts affected
- `govkit/bin/lib/action.mjs`: select the reviewed-plan form using existing valid delivery evidence for every current numbered task · used by: the reviewed-plan approval check and record.
- `govkit/bin/lib/plan.mjs`: render both states of the reviewed-plan form · used by: the approval command.
- `tests/govkit/action-corrections.test.mjs`: exercise both reviewed-plan approval states · used by: regression checks.
- Evidence read: the taken follow-up on the inaccurate approval ask and the originating plan-review findings at 6a7a07fc7.

## Actions that need a yes
- none: local code and focused tests only.

## Kit text proof
not applicable: no kit text changes

## Tasks

### 1. Describe the remaining work accurately in the reviewed-plan ask
Realizes: accurate-reviewed-approval
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/action.mjs`: The reviewed-plan form and its accompanying hold instructions use the existing delivery evidence check; the already-built state requires valid evidence for every current numbered task and at least one such task. Approval checks, fingerprints, routing, and timing policy still apply as before.
- 1.2 `govkit/bin/lib/plan.mjs`: Every part of the reviewed-plan form consistently distinguishes work already built from work still to build. When already built, no further build is planned and approval moves toward final acceptance without merging or granting a timing exception. Preserve the existing future-build wording otherwise.
- 1.3 `tests/govkit/action-corrections.test.mjs`: A focused regression exercises the actual approval ask with all current tasks delivered and verifies no conflicting future-build wording; the existing unbuilt case checks that its future-build wording remains.
Proof: `node --test --test-name-pattern='reviewed first: the ask on the reviewed plan' tests/govkit/action-corrections.test.mjs` passes both approval-form cases.
Where: a worker
Profile: strong-architect: final owner-facing approval wording needs judgment.
