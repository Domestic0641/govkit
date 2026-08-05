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
- Read root instructions, Governance when required, change-boundary,
  review/response, operations, architecture, documentation, testing/evidence,
  roadmap, applicable standards, the complete plan, roadmap trace, records,
  history, overlap, and the qualified correction packet.
- Run `openspec status --change <name> --json` and compose installed
  `openspec-update-change` for artifact discovery and mechanics.

## Authority gate and declaration

Pass only when shared-context Stage 2 or Governance has supplied the exact
target, protected-meaning effect, classification, authority, affected existing
paths, validation, evidence dependencies, and return route. Return raw Question
or Feedback to its review owner without mutation.

Declare `Phase: update` (or the embedding parent phase), exact authority,
change/roadmap item, approved planning/record paths, and checkpoint.

## Procedure

1. Verify the qualified correction packet and that no unresolved strategic
   choice, independent outcome, path, effect, or risk remains.
2. Follow upstream Update and reconcile every affected proposal, requirement,
   design, task, documentation, evidence, acceptance, dependency, risk, record,
   and roadmap-trace surface. Edit only existing planning artifacts.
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
   - `bounded run continuation`, `new review version requires isolated Stage
     1`, or `unbounded - requalification required`.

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
