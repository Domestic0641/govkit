---
name: change-review
description: Verify one completed OpenSpec delivery through isolated or bounded Stage 1 and presiding Stage 2, then resolve acceptance readiness.
---

# Review completed delivery

## Eligibility and inputs

- Use after Change Execute completes first delivery or a later correction, or
  for an exact owner request to review eligible completed delivery. Return
  incomplete execution to Change Execute and planning/strategy to their owners.
- Run `openspec status --change <name> --json` then the installed Verify
  workflow's supported `openspec instructions apply --change <name> --json`
  context path. Use store discovery and `--store` only when applicable and
  supported; otherwise fail closed for a required store.
- Read the complete plan, stable Plan Review, roadmap trace, tasks, delivery,
  findings, evidence, history, dependencies, overlap, and delivery scope packet.

## Load these rules

- Root `AGENTS.md` and Governance when required: delivery-review entry,
  authority, canonical declaration, correction route, stops, and footer.
- `.openspec-kit/standards/review-and-response.md`: Preflight, both stages, response classes,
  scoped proof, acceptance readiness, and convergence.
- `.openspec-kit/standards/isolated-agent-profiles.md`: isolated Stage 1 selection,
  validation, fallback, and truthful settings.
- `.openspec-kit/standards/change-boundaries.md` and
  `.openspec-kit/standards/roadmaps.md`: delivery/plan correction
  boundary, return identity, and bidirectional roadmap alignment classes.
- `.openspec-kit/standards/architecture-and-design.md`,
  `.openspec-kit/standards/documentation.md`, and
  `.openspec-kit/standards/testing-and-evidence.md`: implementation coherence, delivered guidance,
  proof, and acceptance.
- `.openspec-kit/standards/operations-and-handoffs.md`: overlap, records, working commit,
  cross-owner successor, and finalization.
- Installed `openspec-verify-change`: Stage 1 delivery verification. Discover
  its context by running status and supported Apply instructions first.
- The complete plan, stable Plan Review, roadmap trace, tasks, delivery,
  findings, evidence, history, dependencies, overlap, and scope packet: exact
  reviewed result and proof dependencies.

## Authority gate and declaration

Pass only for one complete delivered result with trustworthy target, scope
packet, evidence dependencies, records, overlap, and checkpoint. Review has no
implementation, planning, roadmap, acceptance, completion, push, or publication
authority unless separately qualified.

Before any review-record mutation emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with these exact values:

- **Phase:** review
- **Lifecycle position / gate:** completed delivery under review
- **Approval evidence:** `<automatic handoff or exact owner review request>`
- **Mode:** `<change-driven or roadmap-driven>`
- **Change / roadmap:** `<change and roadmap item, or standalone change>`
- **Approved scope:** `<review-only findings/evidence paths and checkpoint effect>`
- **Checkpoint / commit:** `<trusted delivery checkpoint and current status>`

## Preflight and Stage 1

1. Run Preflight in the presiding context and verify the target-specific
   baseline and full scope packet. Select isolated read-only Stage 1 for first
   delivery or an effectively new target; use bounded Stage 1 only for a
   reliable bounded return.
2. For isolation select `stage-1-reviewer`; under Codex request
   `gpt-5.6-sol`/medium, escalating to high for equivalent high risk. The agent
   receives only the frozen packet, writes nothing, returns labeled advice, and
   terminates. Never resume or follow up.
3. Compose upstream Verify in Stage 1. Preserve Verify output, roadmap
   alignment evidence, Automated Evidence results, and reviewer findings with
   stable sources and labels. Send eligible supplied human input directly to
   Stage 2 under its original source and qualified authority.

## Stage 2 and corrections

- Apply the full shared impact assessment and disposition to every item. If no
  item requires disposition or correction, record supplied nonblocking items,
  run scoped validation/evidence checks, and continue to acceptance readiness.
- Scope Stage 1 and acceptance to the whole target for first/effectively-new
  delivery and to changed surfaces plus dependent proof for bounded returns.
- Verify roadmap/plan/delivery alignment in both directions. Coordinate one
  end state and route Roadmap Develop before dependent Change Update when both
  need correction.
- Route implementation-only correction to Change Execute only under exact
  already-qualified authority. Otherwise recommend that the owner invoke
  Execute. Route plan correction through Update -> Plan Review -> Execute;
  strategic correction through Roadmap Develop.
- Finalize the source run before any cross-owner route. Linked mutation-owner
  runs return exact scope packets for bounded shared-context recheck. Allow one
  newly introduced/exposed-defect batch, then stop.

## Evidence and acceptance

- Independently verify every Automated Evidence label and disposition every
  proof gap. Record actual commands, observations, results, sources, paths,
  commits, and limitations in `evidence.md`.
- Only after Stage 2 is stable, present every remaining Human Acceptance label
  with evidence, requested observation/decision, expected result, and safe
  alternatives. Preserve unaffected results, repeat only invalidated
  observations, and never infer acceptance.

## Writes, validation, and checkpoint

- Shared Stage 2 writes only `findings.md` and `evidence.md` and follows
  Operations for safe record checkpointing. Isolated Stage 1 and Verify write
  nothing. Do not mutate delivery, plan, roadmap, tasks, or acceptance.
- Re-read delivery against proposal, deltas, design, tasks, roadmap, standards,
  proof, and limitations. Run strict OpenSpec validation, focused delivery
  checks, links/structure, and `git diff --check`.
- Supply Operations only exact record paths, evidence dependencies,
  predecessor mutation-owner prefix/message, handoff, and stop conditions.

## Stop and return

Return only stable reviewed delivery with acceptance status, one exact
correction/decision, or concrete blocker. Human acceptance must be explicit
before Change Complete. End with the Governance footer.
