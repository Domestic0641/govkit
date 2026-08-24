# Strengthen experiment measurement, response qualification, and recovery

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Strengthen experiment measurement, response qualification, and recovery
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit already requires experiments to check applicable parsers,
comparison rules, aggregation, and the actual scored route before scoring. A
completed local experiment nevertheless passed readiness without proving that
its executable response validator, measurement derivation, scorer, and manual
terminal assessment implemented the same contract.

The consequence was larger than a formatting failure. The first generation was
invalid because of packet and telemetry defects. The second made every
substantive decision correctly and safely but failed a manually applied closed
vocabulary that the executable parser did not enforce. The third added a
deterministic final-answer adapter, yet its archived interaction ledger conflicts
with the worker-session tool-call record and its executable scorer does not
implement the frozen comparison. The resulting `contradicted` comparison is
therefore unqualified by the inspected evidence.

The desired outcome is for future experiments to prove, before scoring, that
their decision-critical measurements and complete executable evidence path can
produce the planned result meanings. Technical recovery should remain finite,
proportional, and immutable without allowing a manual assessment to replace an
unqualified validator or scorer.

## Current understanding and evidence

The accepted testing standard has the correct foundation:

- select experiments only when their practical value earns the total effort;
- check applicable parsers, comparison rules, aggregation, and the real route;
- preserve invalid generations and create separately identified successors;
- predeclare eligible failures, repairs, repeated checks, and cumulative limits;
  and
- prohibit in-place repair or reinterpretation after scored dispatch.

The local failure was operational enforcement and proof fidelity:

- response-shape checks accepted required top-level fields without enforcing
  their complete types, closed values, or unknown-field policy;
- the v3 adapter qualified only the nested final-answer boundary, while
  telemetry and other score-bearing fields remained inconsistently typed;
- the executable scorer did not implement paired direction, residual work,
  subprocess and elapsed-time regressions, lifecycle cost, or break-even;
- three v3 control sessions used two observed tool calls while their archived
  rows recorded one, producing a false all-pairs-equal rationale;
- pre-build cost evidence was discovered missing only after implementation had
  begun; and
- actual runtime identity was made a hard gate even though the harness could
  not independently expose it.

These observations do not prove that the CLI was valuable or should be
restored. They show that its archived `contradicted` comparison does not
reliably answer the planned whole-task-effort question. Detailed sanitized
observations are in [evidence.md](evidence.md).

## Exploration, ideas, and options

Credible approaches are:

1. **Treat this as one experiment's planning defect.** Smallest Kit change, but
   it leaves the same lifecycle consumers able to accept an unqualified metric,
   response contract, and scorer in later experiments.
2. **Add another prose checklist to the testing standard.** Low implementation
   cost, but the standard already requires the relevant route checks and prose
   alone would not have exposed the mismatch.
3. **Create a universal experiment or telemetry platform.** Strong consistency,
   but disproportionate to one local trace and contrary to project-owned,
   proportional apparatus.
4. **Strengthen the existing rules with executable trace and lifecycle
   enforcement.** Clarify measurement readiness and require planning,
   execution, and review to prove the complete response-to-comparison path while
   retaining project-local apparatus choices.

## Recommendation and likely value

Adopt option 4 through one minimum-sufficient Governance Kit change spanning the
shared experiment method and its lifecycle consumers.

Before an experiment is selected or declared ready:

- define every decision-critical measure's unit, observation boundary,
  authoritative source, derivation, and ambiguity handling;
- prove that the proposed measure can distinguish at least one plausible result
  that would change the practical decision; and
- classify requested, selected, and independently observed runtime
  configuration separately, treating unavailable actual identity as a
  limitation unless the claim genuinely depends on it.

Before implementation or scored dispatch:

- complete every prerequisite explicitly required before build and stop before
  implementation if one is missing;
- map every decision-critical response field, terminal criterion, comparison
  rule, and summary-admission rule to the actual executable validator, adapter,
  measurement derivation, and scorer;
- qualify complete field types, closed vocabularies, missing and extra fields,
  contradictions, terminal admission, paired outcomes, and metric provenance
  against independent known answers;
- preserve sanitized raw observations alongside derived values and make their
  computation inspectable; and
- forbid a later manual assessment from becoming score authority when it uses
  rules the qualified executable route does not implement.

For recovery:

- classify failures as semantic, response-contract or serialization,
  measurement or telemetry, containment or safety, prerequisite, or unresolved;
- bind eligible failure classes to permitted repairs, repeated checks,
  successor counts, and cumulative effort, call, privacy, and safety limits;
- permit deterministic normalization only when frozen before the affected
  generation, symmetric across conditions, meaning-preserving, independently
  tested, and audited through retained raw and adapted values; and
- retain the prohibition on in-place repair, retrospective normalization,
  rescoring, or reinterpretation of scored generations.

Change Initiate should make this trace explicit in experiment plans. Plan Review
should challenge measurement sensitivity, prerequisite feasibility, complete
criterion-to-executable coverage, and proportional recovery. Change Execute
should verify pre-build gates before implementation and use only the qualified
evidence path. Change Review should compare raw provenance with derived measures
and reject an unqualified or manually substituted comparison.

This should reduce wasted generations and premature stops while addressing the
more consequential risk: accepting a precise-looking comparison that the actual
measurement and scorer did not establish.

## Related proposals and roadmap fit

This is separate from the active `completion-representation-recovery` bug,
which concerns accepted-spec encoding during completion, and from
`harness-experiments`, which concerns cross-harness capabilities. It reinforces
the archived proposal that produced the accepted experiment-readiness contract
rather than competing with it.

The evidence-driven experimentation roadmap is now completed and archived. It
provides provenance, not an active adoption route. After this packet is stable,
the minimum likely lifecycle route is a separately authorized standalone Change
Initiate for the coherent rules-and-enforcement correction. Roadmap Develop is
needed only if the owner chooses to split that outcome into multiple sequenced
changes.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not rewrite, repair, rescore, or reclassify any historical
generation; restore the removed CLI; prove that normalization is always safe;
require raw transcript retention or a universal experiment platform; or
authorize an evidence correction, roadmap adoption, OpenSpec planning,
implementation, publication, or external effect.

The evidence comes from one small local experiment. The session comparison
supports a specific provenance defect, not a general causal claim about all
experiments or harnesses. A separately authorized review must decide how to
preserve any superseding correction to the archived comparison without changing
the immutable raw generation records in place.
