## Why

Documentation is a primary part of an agent-engineered project's working
context, but the delivered lifecycle does not yet require one consistent,
non-redundant documentation plan from initiation through completion. This
change adds that service now, while the lifecycle boundaries are established
and before the kit is installed into projects that will use it.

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
  standard, one default map, one common plan contract, and an optional local
  project map; one narrow skill supports explicit standalone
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
  default map should be sufficient. Then use this source repository's local
  map only for its exceptional need to distinguish
  maintainers' project documentation from reusable kit documentation, and
  have fresh review audit both results without editing them.
- **Human acceptance:** The owner can see that an ordinary project uses the
  default map without extra configuration, locate this repository's exceptional
  local map from both human and agent entry points, trace a representative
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
- Keep only generic location guidance, path examples, entry-point roles, and
  local-map guidance in the default documentation map. Consolidate
  general classification, canonicality, navigation, link-maintenance, and
  authority rules in the documentation standard.
- Present that map in visibly separate sections for project-owned
  documentation, installed-kit content that is read-only during project work,
  and OpenSpec or roadmap records governed by their own lifecycle owners.
- Allow a project-owned `docs/documentation-map.md` only when actual
  audiences, locations, publication rules, validation, context-loading needs,
  or significant local navigation warrant it. Put this repository's named
  kit-document entry points in that local map rather than the reusable map.
- Treat the default and local maps as routing rules, not closed folder
  allowlists or exhaustive file catalogs. Let the local map also link
  significant entry points when that improves human or agent navigation.
- Make project-owned documentation the normal target. Reusable kit
  documentation is a separate owner class used when developing the kit in its
  source repository, not the default model for a project using the kit.
- State once that a project using the kit leaves its installed
  `.openspec-kit/` and `.agents/skills/` files unchanged. Direct edits require
  governed work that develops the kit in its source repository; installation
  and upgrade may only copy an exact authorized kit version.
- Give each lifecycle wrapper only its phase-specific duty: initiation plans,
  Update reconciles material plan changes, execution implements and records
  deviations, review independently audits, and completion requires the
  reviewed documentation result.
- Add a narrow `manage-documentation` supporting skill for an explicitly
  authorized project map or focused standalone sweep. It uses prompt-driven
  governance with `Phase: None`; it does not route lifecycle phases or own
  OpenSpec and roadmap mutations.
- Add concise human orientation for the capability and a real project-owned
  documentation map for this source repository. Link that map from both
  the human front door (`README.md`) and the agent front door (`AGENTS.md`)
  because it routes documents for both audiences.
- Preserve the current accepted lifecycle behavior while adding only the
  documentation responsibilities defined by this change. Reconcile the active
  fast-workflow plan's later overlapping surfaces without implementing it.

## Capabilities

### New Capabilities

- `documentation-management`: Defines the common documentation plan,
  ownership and placement rules, lifecycle integration, clear-writing checks,
  and the focused standalone documentation action.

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
  `.openspec-kit/standards/documentation-map.md` to placement and local-map
  mechanics.
- Adds a focused human guide under `.openspec-kit/docs/`, updates kit
  orientation, and adds this source repository's project-owned
  `docs/documentation-map.md` plus root `README.md` and project-owned
  `AGENTS.md` links.
- Improves the synchronized managed `AGENTS.md` block and template so their
  state-selection instructions read as one complete sequence.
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
  each durable concept has one canonical owner, affected links resolve,
  and strict validation passes.

#### AE-2 — Ordinary projects remain the default

- **Check:** Exercise a representative change in a project using the installed
  kit against the default documentation map before applying this repository's
  local map.
- **Expected result:** Project behavior routes to project-owned documentation,
  no local map is required when default locations suffice, and installed kit
  files remain unchanged by ordinary documentation work; desired kit edits
  route to governed work in the kit's source repository.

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
  learning this source repository's dual project-and-kit structure or creating
  a local map.
- **Expected result:** The default feels project-first, small, and directly
  usable.
- **Timing:** After independent review

#### HA-2 — The source-repository exception is discoverable and clear

- **Observation or decision:** Follow the root `README.md` and project-owned
  `AGENTS.md` links to the repository map, trace one concept to its owner,
  and inspect the focused standalone action boundary.
- **Expected result:** Human and agent entry points both expose the map; the
  map clearly separates project, kit, and lifecycle documents without
  duplication; the standalone action does not imply lifecycle or installed-kit
  mutation authority.
- **Timing:** After independent review

#### HA-3 — Documentation instructions are understandable without hidden context

- **Observation or decision:** Read the changed guide, skill introductions,
  documentation standard, default map, and managed `AGENTS.md` block as a
  project owner or agent encountering them for the first time.
- **Expected result:** Each surface states its purpose before its procedure,
  uses ordinary language, defines any necessary project-versus-kit
  distinction, gives a useful example where a rule could be misread, and makes
  the actor, action, and next step clear without requiring translation of
  internal terminology.
- **Timing:** After independent review

## Approval Status

The owner authorized this plan-only reconciliation by requesting a full
surface re-audit and updates that make ordinary project documentation primary,
  use a local map for this source repository, link that map from
`AGENTS.md`, clarify the upstream-workflow section, remove future-capability
claims from specifications, and make the maps' routing, navigation, and
permission roles explicit. The owner then clarified that source-repository
document listings belong in the project map and general documentation guidance
belongs in the documentation standard rather than the placement map.
The owner further required the standard to state unambiguously that installed
kit files are not edited while working on a project that merely uses the kit
unless the governed target develops the kit itself, with exact installation or
upgrade synchronization kept separate. The owner then confirmed that the
default map must visibly split kit documents from project-owned documentation
and position the installed-kit section as read-only for project work.
Execution at `cd87da4` was followed by independent review at `8b76530`. That
review failed with findings `ADM-R1` through `ADM-R7`. The owner instructed
that every item in the attached feedback be identified and addressed and asked
whether the writing improvements should remain in this change. This revision
keeps the bounded improvements here because clear, concise, useful writing is
already part of the approved outcome. It adds concrete examples, a practical
reader check, explicit writing acceptance, an outcome-first guide, simpler
lifecycle integration, and a synchronized managed-block correction. It does
not authorize a new writing skill, prose linter, global Codex configuration,
general repository prose sweep, or evaluation platform.
