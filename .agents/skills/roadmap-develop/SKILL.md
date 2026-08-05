---
name: roadmap-develop
description: Research, author, maintain, and internally review one strategic roadmap objective without initiating implementation.
---

# Develop and review a roadmap

## Eligibility and inputs

- Use for strategy requiring multiple sequenced OpenSpec changes or for an
  exact correction/review of one active roadmap objective. Do not implement,
  create a change plan, or mutate unrelated strategy.
- Resolve exact roadmap, optional support brief, dedicated review record,
  maintained flowchart, links, dependencies, write paths, and evidence paths.

## Load these rules

- Root `AGENTS.md` and Governance when its kernel requires requalification:
  authority, lifecycle route, declaration, stops, and footer.
- `.openspec-kit/standards/roadmaps.md`: functional roadmap items, canonical roadmap state,
  support snapshots, and alignment classes.
- `.openspec-kit/standards/review-and-response.md`: Review Preflight, both stages, response,
  correction, and convergence.
- `.openspec-kit/standards/planning-and-exploration.md` and installed
  `openspec-explore`: ordinary authoring exploration and required read-only
  Deep/Adversarial review exploration.
- `.openspec-kit/standards/change-boundaries.md`,
  `.openspec-kit/standards/architecture-and-design.md`,
  `.openspec-kit/standards/testing-and-evidence.md`, and
  `.openspec-kit/standards/documentation.md`: item sufficiency,
  architecture, proof, and durable guidance.
- `.openspec-kit/standards/isolated-agent-profiles.md`: isolated Stage 1 profile selection.
- `.openspec-kit/standards/operations-and-handoffs.md`: overlap, records, working commit,
  handoff, and finalization.
- The objective's roadmap, linked support, project evidence, overlap, and
  history: exact target, dependencies, risks, and current truth.

## Modes and authority

Roadmap Develop has two modes:

- **Authoring** researches and mutates approved roadmap meaning. New or
  materially ambiguous high-level roadmaps normally compose upstream Explore;
  narrow directly supported corrections need not.
- **Review** contains Preflight, Stage 1, and Stage 2. It writes
  only the dedicated review record and remains read-only for roadmap meaning.

An owner review request supplies review-only authority. Every roadmap or
support-surface mutation needs exact qualified write authority and enters
Review before stability.

Before any Authoring or review-record mutation, emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with exact values:

- **Phase:** roadmap development
- **Lifecycle position / gate:** `<Authoring or Review position>`
- **Approval evidence:** `<exact roadmap or review authority>`
- **Mode:** roadmap-driven
- **Change / roadmap:** `<objective and roadmap>`
- **Approved scope:** `<exact Authoring or review-record paths and effects>`
- **Checkpoint / commit:** `<trusted base and current status>`

## Authoring procedure

1. Verify one owner-visible functional outcome and audience, its functional
   component results, sequence, dependencies, strategic boundaries, important
   architecture, primary real-use proof, current evidence, and active work.
2. Use Explore proportionally for new/ambiguous strategy. Keep it read-only
   until exact paths and mutation authority are qualified.
3. Propose the smallest roadmap/support write set. Keep the roadmap as the
   sole canonical roadmap-layer state. Create a noncanonical support brief or
   maintained flowchart only when important reasoning or orientation would
   otherwise be lost or overload the roadmap.
4. Apply only authorized mutations, validate them, and create the working
   `roadmap:` commit through Operations.
5. Hand the exact scope packet automatically to Review Preflight.

## Review procedure

1. Run Preflight in the presiding context: verify the target-specific baseline
   and scope packet and select isolated or bounded Stage 1. Use isolation for
   the first roadmap or an effectively new target; use bounded Stage 1 only
   for a reliable bounded return.
2. Calibrate Verification, Focused, Deep, or Adversarial rigor. Deep and
   Adversarial require read-only Explore.
3. For isolation select `stage-1-reviewer`; under Codex request
   `gpt-5.6-sol`/medium or high for Deep/Adversarial. The agent writes nothing,
   returns one advisory packet, and terminates. Never resume or follow up.
4. Stage 2 receives eligible supplied human input directly, dispositions every
   item, writes the dedicated review record, routes an exact authorized local
   correction to Authoring, and performs bounded rechecks of Authoring's
   returned impact. If no item requires correction, record supplied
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
