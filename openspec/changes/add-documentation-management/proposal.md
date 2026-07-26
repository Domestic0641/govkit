## Why

Documentation is a primary part of an agent-engineered project's working
context, but the delivered lifecycle does not yet require one consistent,
non-redundant documentation plan from initiation through completion. This
change adds that service now, while the lifecycle boundaries are established
and before the kit is installed into consumer projects.

## Roadmap Trace

- **Objective:** Deliver a complete, lightweight governance kit for project
  owners and coding agents maintaining AI-assisted software projects.
- **Canonical roadmap:** [OpenSpec Governance Kit v1
  roadmap](../../../roadmaps/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** [OpenSpec Governance Kit v1
  brief](../../../roadmaps/openspec-governance-kit-v1-brief.md), especially
  its documentation architecture, lifecycle, context-budget, Dagster ETL
  precedent, and parallel-transition-recovery decisions.
- **Roadmap item:** Add documentation management.
- **Intended outcome:** Lifecycle wrappers consistently plan, implement,
  independently review, and completion-check documentation through one shared
  standard, one default map, one common plan contract, and an optional
  project-owned overlay; one narrow skill supports explicit standalone
  documentation work.
- **Dependencies and past context:** `add-change-delivery-actions` is accepted
  and archived. `repair-roadmap-transition-recovery` is an independent active
  correction whose initiation and completion contracts must be preserved when
  this change later composes edits to shared lifecycle files.
- **Future integration:** Installation and upgrade will distribute this
  completed documentation behavior. They remain outside this change.
- **Primary real-use proof:** Apply the common documentation plan to this
  change's own kit and source-project surfaces, including a justified
  source-project overlay; then have fresh review audit the resulting
  documentation without editing it.
- **Human acceptance:** The owner can locate the documentation entry points,
  see that a representative concept has one canonical owner rather than
  repeated prose, understand the difference between project documentation and
  governance artifacts, and invoke a focused standalone documentation action
  without starting a lifecycle phase or expanding into a repository-wide
  inventory.
- **Non-goals:** A second lifecycle router, four phase-specific documentation
  skills, installer or sync behavior, documentation generation, an exhaustive
  inventory, governance-artifact mutation by the documentation service,
  review-time remediation, completion-time replacement review, or edits to an
  installed kit outside installation or upgrade authority.

## What Changes

- Extend the universal documentation standard with one concise documentation
  plan contract covering every scope element and the actions `ADD`, `UPDATE`,
  `MOVE`, `DELETE`, `SPLIT`, and `NONE`.
- Keep placement in the default documentation map and allow a project-owned
  `docs/documentation-map.md` overlay only when actual audiences, locations,
  publication rules, validation, or context-loading needs warrant it.
- Give each lifecycle wrapper only its phase-specific duty: initiation plans,
  Update reconciles material plan changes, execution implements and records
  deviations, review independently audits, and completion requires the
  reviewed documentation result.
- Add a narrow `manage-documentation` supporting skill for an explicitly
  authorized project map or focused standalone sweep. It uses prompt-driven
  governance with `Phase: None`; it does not route lifecycle phases or own
  OpenSpec and roadmap mutations.
- Add concise human orientation for the capability and a real project-owned
  documentation map for this self-hosting repository, linking rather than
  copying canonical rules.
- Preserve and compose the active transition-recovery behavior in every shared
  wrapper and accepted-spec surface; parallel eligibility never authorizes
  overwriting its work.

## Capabilities

### New Capabilities

- `documentation-management`: Defines the common documentation plan,
  ownership and placement application, lifecycle integration boundary,
  context-bounded loading, and the focused standalone documentation action.

### Modified Capabilities

- `change-initiation`: Requires a documentation impact decision for every
  planned scope element.
- `change-update`: Reconciles the documentation plan when an approved material
  correction changes documentation obligations.
- `change-execution`: Implements and reconciles the approved documentation
  plan as part of uninterrupted delivery.
- `change-review`: Independently audits the delivered documentation for
  completeness, accuracy, placement, clarity, concision, coherence, and
  non-duplication.
- `change-completion`: Requires current passing review evidence for the
  documentation result and performs no fallback documentation sweep.
- `distribution-boundary`: Adds the delivered `manage-documentation` skill to
  the canonical distributable skill set.

## Impact

- Adds `.agents/skills/manage-documentation/SKILL.md` and makes focused edits
  to the five change-lifecycle wrapper skills.
- Updates `.openspec-kit/standards/documentation.md` and, only where needed for
  project overlays and context loading,
  `.openspec-kit/standards/documentation-map.md`.
- Adds a focused human guide under `.openspec-kit/docs/`, updates kit
  orientation, and adds this source repository's project-owned
  `docs/documentation-map.md` plus its root README link.
- Modifies six accepted capabilities through delta specs. No application
  runtime, API, package dependency, generated documentation system, controller,
  or distribution engine is introduced.

## Approval Status

Pending. Invoking `change-execute add-documentation-management` for this
complete unchanged checkpointed plan constitutes plan-and-execute approval.
