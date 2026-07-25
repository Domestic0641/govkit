## Why

The repository needs the smallest credible self-hosting governance core before
it can use its own workflow to build the remaining toolkit. This change
establishes that core as one auditable distributable surface and proves it
through a real, owner-accepted roadmap-development scenario.

## What Changes

- Establish an include-only boundary in `.openspec-kit/distribution.txt` containing only `.agents/skills/roadmap-develop/` and `.openspec-kit/`, while keeping maintenance-only repository content outside the payload.
- Add the canonical governance contract and a concise standards directory; six
  consumer-backed shared standards for architecture-and-design,
  change-boundaries, coding, testing-and-evidence, documentation, and
  research-and-decisions; distributable human documentation; and a concise
  managed root `AGENTS.md` routing-section template. The standards define
  decisive change-size criteria, progressive documentation disclosure,
  proportional external research, risk-earned tests and fixtures, and simple
  focused implementation. Integrate the routing section into this repository's
  project-owned root `AGENTS.md`.
- Add blank roadmap and future-ideas templates without installing or pre-populating a live project roadmap.
- Add the repository-scoped `.agents/skills/roadmap-develop/SKILL.md` workflow
  for evidence-led objective research, owner-approved minimum viable
  sequencing, project-owned roadmap creation or revision, optional
  research-heavy support briefs, evidence-grounded real use scenarios, and
  explicit control-return reasons, and dependency-aware parallel readiness.
- Consolidate the current project's durable product intent, research,
  recommendations, architecture decisions, rejected paths, proof model, and
  bootstrap lessons into
  `roadmaps/openspec-governance-kit-v1-brief.md`; link it from the live roadmap;
  update active references; and remove the superseded v4 brief and standalone
  bootstrap runbook from `docs/`.
- Preserve the complete original v4 brief verbatim at
  `roadmaps/references/openspec-governance-kit-rebuild-brief-v4.md` as
  non-canonical historical design evidence. The current roadmap brief remains
  authoritative; the reference exists to prevent accidental loss of detail.
- Make governed handoffs state whether control returns because the authorized
  action is complete, approval is required, or a genuine blocker prevents
  progress. Completing only some tasks is not a stopping condition.
- Permit multiple active roadmap items or OpenSpec changes when their outcomes,
  write sets, decisions, proof, and dependencies do not conflict, while keeping
  each governed action targeted at one change.
- Define and perform one real bootstrap scenario in this source repository. The scenario invokes `roadmap-develop`, obtains human approval, and produces the initial project-owned roadmap for the remaining toolkit work.
- Use ordinary explicit-path Git inspection and checkpoint procedures; do not introduce hidden phase state or controller machinery.

## Non-goals

- No package-manager/controller architecture, generated manifest, per-file inventory, ownership database, hash ledger, lifecycle database, compatibility matrix, policy-prose validator, fixture ecosystem, generic migration system, or second repository.
- No `change-initiate`, `change-update`, `change-execute`, `change-review`, `change-complete`, `project-docs`, `toolkit-sync`, or other change wrapper.
- No runtime isolation, legacy migration, feedback automation, release automation, custom OpenSpec schema, kit-managed worktree workflow, or implementation of any roadmap item produced by acceptance.
- No permanent duplication of the roadmap brief in `docs/`, treatment of the
  historical v4 reference as current authority, migration of
  completed bootstrap command transcripts, or removal of root `BOOTSTRAP.md`
  before archive.

## Capabilities

### New Capabilities

- `distribution-boundary`: Defines the human-auditable include-only payload and the separation between distributable kit files and maintenance-only project files.
- `governed-work`: Defines operating-mode routing, readable action declarations,
  action authority, standards, human approval, real evidence, documentation,
  ordinary scoped Git checkpoint behavior, explicit control-return reasons, and
  conflict-aware concurrent work.
- `roadmap-development`: Defines evidence-led roadmap creation and revision,
  optional project-owned support briefs for substantial research and
  architectural reasoning, evidence-grounded proof scenarios, real bootstrap
  acceptance, dependency-aware parallel readiness, and the approval boundary
  before change initiation.

### Modified Capabilities

None.

## Impact

The change adds distributable files only under
`.agents/skills/roadmap-develop/` and `.openspec-kit/`; it also updates the
maintenance-owned root `AGENTS.md`, records real acceptance evidence with the
active change, and creates the first maintenance-owned
`roadmaps/<objective>-roadmap.md` and any warranted, explicitly approved
project-owned support brief only during acceptance. It adds no mandatory brief
template, application runtime, package dependency, installer, sync engine, or
second repository. For this research-heavy bootstrap objective, it creates
`roadmaps/openspec-governance-kit-v1-brief.md`, updates live references in the
project-owned roadmap and bootstrap orientation, and removes
`docs/openspec-governance-kit-rebuild-brief-v4.md` and
`docs/openspec-governance-kit-codex-bootstrap-runbook.md` after their relevant
durable content is migrated and links are checked. It retains an exact
non-canonical copy of the original v4 brief under `roadmaps/references/`.
