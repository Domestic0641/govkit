## Why

The source repository can now create and correct owner-approved OpenSpec plans,
but it still lacks the governed delivery actions needed to carry one approved
change through implementation, independent review, human acceptance, accepted
specification synchronization, archive, and roadmap completion. Adding those
actions now completes the self-hosted change lifecycle while preserving the
kit's explicit authority boundaries and lightweight architecture.

## Roadmap Trace

- **Objective:** Deliver a complete, lightweight governance kit for project
  owners and coding agents maintaining AI-assisted software projects.
- **Canonical roadmap:** [OpenSpec Governance Kit v1 roadmap](../../../roadmaps/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** [OpenSpec Governance Kit v1 brief](../../../roadmaps/openspec-governance-kit-v1-brief.md).
- **Planning research:** [Delivery-actions planning research](research.md).
- **Roadmap item:** Add change delivery actions.
- **Intended outcome:** `change-execute`, `change-review`, and
  `change-complete` can carry one approved change through uninterrupted
  delivery, durable findings, human acceptance, specification synchronization,
  archive, and roadmap status update.
- **Primary real-use scenario:** Implement this actual
  `add-change-delivery-actions` change in the source repository, then use the
  newly built delivery actions on the same active change for its remaining
  execution evidence, a fresh-session independent review, any real
  owner-approved planning correction, a human-acceptance block and later pass,
  and completion that stops without initiating the next roadmap item.
- **Human acceptance:** The owner observes that execution completes the
  approved implementation without arbitrary pauses; review is independent,
  findings-led, and does not edit implementation; acceptance remains an
  explicit human decision; completion synchronizes and archives only after
  review and acceptance pass; roadmap status changes are mechanical and
  visible; and every action stops at its declared boundary.
- **Dependencies and past context:** The completed
  `add-change-planning-actions` implementation supplies governed-state
  qualification, owner-approved initiation, bounded correction, shared
  documentation routing, support-record, checkpoint, and handoff contracts.
  The owner approved a narrow sequencing exception on 2026-07-26 so this real
  successor plan can provide the deferred initiation evidence before the
  predecessor archives. That exception authorizes planning only: the
  predecessor must still be completed, synchronized, and archived before
  delivery implementation begins.
- **Future integration:** The result must provide the execution,
  independent-review, acceptance, completion, and archive boundaries later
  inherited by `manage-documentation`, installation, upgrade, and improvement
  capture without implementing those later outcomes.
- **Non-goals:** Documentation-management automation, toolkit installation or
  upgrade, improvement routing, release automation, lifecycle databases,
  controllers, hidden phase state, default managed worktrees, synthetic
  acceptance repositories, automatic successor initiation, or implementation
  of this delivery plan during initiation.

## Approval Status

Pending owner review of the complete proposal, design, specifications, tasks,
research record, exception treatment, and exact checkpoint paths. The coherent
pending plan is checkpointed automatically. After the predecessor completion
gate closes, invoking `change-execute add-change-delivery-actions` approves the
current complete unchanged plan and begins Apply without a separate `approved`
response. The sequencing exception authorizes early planning only and is not
delivery authority.

## What Changes

- Add `change-execute` as the sole delivery phase allowed to approve and
  implement the current complete unchanged pending plan. It reconstructs
  authority from durable artifacts, records plan-and-execute approval and the
  authorized planning transition, completes implementation, documentation,
  validation, evidence, and approved embedded planning corrections, and stops
  before independent review.
- Add `change-review` as a fresh, independent assessment of plan fidelity,
  implementation correctness, simplicity, documentation, evidence, and human
  acceptance readiness. It records durable findings without editing
  implementation and supports one explicitly approved
  plan-and-remediate-and-re-review sequence when correction is needed.
- Add `change-complete` as the guarded completion action. It requires complete
  implementation, passing independent review, resolved findings, and explicit
  human acceptance before synchronizing accepted specifications, archiving the
  OpenSpec change, performing the authorized mechanical roadmap transition,
  and stopping before any successor action.
- Define exact qualification, authority inheritance, continuation, canonical
  stops, support-record, explicit-path checkpoint, failure, rollback, and
  handoff behavior for all three delivery actions without adding a controller
  or hidden lifecycle state.
- Require every safe state-changing delivery-wrapper handoff to create one
  local commit containing only reviewed action-owned paths; never infer push,
  publication, deployment, destructive recovery, or unrelated-path authority.
- Require execution and review evidence to name the exercised behavior,
  command or observation, result, relevant path or output, limitation, and
  owner-confirmed facts. Structural checks and fixtures cannot substitute for
  the roadmap's real-use scenario or human judgment.
- Extend the distributable skill surface to include only the three implemented
  delivery workflows alongside the existing planning workflows.
- Document the delivery workflow in concise kit orientation and update
  canonical governance or standards only where a genuinely shared contract
  must change; keep phase-specific procedure in the new skills.
- Prove the actions by using them on this actual change, including a
  fresh-session independent review, a real acceptance stop and later approval,
  and completion that synchronizes, archives, mechanically updates the
  roadmap, and does not start documentation management.

## Capabilities

### New Capabilities

- `change-delivery-actions`: Defines governed execution, independent review,
  human acceptance, remediation, completion, specification synchronization,
  archive, roadmap transition, real-use proof, and delivery-specific stop
  boundaries.

### Modified Capabilities

- `governed-work`: Extends shared authority, continuation, findings,
  acceptance, correction composition, checkpoint, and handoff contracts where
  execution, independent review, and completion need common behavior.
- `distribution-boundary`: Expands the canonical repository-scoped
  distributable skill set to include the three implemented delivery actions
  without changing the two-root payload boundary.

## Impact

- Adds canonical skills under `.agents/skills/change-execute/`,
  `.agents/skills/change-review/`, and `.agents/skills/change-complete/`.
- Updates the focused reusable governance, standards, installed-kit
  orientation, and root routing consumers required to discover and govern the
  delivery actions.
- Updates `.openspec-kit/distribution.txt` only if needed to preserve its
  existing two-entry directory boundary; no manifest or per-file inventory is
  introduced.
- Adds a new `change-delivery-actions` specification and deltas for
  `governed-work` and `distribution-boundary`.
- Uses ordinary Markdown skills and OpenSpec artifacts only. It adds no
  application runtime, external API, product dependency, consumer-project
  write, deployment behavior, or release mechanism.
