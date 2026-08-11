## Why

Completion of `add-change-delivery-actions` archived the accepted change and
marked its own roadmap item Done, but left its declared dependency-ready
successor Proposed and left the roadmap's next-action pointer stale. That
observed failure makes the existing optional transition language too weak and
leaves later initiation unable to repair an otherwise unambiguous mechanical
miss.

## Roadmap Trace

- **Objective:** Deliver a complete, lightweight governance kit for project
  owners and coding agents maintaining AI-assisted software projects.
- **Canonical roadmap:** [OpenSpec Governance Kit v1 roadmap](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** [OpenSpec Governance Kit v1 brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md).
- **Roadmap item:** Repair roadmap transition recovery.
- **Intended outcome:** `change-complete` deterministically marks the one
  declared dependency-ready successor Ready and updates the roadmap's
  next-action pointer, while `change-initiate` can recover a narrowly evidenced
  missed mechanical readiness transition without rewriting roadmap strategy.
- **Primary real-use scenario:** Implement and complete this change against
  the preserved delivery-transition failure. Because later roadmap development
  already repaired the documentation-management status and pointer, completion
  must mark only this item Done and preserve that independently governed
  item's then-current status, pointer, and action state. A focused boundary
  check must distinguish the historical recoverable stale state from strategic
  ambiguity.
- **Human acceptance:** After independent review, the owner confirms that the
  completion and recovery contracts are deterministic, the expected
  completion mutation will mark only this item Done while preserving and not
  beginning the independently governed documentation-management action, and
  the recovery rule cannot promote a target when dependencies, gates,
  conflicts, or roadmap intent are unclear. Completion records the actual
  non-disturbance result afterward as lifecycle evidence.
- **Dependencies and past context:** `add-change-delivery-actions` is accepted
  and archived. Its approved design and tasks required the ordinary successor
  transition, while the completion checkpoint changed only the delivered
  item's status. Later roadmap development mechanically repaired the
  documentation-management readiness state and pointer before this execution;
  the archived failure remains the evidence for the behavioral correction.
- **Future integration:** Documentation management is independently eligible
  and may proceed under its own governed action. This change does not plan or
  implement its documentation architecture, lifecycle duties, standalone
  skill, or project overlay, and its overlapping lifecycle-wrapper writes must
  be sequenced before concurrent execution.
- **Non-goals:** Strategic roadmap repair, automatic selection among multiple
  credible successors, automatic successor initiation, documentation
  management, a roadmap parser or controller, hidden lifecycle state, a
  generated roadmap inventory, or broad reconciliation of arbitrary stale
  roadmaps.

## Approval Status

Pending. Invoking `change-execute repair-roadmap-transition-recovery` for the
complete unchanged checkpointed plan will constitute plan-and-execute
approval.

## What Changes

- Make the ordinary non-final completion transition mandatory when the roadmap
  declares exactly one successor whose dependencies, gates, conflict state,
  and current status make it mechanically eligible.
- Require that same completion mutation to update the roadmap's canonical
  next-action pointer to the successor's initiation command while stopping
  before that action.
- Keep normal initiation's Ready-to-Active mutation coherent by updating the
  same pointer to the selected change's execution command once its plan is
  apply-ready.
- Let initiation repair a requested target that is still Proposed only when
  accepted change evidence and the current roadmap prove that the target
  missed exactly that mechanical Ready transition.
- Let the owner explicitly override an incomplete-predecessor readiness gate
  for early planning. Record the exact approval, unmet dependency, reason,
  permitted planning effect, and later activation condition without treating
  planning permission as execution or delivery authority.
- Request exact approval when an incomplete predecessor is the only planning
  gate. Route contradictory evidence, multiple credible successors, other
  unmet gates or conflicts, and any change to objective, sequence, boundary,
  or proof to `roadmap-develop`.
- Prove the positive path through this change's real completion and use the
  smallest focused boundary matrix for negative and ambiguous cases.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: Makes the declared eligible-successor transition and
  next-action update deterministic.
- `change-initiation`: Keeps activation and its next-action handoff coherent
  and adds bounded recovery of one unambiguous missed mechanical readiness
  transition plus an explicit owner-approved early-planning override.

## Impact

- Revises `.agents/skills/change-complete/SKILL.md` and
  `.agents/skills/change-initiate/SKILL.md`.
- Revises the accepted `change-completion` and `change-initiation`
  specifications through delta specs.
- Uses this active change, its archived predecessor, and the live roadmap as
  the primary evidence; no product runtime, API, external dependency, roadmap
  parser, controller, or new distributed skill is introduced.
- Keeps detailed behavior in the focused specifications and skills. Existing
  governance, roadmap standards, and README orientation continue to link those
  canonical owners and do not need duplicate transition prose.
