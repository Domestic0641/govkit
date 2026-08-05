---
name: change-update
description: Apply one qualified correction to an existing complete OpenSpec plan and return an exact scope packet to Plan Review.
---

# Update a complete change plan

## Eligibility and inputs

- Use only for an authorized correction to one existing complete plan, before
  or after execution begins. Use Change Initiate for incomplete planning.
- Change Update is mutation-only: it does not own Stage 2 assessment,
  disposition, review, delivery, or certification.
- Run `openspec status --change <name> --json` and compose installed
  `openspec-update-change` for artifact discovery and mechanics.

## Load these rules

- Root `AGENTS.md` and Governance when required: correction authority,
  lifecycle route, canonical declaration, stops, and footer.
- `.openspec-kit/standards/change-boundaries.md`: protected plan boundary, return identity,
  and same-session continuation.
- `.openspec-kit/standards/review-and-response.md`: exact Stage 2 correction packet and
  automatic Plan Review return.
- `.openspec-kit/standards/roadmaps.md`: support-only, item-local, and strategic effects.
- `.openspec-kit/standards/architecture-and-design.md`,
  `.openspec-kit/standards/documentation.md`, and
  `.openspec-kit/standards/testing-and-evidence.md`: coherent plan, documentation, proof, and risk.
- `.openspec-kit/standards/operations-and-handoffs.md`: overlap, records, working commit,
  cross-owner successor, and handoff.
- Installed `openspec-update-change`: schema artifact discovery and update
  mechanics; it creates no Governance Kit phase.
- The complete plan, roadmap trace, records, history, overlap, and qualified
  correction packet: exact permitted mutation and affected context.

## Authority gate and declaration

Pass only when Stage 2 or Governance has supplied the exact
target, protected-meaning effect, classification, authority, affected existing
paths, validation, evidence dependencies, and return route. Return raw Question
or Feedback to its review owner without mutation.

Before mutation emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with these exact values:

- **Phase:** `<update or the embedding parent phase>`
- **Lifecycle position / gate:** complete plan under qualified correction
- **Approval evidence:** `<exact Stage 2 or Governance correction authority>`
- **Mode:** `<change-driven or roadmap-driven>`
- **Change / roadmap:** `<change and roadmap item, or standalone change>`
- **Approved scope:** `<exact existing planning and record paths/effects>`
- **Checkpoint / commit:** `<trusted plan checkpoint and current status>`

## Procedure

1. Verify the qualified correction packet and that no unresolved strategic
   choice, independent outcome, path, effect, or risk remains.
2. Follow upstream Update and reconcile every affected proposal, requirement,
   design, task, documentation, evidence, acceptance, dependency, risk, record,
   and roadmap-trace surface. Edit only existing planning artifacts.
   For roadmap-driven work, carry an item-local roadmap projection only when
   the roadmap standard's exact protected relationships remain unchanged;
   route support-only or strategic effects to their roadmap owner.
3. Preserve stable labels and unaffected decisions. Stop for any unqualified
   consequence.
4. Validate every mutation and create the `update:` working commit through
   Operations.
5. Return automatically to Plan Review with:
   - immutable run base and current working commit/tree;
   - prior/current checkpoints and predecessor/successor links;
   - implemented finding labels;
   - exact changed paths and directly affected context;
   - invalidated/preserved proof, acceptance, dependency, failure/recovery,
     security, permission, external-effect, and risk claims;
   - limitations/uncertainty; and
   - `bounded run continuation`, `effectively new target — isolated Stage 1
     required`, or `unbounded — requalification required`.

## Writes, validation, and checkpoint

- Edit only existing plan artifacts and lifecycle-appropriate
  `plan-review.md`, `findings.md`, and `evidence.md` within the qualified set.
  Do not implement, mutate roadmap strategy, review, accept, complete, archive,
  push, or publish.
- Re-read affected plan coherence and run strict OpenSpec validation, focused
  checks, and `git diff --check`.
- Follow Operations for one governed workflow run. Supply exact paths,
  dependencies, `update:` message, handoff, and stops. Finalize the predecessor
  before a cross-owner entry; open a linked successor and never amend the
  predecessor.

## Stop and return

Every plan mutation returns automatically to Plan Review. No-change and
implementation-only assessment belongs to shared Stage 2 and produces no
Update run. Execution may resume only after stable Plan Review and applicable
authority. End with the Governance footer.
