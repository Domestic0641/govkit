# Enforce the pre-approval simplicity challenge

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Enforce the pre-approval simplicity challenge
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The first Change Initiate run after completion of the Governance Kit change
that strengthened minimum-sufficiency behavior proposed protected planning
meaning broader than the evidence required. A general owner question asking
whether it was the smallest solution surface caused the same agent to narrow
the proposal before approval.

Change Initiate should reliably expose and resolve that comparison itself. An
owner should not need to know the diagnostic question that activates an
already-required planning safeguard.

## Current understanding and evidence

The observed run concerned a narrow release-tool defect. Before presenting its
first protected-meaning proposal, the agent had inspected:

- the current Change Initiate skill;
- Change Boundaries, Planning and Exploration, and Research and Decisions;
- the accepted release-readiness specification; and
- the affected release implementation and focused tests.

Those sources established that the accepted specification already described
the intended behavior. Nevertheless, the first proposal classified the fix as
a modification to accepted behavior and did not yet rule out an unnecessary
specification or documentation surface.

After the owner asked whether this was the simplest and smallest solution
surface, the agent immediately corrected the proposal: restore existing
accepted behavior, use `skip_specs: true`, make no documentation-contract
change, and limit implementation to predecessor plumbing and focused tests.
The owner then approved the narrowed result.

This is direct counterevidence to the completed roadmap Item 5 outcome. At the
inspected checkpoint, the active rules already required Change Initiate to
compare the owner objective with the proposed outcome and the outcome with the
proposed plan before requesting approval. They also required the producer to
show a credible simpler complete approach when one existed. The applicable
rules were present and loaded, but the first proposal did not demonstrate that
they had constrained the result.

[Detailed evidence](evidence.md) preserves the sanitized chronology, rule
applicability, and limitations.

## Exploration, ideas, and options

### Treat the observation as model variance only

The run used a capable model at low reasoning, which may have increased the
chance of a shallow comparison. This does not adequately address the defect.
The Governance Kit promises the behavior, and the owner supplied no new
technical fact when asking the follow-up question.

### Add another reviewer, phase, score, or fixed form

An additional mechanism could make the check more visible, but it would enlarge
the governance surface and repeat machinery that completed Item 5 expressly
excluded. Plan Review remains a useful independent backstop, but it occurs
after the owner has already been asked to approve protected meaning.

### Make the existing comparison observable and evidence-reconciled

Keep Change Boundaries as the canonical owner and retain the current approval
gate. Before requesting approval, Change Initiate would state the practical
result of both required comparisons in the ordinary protected-meaning
explanation. It would reconcile the proposed behavior, specification,
documentation, implementation, and proof surfaces with authoritative facts
already inspected. When no smaller credible route exists, it would say why;
when one exists, it would narrow the proposal before presentation.

This is the smallest credible corrective direction. It changes the execution
of an existing decision rather than adding a new simplicity mechanism.

## Recommendation and likely value

Use a bounded governed correction to make the current pre-approval simplicity
challenge observable and harder to satisfy ceremonially:

1. Preserve Change Boundaries as the one canonical owner of minimum
   sufficiency.
2. Make Change Initiate surface the result of its objective-to-outcome and
   outcome-to-plan comparisons before protected confirmation, without adding a
   fixed authorization-summary field or another approval.
3. Require the comparison to reconcile proposed specification,
   documentation, implementation, and proof effects with authoritative project
   evidence already inspected. A known contradiction must be resolved before
   approval is requested.
4. Keep the explanation proportional: a narrow correction can state briefly
   that accepted behavior is unchanged, documentation is unaffected, and only
   focused implementation and proof remain.
5. Add regression evidence based on the sanitized release case and one real-use
   observation showing that a later substantive proposal is narrowed, or
   justified as already minimum, without an owner prompting the comparison.
6. Preserve Plan Review's independent challenge as a backstop rather than
   moving the producer's responsibility into review.

The likely value is fewer avoidable specification deltas, documentation edits,
tests, and owner corrections, with no new lifecycle or governance subsystem.

## Related proposals and roadmap fit

No active improvement packet or open draft pull request duplicates this
proposal.

The completed
[`simplify-proposed-solutions-and-preserve-parent-objective`](../../../openspec/changes/archive/2026-09-08-simplify-proposed-solutions-and-preserve-parent-objective/proposal.md)
change and its source improvement are directly related historical evidence.
This packet does not compete with them; it records a concrete failure of their
accepted pre-approval behavior.

The active
[`deterministic-governance-action-packets`](../../../roadmaps/deterministic-governance-action-packets/roadmap.md)
roadmap is a credible fit because completed Item 5 owns that behavior and later
proposed items depend on it. Roadmap Develop should decide whether the
counterevidence requires one bounded corrective item and how it affects the
remaining sequence. Capture does not reopen Item 5, change roadmap status, or
authorize that work.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

- One observed run establishes a real failure but not its frequency across
  models, reasoning levels, repositories, or change types.
- The session record proves the visible inputs, inspections, proposals, and
  correction. It does not reveal or justify claims about hidden reasoning.
- The proposal does not prescribe a universal template, checklist artifact,
  score, new skill, new phase, or additional reviewer.
- It does not require every plan to modify specifications, documentation, or
  tests; those surfaces must remain absent when the outcome does not need them.
- It grants no roadmap adoption, OpenSpec change, implementation, model policy,
  publication, release, or acceptance authority.
