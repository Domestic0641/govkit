# Preserve accepted findings across review returns

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Preserve accepted findings across review returns
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

An accepted Change Review finding can remain unresolved when a later correction
addresses a different task group. The later Execute handoff and Change Review
may report that group's tasks complete without saying what happened to the
earlier finding. The owner can then be asked for Human Acceptance while an
accepted correction is still open.

The desired result is that each accepted finding stays visible across bounded
Execute and Review returns until its resolution is supported, its route is
explicitly changed by qualified authority, or it remains clearly pending.

## Current understanding and evidence

In an active self-hosted advisory-workflow change, Stage 2 accepted four
behavior-preserving writing corrections, labeled CR-70-01 through CR-70-04.
A separate owner-approved access-model correction entered Change Update and
became task group 14. That group's task text explicitly kept the writing
findings separate. Execute completed its six access-model tasks, and automatic
Change Review assessed that delivery and reported Human Acceptance 1–8
pending. It did not reconcile the four accepted writing findings. Direct
inspection afterward found their requested edits still absent. The local
source is the `make-external-advisory-workflow-native-and-validation-ready`
change at review checkpoint `7b5ed22c`: `findings.md` records the Stage 2
dispositions, `tasks.md` records group 14, and `evidence.md` records the
returned delivery and review.

This case supports a handoff and review-closure gap. It does not show that
Change Update should have added behavior-preserving delivery corrections to a
narrow protected-plan correction, nor that the task counter was inaccurate.
The existing Review & Response standard already requires material findings to
retain status and resolution evidence; Change Execute already returns completed
finding labels. The observed failure is that a bounded return can focus on the
latest task group and overlook older accepted findings. One case does not establish how often this happens.

## Exploration, ideas, and options

Relying on task completion and the existing finding record is the smallest
baseline, but it did not prevent this omission. A new registry, finding-state
machine, or mandatory repository-wide scan would duplicate existing records
and add maintenance cost. Checking those findings
at the handoff and review return uses information the workflows already own.

## Recommendation and likely value

Clarify the existing Change Execute handoff and Change Review stability rules:
for a bounded delivery return, identify accepted findings from the originating
review that remain relevant to the change, including those outside the latest
task group. For each, point to its resolution evidence, record its qualified
new disposition, or retain its pending route and authority need. Before
calling the review stable or presenting Human Acceptance, verify that no
accepted correction has silently dropped from that account. Keep the account
in the existing `findings.md` and `evidence.md` records, with brief handoff
references; do not add another artifact or infer authority to implement a
pending finding.

A focused regression scenario can use two accepted findings: one corrected by
the returned task group and one still pending. The review should report both
truthfully and withhold an unqualified acceptance-ready conclusion for the
pending correction. This is proposed proof, not an observed result.

## Related proposals and roadmap fit

`prevent-bounded-plan-review-correction-false-stability` addresses a related
closure error when a corrected plan fails to reconcile affected authoritative
meaning. This packet concerns accepted delivery findings across Change Execute
and Change Review returns. A future adoption should share any general
reconciliation wording while keeping the two lifecycle duties distinct.
`prevent-repeated-contract-closure-false-passes` concerns proof after a shared
contract assumption fails; it does not track unresolved accepted writing work.

The active CLI roadmap's ready Plan Review wrapper concerns exact review input
and result transport, not this general Change Review duty. No current roadmap
adoption is proposed.

## Boundaries and limitations

This proposal changes no current finding disposition, implementation scope,
Human Acceptance result, or publication state. The evidence describes the
originating change at checkpoint `7b5ed22c`; later work may resolve the four
writing findings without erasing the earlier handoff miss. Any implementation
should check the current records and preserve the existing correction and
authority gates.
