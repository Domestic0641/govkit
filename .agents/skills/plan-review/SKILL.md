---
name: plan-review
description: Directly request independent review of one complete Apply-ready OpenSpec change plan before execution without first choosing its owning planning workflow.
---

# Review one complete change plan

Use this supporting skill when the owner directly requests independent review
of one named, complete, Apply-ready OpenSpec plan before execution. It creates
no lifecycle phase and owns no planning edit, implementation, disposition,
approval, acceptance, completion, archive, push, or publication.

There is no matching upstream OpenSpec lifecycle workflow. The shared
[planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result)
owns the review method. This skill adds only direct target qualification,
review orchestration, and the advisory pre-execution record.

## Check the named change

- Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the shared review
  method, the
  [feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md),
  and the
  [operations standard](../../../.openspec-kit/standards/operations-and-handoffs.md).
- Run `openspec status --change <name> --json` and
  `openspec instructions apply --change <name> --json`. Read every reported
  planning artifact and visible `plan-review.md`, `findings.md`,
  `evidence.md`, approval record, and planning checkpoint.
- Confirm that every Apply-required artifact is complete and coherent and that
  execution has not begun.
- Return an incomplete plan to `change-initiate`, active execution to
  `change-execute`, and completed execution to `change-review`. Create no
  competing state.
- Apply the operations read and overlap checks. Before writing
  `plan-review.md`, emit the governance declaration with `Phase: None`,
  trigger `owner-requested`, exact record path, and frozen checkpoint.

## Run the requested review

An eligible direct request always runs one independent review. Record trigger
`owner-requested`; do not assign or modify the autonomous `required`,
`recommended`, or `not needed` classification.

Apply the shared review method in order:

- select the isolated reviewer;
- build one packet containing the complete plan, challenge, evidence, and
  output contract;
- run automatic review or manual independent review in a fresh task;
- verify the returned checkpoint and supplied material; and
- receive advisory findings and a verdict.

The reviewer remains read-only. A possible `Human judgment` label and every
suggested remedy are advice for the governing workflow.

## Preserve the advisory record

The governing Plan Review workflow may write only `plan-review.md`. Record the
trigger, checkpoint, packet and sources, reviewer configuration and
limitations, findings, evidence or confidence, suggested remedies, verdict,
and status. Preserve existing human feedback, dispositions, owner decisions,
revisions, and validation history in that same record.

A pending manual packet may be recorded before reviewer output arrives. The
reviewer never writes repository files.

Do not copy the shared classifier, packet, reviewer, finding, feedback,
record, or correction method into this skill. `change-initiate` and
`roadmap-develop` consume the shared method internally instead of invoking
this direct entry point.

## Return or route the findings once

- `Ready` with no actionable finding returns directly.
- Optional advice returns directly unless the owner asks to pursue it; record
  `not pursued` without treating that as a governing disposition.
- `Blocking`, `Should fix`, possible `Human judgment`, and owner-selected
  Optional findings go to `change-update` as feedback.

Change Update verifies and dispositions actionable feedback, forms the
governing recommendation, and applies only separately authorized correction.
Because Plan Review already supplied independent-review output, Update never
launches another reviewer.

Review grants no plan approval or execution authority. Automatic and manual
review use the same packet and output contract; same-context self-review is not
independent.

If `plan-review.md` changed, validate the record and create an explicit-path
checkpoint using `plan-review:` followed by a target-bearing summary.

Use the canonical footer. A direct result reports `Phase: None`; a later
standalone Update reports `Phase: update` under its own checked state.
