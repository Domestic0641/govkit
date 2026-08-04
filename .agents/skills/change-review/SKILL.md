---
name: change-review
description: Verify one completed OpenSpec delivery through fresh or bounded two-stage review, resolve proof and acceptance readiness, and route corrections without mutating delivery.
---

# Review completed delivery

## Eligibility

- Use this skill after Change Execute checkpoints first delivery or a later
  delivery correction. Automatic handoff and an exact owner request for an
  eligible completed delivery are both valid entries.
- Return unfinished implementation to Change Execute and incomplete planning
  to its planning owner.
- Review is read-only for planning, implementation, delivered documentation,
  accepted specs, and roadmap strategy.

## Required inputs

- Read root `AGENTS.md`; inherit a reliable frame or read full
  [Governance](../../../.openspec-kit/GOVERNANCE.md) when requalification is
  required.
- Read the [review and response](../../../.openspec-kit/standards/review-and-response.md),
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md),
  testing/evidence, documentation, architecture, change-boundary, roadmap, and
  applicable project standards.
- Determine whether the target is the nearest local OpenSpec root or a named
  or reliably detected store. For a local root, run
  `openspec status --change <name> --json` followed by
  `openspec instructions apply --change <name> --json`, the installed Verify
  workflow's supported context entry. When a store applies, first verify that
  the CLI supports store discovery and `--store`; discover and propagate the
  id to status, instructions, and applicable follow-ups. Fail closed when a
  required store is unsupported, and never substitute a same-named local
  change. Record local-root store handling as not applicable without claiming
  store proof. Compose the installed `openspec-verify-change` skill for
  upstream verification.
- Read the approved plan and review checkpoint, roadmap trace, tasks, complete
  delivery, `evidence.md`, `findings.md`, execution return packet, history,
  dependencies, overlap, and review-owned paths.
- Load and validate `.openspec-kit/config/isolated-agent-profiles.json` before
  entering fresh Change Review.

## Authority gate

- **Entry:** One completed execution checkpoint or correction checkpoint is
  named.
- **Pass:** Delivery is complete; the approved plan, execution checkpoint,
  impact identity, evidence dependencies, roadmap trace, record paths,
  overlap, and review authority are trustworthy.
- **Return:** Send incomplete delivery to Change Execute, planning drift to
  the applicable planning route, unreliable correction identity to fresh
  review or requalification, and missing authority to the owner.
- **Mutations while unresolved:** None.
- **Stop:** Do not enter review or write review records before the gate passes.

When it passes, emit the Governance declaration with `Phase: review`, exact
delivery checkpoint, review-only authority and paths, mode, change and roadmap
item, and trusted baseline.

## Select mode and complete Stage 1

1. Use fresh mode for first delivery or an objectively new delivery
   generation. A new generation requires invalidation of the core outcome,
   principal requirements, architecture or authority model, major risk, or
   proof strategy; file count, wording, terminology, formatting, record
   placement, or permission cleanup is not enough. Use bounded main-context
   mode only after verifying a reliable `bounded episode continuation`; never
   label bounded review independent.
2. Run upstream Verify Change as the baseline completeness, correctness, and
   coherence assessment. Independently verify the actual result and limitation
   for every Automated Evidence label.
3. Record `(top-level session, Change Review, delivery, generation)`. For
   fresh mode, select `independent-review`. Under Codex request `gpt-5.6-sol`
   with medium reasoning and high reasoning for equivalent high-risk review.
   Run Change Review itself as the one context-isolated lifecycle-review owner
   with the frozen delivery packet and no implementation conversation. It owns
   both stages, review records, and safe episode checkpointing and launches no
   nested reviewer. Use the manual fresh-task fallback when isolation is
   unavailable.
4. Receive Verify output, review-workflow findings, and human input in Stage 1;
   preserve source, stable label, evidence, confidence or limitation, remedy,
   and affected surface. Every Automated Evidence proof gap becomes an item.
5. For roadmap-driven work, reconstruct the governing roadmap item and trace,
   approved plan, actual delivery, and relevant new evidence.
6. Complete all of Stage 1 before Stage 2 forms one consolidated correction
   packet. The isolated fresh invocation terminates after returning that
   packet and cannot be resumed or followed up.

## Complete Stage 2, alignment, and acceptance

1. Apply the shared complete impact assessment and disposition to every item.
   Record recommendation, disposition, correction class, affected surfaces,
   authority, and route.
2. Route an implementation-only bounded correction through Change Execute
   only under existing qualified authority. Route a plan-changing correction
   through Change Update and automatic Plan Review before Change Execute.
   Route strategy to Roadmap Develop and independent outcomes separately.
3. For roadmap-driven work, assess whether plan and delivery still serve the
   roadmap and whether delivery evidence makes roadmap meaning stale. When
   roadmap and plan both require correction, record one end state and route
   Roadmap Develop before dependent Change Update unless owner judgment must
   determine the order.
4. Before a cross-lifecycle roadmap or plan correction, finalize the current
   delivery episode. Roadmap Develop, Change Update, and resumed Change Execute
   open linked successor episodes in dependency order and never amend the
   predecessor.
5. The presiding main-agent context verifies each mutation return. It performs
   bounded review without dispatching a reviewer, may route one further batch
   only for a defect newly introduced or exposed by the consolidated batch,
   and stops after another blocking cycle. A new delivery generation returns
   a frozen packet for a new top-level session; unbounded impact requires
   requalification. Mutation workflows never certify themselves.
6. After both stages are stable, determine acceptance readiness. Present every
   remaining Human Acceptance label with relevant evidence, requested
   observation or decision, expected result, and safe alternatives. Accept a
   combined response or guide the owner item by item. Preserve unaffected
   results and never infer acceptance.

## Permitted writes

- Write only review-owned `findings.md` entries when material items exist,
  review and acceptance results in `evidence.md`, and safe episode
  checkpointing under the exact `review-record-and-checkpoint-only`
  permission.
- Do not edit planning, implementation, delivered documentation, accepted
  specs, roadmap strategy, tasks, or archives; do not push or publish.

## Validation and evidence

- Record Verify results, profile and harness, requested and actual selectors
  when known, fallback, mode, sources, Stage 2 dispositions, bidirectional
  roadmap alignment, evidence verification, acceptance status, and
  limitations.
- Re-read the complete delivery against the approved plan, roadmap trace,
  tasks, stable evidence labels, applicable standards, and every changed or
  directly affected surface.
- Run strict OpenSpec validation, focused delivery checks, link and scope
  checks, and `git diff --check`.

## Checkpoint

- Apply the operations standard's episode-atomic explicit-path checkpoint.
- Fold review-owned records into the safe unpublished `execute:` provisional
  tip; do not create an intermediate review-record commit. Before amendment
  verify expected `HEAD`, tree and parent, no publication ref or dependent
  commit, exact path scope, reliable base and dependencies, focused
  validation, and `git diff --check`. Preserve the execution message and fail
  closed otherwise.
- Report episode id, delivery generation, session label, immutable base, final
  tree and commit, predecessor/successor links, findings, evidence,
  acceptance, limitations, and unrelated dirt. A manually requested
  record-only review may create one `review:` episode commit.

## Stop and next action

- Stop only at a stable reviewed result awaiting or resolving Human
  Acceptance, one exact correction or owner decision, or a concrete blocker.
- After passing review and explicit acceptance of every required label, the
  one eligible next action is separately invoked
  `change-complete <change>`.
- Do not complete, synchronize, archive, mutate roadmap state, begin successor
  work, push, or publish. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
