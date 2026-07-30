---
name: plan-review
description: Directly request independent review of one complete OpenSpec change plan without first choosing its owning planning workflow.
---

# Review one complete change plan

Use this supporting skill when the owner wants independent review of one named
complete OpenSpec change plan. It provides one review-only entry point
regardless of whether that plan is pending, approved, under execution, or
under post-execution review. It does not create a lifecycle phase or own
finding dispositions, planning edits, implementation, approval, acceptance,
completion, archive, push, or publication.

The shared
[planning-and-exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-plan)
owns the review method. This skill owns only read-only target qualification
and direct review orchestration. It may preserve the advisory
`plan-review.md` record.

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
5. Apply the operations standard's read and overlap checks. Target
   qualification has no write set. Before writing `plan-review.md`, emit the
   governance state declaration with `Phase: None` unless the conversation
   already has a current planning, execution, or review phase for this change;
   retain that parent phase when present.

## Review the frozen complete plan

Freeze the exact checkpoint and apply the shared independent-review method.
An explicit invocation is sufficient reason to run review even when
autonomous classification is `not needed`; record that as `not needed —
owner-requested review` unless a required condition independently applies.

Give the isolated reviewer the bounded packet and require findings, evidence
or confidence, consequences, the smallest credible suggested remedy or
decision, and one verdict. A suggested remedy is reviewer advice, not a
disposition or an authorized correction.

## Preserve the review-only boundary

The skill may write or update only `plan-review.md`. It must not edit proposal,
design, specifications, tasks, roadmap state, approval or readiness state,
implementation, or delivery evidence. Pre-existing planning, execution,
review, or correction authority does not broaden this direct request.

Do not copy the shared classification, packet, reviewer-selection, finding,
feedback-assessment, owner-decision, re-review, or durable-record procedure
into this skill. Do not have `change-initiate` or `roadmap-develop` invoke this
owner-facing skill at their ordinary review boundaries; they consume the
shared standard directly.

If automatic context isolation is unavailable, follow the shared manual input
and output packet procedure. Same-context self-review never becomes
independent merely because the owner invoked this entry point.

## Route only actionable feedback

Record the advisory result, validate and checkpoint only that record when it
changed, then choose one response:

- `Ready` with no actionable finding returns directly. Report that review
  grants no plan approval or execution authority.
- Optional advice returns directly unless the owner asks to pursue it. Record
  response status `not pursued`; this is not a governing disposition.
- Every `Blocking`, `Should fix`, or `Human judgment` finding immediately
  composes assessment-only [change-update](../change-update/SKILL.md) with the
  complete review output. Optional advice follows the same route when the
  owner asks to act on it.

Assessment-only Update applies the shared feedback-assessment procedure. It
must reuse the review packet, verify only material claims needed for its
response, avoid repeating the open-ended critique, and return its own
dispositions and one exact governing recommendation. It may update
`plan-review.md`, but it must not edit planning, roadmap, readiness,
implementation, or delivery state until the owner authorizes an exact
correction. A current execution or review retains its parent phase identity
while Update remains assessment-only. A current planning phase does the same.
Otherwise Update performs its target check and state declaration and reports
standalone `Phase: update`.

No separate public reviewer skill is needed. Automatic subagent and
owner-mediated fresh-task review are the two transports defined by the shared
standard.

New direct-review record checkpoints use `plan-review:` followed by a
target-bearing summary. This supporting-skill prefix distinguishes the
planning review record from the post-execution `review:` lifecycle checkpoint.

Use the canonical governance footer. A direct result that does not invoke
Update reports the retained parent phase when one exists and `Phase: None`
otherwise. An invoked Update reports the retained parent phase or standalone
`Phase: update`. A missing or incomplete target returns its exact planning
route without entering a phase.
