---
name: change-update
description: Assess feedback about one complete OpenSpec plan or apply one owner-approved, outcome-preserving plan correction without editing implementation or authorizing delivery.
---

# Update a change plan

Use this secondary planning skill when new information, owner feedback,
independent-review feedback, observed behavior, or a changed owner preference
requires assessment of a complete plan or a material revision to an approved
plan, or when an already authorized correction makes the plan inaccurate. Do
not use it merely because different wording would be possible; use it when
feedback needs a governing response or the approved planning record must
materially change.
It is a secondary lifecycle phase when invoked independently. Planning,
execution, or review may use its read-only qualification and exact proposal
generation automatically. A material planning decision still requires exact owner
approval. Matching wording needed to keep a plan consistent with an already
authorized correction uses that existing approval. The skill may run embedded
in planning, execution, or review under the applicable authority, or in a
separate fresh session for exactly one named change.

This skill is used in two ways:

- **Standalone:** assess feedback about one named complete plan, or revise one
  named approved plan after exact correction approval; never edit
  implementation.
- **Inside planning, execution, or review:** qualify a finding read-only or
  reconcile the plan under the parent phase's applicable authority. This does
  not create a separate phase or grant implementation permission.

## Check the target

Invocation, an exceptional execution discovery, or a review finding allows
read-only checks before formal standalone update entry or embedded
reconciliation:

1. Read root `AGENTS.md` and `.openspec-kit/GOVERNANCE.md`. Use the
   [change-boundary](../../../.openspec-kit/standards/change-boundaries.md)
   standard to classify the correction and the [operations
   standard](../../../.openspec-kit/standards/operations-and-handoffs.md) to
   check its changed files and evidence dependencies.
2. Determine whether use is standalone or embedded in an unfinished planning,
   execution, or review phase. Embedded use retains the governing phase.
   Classify whether its existing permission already covers plan updates needed
   to describe the same approved result accurately or whether an important new
   planning decision needs exact correction approval.
3. Name exactly one change and run `openspec status --change <name> --json`.
   Confirm that a complete plan and every required schema artifact exist.
   Assessment-only input from direct `plan-review` targets an eligible
   complete pre-execution plan. Feedback arising during execution or review
   stays with that parent lifecycle workflow. Plan mutation still requires
   the applicable existing authority or exact correction approval.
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
   `planning`, `execution`, or `review` phase, notes subordinate
   `change-update` activity, the applicable existing or exact correction
   authority, and no implementation scope for the subordinate workflow.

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

## Assess feedback or re-check the plan

Accept either the complete output from direct `plan-review` or direct owner
input about a complete plan. First apply governance's
[feedback-versus-direction
rule](../../../.openspec-kit/GOVERNANCE.md#distinguish-feedback-from-direction).
Assess feedback, treat clear direction as bounded correction authority after
the normal target and consequence checks, and clarify ambiguous material input
before mutation. Independent-review output is always feedback.

For feedback, apply the shared
[feedback-assessment
procedure](../../../.openspec-kit/standards/planning-and-exploration.md#assess-feedback-without-repeating-the-review).
Reuse supplied findings, evidence, suggested remedies, verdict, and checkpoint.
Verify only material claims needed for the response; do not repeat the
reviewer's open-ended premise, alternative, architecture, dependency, and
proof challenge merely to produce a second review.

Update owns packet qualification, comparison with the reviewed checkpoint,
stale-surface recording, `accept`, `reject`, `defer`, or `pending owner
decision` dispositions, and one exact governing recommendation. That
recommendation states whether no change or one smallest correction set is
warranted, the affected artifacts, implementation consequence, validation,
acceptance, risk, and re-review effect. Reviewer labels and suggested remedies
remain advice rather than Update's decision. Apply the shared
human-judgment test after focused investigation; do not ask the owner to decide
a resolvable fact, rule-determined correction, or already-authorized action.

Assessment-only use may write only `plan-review.md`; it cannot correct the plan
or implementation before the owner authorizes an exact correction. Embedded
use retains its planning, execution, or review parent phase. Standalone
assessment enters `Phase: update`. A direct `plan-review` result with no
actionable finding does not invoke this skill. Optional advice enters only
when the owner asks to have it assessed.

If the owner asks Update itself to perform a new independent assessment, apply
the shared [independent planning-review
method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-plan).
When review already arrived through `plan-review`, do not run it again.
Required pre-remediation plan review remains distinct from later
post-execution `change-review`.

## Investigate uncertain feedback proportionately

Use focused repository evidence for a clear bounded correction. When
uncertainty, credible alternatives, stakes, or weak evidence could materially
change the recommendation, inspect the applicable
[architecture](../../../.openspec-kit/standards/architecture-and-design.md),
[research and decision](../../../.openspec-kit/standards/research-and-decisions.md),
[testing and evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
[documentation](../../../.openspec-kit/standards/documentation.md), accepted
requirement, and repository surfaces. Compose the installed upstream OpenSpec
Explore workflow, when available, for read-only exploration within this same
assessment. Explore does not create another phase or grant planning or
implementation authority.

Do not create a local exploration wrapper or duplicate a general exploration
depth method here. The separate `strengthen-project-exploration` change owns
that future shared mechanism; until then, use direct upstream composition only
when the feedback warrants it.

If investigation would change roadmap strategy, the intended outcome, change
boundary, proof obligation, destructive or external effects, or create an
independent result, stop and route that decision or work to its owning
workflow. Do not disguise scope expansion as feedback assessment.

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
Clear owner direction has the same bounded effect; do not add an
assess-versus-implement question when the instruction already selects
correction.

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

For embedded use, return only to the governing planning, execution, or review
action and its own continuation or stop contract; do not resume implementation
from this skill.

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
