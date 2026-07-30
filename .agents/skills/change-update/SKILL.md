---
name: change-update
description: Assess feedback about one complete OpenSpec plan or apply one authorized plan correction without editing implementation or authorizing delivery.
---

# Update a complete change plan

Use this skill for every assessment or authorized edit of an existing complete
OpenSpec plan, before or after execution begins and regardless of session
continuity. Use `change-initiate` when required planning artifacts are missing
or incomplete.

The installed `openspec-update-change` skill owns schema status, discovery of
existing planning artifacts, artifact instructions and dependencies, and
coherent revision mechanics. This wrapper adds lifecycle qualification,
feedback interpretation, authority, project standards, records, validation,
checkpoint, and return behavior. It never edits implementation or authorizes
delivery.

## Check the target and lifecycle

Before entering or embedding Update:

- Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and the
  [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
  [feedback and corrections](../../../.openspec-kit/standards/feedback-and-corrections.md),
  and
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
  standards.
- Name one change. Run `openspec status --change <name> --json` and inspect
  its complete plan, roadmap trace when present, support records, relevant
  implementation and evidence, and checkpoints.
- Confirm that every required planning artifact exists. Return an incomplete
  plan to `change-initiate` and its selected upstream creation workflow.
- Determine whether Update is standalone or embedded in planning, execution,
  or review. Embedded Update retains the parent phase and permission. It
  grants no new implementation scope.
- Determine whether execution has begun. Before execution, use
  `plan-review.md`; afterward, use `findings.md` and `evidence.md`.
- Confirm that the correction remains within the selected change and approved
  strategy. Route changed roadmap strategy to `roadmap-develop` and an
  independent outcome to a separate change.
- Resolve exact planning and support-record paths and apply the operations
  overlap check.
- Emit the governance state declaration. Standalone work reports
  `Phase: update`; embedded work reports the parent phase and identifies
  subordinate Update activity.

Read-only qualification may form an exact recommendation without entering
Update. Mutation begins only under existing correction authority or explicit
approval of the exact planning result.

## Assess the input once

Apply the shared
[feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md):

- interpret feedback, clear direction, or ambiguous material input;
- classify correction within existing intent or substantive change of intent;
- separately assess consequence and authority;
- resolve factual and rule-determined items without unnecessary owner
  questions; and
- present the defined governing recommendation when human judgment is
  required.

Independent-review output is feedback. Reuse its findings, evidence,
suggested remedies, verdict, and checkpoint. Verify only the material claims
needed to decide the response; do not repeat its open-ended challenge.

Record `accept`, `reject`, `defer`, or `pending owner decision` separately
from reviewer advice. Recommend no change or one exact correction containing
the affected planning, implementation, documentation, validation, evidence,
acceptance, and risk surfaces.

For a clear authorized correction, proceed without asking whether the owner
wanted assessment. For feedback without correction authority, preserve the
plan and return the recommendation. For ambiguous material input or a new
important consequence, stop for the required owner decision.

## Permit only one human-feedback review round

Update may run one independent-review round only when:

- human feedback initiated this Update;
- independent challenge is warranted under the shared method; and
- the supplied input does not already contain independent-review output.

Apply the shared
[independent-review method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result)
for that one round. Afterward, disposition and reconcile without another
reviewer.

Findings from direct `plan-review` or post-execution `change-review` never
trigger an Update reviewer. Consequential corrections receive governing
assessment, coherent revision, strict validation, and truthful recording, not
focused, full, or correction-verification repeat review.

## Record the response

Before execution, write material human feedback and supplied review output,
governing dispositions, recommendations, owner decisions, revisions,
validation, status, and limitations in `plan-review.md`.

Once execution begins, preserve every material `Feedback Item <number>` or
`Review Finding <number>` and its route in `findings.md`; record actual
revision and validation proof in `evidence.md`.

The governing workflow writes records. An independent reviewer remains
read-only.

## Revise through upstream OpenSpec Update

For an authorized planning correction, explicitly invoke or follow the
installed `openspec-update-change` skill:

- let upstream inspect status and schema;
- use its reported existing planning-artifact paths;
- load the artifact instructions and dependencies it requires;
- revise every affected existing artifact coherently; and
- preserve its warning that implemented work may need Apply again.

Do not recreate artifact discovery, generation order, templates, dependency
logic, or reconciliation mechanics in this wrapper. Update existing artifacts
only; never create missing schema artifacts or edit implementation.

The wrapper remains responsible for:

- lifecycle and parent-phase identity;
- authority and exact approved result;
- applicable architecture, documentation, evidence, and project standards;
- lifecycle-specific records;
- strict validation and exact-path checkpoint; and
- the permitted return route.

If upstream reconciliation exposes another consequential planning decision
outside current authority, leave it unapplied and request the decision. Adding,
removing, or materially changing an Evidence and Acceptance Plan claim requires
explicit reconciliation while preserving stable IDs for unchanged claims.

## Validate, checkpoint, and return

Re-read the affected plan and confirm coherent outcome, roadmap fit,
requirements, dependencies, documentation, validation, evidence, acceptance,
and implementation consequences. Run strict OpenSpec validation and focused
checks under the
[testing and evidence standard](../../../.openspec-kit/standards/testing-and-evidence.md).

Use the operations standard for the explicit-path checkpoint. New standalone
or internal Update checkpoints use `update:` followed by a target-bearing
summary.

Return according to lifecycle:

- **Complete pre-execution plan:** return to plan approval or
  execution-readiness; do not start execution.
- **Planning parent:** return to its quality and approval boundary.
- **Execution parent:** return to execution only when retained or new
  authority covers the corrected plan and remaining delivery.
- **Review parent:** return the corrected plan to review; review itself never
  edits implementation.
- **Plan-only approval:** stop after the validated Update checkpoint.

Report the revision, authority, records, validation, checkpoint, limitations,
and next permitted action. Use the canonical footer. Never perform
implementation, delivery approval, independent post-execution review,
acceptance, completion, archive, roadmap mutation, push, or publication.
