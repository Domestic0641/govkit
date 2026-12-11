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
