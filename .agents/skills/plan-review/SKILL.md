---
name: plan-review
description: Directly request independent review of one existing OpenSpec change plan without first choosing its owning planning workflow.
---

# Review an existing change plan

Use this supporting skill when the owner wants independent review of one named
existing OpenSpec change plan. It provides one direct entry point and then
composes the workflow that already owns the plan. It does not create a
lifecycle phase or own review findings, dispositions, planning edits,
implementation, approval, acceptance, completion, archive, push, or
publication.

The shared
[planning-and-exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-plan)
owns the review method. This skill owns only read-only target qualification
and state-aware routing.

## Check the named change

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and the shared
   independent-review method linked above.
2. Name exactly one change. Run `openspec status --change <name> --json` and
   `openspec instructions apply --change <name> --json`. Read every reported
   planning artifact plus that change's visible `plan-review.md`,
   `findings.md`, `evidence.md`, approval records, and action-owned planning
   checkpoints.
3. Determine whether the conversation already has an unfinished planning,
   execution, or review phase for that change. Repository state is evidence;
   it never resumes a phase by itself.
4. Confirm that every Apply-required planning artifact is complete and
   coherent enough to review. An incomplete plan returns to
   `change-initiate` when no later phase is current. If incompleteness is found
   during current execution or review, retain that parent phase and report the
   planning blocker without switching phases. A missing or ambiguous target
   returns without entering a phase.
5. Apply the operations standard's read and overlap checks for the selected
   owning workflow. `plan-review` itself has no write set.

## Compose the workflow that owns the plan

Choose one route and continue through it in the same task when the target is
unambiguous:

- **Unfinished initial planning:** Apply
  [change-initiate](../change-initiate/SKILL.md). Retain or enter its planning
  phase, review the current complete checkpoint, and return to its ordinary
  execution-approval boundary.
- **No current phase; plan-only approval or execution evidence exists:** Apply
  assessment-only [change-update](../change-update/SKILL.md). It may write
  `plan-review.md`, but it leaves proposal, design, specifications, tasks,
  implementation, and roadmap unchanged until the owner authorizes an exact
  correction.
- **Current execution or post-execution review:** Retain that conversation's
  parent phase and compose assessment-only `change-update` read-only. The
  parent keeps its authority and stop boundary.

When no current phase exists, use durable approval and checkpoint evidence to
choose pending-plan initiation or standalone assessment-only Update. Do not
infer an unfinished phase from repository status. If those records conflict
or do not establish the route, report the exact ambiguity instead of guessing.

After selecting the route, use that owning skill's target check and governance
state declaration. Do not declare a `plan-review` phase.

## Apply one shared review method

The selected owning workflow applies the shared independent-review method
directly. An explicit `plan-review` invocation is sufficient reason to run
review even when autonomous classification is `not needed`; record that as
`not needed — owner-requested review` unless a required condition
independently applies. The request changes only whether review runs; it does
not expand review, write, correction, approval, or delivery authority.

Do not copy the shared classification, packet, reviewer-selection, finding,
owner-decision, re-review, or durable-record procedure into this skill. Do not
have `change-initiate`, `change-update`, or `roadmap-develop` invoke this skill
at their ordinary review boundaries; they consume the shared standard
directly.

If automatic context isolation is unavailable, follow the shared manual input
and output packet procedure. Same-context self-review never becomes
independent merely because the owner invoked this entry point.

## Return through the owning workflow

The owning workflow records the review result, evaluates findings, requests
only consequential owner decisions, performs only authorized edits, validates,
checkpoints, and returns control under its own handoff contract.

If a correction is recommended but not authorized, return the findings and
one exact correction proposal without editing planning or implementation. A
direct review request does not grant delivery permission.

Use the canonical governance footer. Report the selected owning phase, not
`plan-review`. When target qualification cannot enter an owning phase, report
`Phase: None` and the exact route or blocker.
