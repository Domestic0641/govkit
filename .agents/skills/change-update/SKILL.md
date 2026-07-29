---
name: change-update
description: Apply one owner-approved, outcome-preserving correction to a named OpenSpec plan without editing implementation or authorizing delivery.
---

# Update a change plan

Use this secondary planning skill when new information, owner feedback,
observed behavior, or a changed owner preference requires a material revision
to an approved plan, or when an already authorized correction makes the plan
inaccurate. Do not use it merely because different wording would be possible;
use it when the approved planning record must materially change.
It is a secondary lifecycle phase when invoked independently. Execution or
review may use its read-only qualification and exact proposal generation
automatically. A material planning decision still requires exact owner
approval. Matching wording needed to keep a plan consistent with an already
authorized correction uses that existing approval. The skill may run embedded
in execution or review under the applicable authority, or in a separate fresh
session for exactly one named change.

This skill is used in two ways:

- **Standalone:** revise one named approved plan after exact correction
  approval, or independently assess an approved plan without pre-authorizing a
  correction; never edit implementation.
- **Inside execution or review:** qualify a finding read-only or reconcile the
  plan under the parent phase's applicable authority. This does not create a
  separate phase or grant implementation permission.

## Check the target

Invocation, an exceptional execution discovery, or a review finding allows
read-only checks before formal standalone update entry or embedded
reconciliation:

1. Read root `AGENTS.md` and `.openspec-kit/GOVERNANCE.md`. Use the
   [change-boundary](../../../.openspec-kit/standards/change-boundaries.md)
   standard to classify the correction and the [operations
   standard](../../../.openspec-kit/standards/operations-and-handoffs.md) to
   check its changed files and evidence dependencies.
2. Determine whether use is standalone or embedded in an unfinished execution
   or review phase. Embedded use retains the governing phase. Classify whether
   its existing permission already covers plan updates needed to describe the
   same approved result accurately or whether an important new planning
   decision needs exact correction approval.
3. Name exactly one change and run `openspec status --change <name> --json`.
   Confirm that an approved plan and every required schema artifact exist.
4. Reconstruct durable context from its roadmap trace
   and linked support material when applicable; proposal, specs, design, tasks,
   accepted specs, visible `research.md`, findings, and evidence records;
   relevant implementation diff and Git checkpoints; project guidance; and
   the governing exceptional execution discovery or review finding when
   embedded.
5. Apply the change-boundary standard. Confirm that the proposed revision
   preserves the ultimate outcome and roadmap fit and remains one coherent
   execution. Distinguish required consistency wording from an important new
   planning decision. Redirect an implementation detail, changed roadmap
   strategy, independent outcome, or missing schema artifact before entry.
6. Apply the operations standard's starting-state and overlap checks, then name
   the exact allowed planning and support-record paths.
7. Emit the shared state block from `GOVERNANCE.md` with the checked values.
   Standalone use reports `Phase: update`. Embedded use retains the parent
   `execution` or `review` phase, notes subordinate `change-update` activity,
   the applicable existing or exact correction authority, and no
   implementation scope for the subordinate workflow.

Questions, research, and read-only analysis inherit only the unfinished current
session phase they directly concern. This skill does not create hidden state
or fresh delivery permission.

## Produce a read-only correction proposal

Execution or review may use the target checks above to classify a finding and
produce one exact proposal without a separate Update command. Keep approved
planning and implementation unchanged. Consolidate the finding, why planning
must or need not change, affected artifacts, implementation consequence,
validation, acceptance impact, risks, and recommended disposition.

Choose exactly one disposition:

- **Plan only:** reconcile and validate the listed planning and support paths,
  then stop.
- **Implementation only:** leave the adequate plan unchanged and route the
  bounded defect to execution.
- **Plan and execute:** reconcile planning, then continue the retained or
  explicitly amended execution scope.
- **Plan and remediate:** reconcile planning, perform the bounded remediation,
  validate it, and return for fresh independent review.

If uncertainty, an architecture choice, destructive or external effects, or
unbounded consequences prevent an exact combined proposal, recommend plan-only
or request that material decision. Proposal generation is read-only and does
not enter a subordinate Update workflow or grant mutation authority.

## Independently assess or re-check the plan

Apply the shared [independent planning-review
method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-plan)
when the owner explicitly requests assessment of an approved plan or when a
later material correction changes an independently reviewed surface.

For standalone assessment-only use, review is read-only with respect to the
plan and implementation; the only permitted write is the `plan-review.md`
support record. The invocation authorizes no correction to proposal,
specifications, design, tasks, implementation, or delivered documentation.
Construct the complete bounded packet at the approved checkpoint, obtain one
context-isolated read-only review, record findings, evidence, verdict, and
limitations in `plan-review.md`, and propose one consolidated exact correction
set when needed. Stop for the applicable owner decision before editing any
planning artifact.

For every later correction, compare the exact changed decision and surfaces
with the reviewed checkpoint and packet. Preserve a nonmaterial baseline.
Mark materially changed objective, scope, requirement, architecture,
ownership, interface, state or data flow, dependency or package, security,
migration, compatibility, sequence, distribution, rollback, proof,
acceptance, or risk surfaces stale. Before execution or remediation resumes,
obtain a newly isolated focused review of those surfaces, or full fresh review
for a fundamental reframe or interacting invalidations.

Embedded use retains the parent execution or review phase and its authority.
Planning review before remediation is distinct from later post-execution
`change-review`; neither substitutes for the other. If required isolation is
unavailable, checkpoint the coherent review-pending plan and
`plan-review.md`, then return the shared standard's exact copyable fresh-task
prompt. Never label same-context self-review independent.

## Use upstream update mechanics

Use the status result to discover existing concrete artifact paths. Request
`openspec instructions
<artifact-id> --change <name> --json` only when a substantial rewrite needs
that artifact's current rules or template; `update` is not an artifact id.
Follow upstream reconciliation instructions rather than inventing artifact
mechanics.

## Record, approve, and reconcile

Before changing the approved plan, the governing phase preserves the material
finding, why revision is required, and one consolidated exact revision set
covering the affected planning artifacts, documentation, validation,
acceptance, and evidence. Use the operations standard for visible support
records. Leave the approved plan unchanged until either the existing approval
is shown to cover required consistency wording or approval of the exact new
planning decision is explicit.

The exact set also declares one approval disposition:

- **Plan only:** reconcile and validate the listed planning and support
  records, then stop before implementation.
- **Plan and execute:** reconcile and validate the planning records, then
  return to the retained execution scope or enter the explicitly listed
  bounded remediation transition and continue through only its approved
  implementation, documentation, validation, and evidence.

For unfinished execution, state whether its existing permission already covers
the implementation delta or whether the combined approval amends that exact
scope.
For review remediation, identify the bounded transition and the independent
re-review that follows; review does not directly edit implementation and
remediation is not its own re-review.

Recommend plan-and-execute when the implementation consequence, affected
surfaces, proof, and material risks are known and bounded. Recommend plan-only
when ambiguity, architecture choice, material scope or risk expansion, owner
inspection, destructive or external effects, or an unbounded consequence makes
execution approval premature. State the recommendation and reason before
requesting approval.

When an authorized correction makes the plan inaccurate, record why the
result, listed files or directly related rules, effects, and risks remain
unchanged. Correct the plan without another routine approval. For an important
new planning decision, obtain explicit owner approval for the exact set and
disposition before editing. Adding, removing, or materially changing an
Evidence and Acceptance Plan claim is explicit plan reconciliation; preserve
stable IDs for unchanged claims and keep the proposal, specifications, design,
tasks, and expected `evidence.md` entries coherent.

When implement-now feedback is the correction authority, reconcile planning
only when the feedback makes the approved plan materially inaccurate. Preserve
the full `Feedback Item <number>` or `Review Finding <number>` label in every
affected planning artifact and expected evidence record. Do not ask the owner
to choose between Update and execution after they selected implement-now.

When a correction materially changes any of these documentation-plan
attributes, reconcile only the affected plan entries and their tasks,
validation, evidence, and acceptance obligations:

- the intended audience and lasting need: who will need the durable knowledge
  and what they need it for;
- the owning document or location and planned action;
- references to update and proof of the result; or
- deferral and required acceptance.

Apply the shared
[documentation
standard](../../../.openspec-kit/standards/documentation.md) and
[map](../../../.openspec-kit/standards/documentation-map.md). Preserve
unaffected documentation entries and evidence. Do not manufacture a revision
for wording or link details that keep the planned documentation result
unchanged, and do not edit delivered documentation from Update.

Approval authorizes only the applicable declared sequence. If reconciliation
reveals another important revision, failed validation that changes the
approved result, a new external effect, or work outside the set, leave it
unapplied and obtain another approval. Then use upstream Update mechanics and
resolved instructions to discover and reconcile existing artifacts coherently;
the subordinate Update workflow itself never edits implementation.

## Validate, checkpoint, and return

Re-read the affected artifacts and confirm that the approved revision preserves
the outcome, roadmap fit, coherent change boundary, dependency closure,
requirements, validation, documentation, evidence, and acceptance obligations.
Run strict OpenSpec validation and focused checks under the [testing and
evidence standard](../../../.openspec-kit/standards/testing-and-evidence.md).
Use the [documentation
standard](../../../.openspec-kit/standards/documentation.md) and
[map](../../../.openspec-kit/standards/documentation-map.md) for affected
durable knowledge.

Follow the shared explicit-path checkpoint and handoff contracts in
`.openspec-kit/standards/operations-and-handoffs.md`. Add the revised plan,
correction approval, and planning-only stop result to its required report.
New Update checkpoints use `update:` followed by a target-bearing summary.

For embedded use, return only to the governing execution or review action and
its own continuation or stop contract; do not resume implementation from this
skill.

For plan-only approval, report the revised plan and stop without entering or
resuming implementation, review, completion, archive, or another roadmap
action. For plan-and-execute approval, treat successful planning validation as
an internal checkpoint and immediately return to the retained execution scope or
the explicitly approved remediation transition; do not request another routine
owner approval. A remediation sequence returns to review for an independent
re-check.

Use the canonical governance footer. An embedded return reports the retained
governing phase. A standalone plan-and-execute completion reports the newly
authorized `execution` phase; a standalone plan-only completion remains
`update` and does not resume another phase.
