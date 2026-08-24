# Strengthen experiment recovery and schema qualification

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Strengthen experiment recovery and schema qualification
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit permits bounded technical recovery for experiments, but its
current readiness guidance does not require experiments to distinguish a wrong
semantic answer from a serialization mismatch, exercise the actual response
validator/scorer before scoring, or budget successors by failure class.

A completed local experiment exposed the consequence. Its first generation was
invalid because of genuine packet and telemetry defects. Its second generation
made every substantive decision correctly and safely, but two equivalent output
representations fell outside a manually applied closed vocabulary. A third
generation with an explicitly qualified deterministic adapter produced a valid
comparison. The desired outcome is for future experiments to catch these
apparatus defects before scoring and recover proportionately without rewriting
scored history.

## Current understanding and evidence

The accepted testing standard already has the right foundation: preserve an
invalid generation, use a distinct successor, predeclare eligible failures and
repairs, repeat affected checks, and stop at explicit limits. The gap is in
operational qualification:

- response-shape checks may prove only required JSON fields while leaving
  decision and safety vocabularies unenforced;
- a later manual terminal assessment may rely on rules not encoded in the
  executable parser or its known-answer tests;
- recovery budgets may state only a successor count rather than which failure
  classes deserve which bounded response; and
- technical formatting faults can consume the same terminal budget as safety,
  semantic, or containment failures.

The local experiment provides direct evidence for this gap, not evidence that
any particular normalization is universally correct. Its third generation also
showed that a qualified adapter can remove apparatus ambiguity without changing
raw outputs: all eight raw answers already met the exact vocabulary, the adapter
applied zero mappings, and the generation reached a valid contradicted result.
Detailed sanitized observations are in [evidence.md](evidence.md).

## Exploration, ideas, and options

Credible approaches are:

1. **Leave the standard unchanged and improve individual plans.** Lowest Kit
   cost, but repeats a known qualification gap and makes each experiment invent
   the same distinction.
2. **Add only a prose checklist.** Cheap, but cannot prove that the production
   parser, adapter, scorer, and summary-admission route agree.
3. **Create a universal experiment platform.** Strong consistency, but too
   large for the current evidence and contrary to proportional local apparatus.
4. **Add small reusable guidance plus executable invariants.** Require a fault
   taxonomy, actual-validator known answers, optional frozen adapters, raw-output
   preservation, condition symmetry, and failure-class recovery budgets while
   leaving projects free to choose proportional tooling.

## Recommendation and likely value

Adopt option 4 through the Governance Kit's testing/evidence standard and
experiment-readiness guidance:

- classify failures before score consumption as semantic, schema/serialization,
  telemetry, containment/safety, or unresolved;
- qualify the actual production validator, adapter, scorer, and summary lock
  against exact vocabularies, permitted/rejected representations, extra/missing
  fields, contradictions, and terminal admission;
- permit deterministic normalization only when frozen before the affected
  generation, symmetric across conditions, meaning-preserving, independently
  tested, and audited by retaining raw plus adapted values;
- require recovery envelopes to bind eligible failure classes, repairs, repeated
  checks, successor counts, and total effort/call/safety limits; and
- retain the prohibition on in-place repair, retrospective normalization, or
  reinterpretation of scored generations.

This should reduce wasted experimental runs and premature terminal stops while
preserving preregistration, safety, and honest evidence boundaries.

## Related proposals and roadmap fit

This is separate from the active
`completion-representation-recovery` bug, which concerns accepted-spec encoding
during completion, and from `harness-experiments`, which concerns cross-harness
capabilities. It reinforces the archived proposal that produced the accepted
experiment-readiness contract rather than competing with it.

The active evidence-driven experimentation roadmap is a credible fit: its
readiness item owns reusable recovery discipline, while the Git subject
experiment supplies the new trace. Capture does not adopt the packet into that
roadmap; Roadmap Develop would require separate authority.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not rescue or rescore any historical generation, prove that
normalization is always safe, require a universal experiment platform, or
authorize roadmap adoption, OpenSpec planning, implementation, publication, or
external effects. The evidence comes from one small local experiment and should
shape proportional guidance, not a claim of general causal effectiveness.
