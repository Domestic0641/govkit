---
name: change-initiate
description: Turn one authorized outcome into a complete checkpointed OpenSpec plan and hand it automatically to Plan Review Preflight.
---

# Initiate a change plan

## Eligibility and inputs

- Use for one authorized roadmap item or standalone outcome that needs its
  first complete plan. Use Update only after a complete plan exists.

## Load these rules

- Root `AGENTS.md` and Governance's
  [frame and route procedure](../../../.openspec-kit/GOVERNANCE.md#establish-the-frame-once-and-process-later-messages-within-it):
  planning authority, lifecycle route, declaration, stops, and footer.
- The [sufficient-change boundary](../../../.openspec-kit/standards/change-boundaries.md#a-sufficient-change),
  [roadmap-to-change route](../../../.openspec-kit/standards/roadmaps.md#move-from-an-item-to-a-change),
  and [architecture rules](../../../.openspec-kit/standards/architecture-and-design.md#architecture-and-design):
  coherent outcome, roadmap trace, dependencies, and design boundary.
- The documentation standard's [planning requirements](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change),
  the map's [project locations](../../../.openspec-kit/standards/documentation-map.md#project-owned-documentation),
  and [evidence completion](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion):
  documentation plan and stable evidence/acceptance obligations.
- The planning standard's [upstream Explore rule](../../../.openspec-kit/standards/planning-and-exploration.md#use-upstream-openspec-explore)
  and installed `openspec-explore`: necessary pre-authoring exploration.
- The review standard's [automatic entry](../../../.openspec-kit/standards/review-and-response.md#enter-the-owning-review)
  and [Preflight packet](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review):
  first-plan scope packet and Plan Review handoff.
- The operations standard's [overlap](../../../.openspec-kit/standards/operations-and-handoffs.md#resolve-overlap-proportionally)
  and [checkpoint procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run):
  records, working commit, and handoff.
- Installed `openspec-propose`, `openspec-new-change`,
  `openspec-continue-change`, and `openspec-ff-change`: select the compatible
  upstream creation path from the request, schema, and current artifacts;
  retain discovery and generation mechanics upstream.
- Project standards, relevant evidence, active overlap, and history: local
  constraints and reliable baseline.

## Authority gate and declaration

Pass only when target/outcome, roadmap relationship, boundaries, dependencies,
planning paths, evidence, overlap, and planning authority are exact. Planning
authority never authorizes implementation. Before mutation emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with these exact values:

- **Phase:** planning
- **Lifecycle position / gate:** incomplete first plan under initiation
- **Approval evidence:** `<exact planning authority>`
- **Mode:** `<change-driven or roadmap-driven>`
- **Change / roadmap:** `<change and roadmap item, or standalone change>`
- **Approved scope:** `<exact first-plan and support-record paths>`
- **Checkpoint / commit:** `<trusted base and current status>`

## Procedure

1. Compose the selected upstream OpenSpec creation workflow through every
   required existing schema artifact.
2. Produce one coherent Apply-ready plan with proposal, requirements, design,
   tasks, documentation plan, evidence/acceptance labels, dependencies, risks,
   and roadmap trace.
3. Validate completeness/coherence and create one `initiate:` working commit
   through Operations.
4. Hand the frozen first-plan scope packet automatically to Plan Review
   Preflight. Initiate does not choose a reviewer, disposition findings, edit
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
remains. A complete checkpoint returns automatically to Plan Review Preflight.
Later planning correction uses Change Update. End with the Governance footer.
