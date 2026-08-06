---
name: change-update
description: Apply one qualified correction to an existing complete OpenSpec plan and return an exact scope packet to Plan Review.
---

# Update a complete change plan

## Eligibility and inputs

- Use only for an authorized correction to one existing complete plan, before
  or after execution begins. Use Change Initiate for incomplete planning.
- The correction originates in governed Stage 2: Plan Review for a
  pre-execution complete plan or plan-changing input preserved by active
  Change Execute, or Change Review when completed delivery exposes a plan
  defect. Governance may also supply an exact qualified correction packet
  directly.
- Change Update applies the qualified mutation and checks its work. It does not
  own Stage 2 assessment, disposition, review, delivery, or the decision that
  the corrected plan is stable.
- Run `openspec status --change <name> --json` and compose installed
  `openspec-update-change` for artifact discovery and mechanics.

## Required context

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading Governance; otherwise read
  Governance's [frame and route procedure](../../../.openspec-kit/GOVERNANCE.md#establish-the-frame-once-and-process-later-messages-within-it)
  for correction authority, lifecycle route, declaration, stops, and footer.
- Run status and read the complete plan, roadmap trace, records, history,
  overlap, and qualified correction packet, including its source review and
  ultimate return route.

## Consult when applicable

A listed reference is required when its stated trigger applies; otherwise do
not load it merely because it is listed.

- The change-boundary standard's [correction test](../../../.openspec-kit/standards/change-boundaries.md#decide-whether-a-correction-stays-in-this-change):
  whether the proposed correction remains within the current change.
- The review standard's [Stage 2 route](../../../.openspec-kit/standards/review-and-response.md#decide-authority-and-route-corrections)
  and [automatic entry](../../../.openspec-kit/standards/review-and-response.md#enter-the-owning-review):
  exact correction packet and Plan Review return.
- The roadmap standard's [roadmap-impact taxonomy](../../../.openspec-kit/standards/roadmaps.md#decide-whether-a-review-response-changes-the-roadmap):
  no roadmap change, roadmap-layer effects, and standalone deferral.
- The [architecture rules](../../../.openspec-kit/standards/architecture-and-design.md#architecture-and-design),
  [documentation planning rules](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change),
  and [evidence completion rules](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion):
  coherent plan, documentation, proof, and risk.
- The operations standard's [overlap](../../../.openspec-kit/standards/operations-and-handoffs.md#resolve-overlap-proportionally),
  [archive-applicability protocol](../../../.openspec-kit/standards/operations-and-handoffs.md#verify-delta-archive-applicability),
  and [checkpoint procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run):
  changed delta plans, records, working commit, cross-owner successor, and
  handoff.
- Installed `openspec-update-change`: schema artifact discovery and update
  mechanics; it creates no Governance Kit phase.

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
2. Invoke `openspec-update-change`, follow its artifact discovery and revision
   instructions, and reconcile every affected proposal, requirement,
   design, task, documentation, evidence, acceptance, dependency, risk, record,
   and roadmap-trace surface. Edit only existing planning artifacts. Keep
   corrected detailed meaning canonical in the initiated change and do not
   bundle a roadmap edit to mirror it. If any roadmap-layer fact—objective,
   item identity/link, sequence, dependency, lifecycle status, inter-item
   boundary, or later-item relationship—changes or is uncertain, recommend
   Roadmap Develop and ask `update now` or
   `defer/skip`. `Now` routes the roadmap-layer effect before fit is claimed.
   `Defer/skip` records exact standalone divergence, claims no current roadmap
   fit, and applies no roadmap lifecycle effect.
3. Preserve stable labels and unaffected decisions. Stop for any unqualified
   consequence.
4. When the correction changes a delta specification, apply Operations'
   archive-applicability protocol before checkpointing and include its result
   in the Plan Review packet.
5. Validate every mutation. For successive corrections to the same unpublished
   plan, amend its existing governed working commit through stability. If it is
   published, depended on, or otherwise unsafe to amend, preserve it and put
   all remaining corrections in one explicitly linked consolidated successor.
6. Return every plan mutation first to Plan Review with:
   - immutable run base and current working commit/tree;
   - prior/current checkpoints and predecessor/successor links;
   - implemented finding labels;
   - exact changed paths and directly affected context;
   - invalidated/preserved proof, acceptance, dependency, failure/recovery,
     security, permission, external-effect, and risk claims;
   - limitations and uncertainty.
   Plan Review Preflight verifies these facts, classifies the review scope, and
   selects Stage 1; Change Update does not make those review decisions.
   Preserve the ultimate source-review route. When Change Review supplied the
   correction, stable Plan Review gates Change Execute remediation, whose
   completed delivery returns automatically to that originating Change Review.

## Writes, validation, and checkpoint

- Edit only existing plan artifacts and lifecycle-appropriate
  `plan-review.md`, `findings.md`, and `evidence.md` within the qualified set.
  Do not implement, mutate roadmap strategy,
  review, accept, complete, archive, push, or publish.
- Re-read affected plan coherence and run strict OpenSpec validation, focused
  checks, and `git diff --check`.
- Follow Operations for one governed plan-correction run. Supply exact paths,
  dependencies, `update:` message, handoff, amendment-safety evidence, and
  stops. Do not create one commit per correction.

## Stop and return

Every plan mutation returns automatically to Plan Review. No-change and
implementation-only assessment belongs to shared Stage 2 and produces no
Update run. Execution may resume only after stable Plan Review and applicable
authority. End with the Governance footer.
