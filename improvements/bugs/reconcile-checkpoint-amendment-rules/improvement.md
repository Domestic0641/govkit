# Reconcile checkpoint amendment and successor rules

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Reconcile checkpoint amendment and successor rules
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The shared checkpoint procedure gives incompatible instructions about when a
working checkpoint becomes immutable and how later corrections proceed. This
can cause an agent to amend a checkpoint after substantive review has relied on
it, or to stop after one successor even though another relied-upon successor
needs a qualified correction.

Owners, reviewers, and lifecycle agents need one consistent rule: amend a
working commit only before meaningful reliance and while every other safety
predicate passes; after reliance, preserve the checkpoint and place each later
coherent correction batch in a linked successor.

## Current understanding and evidence

Canonical `main` at
`99d7a8eb0a65c8ca216e3aa3f071a859024b3ed1` contains the contradiction in
`.openspec-kit/standards/operations-and-handoffs.md`:

- “Preserve relied-upon checkpoints and correct with successors” says that
  substantive review, publication, reference, acceptance, handoff, downstream
  use, or another dependency makes a checkpoint immutable. It also allows a
  later normal linked batch when a successor has itself become relied upon.
- The later checkpoint decision table says commentary or a review packet may
  still leave an unpublished, dependency-free commit provisional and
  amendable. Substantive review can therefore satisfy the newer reliance rule
  while still appearing amendable under this row.
- The table also says to stop when a consolidated successor cannot be amended
  and forbids another correction commit. That conflicts with the earlier rule
  permitting a new linked batch after that successor becomes relied upon.
- The numbered procedure and Plan Review and Change Review instructions retain
  amendment language that can reproduce the same ambiguity unless reconciled
  with the reliance rule.

The accepted `governed-work` specification already states that meaningful
reliance makes a checkpoint immutable. The intended behavior is settled; the
operational instructions need to be brought into agreement with it.

No observed repository corruption or history rewrite is claimed. The evidence
shows a rule conflict that can direct future agents differently.

## Exploration, ideas, and options

The credible choices are:

1. Add a precedence note while leaving the conflicting rows intact. This is
   the smallest text edit, but agents would still encounter incompatible
   commands in the operative procedure.
2. Reconcile the shared standard, decision table, numbered procedure, and
   affected lifecycle-skill references with the accepted reliance rule. This
   removes the conflict at its owners without changing checkpoint architecture.
3. Replace amendment with a commit per review, action, correction, or finding.
   This would avoid some amendment decisions but would materially change the
   current one-run checkpoint model and create unnecessary history.

Option 2 is the smallest complete correction.

## Recommendation and likely value

Reconcile the operative instructions around one ordering of checks:

1. Determine whether the checkpoint has crossed a meaningful reliance
   boundary. If it has, preserve its identity regardless of publication or Git
   dependency state.
2. Only before reliance, permit amendment when all existing `HEAD`, parent,
   tree, ownership, validation, publication, and dependency checks also pass.
3. After reliance, create one linked successor for the current coherent,
   qualified correction batch. If that successor later becomes relied upon,
   preserve it and use another normal linked batch when correction is
   authorized. Do not create a commit per finding.
4. Keep narration of a provisional hash distinct from substantive review that
   actually uses the checkpoint as its baseline or result.

Update the decision table, numbered checkpoint procedure, Plan Review and
Change Review instructions, accepted owner if needed, and generated or
installed copies within the distribution boundary. Add focused structural or
scenario checks for:

- an unpublished working commit before substantive reliance, which remains
  safely amendable when every other predicate passes;
- an unpublished checkpoint used by substantive review, which must be
  preserved;
- commentary that merely names a provisional hash, which does not alone create
  reliance;
- a relied-upon successor needing a later authorized correction batch, which
  receives another linked successor; and
- a coherent correction batch remaining one commit rather than one commit per
  finding.

This gives agents one answer at every checkpoint boundary, protects review
inputs from silent history changes, and preserves proportional Git history.

## Related proposals and roadmap fit

No active packet has this slug or directly owns the contradiction. The active
`prevent-first-plan-delta-reconciliation-false-passes` bug cites a prior plan
where contradictory checkpoint behavior was discovered, but it addresses
missing affected specification owners rather than checkpoint mutation rules.
The active `governed-change-git-lineage` feature is complementary: it proposes
branch topology while explicitly retaining checkpoint amendment safety.

No credible active-roadmap fit was found. Keep this packet as standalone
advisory input unless an owning workflow later adopts it.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not introduce a commit per action, review, correction, or
finding; change branch topology; add a ledger, controller, hook, sidecar, or
checkpoint service; or decide how a future governed-frame snapshot represents
multi-action provenance.

It grants no roadmap adoption, OpenSpec change, implementation, acceptance,
completion, publication, pull request, merge, release, or deployment authority.
