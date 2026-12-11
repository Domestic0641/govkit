# Plan: approval-comparison-defect

Items: approval-comparison-defect
Risk: middle: A wrong baseline could bypass approval or block an allowed correction.
Openness: low: The recorded approval determines the baseline.
Reach: middle: One shared planning comparison affects several routes and needs focused regression coverage.


## Executive summary
- When review changes a plan before you approve it, a later task-only correction is compared with the plan you approved, not the earlier draft.
- A correction that changes what you approved still needs another yes, even if it restores wording from the earlier draft.
- The checks for review and for wording-only changes stay as they are.

## Parts affected
- `govkit/bin/lib/action.mjs`: correct the baseline used by planning's task-correction and approval routing.
- `tests/govkit/action-corrections.test.mjs`: cover the two outcomes after review corrects a plan before approval.
- Evidence read: the taken-up task-correction follow-up and the originating change's plan history from first write through correction and approval; repository research traced the affected callers and existing checks.

## Actions that need a yes
- none: local code and focused tests only, with no Windows or special actions.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Planning | Approval comparison | Use the plan committed with the latest approval, unless a later valid wording-only write supplies the existing wording baseline. Keep the existing review gate. |
| Planning | Route selection | A task-only correction resumes execution without another yes or plan review; reverting the approved Meaning to the original draft requires a new yes. |

## Kit text proof
not applicable: no kit text changes.

## Simpler alternatives considered
- Removing the comparison would unblock the correction but could let changes to approved Meaning through.
- Comparing only to the approval commit would discard the existing treatment of later wording-only writes.

## Decisions
### Use the recorded approval
- **Choice:** Use the existing approval-commit lookup for the planning comparison; preserve a later recorded wording-only baseline and the independent requirement for a plan review since the last write.
- **Why:** The first plan-written commit can precede a review correction and therefore record text the owner did not approve.
- **Rejected:** Change review ordering or relax approval checks; neither is needed.

## Risks and assumptions
- Assumes: the approval commit contains the corrected plan (checked: originating plan history and approval lookup).
- Risk: an unapproved rollback to the first draft could pass as task-only → test that rollback separately from the task-only success case.
- Risk: a later wording-only write could be mistaken for a substantive revision → retain existing wording-only checks and run their focused coverage.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|

## Not included
- No approval or review rule changes, edits to the originating completed-session planning change, or changes to the independently computed review reporting and review packets.

## Research relied on
- #141: traced the mismatch, dependent planning routes, and the focused regression fixtures.

## Tasks

### Tests
- Task-only correction after review changed Meaning before approval · the old baseline wrongly blocks execution · use the existing review-first temporary repo fixture because the route depends on commit history · task 1.
- Reverting approved Meaning to the initial draft · the old baseline can misclassify the rollback as task-only · copy the same approved starting state through `built`, with a separate named assertion case · task 2.
- Task-only correction after a reviewed wording-only write followed by an equivalent unmarked write · an approval-only or latest-trailer-only implementation could lose the wording baseline · extend the existing bounded wording case rather than adding another repository setup · task 3.
- Apply `tests/TESTING.md` (Growing): the two new medium tests share the approved review-first state through `built` in `tests/govkit/fixtures.mjs`. The file limit is 60 seconds in the everyday run. Use named selectors and no new waits, services, or lanes.

### Documentation
- none: this restores documented behaviour without changing policy or user instructions.

### 1. Test task-only correction after revised approval
Realizes: approval-comparison-defect
Read: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 1.1 `tests/govkit/action-corrections.test.mjs`: add a named case using the review-first fixture to amend Meaning during review and approve the amended plan. Cache that approved starting state through `built` for both cases, then settle an execution finding by changing tasks alone. Assert the plan-written check directs the planner to corrected, and corrected check and route resume execution without adding an approval or plan review. Keep the shared setup usable by the rollback case. Record the targeted failure on old code before the fix.
Proof: `node --test --test-name-pattern='approved revision allows task-only correction' tests/govkit/action-corrections.test.mjs` passes once the fix is in place; before it, fails at the baseline-dependent route assertion.
Where: a worker

### 2. Test refusal to restore the unapproved draft
Realizes: approval-comparison-defect
Read: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 2.1 `tests/govkit/action-corrections.test.mjs`: add a separate named case using the revised approval setup, restoring the original Meaning after approval. Assert corrected refuses with meaning-changed and plan written still requires the owner and identifies the actual approval commit, not the initial draft. Record the targeted failure on old code before the fix.
Proof: `node --test --test-name-pattern='approved revision rejects rollback to initial Meaning' tests/govkit/action-corrections.test.mjs` passes once the fix is in place; before it, fails at the baseline-dependent route assertion.
Where: a worker

### 3. Pin wording-only compatibility
Realizes: approval-comparison-defect
Read: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 3.1 `tests/govkit/action-corrections.test.mjs`: extend the existing wording-only case after its marked write, equivalent unmarked write, and passing review. Correct tasks and assert the route resumes execution without adding an approval or plan review.
Proof: `node --test --test-name-pattern='plan written with --unchanged records the reason' tests/govkit/action-corrections.test.mjs` passes, including the post-review correction.
Where: a worker

### 4. Fix the planning comparison
Realizes: approval-comparison-defect
Read: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: compare the worktree's existing approved-Meaning projection with the snapshot for the latest recorded approval, retaining a later recorded wording-only snapshot even if it was followed by an equivalent unmarked write. Without an approval or readable baseline, do not report unchanged. Leave review gating, protected wording checks, and approval fingerprints intact.
Proof: `node --test --test-name-pattern='approved revision allows task-only correction|plan written with --unchanged records the reason' tests/govkit/action-corrections.test.mjs` passes the task-only and wording-only cases.
Where: a worker

### 5. Correct the owner-stop reference
Realizes: approval-comparison-defect
Read: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/action.mjs`: when plan written refuses a real Meaning change without owner approval, identify the commit that added the last approval, not the earlier draft; do not claim a commit was approved when no approval exists.
Proof: `node --test --test-name-pattern='approved revision rejects rollback to initial Meaning' tests/govkit/action-corrections.test.mjs` passes after the routing and reference fixes.
Where: a worker
