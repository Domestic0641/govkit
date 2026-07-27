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
  its project-first documentation architecture, lifecycle, and context-budget
  decisions.
- **Roadmap item:** Add documentation management.
- **Intended outcome:** Lifecycle wrappers consistently plan, implement,
  independently review, and completion-check documentation through one shared
  standard, one default map, one common plan contract, and an optional
  project-owned overlay; one narrow skill supports explicit standalone
  documentation work.
- **Dependencies and past context:** `add-change-delivery-actions`,
  `repair-roadmap-transition-recovery`, and `simplify-governance-controls` are
  accepted and archived. Their current lifecycle, recovery, authority,
  overlap, task-ledger, remediation, and acceptance behavior is the baseline
  this change must preserve.
- **Future integration:** `add-change-fast-workflow` follows this roadmap item
  and has a complete active plan that overlaps distribution, skill-count, and
  documentation surfaces. Installation and upgrade will later distribute this
  completed documentation behavior. All three remain outside this change.
- **Primary real-use proof:** Apply the common documentation plan first to
  ordinary project-owned documentation and entry points, where the kit's
  default map should be sufficient. Then use this self-hosting repository's
  project-owned overlay only for its exceptional need to distinguish
  maintainers' project documentation from reusable kit documentation, and
  have fresh review audit both results without editing them.
- **Human acceptance:** The owner can see that an ordinary project uses the
  default map without extra configuration, locate this repository's exceptional
  overlay from both human and agent entry points, trace a representative
  concept to one canonical owner, distinguish project documentation from kit
  and lifecycle artifacts, and invoke a focused standalone documentation
  action without starting a lifecycle phase or expanding into a
  repository-wide inventory.
- **Non-goals:** A second lifecycle router, four phase-specific documentation
  skills, installer or sync behavior, documentation generation, an exhaustive
  inventory, governance-artifact mutation by the documentation service,
  review-time remediation, completion-time replacement review, or edits to an
  installed kit outside installation or upgrade authority.

## What Changes

- Extend the universal documentation standard with one concise documentation
  plan contract covering every scope element and the actions `ADD`, `UPDATE`,
  `MOVE`, `DELETE`, `SPLIT`, and `NONE`.
- Keep only generic class-to-location routing, path examples, entry-point
  roles, and overlay mechanics in the default documentation map. Consolidate
  general classification, canonicality, navigation, link-maintenance, and
  authority rules in the documentation standard.
- Present that map in visibly separate sections for project-owned
  documentation, installed-kit content that is read-only during project work,
  and OpenSpec or roadmap records governed by their own lifecycle owners.
- Allow a project-owned `docs/documentation-map.md` overlay only when actual
  audiences, locations, publication rules, validation, context-loading needs,
  or significant local navigation warrant it. Put this repository's named
  kit-document entry points in that overlay rather than the reusable map.
- Treat the default and overlay as authoritative routing rules, not closed
  folder allowlists or exhaustive file catalogs. Let the overlay also link
  significant entry points when that improves human or agent navigation.
- Make project-owned documentation the normal target. Reusable kit
  documentation is a separate owner class used by kit source maintenance, not
  the default model for consumer-project documentation work.
- State prominently that `.openspec-kit/` and `.agents/skills/` are read-only
  during consumer-project work. Direct edits require a governed governance-kit
  source-maintenance target; installation and upgrade may only synchronize an
  exact authorized kit version.
- Give each lifecycle wrapper only its phase-specific duty: initiation plans,
  Update reconciles material plan changes, execution implements and records
  deviations, review independently audits, and completion requires the
  reviewed documentation result.
- Add a narrow `manage-documentation` supporting skill for an explicitly
  authorized project map or focused standalone sweep. It uses prompt-driven
  governance with `Phase: None`; it does not route lifecycle phases or own
  OpenSpec and roadmap mutations.
- Add concise human orientation for the capability and a real project-owned
  documentation map for this self-hosting repository. Link that map from both
  the human front door (`README.md`) and the agent front door (`AGENTS.md`)
  because it routes documents for both audiences.
- Preserve the current accepted lifecycle behavior while adding only the
  documentation responsibilities defined by this change. Reconcile the active
  fast-workflow plan's later overlapping surfaces without implementing it.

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
- Updates `.openspec-kit/standards/documentation.md` as the owner of reusable
  documentation behavior and narrows
  `.openspec-kit/standards/documentation-map.md` to placement and overlay
  mechanics.
- Adds a focused human guide under `.openspec-kit/docs/`, updates kit
  orientation, and adds this source repository's project-owned
  `docs/documentation-map.md` plus root `README.md` and project-owned
  `AGENTS.md` links.
- Modifies six accepted capabilities through delta specs. No application
  runtime, API, package dependency, generated documentation system, controller,
  or distribution engine is introduced.

## Evidence and Acceptance Plan

### Automated Evidence

#### AE-1 — The plan covers documentation without becoming an inventory

- **Check:** Reconcile the delivered diff against the common documentation
  plan and run focused duplicate-definition, stale-link, and strict OpenSpec
  validation checks.
- **Expected result:** Every scope element has one action or justified `NONE`,
  each durable concept has one canonical owner, affected consumers resolve,
  and strict validation passes.

#### AE-2 — Ordinary projects remain the default

- **Check:** Exercise a representative consumer-project change against the
  default documentation map before applying this repository's overlay.
- **Expected result:** Project behavior routes to project-owned documentation,
  no overlay is required when default locations suffice, and installed kit
  files remain read-only and outside the ordinary documentation write set;
  desired kit edits route to governed source maintenance.

#### AE-3 — Current lifecycle and distribution behavior is preserved

- **Check:** Compare every changed wrapper and accepted-spec delta with the
  current accepted lifecycle baseline, enumerate the distributable skill set,
  inspect the active fast-workflow overlap, and run `git diff --check`.
- **Expected result:** Documentation duties are additive, no existing
  authority or stop condition is lost, this checkpoint contains exactly seven
  delivered skills, and later fast-workflow work remains independently
  governed.

### Human Acceptance

#### HA-1 — Documentation routing is useful for an ordinary project

- **Observation or decision:** Review the default-project walkthrough and
  decide whether a project owner can tell what documentation to update without
  learning this repository's self-hosting structure or creating an overlay.
- **Expected result:** The default feels project-first, small, and directly
  usable.
- **Timing:** After independent review

#### HA-2 — The self-hosting exception is discoverable and clear

- **Observation or decision:** Follow the root `README.md` and project-owned
  `AGENTS.md` links to the repository overlay, trace one concept to its owner,
  and inspect the focused standalone action boundary.
- **Expected result:** Human and agent entry points both expose the map; the
  map clearly separates project, kit, and lifecycle documents without
  duplication; the standalone action does not imply lifecycle or installed-kit
  mutation authority.
- **Timing:** After independent review

## Approval Status

The owner authorized this plan-only reconciliation by requesting a full
surface re-audit and updates that make ordinary project documentation primary,
use a self-hosting overlay for this repository, link that map from
`AGENTS.md`, clarify the upstream-workflow section, remove future-capability
claims from specifications, and make the maps' routing, navigation, and
permission roles explicit. The owner then clarified that self-host-specific
document listings belong in the project overlay and general documentation
guidance belongs in the documentation standard rather than the placement map.
The owner further required the standard to state unambiguously that installed
kit files are not edited during consumer-project work unless the governed
target is governance-kit source maintenance, with exact installation or
upgrade synchronization kept separate. The owner then confirmed that the
default map must visibly split kit documents from project-owned documentation
and position the installed-kit section as read-only for project work.
Execution remains pending. Invoking
`change-execute add-documentation-management` for this complete unchanged
checkpointed revision constitutes plan-and-execute approval.
