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
- Add the repository-scoped `.agents/skills/roadmap-develop/SKILL.md` workflow for evidence-led objective research, owner-approved minimum viable sequencing, project-owned roadmap creation or revision, and explicit stopping.
- Define and perform one real bootstrap scenario in this source repository. The scenario invokes `roadmap-develop`, obtains human approval, and produces the initial project-owned roadmap for the remaining toolkit work.
- Use ordinary explicit-path Git inspection and checkpoint procedures; do not introduce hidden phase state or controller machinery.

## Non-goals

- No package-manager/controller architecture, generated manifest, per-file inventory, ownership database, hash ledger, lifecycle database, compatibility matrix, policy-prose validator, fixture ecosystem, generic migration system, or second repository.
- No `change-initiate`, `change-update`, `change-execute`, `change-review`, `change-complete`, `project-docs`, `toolkit-sync`, or other change wrapper.
- No runtime isolation, legacy migration, feedback automation, release automation, custom OpenSpec schema, kit-managed worktree workflow, or implementation of any roadmap item produced by acceptance.

## Capabilities

### New Capabilities

- `distribution-boundary`: Defines the human-auditable include-only payload and the separation between distributable kit files and maintenance-only project files.
- `governed-work`: Defines operating-mode routing, action authority, standards, human approval, real evidence, documentation, and ordinary scoped Git checkpoint behavior.
- `roadmap-development`: Defines evidence-led roadmap creation and revision, its project-owned artifacts, real bootstrap acceptance, and the stop boundary before change initiation.

### Modified Capabilities

None.

## Impact

The change adds distributable files only under `.agents/skills/roadmap-develop/` and `.openspec-kit/`; it also updates the maintenance-owned root `AGENTS.md`, records real acceptance evidence with the active change, and creates the first maintenance-owned `roadmaps/<objective>-roadmap.md` only during owner-approved acceptance. It adds no application runtime, package dependency, installer, sync engine, or second repository.
