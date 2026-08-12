## Context

The shared review standard already defines Preflight, Stage 1, Stage 2,
correction routing, evidence invalidation, record ownership, and stable item
labels. It also requires each material item to preserve source/checkpoint,
evidence, assessment, disposition, decision, affected surfaces, route, status,
resolution evidence, validation, and limitation. See `proposal.md` for the
evidence that these facts are not always presented as an easily reconstructable
chain.

This change is guidance-only. It must clarify how existing facts relate without
turning an example into a parallel schema or changing which review stage owns a
decision.

## Goals / Non-Goals

**Goals:**

- Give review authors one source-attributed model for connecting existing
  review facts across their owning records.
- Distinguish evidence provenance from detection source and evidence-supported
  error origin.
- Make narrow defects concise and cross-layer defects complete.
- Preserve uncertainty honestly when causality or an earlier detection gap is
  not established.

**Non-Goals:**

- Add normative lifecycle behavior, record fields, identifiers, or artifacts.
- Require root-cause analysis for every finding or treat preferences, new
  requirements, and rejected alternatives as defects.
- Normalize every review record, duplicate proof between artifacts, or change
  the active documentation-architecture and proportional-test proposals.

## Decisions

### Keep one illustrative trace in the shared review owner

Add a short subsection near the existing record-ownership guidance in
`.openspec-kit/standards/review-and-response.md`. It will present the complete
semantic chain and two proportional examples. Consumer skills will not repeat
the model because the shared standard already owns review semantics and record
placement.

An example in each lifecycle skill was rejected because repeated guidance
would recreate the ownership and drift problem this work is meant to expose. A
new template or artifact was rejected because the existing records already own
all required facts.

### Attribute every part to its producing stage or later evidence surface

The example will distinguish these origins:

- **Preflight:** verified target, immutable base and review baseline, scope,
  changed surfaces, packet, provenance, evidence dependencies, limitations,
  and the factor evidence used to classify coverage and rigor. Preflight does
  not create or disposition a defect.
- **Stage 1:** advisory finding label, inspected claim, affected surface,
  primary evidence, confidence or limitation, and suggested remedy. Stage 1
  does not decide authority, disposition, route, or correction.
- **Stage 2:** verification of the concern, canonical expectation, observable
  failure and consequence, response-impact assessment, disposition, authority,
  owner decision, affected surfaces, and route. For a useful accepted-defect
  example, Stage 2 may also interpret an origin statement, its evidentiary
  strength, and an earlier-detection-gap explanation. Those interpretations
  are illustrative rather than required review steps or record fields. Stage 2
  owns the durable review record.
- **Correction owner and review return:** actual changed paths and checkpoint,
  invalidated and preserved proof, repeated validation, resolution evidence,
  remaining limitations, and terminal review status. These are later observed
  facts and must not be presented as if Stage 1 predicted them.

When a fact originated in supplied human feedback, Fresh Reader evidence, a
test, real use, or another source, the trace will name that detection source
while retaining the lifecycle stage that assessed and dispositioned it.

### Treat error origin as evidence-bounded classification

For an accepted genuine defect, keep three meanings separate in prose:

- the **origin statement** describes an observed candidate point where the
  error arose, or states `unknown`;
- the **evidentiary strength** says whether that statement is confirmed,
  supported as a contributing factor, remains a hypothesis, or is `unknown`;
  and
- the **earlier-detection-gap explanation** states why an earlier check did not
  detect the defect, or states `unknown`.

A hypothesis is not presented as an evidence-supported origin. The trace stops
where evidence stops and never infers private reasoning, attention, intent, or
understanding. These meanings help one example express uncertainty honestly;
they are not mandatory fields, review actions, or completion criteria.

This distinguishes three commonly conflated sources:

- provenance of the evidence;
- source that detected the problem; and
- evidence-supported origin of the error.

### Reference the canonical item instead of reproducing its history

The first owning record keeps the stable `Feedback Item <number>` or `Review
Finding <number>` anchor. A correction return or later evidence section names
that anchor, predecessor/checkpoint, and only the new facts it owns. A future
reader reconstructs the chain by following those references; complete proof is
not copied into every record.

### Use proportional forms

A narrow omission may use one compact statement covering expectation,
observable omission, detection source, supported origin or `unknown`,
disposition, affected proof, and status. A cross-layer defect expands to the
complete chain when planning, authority, several evidence dependencies, or
later correction stages are involved.

A pass records the claim, method, result, provenance, and limitation but no
invented defect genealogy. Feedback that establishes only a preference, new
requirement, or alternative retains that classification.

## Documentation Plan

- **Scope element:** Proportional source-attributed review trace example.
- **Audience and lasting need:** Agents performing Roadmap, Plan, Change, or
  Improvement Capture review need to reconstruct which stage supplied and
  decided each material fact without creating speculative causality.
- **Document and location:** `.openspec-kit/standards/review-and-response.md`,
  near “Record review items and decisions.”
- **Action:** `UPDATE`.
- **References to update:** None expected; existing workflow skills already
  link the shared Preflight, Stage 1, Stage 2, and record sections. Update a
  consumer only if focused inspection proves that its existing link cannot
  reach the clarification.
- **Proof:** Focused structural assertions, link inspection, representative
  narrow and cross-layer mappings, distribution-boundary validation, strict
  OpenSpec validation, and the selected project test tier.

The adopted improvement packet moves intact from
`improvements/features/evidence-led-development/` to
`improvements/archive/2026-08-12-evidence-led-development/` with a disposition
that links this change. That lifecycle record is not installed guidance.

## Risks / Trade-offs

- **The example becomes a de facto mandatory schema or Stage 2 obligation** →
  Label causal interpretation optional and illustrative, preserve proportional
  prose, compare final normative sentences with accepted behavior, and test
  the absence of mandatory identifiers, fields, steps, conditions, or new
  artifacts.
- **Stage provenance is flattened** → Name Preflight, Stage 1, Stage 2, and
  later correction/evidence ownership explicitly for every segment.
- **Causal language overstates the evidence** → When an example interprets an
  origin, state its evidentiary strength and allow `unknown` as a complete
  result.
- **The standard becomes longer without improving use** → Keep one compact
  chain and two short examples; reject duplicated consumer explanations.
- **The change overlaps related proposals** → Exclude document-placement,
  consumer-disposition, corpus-sweep, and proof-cost architecture.

## Migration Plan

1. Add the shared illustrative trace and proportional forms.
2. Add or refine focused tests for provenance, ownership, causality limits, and
   absence of new machinery.
3. Map one narrow and one cross-layer archived case to the example as delivery
   evidence without rewriting historical records.
4. Run focused, distribution, strict OpenSpec, and proportionate project
   validation.
5. Roll back the complete clarification if it cannot remain behavior-
   preserving or source-attributed; do not retain a partial new convention.
