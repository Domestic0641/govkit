---
name: plan-review
description: Review one complete Apply-ready OpenSpec plan through proportional isolated or bounded Stage 1 and presiding Stage 2.
---

# Review a complete change plan

## Eligibility and inputs

- Use for one complete Apply-ready plan from Change Initiate, Change Update, or
  an exact owner review request. Return incomplete planning to Initiate and
  executing/delivered work to Execute or Change Review.
- Run `openspec status --change <name> --json` and current validation. Read all
  schema-reported plan artifacts, roadmap trace, records, dependencies,
  overlap, history, and the mutation scope packet.
- Load and validate the isolated-agent profile configuration when Preflight
  selects isolation.

## Load these rules

- Root `AGENTS.md` and Governance when required: review entry, authority,
  canonical declaration, correction route, stops, and footer.
- `.openspec-kit/standards/review-and-response.md`: Preflight, Stage 1, Stage 2, response
  classes, acceptance preview, and convergence.
- `.openspec-kit/standards/planning-and-exploration.md` and installed `openspec-explore`:
  required read-only Explore for Deep and Adversarial Stage 1.
- `.openspec-kit/standards/isolated-agent-profiles.md`: isolated reviewer selection,
  validation, fallback, and truthful settings.
- `.openspec-kit/standards/change-boundaries.md`,
  `.openspec-kit/standards/roadmaps.md`,
  `.openspec-kit/standards/architecture-and-design.md`,
  `.openspec-kit/standards/documentation.md`, and
  `.openspec-kit/standards/testing-and-evidence.md`: plan meaning, roadmap alignment, design,
  documentation, and proof quality.
- `.openspec-kit/standards/operations-and-handoffs.md`: overlap, records, working commit,
  handoffs, and finalization.
- Schema-reported plan artifacts, roadmap trace, review records, dependencies,
  overlap, history, and mutation scope packet: the exact review target.

## Authority gate and declaration

Pass only when the plan is complete and Apply-ready and target, roadmap trace,
records, scope packet, overlap, and checkpoint are trustworthy. Review is
read-only for planning and delivery and never authorizes execution.

Before any review-record mutation emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with these exact values:

- **Phase:** review
- **Lifecycle position / gate:** complete plan under review
- **Approval evidence:** `<automatic handoff or exact owner review request>`
- **Mode:** `<change-driven or roadmap-driven>`
- **Change / roadmap:** `<change and roadmap item, or standalone change>`
- **Approved scope:** `<review-only record paths and checkpoint effect>`
- **Checkpoint / commit:** `<trusted plan checkpoint and current status>`

## Preflight and Stage 1

1. Run Preflight in the presiding context and verify the target-specific review
   baseline and complete scope packet required by the review standard.
2. Select isolated read-only Stage 1 for the first plan or an effectively new
   target; select bounded Stage 1 only for a reliable bounded return.
3. Calibrate Verification, Focused, Deep, or Adversarial rigor. Deep and
   Adversarial require read-only `openspec-explore`.
4. For isolation select `stage-1-reviewer`; under Codex request
   `gpt-5.6-sol`/medium or high for Deep/Adversarial. Give it only the frozen
   packet. It writes nothing, returns labeled advice, and terminates. Never
   resume or follow up.
5. Preserve reviewer and Explore findings with stable labels, sources,
   evidence, limitations, remedies, and affected surfaces. Send eligible
   supplied human input directly to Stage 2 under its original source and
   qualified authority.

## Stage 2

- Apply the complete shared impact assessment and disposition to every item.
  Receive eligible supplied human input directly; Stage 1 independently
  inspects only the affected plan and primary evidence.
  Record recommendation, disposition, correction class, affected surfaces,
  authority, and route separately from reviewer advice.
- If no item requires disposition or correction, record supplied nonblocking
  items, run scoped validation and the acceptance preview, and return stable.
- Route an exact authorized plan correction to Change Update. Finalize the
  source run and open a linked successor only when Operations identifies a
  cross-owner boundary. Every Update return re-enters Plan Review Preflight:
  use bounded Stage 1 only for a reliable bounded continuation, isolated Stage
  1 for an effectively new target, and requalification for an unbounded return.
- Allow one newly introduced/exposed-defect batch, then stop.
- Before stable return, assess and preview every Automated Evidence and Human
  Acceptance label. Never infer acceptance.

## Writes, validation, and checkpoint

- Before execution write only `plan-review.md`; after execution begins use
  `findings.md` and `evidence.md` as the review standard requires. Shared Stage
  2 owns these writes. Isolated Stage 1 and Explore write nothing.
- Do not edit planning, implementation, roadmap, accepted specs, acceptance,
  archive, push, or publication.
- Verify packet/mode/rigor/profile, every Stage 2 result, correction return,
  proof plan, acceptance preview, and limitations. Run strict validation,
  focused link/structure checks, and `git diff --check`.
- Follow Operations' governed-workflow-run checkpoint. Supply only exact record
  paths, evidence dependencies, the mutation owner's prefix/message, handoff,
  and stop conditions. Shared Stage 2 may amend records into the safe working
  commit; isolated Stage 1 cannot.

## Stop and return

Return only a stable plan, one exact correction/decision, or concrete blocker.
A stable plan still needs separately qualified Change Execute authority. End
with the Governance footer.
