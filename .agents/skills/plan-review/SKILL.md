---
name: plan-review
description: Review one complete Apply-ready OpenSpec plan through proportional isolated or bounded Stage 1 and shared-context Stage 2.
---

# Review a complete change plan

## Eligibility and inputs

- Use for one complete Apply-ready plan from Change Initiate, Change Update, or
  an exact owner review request. Return incomplete planning to Initiate and
  executing/delivered work to Execute or Change Review.
- Read root instructions, Governance when required, review-and-response,
  planning/exploration, operations, change-boundary, architecture,
  documentation, testing/evidence, roadmap, and applicable standards.
- Run `openspec status --change <name> --json` and current validation. Read all
  schema-reported plan artifacts, roadmap trace, records, dependencies,
  overlap, history, and the mutation scope packet.
- Load and validate the isolated-agent profile configuration when pre-flight
  selects isolation.

## Authority gate and declaration

Pass only when the plan is complete and Apply-ready and target, roadmap trace,
records, scope packet, overlap, and checkpoint are trustworthy. Review is
read-only for planning and delivery and never authorizes execution.

Declare `Phase: review`, lifecycle `complete plan under review`, review-only
authority, exact change/roadmap item, record path, approved review paths, and
trusted checkpoint before any record write.

## Pre-flight and Stage 1

1. In the source workflow's shared context, verify the full review-scope packet
   required by the review standard.
2. Select isolated read-only Stage 1 for the first plan or a new review version;
   select bounded shared-context Stage 1 only for a reliable bounded return.
3. Calibrate Verification, Focused, Deep, or Adversarial rigor. Deep and
   Adversarial require read-only `openspec-explore`.
4. For isolation select `stage-1-reviewer`; under Codex request
   `gpt-5.6-sol`/medium or high for Deep/Adversarial. Give it only the frozen
   packet. It writes nothing, returns labeled advice, and terminates. Never
   resume or follow up.
5. Preserve supplied human input and reviewer/Explore findings with stable
   labels, sources, evidence, limitations, remedies, and affected surfaces.

## Shared-context Stage 2

- Apply the complete shared impact assessment and disposition to every item.
  Record recommendation, disposition, correction class, affected surfaces,
  authority, and route separately from reviewer advice.
- If no item requires disposition or correction, record supplied nonblocking
  items, run scoped validation and the acceptance preview, and return stable.
- Route an exact authorized plan correction to Change Update. Finalize the
  source run and open a linked successor only when Operations identifies a
  cross-owner boundary. Every Update return re-enters Plan Review pre-flight:
  use bounded Stage 1 only for a reliable bounded continuation, isolated Stage
  1 for a new review version, and requalification for an unbounded return.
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
