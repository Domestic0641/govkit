# Plan ledger: approval-comparison-defect

---

entry: 1
kind: plan-review
record: plan-ledger
plan: approval-comparison-defect
action: plan-review
route: findings
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: none needed
base: 2b0ea5143
summary: The routing fix matches the item; tighten the wording-only proof, refusal guidance and test plan before approval.
reviewer: independent · openai-codex/gpt-6.2-sol
level: review
meaning-unchanged: yes

## Read
At 2b0ea5143: the owner-approvals purpose and requirements, approved item, baseline research (141), and the unapproved Meaning and Tasks. Cross-checked the relevant review, authority and planning requirements, route and packet code, projection, fixture and testing guide, plus the taken follow-up and the originating branch history.

## Do the tasks carry the whole meaning and nothing more?
The three tasks map to the task-only success path, rollback refusal, and baseline change. Both edited files are listed under Parts affected and exist. The fixture has the review-first write, finding and corrected Meaning, check and approval pieces; the assertions can observe route outcomes and ledger entries rather than private helpers. The named tests are bounded and the worker placement is appropriate. The implementation task does not cover the stale approval reference in the rollback refusal; see findings. No tests run.

## Are the Tests and Documentation sections sound?
The two regression cases protect distinct behaviours at the route boundary. Real Git is justified because these cases depend on which commit contains the approval. Each regression specifies a named old-code failure and a post-fix proof; the temporary fixture can clean up in finally. The Tests section incorrectly says there is no filled project guide, and the existing wording case does not take a task-only correction after the wording review; see findings. Documentation: none is appropriate; the required approval and review behaviour and the way to invoke it have not changed.

## Are the stated risks true, and what was left out?
The originating plan changed between its first write (301b8d389) and approval (df80abc7c); the approved plan is byte-identical to the corrected plan (b7e8b78d5), and execution returned findings (4c0601d07). The reported refusal is in the taken follow-up, not independently reproduced. The rollback risk follows from comparing the same projection against the stale first write. The wording risk is real: a later wording write can legitimately change that projection without recording a new approval, and a later equivalent free write need not carry its trailer. The other missing risk is misleading owner-stop guidance: the rollback can be correctly refused while the refusal cites the very draft being rolled back to as the approved version. Cross-checked the independent review guard, approval fingerprints, protected wording checks, review ledger and handed review packet. The ledger field is defined in the template relative to the latest write; the packet's separately reconstructed approval comparison is excluded and is a follow-up, not a required routing edit.

## Can the tasks deliver the meaning and serve the purposes?
With the findings settled, yes. The latest approval snapshot restores the item’s task-only correction path and keeps the owner's actual decision binding on substantive changes. This serves the owner-approvals purpose and avoids an unnecessary ask. The requirements on checked approval text, approval for changed Meaning and limited correction routes stay true: the plan does not change approval checks, plan-review gating, or which sections can change under the wording exception. No requirement edit or change to the originating plan is needed.

## Is the plan's level right?
Risk middle: the local change is reversible, but a mistaken baseline can silently skip the owner's approval or block a valid correction; no outside or live effects are needed. Openness low: the recorded approval settles the substantive baseline, and existing wording and review behaviour constrain the exception rather than presenting an owner design choice. Reach middle: one shared comparison feeds the planning hint, correction routes and owner-stop decision, but does not replace review or approval machinery. Agree with the review-first, beyond-simple route: settle the findings before putting the reviewed plan to the owner, and build nothing before their yes.

## What could be improved
- Use the recorded approval in bounded review packets · why: a review-first plan corrected before approval can show the initial draft as the approved comparison, including in a later wording diff · seen: govkit/bin/lib/hand.mjs:218–236,303–309 and the originating approval history · for: review

## Findings
- [corrected] The wording-only preservation proof ends at review and never checks that a later task-only correction uses the wording snapshot; it could miss an implementation that uses the approval snapshot after an equivalent unmarked write or only accepts the wording baseline before review. Extend the existing bounded case to correct tasks after review and prove the route remains ownerless without a new review. · evidence: plan Tasks, Fix the planning comparison (3); tests/govkit/action-corrections.test.mjs:25–56 · touches: tasks · why: Extend the wording-only case through ownerless task correction after review and an equivalent unmarked write.
- [corrected] The rollback proof checks only the refusal category, leaving the old draft cited as the approved version in the owner-stop refusal. Make the refusal cite the actual approved version (or omit the misleading commit reference) and assert that in the rollback proof. · evidence: govkit/bin/lib/action.mjs:1078–1081; plan Tasks, Test refusal to restore the unapproved draft (2) and Fix the planning comparison (3) · touches: tasks · why: Give the owner-stop reference its own task and assert the actual approval commit in the rollback case.
- [corrected] The Tests section says no filled project guide exists even though tests/TESTING.md binds this repository. Apply the Growing fixture rule: copy the shared expensive starting state through built, or explain which documented exception requires a fresh build. · evidence: plan Tests; tests/TESTING.md, Growing; tests/govkit/fixtures.mjs, built starting states · touches: tasks · why: Use the Growing guide and share the revised approved state through built.

---

entry: 2
kind: approval
record: plan-ledger
plan: approval-comparison-defect
action: planning
route: plan approved
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: Both
base: 6e42a41e1
summary: When review changes a plan before you approve it, a later task-only correction is compared with the plan you approved, not the earlier draft.
approved: meaning
checked: 2026-12-11T13:05:50.648Z
recorded: 2026-12-11T13:10:47.323Z

## Approved
The plan plans/approval-comparison-defect/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint 2c0c27a0bd91; the plan at 6e42a41e1).
## Shown to the owner
### How it will be built

- When review changes a plan before you approve it, a later task-only correction is compared with the plan you approved, not the earlier draft.
- A correction that changes what you approved still needs another yes, even if it restores wording from the earlier draft.
- The checks for review and for wording-only changes stay as they are.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Planning | Approval comparison | Use the plan committed with the latest approval, unless a later valid wording-only write supplies the existing wording baseline. Keep the existing review gate. |
| Planning | Route selection | A task-only correction resumes execution without another yes or plan review; reverting the approved Meaning to the original draft requires a new yes. |

### Simpler alternatives considered

- Removing the comparison would unblock the correction but could let changes to approved Meaning through.
- Comparing only to the approval commit would discard the existing treatment of later wording-only writes.

### Risks and assumptions

- Assumes: the approval commit contains the corrected plan (checked: originating plan history and approval lookup).
- Risk: an unapproved rollback to the first draft could pass as task-only → test that rollback separately from the task-only success case.
- Risk: a later wording-only write could be mistaken for a substantive revision → retain existing wording-only checks and run their focused coverage.

### The ratings

- Risk: middle: A wrong baseline could bypass approval or block an allowed correction.
- Openness: low: The recorded approval determines the baseline.
- Reach: middle: One shared planning comparison affects several routes and needs focused regression coverage.

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 3 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: The wording-only preservation proof ends at review and never checks that a later task-only correction uses the wording snapshot; it could miss an implementation that uses the approval snapshot after an equivalent unmarked write or only accepts the wording baseline before review. Extend the existing bounded case to correct tasks after review and prove the route remains ownerless without a new review.
   Corrected: Extend the wording-only case through ownerless task correction after review and an equivalent unmarked write.
2. Found: The rollback proof checks only the refusal category, leaving the old draft cited as the approved version in the owner-stop refusal. Make the refusal cite the actual approved version (or omit the misleading commit reference) and assert that in the rollback proof.
   Corrected: Give the owner-stop reference its own task and assert the actual approval commit in the rollback case.
3. Found: The Tests section says no filled project guide exists even though tests/TESTING.md binds this repository. Apply the Growing fixture rule: copy the shared expensive starting state through built, or explain which documented exception requires a fresh build.
   Corrected: Use the Growing guide and share the revised approved state through built.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- have-plan-written-check-refuse-to-call-t-20261209 · Have `plan written --check` refuse to call the item's yes enough for a plan whose parts name a file the item does not (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 3
kind: evidence
record: plan-ledger
plan: approval-comparison-defect
action: execute
route: delivered
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: none needed
base: 6af2fef7a
summary: Added the approved-revision task correction regression and reusable starting state.
task: 1
outcome: partly done
worker: tasks-20261211131055 · openai-codex/gpt-6.1-terra

## Done
Added the named regression and reusable built approved-revision state in tests/govkit/action-corrections.test.mjs. The case checks the plan-written and corrected routes, no new approval or review, and resumption of execution.

## Proof observed
The named node --test selector failed on old code at the baseline-dependent assertion: plan written --check did not refuse with use-corrected. The initial run instead encountered an incomplete approval draft; filling it exposed the intended failure. Afterward the test was adjusted to restore the draft before the corrected route; that final adjustment and the passing proof await the fix: not verified

## Differs from the task
The passing proof cannot be observed before the production fix. The shared setup is in the named test file and can be reused by the rollback case.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: approval-comparison-defect
action: execute
route: delivered
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: none needed
base: 6af2fef7a
summary: Added rollback regression test and observed its failure on old code.
task: 2
outcome: partly done
worker: tasks-20261211131220 · openai-codex/gpt-6.1-terra

## Done
Added the separate rollback case in tests/govkit/action-corrections.test.mjs, sharing the approved revision through built. It checks the corrected refusal and that plan written requires the owner and identifies the approval commit rather than the initial draft.

## Proof observed
node --test --test-name-pattern='approved revision rejects rollback to initial Meaning' tests/govkit/action-corrections.test.mjs: failed on old code at the expected baseline-dependent assertion: missing meaning-changed exception. The subsequent owner and commit assertions have not run. Passing proof awaits the implementation fix: not verified

## Differs from the task
The requested passing run cannot be observed before the fix; the planner must run the proof after the fix.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: approval-comparison-defect
action: execute
route: delivered
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: none needed
base: 6af2fef7a
summary: Pinned wording-only compatibility through a post-review task correction.
task: 3
outcome: done
worker: tasks-20261211131324 · openai-codex/gpt-6.1-terra

## Done
Extended `tests/govkit/action-corrections.test.mjs` to correct a task after the marked wording-only write, an unmarked write, and a passing review; asserts execution resumes without another approval or plan review.

## Proof observed
`node --test --test-name-pattern='plan written with --unchanged records the reason' tests/govkit/action-corrections.test.mjs`: one test passed, zero failed, 5.26 seconds · passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: approval-comparison-defect
action: execute
route: delivered
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: none needed
base: 3cbdb616c
summary: Compare corrections with the approved plan and later recorded wording-only revision
task: 4
outcome: done
worker: tasks-20261211131429 · openai-codex/gpt-6.1-terra

## Done
Changed `govkit/bin/lib/action.mjs` to compare the worktree Meaning against the latest approval snapshot or the latest subsequent recorded wording-only snapshot, refusing an unchanged result without a readable baseline. Review gating, protected wording checks and approval fingerprints remain unchanged.

## Proof observed
`node --test --test-name-pattern='approved revision allows task-only correction|plan written with --unchanged records the reason' tests/govkit/action-corrections.test.mjs`: 2 tests passed; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: approval-comparison-defect
action: execute
route: delivered
date: 2026-12-11
session: 01a26528-3a15-74ed-8301-70ba6f0567e0
authority: none needed
base: 3cbdb616c
summary: Corrected the owner-stop approval reference.
task: 5
outcome: done
worker: tasks-20261211131538 · openai-codex/gpt-6.1-terra

## Done
Changed `govkit/bin/lib/action.mjs` to identify the commit adding the latest approval in the owner-stop refusal; when no approval exists it omits the approval reference.

## Proof observed
`node --test --test-name-pattern='approved revision rejects rollback to initial Meaning' tests/govkit/action-corrections.test.mjs`: one test passed, zero failed, with the shared routing fix present; passed

## Differs from the task
No. The routing fix in the same file was made separately by another worker and was present during the proof.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
