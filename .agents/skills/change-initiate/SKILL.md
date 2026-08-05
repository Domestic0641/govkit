---
name: change-initiate
description: Turn one authorized outcome into a complete checkpointed OpenSpec plan and hand it automatically to Plan Review Preflight.
---

# Initiate a change plan

## Eligibility and inputs

- Use for one authorized roadmap item or standalone outcome that needs its
  first complete plan. Use Update only after a complete plan exists.

## Required context

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading Governance; otherwise read
  Governance's [frame and route procedure](../../../.openspec-kit/GOVERNANCE.md#establish-the-frame-once-and-process-later-messages-within-it)
  for planning authority, lifecycle route, declaration, stops, and footer.
- Run status and use schema-reported artifact paths. Read the authorized
  outcome, roadmap trace, existing first-plan artifacts, project standards,
  evidence, overlap, and history.

## Consult when applicable

A listed reference is required when its stated trigger applies; otherwise do
not load it merely because it is listed.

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
- Installed `openspec-propose`: default for a new one-pass complete plan.
- Installed `openspec-continue-change`: an existing incomplete artifact set.
- Installed `openspec-new-change`: only an explicitly requested scaffold-first
  or schema-selection path, followed by `openspec-continue-change` until the
  first plan is complete.
- Installed `openspec-ff-change`: only an explicitly requested compatibility
  path while that upstream workflow remains installed.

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

1. Select the upstream path in this order, then compose it through every
   required existing schema artifact:
   - when an incomplete artifact set already exists, use
     `openspec-continue-change`;
   - for a new target with an explicit scaffold-first or schema-selection
     request, use `openspec-new-change`, then `openspec-continue-change`;
   - for a new target with an explicit compatibility fast-forward request,
     use `openspec-ff-change` while it remains installed; and
   - otherwise use `openspec-propose` for the new target.
   Use `openspec-explore` before the selected authoring path when the outcome
   needs exploration; Explore does not replace that path.
2. Produce one coherent Apply-ready plan with proposal, requirements, design,
   tasks, documentation plan, evidence/acceptance labels, dependencies, risks,
   and roadmap trace.
3. Validate completeness/coherence and create one `initiate:` working commit
   through Operations.
4. Hand the frozen first-plan scope packet automatically to Plan Review
   Preflight. Because the packet identifies a first complete plan, Preflight
   must select isolated Stage 1; Initiate still does not make that selection,
   choose or launch a reviewer, disposition findings, edit after handoff,
   invite execution, or certify review.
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
