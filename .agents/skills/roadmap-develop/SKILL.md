---
name: roadmap-develop
description: Research, author, maintain, and internally review one strategic roadmap objective without initiating implementation.
---

# Develop and review a roadmap

## Eligibility and inputs

- Use for strategy requiring multiple sequenced OpenSpec changes or for an
  exact correction/review of one active roadmap objective. Do not implement,
  create a change plan, or mutate unrelated strategy.
- Read root instructions, Governance when required, roadmaps, review/response,
  planning/exploration, operations, architecture, documentation,
  testing/evidence, relevant project evidence, active overlap, and history.
- Resolve exact roadmap, optional support brief, dedicated review record,
  maintained flowchart, links, dependencies, write paths, and evidence paths.

## Modes and authority

Roadmap Develop has two modes:

- **Authoring** researches and mutates approved roadmap meaning. New or
  materially ambiguous high-level roadmaps normally compose upstream Explore;
  narrow directly supported corrections need not.
- **Review** contains shared-context pre-flight, Stage 1, and Stage 2. It writes
  only the dedicated review record and remains read-only for roadmap meaning.

An owner review request supplies review-only authority. Every roadmap or
support-surface mutation needs exact qualified write authority and enters
Review before stability.

Declare phase, Authoring/Review mode, lifecycle position, authority, objective,
exact paths, and trusted checkpoint before mutation.

## Authoring procedure

1. Verify one objective, audience, outcome, current evidence, dependencies,
   active work, and smallest coherent sequence.
2. Use Explore proportionally for new/ambiguous strategy. Keep it read-only
   until exact paths and mutation authority are qualified.
3. Propose the smallest roadmap/support write set. Create support material only
   when important reasoning would otherwise be lost or overload the roadmap.
4. Apply only authorized mutations, validate them, and create the working
   `roadmap:` commit through Operations.
5. Hand the exact scope packet automatically to Review pre-flight.

## Review procedure

1. In the shared Authoring context verify the scope packet and select isolated
   or bounded Stage 1. Use isolation for a new roadmap or new review version;
   use bounded shared-context Stage 1 only for a reliable bounded return.
2. Calibrate Verification, Focused, Deep, or Adversarial rigor. Deep and
   Adversarial require read-only Explore.
3. For isolation select `stage-1-reviewer`; under Codex request
   `gpt-5.6-sol`/medium or high for Deep/Adversarial. The agent writes nothing,
   returns one advisory packet, and terminates. Never resume or follow up.
4. Shared-context Stage 2 dispositions every item, writes the dedicated review
   record, routes authorized roadmap corrections to Authoring, and performs
   bounded rechecks. If no item requires correction, record supplied
   nonblocking input, validate scoped strategy, and return stable.
5. Allow one newly introduced/exposed-defect batch, then stop.

## Writes, validation, and checkpoint

- Authoring writes only qualified roadmap/support paths. Review writes only the
  dedicated review record. Neither starts planning or delivery.
- Verify objective, audience, item sufficiency, dependency order, boundaries,
  real-use proof, strategy/support ownership, links, diagrams, and limitations.
- Follow Operations for the governed-workflow-run commit. Supply exact paths,
  evidence dependencies, `roadmap:` message, handoff, and stops. Finalize
  before a cross-owner correction and open linked successors.

## Stop and return

Return only stable roadmap strategy, one exact correction/decision, or concrete
blocker. Recommend one next governed action without starting it. End with the
Governance footer.
