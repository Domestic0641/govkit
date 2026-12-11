# Plan: accurate-reviewed-approval

Items: accurate-reviewed-approval
Risk: low: Reversible wording-only correction with focused regressions and unchanged gates.
Openness: low: The two states follow directly from existing valid task evidence.
Reach: middle: The approval command and its shared wording renderer are affected.

## Parts affected
- `govkit/bin/lib/action.mjs`: select the reviewed-plan form using existing valid delivery evidence for every current numbered task · used by: the reviewed-plan approval check and record.
- `govkit/bin/lib/plan.mjs`: render both states of the reviewed-plan form · used by: the approval command.
- `tests/govkit/action-corrections.test.mjs`: exercise both reviewed-plan approval states · used by: regression checks.
- `new: tests/govkit/reviewed-approval-form.test.mjs`: isolate the focused approval-form regressions from the slow corrections suite · used by: regression checks.
- Evidence read: the taken follow-up on the inaccurate approval ask and the originating plan-review findings at 6a7a07fc7.

## Actions that need a yes
- none: local code and focused tests only.

## Kit text proof
not applicable: no kit text changes

## Tasks

### 1. Describe the remaining work accurately in the reviewed-plan ask
Realizes: accurate-reviewed-approval
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/action-corrections.test.mjs`, `new: tests/govkit/reviewed-approval-form.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/action.mjs`: The reviewed-plan form and its accompanying hold instructions use the existing delivery evidence check; the already-built state requires valid evidence for every current numbered task and at least one such task. Partly done and blocked evidence cannot establish the already-built wording; do not change shared delivery behavior. Approval checks, fingerprints, routing, and timing policy still apply as before.
- 1.2 `govkit/bin/lib/plan.mjs`: Every part of the reviewed-plan form consistently distinguishes work already built from work still to build. When already built, no further build is planned and approval moves toward final acceptance without merging or granting a timing exception. Preserve the required “Approve and begin” label and the existing future-build wording otherwise.
- 1.3 `tests/govkit/action-corrections.test.mjs`: Restore the original corrections suite; move this change’s coverage to the dedicated test file.
- 1.4 `new: tests/govkit/reviewed-approval-form.test.mjs`: Cover complete, absent, partly done and blocked evidence, and the required approval label. Record failing cases before committing the correction.
Proof: `node --test tests/govkit/reviewed-approval-form.test.mjs` passes the approval-form cases.
Where: a worker
Profile: strong-architect: final owner-facing approval wording needs judgment.
