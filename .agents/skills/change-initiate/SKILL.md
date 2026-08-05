---
name: change-initiate
description: Turn one authorized outcome into a complete checkpointed OpenSpec plan and hand it automatically to Plan Review pre-flight.
---

# Initiate a change plan

## Eligibility and inputs

- Use for one authorized roadmap item or standalone outcome that needs its
  first complete plan. Use Update only after a complete plan exists.
- Read root instructions, Governance when required, roadmap/change-boundary,
  architecture, documentation, testing/evidence, operations, review/response,
  project standards, relevant evidence, overlap, and upstream OpenSpec workflow
  instructions.
- Select the compatible installed upstream creation workflow from the actual
  request and schema; retain artifact discovery/generation mechanics upstream.

## Authority gate and declaration

Pass only when target/outcome, roadmap relationship, boundaries, dependencies,
planning paths, evidence, overlap, and planning authority are exact. Planning
authority never authorizes implementation. Declare `Phase: planning`, exact
mode, change/roadmap item, approved paths, and checkpoint.

## Procedure

1. Compose the selected upstream OpenSpec creation workflow through every
   required existing schema artifact.
2. Produce one coherent Apply-ready plan with proposal, requirements, design,
   tasks, documentation plan, evidence/acceptance labels, dependencies, risks,
   and roadmap trace.
3. Validate completeness/coherence and create one `initiate:` working commit
   through Operations.
4. Hand the frozen first-plan scope packet automatically to Plan Review
   pre-flight. Initiate does not choose a reviewer, disposition findings, edit
   after handoff, invite execution, or certify review.
5. Shared Plan Review Stage 2 may add its record to the safe Initiation working
   commit. Any plan mutation requires finalizing Initiation and opening a
   linked Change Update run.

## Writes, validation, and checkpoint

- Write only qualified first-plan artifacts and lifecycle-appropriate planning
  support records. Do not implement, mutate roadmap strategy, accept, complete,
  archive, push, or publish.
- Run strict OpenSpec validation, focused links/structure, plan coherence, and
  `git diff --check`.
- Follow Operations for one governed workflow run. Supply exact paths,
  dependencies, `initiate:` message, handoff, and stops.

## Stop and return

Return incomplete planning only when one exact owner decision or blocker
remains. A complete checkpoint returns automatically to Plan Review pre-flight.
Later planning correction uses Change Update. End with the Governance footer.
