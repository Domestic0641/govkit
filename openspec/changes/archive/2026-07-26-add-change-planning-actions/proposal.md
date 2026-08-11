## Why

The active roadmap now needs a trustworthy, self-hosted route from one clear
roadmap item to an apply-ready OpenSpec change, plus a bounded way to correct
that plan when new information, owner feedback, observed behavior, or a changed
owner preference requires a material revision. Adding these planning actions
now gives every later toolkit change durable scope, proof, and owner-control
boundaries without introducing a lifecycle controller.

## Roadmap Trace

- **Objective:** Deliver a complete, lightweight governance kit for project
  owners and coding agents maintaining AI-assisted software projects.
- **Canonical roadmap:** [OpenSpec Governance Kit v1 roadmap](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** [OpenSpec Governance Kit v1 brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md).
- **Roadmap item:** Add change planning actions.
- **Intended outcome:** `change-initiate` turns one clear roadmap item into an
  checkpointed apply-ready OpenSpec change whose current unchanged plan can be
  approved by invoking `change-execute`, while `change-update` provides a
  secondary outcome-preserving revision mechanism when real learning or owner
  feedback requires approved planning artifacts to change materially.
- **Primary real-use scenario:** Implement this change in the source
  repository, use the approved bootstrap exception to invoke
  `change-initiate` on the actual `add-change-delivery-actions` item while it
  remains Proposed, then complete this change before activating delivery.
  Exercise `change-update` only on a genuine outcome-preserving revision; do
  not manufacture a correction.
- **Human acceptance:** The owner observes discovery, readable boundaries,
  plan fidelity to the roadmap and brief, approval control, reconstruction
  from durable artifacts, explicit Git checkpoint reporting, and each
  exercised planning action stopping at its boundary.
- **Dependencies and past context:** The completed and archived
  `establish-governance-core` change supplies the accepted governance,
  standards, distribution boundary, roadmap model, bootstrap evidence, and
  lessons that this change extends.
- **Future integration:** The result must make
  `add-change-delivery-actions` honestly plan-ready without implementing its
  execution, review, or completion behavior. Later lifecycle actions must be
  able to reconstruct this change from the roadmap, linked brief, accepted
  specs, change artifacts, evidence, and Git history.
- **Non-goals:** Delivery actions, documentation-management automation,
  installation or runtime work, lifecycle state, controllers, synthetic
  acceptance repositories, and automatic transitions.

## What Changes

- Add a `change-initiate` repository skill that selects the appropriate
  upstream OpenSpec planning workflow, creates and reconciles every artifact
  needed for Apply, accepts owner feedback until the plan is satisfactory,
  checkpoints each coherent pending version, and stops before implementation.
  Invoking `change-execute` approves the current unchanged plan and continues
  without a separate approval turn. It uses Propose by default for clear new changes,
  Explore when material uncertainty remains, New plus Continue only when
  artifact-level review has decision value, and Fast-forward to finish a
  scaffolded or partially planned change once the remainder is clear.
- Add a secondary governed `change-update` repository skill around upstream
  OpenSpec Update. Execution or review may use it internally
  only after the owner approves one consolidated revision set that preserves
  the change outcome, roadmap fit, and coherent change boundary; a
  user or agent may invoke it separately after a phase stops or when a fresh
  session is valuable. It is not a normal lifecycle phase and never runs
  automatically without approval.
- Require every correction proposal to declare whether approval is plan-only
  or plan-and-execute. Preserve Update itself as a planning-only subphase, but
  let one explicit combined approval authorize planning reconciliation plus
  the exact resulting implementation or review-remediation sequence without a
  redundant intermediate approval. Stop again only for a canonical blocker or
  a newly discovered material consequence outside that approved set.
- Make the canonical roadmap and linked support material primary inputs to
  roadmap-driven initiation and correction. Require the resulting change to
  advance the objective, consume completed predecessor context, respect current
  dependencies and conflict surfaces, and enable rather than pre-implement
  later roadmap items. On formal initiation entry, mechanically move a normally
  eligible selected item from Ready to Active; preserve any recorded bootstrap
  exception that permits early planning without activation.
- Require roadmap-driven proposals to preserve the objective, item, intended
  outcome, primary real-use scenario, human acceptance, dependencies, future
  integration, and non-goals; require standalone changes to state that they
  are change-driven.
- Clarify the shared governance contract once, rather than repeating it in
  every skill or guide: the current request selects a candidate workflow and
  allows a read-only target check; the selected skill establishes an
  eligible target and roadmap relationship before formal phase entry and mode
  selection. Roadmap development is roadmap-driven; a change-targeting phase is
  roadmap-driven only for a durably roadmap-linked change and otherwise
  change-driven; without a governed phase, work is prompt-driven. Repository
  and OpenSpec status supply evidence but never activate a session phase by
  themselves.
- Make every response and action attributable to one governed state. Treat
  prompt-driven as the governed fallback rather than an ungoverned escape,
  constrain prompt-driven writes to exact small reversible authority, and
  require an explicit recorded bypass when consequential work is deliberately
  kept outside its normal planning skill. Link the installed governed-skill entry
  points from governance.
- Keep the state and checkpoint-status schema canonical in governance. Require
  each governed skill to declare its checked target before state-changing phase work, and
  require the always-loaded managed `AGENTS.md` block to trigger the same state
  footer on every final response. Skills, standards, READMEs, guides, and
  project briefs reference the canonical contract instead of repeating it.
- Keep governance limited to the shared state decision path, universal
  approval and scope rules, stops, safety, communication, and footer. Route
  correction, remediation, checkpoint, handoff, roadmap-model, and
  documentation-placement procedure to their canonical skills or standards.
- Require all agent communication to lead with the outcome or decision, use
  familiar words, define necessary terms, remain scannable, and omit
  repetition or routine narration that does not help someone act, decide, or
  verify. Keep this universal rule canonical in governance.
- Keep concise human roadmap orientation in the kit README and canonical
  machine-readable roadmap rules in `standards/roadmaps.md`; remove the
  mixed-audience roadmap guide and update its consumers.
- Add a documentation ownership router that distinguishes reusable
  distributable-kit documentation under `.openspec-kit/`, project-specific
  documentation under the default `/docs` map, exact OpenSpec and roadmap
  lifecycle records, and dual-audience changes that require deliberate linked
  updates rather than mixed ownership or copied prose. Keep shared authoring
  rules separate from the default documentation map. Define
  `docs/documentation-map.md` as an optional project-owned overlay for real
  local complexity or divergence without creating it ceremonially.
- Keep `GOVERNANCE.md` focused on governed-state establishment, authority,
  modes, continuation, stops, safety, and the final footer. Route durable
  support-record, explicit-path checkpoint, and detailed handoff procedure to
  one linked operational standard loaded by the workflows that need it.
- Make prompt-driven escalation proportional and explicit: small bounded
  maintenance may remain prompt-driven, durable changes to core project
  functionality or public behavior normally route to `change-initiate`, and
  multi-change strategic direction routes to `roadmap-develop` unless the
  owner records an explicit bypass.
- Make completed change initiation terminal for its selected change. Unfinished
  initial planning and owner feedback may continue within initiation; invoking
  `change-execute` approves the current complete unchanged plan, records the
  planning transition, and continues to Apply without another routine approval.
  Later material revisions to an approved plan route to `change-update`, and
  questions alone remain prompt-driven.
- Make risk-driven validation, documentation coverage, real-use proof, human
  acceptance, and explicit non-goals part of the apply-readiness quality gate.
- Permit proportionate change-local `research.md`, findings, and evidence files
  when detailed background would clutter the task ledger. Keep `tasks.md`
  focused on executable work and concise links or status, without adding hidden
  lifecycle state or ceremonial support files.
- Require a complete explicit-path Git checkpoint: starting branch, commit,
  staged, unstaged, and untracked state; exact allowed paths; final changed-path
  and diff review; focused validation; automatic action-owned staging and
  staged-diff inspection at each safe state-changing skill handoff;
  unrelated-work protection; one local checkpoint commit; and no implied push
  or publication authority.
- Extend the distributable skill boundary to include the two new planning
  actions alongside `roadmap-develop`, while retaining the existing two-entry,
  human-auditable payload model.
- Document and validate the planning workflows through focused structural
  checks and real use in this repository. Operational proof uses the actual
  `add-change-delivery-actions` plan created under the owner-approved
  pre-archive exception and genuine owner-driven corrections to this change.
  Fresh owner observation remains required whenever later feedback invalidates
  a prior readability or usability acceptance claim.
- Exclude delivery-skill implementation, review completion,
  documentation-management automation,
  installation, runtime, controller, hidden phase-state, synthetic acceptance
  repository, and unapproved automatic next-action behavior.

## Capabilities

### New Capabilities

- `change-planning-actions`: Defines owner-approved change initiation,
  secondary outcome-preserving planning revision, roadmap-derived scope,
  adaptive upstream-workflow routing, planning research, apply-readiness,
  real use, and planning-specific stop boundaries.

### Modified Capabilities

- `governed-work`: Clarifies authority-derived skill phases, roadmap/change/
  prompt routing, phase-transition declarations, every-response state footers,
  follow-up continuity, proportionate change-local records, canonical handoffs,
  and the shared explicit-path Git checkpoint so phase skills can reference one
  contract instead of duplicating it.
- `distribution-boundary`: Expands the canonical repository-scoped
  distributable skill set and its directory entry to include `change-initiate`
  and `change-update` without adding a manifest or per-file inventory.

## Impact

- Adds canonical skills under `.agents/skills/change-initiate/` and
  `.agents/skills/change-update/`.
- Updates `.openspec-kit/distribution.txt` and focused kit documentation so the
  new planning actions are discoverable and auditable.
- Updates canonical governance, the managed `AGENTS.md` routing block,
  change-boundary and documentation guidance, roadmap guidance, and the
  roadmap brief so future governed skills derive mode and phase from owner authority
  consistently, compose explicitly approved planning and execution authority,
  route documentation through a concrete default map and optional
  project-owned overlay, and report the
  current state at every handoff.
- Adds focused documentation-map and operations/handoff standards without
  changing the two-root distribution boundary.
- Establishes conventions for optional research, findings, and evidence files
  inside active change directories without changing the OpenSpec schema.
- Adds delta requirements under `openspec/specs/` through this change; no
  application runtime, external API, product dependency, consumer-project file,
  or roadmap strategy is changed.
