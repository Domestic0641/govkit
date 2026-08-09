## Why

Toolkit installation created the first real consumer state, but the kit cannot
yet carry a later trusted source release into an installed, recognized legacy,
or damaged repository. The same boundary is difficult for a new owner to use:
installation still assumes a GitHub target and a Finance-specific worktree,
and no quickstart gives exact commands for creating a local repository,
installing into an existing project, or upgrading an installed project.

**Roadmap:** [OpenSpec Governance Kit V1 item 10](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#10-add-toolkit-upgrade),
extended by the owner's planning Direction to include local-only targets,
generic worktree selection, and the three command-first quickstart paths in the
same shared Toolkit Sync outcome.

## What Changes

- Extend the incoming-source Toolkit Sync engine with a separately gated
  upgrade route for current installations, one bounded Roadmap Kit 0.2.0 legacy
  state, and damaged or partial states whose ownership can be resolved exactly.
- Begin upgrade with content-free repository path, type, size, and Git-status
  metadata. Require explicit read approval before broad text search or
  candidate-content inspection, then require a separate exact apply approval
  for every preserve, replace, remove, merge, or unresolved disposition.
- Bind assessment and apply to the same immutable incoming source commit,
  target commit and tree, complete candidate set, exact write plan, runtime
  prerequisite, validation, recovery boundary, worktree, and public/private
  plan identities. Refuse drift and write successful installed state last.
- Preserve project-owned governance, instructions, roadmaps, OpenSpec state,
  code, data, documentation, CI, Git state, and ambiguous files. Remove or
  replace legacy kit-owned files only when the approved plan proves ownership
  and names the successor.
- Generalize target handling shared by installation and upgrade. The trusted
  kit source remains the distinct canonical GitHub checkout, while a genuine
  target may be a clean local Git repository with no remote. Target identity
  records remain privacy-safe, and adding a remote later is project-owned state
  that a later operation re-assesses rather than silently rewriting.
- Replace the Finance-only default worktree with an exact caller-selected,
  owner-approved local worktree path and branch for every target. Preserve the
  special recorded Finance values only for its real acceptance path.
- Add a reusable getting-started quickstart with copyable terminal commands for
  three paths: create and commit a local Git repository before installing the
  kit, install into an existing clean Git repository, and upgrade an existing
  current/legacy/partial kit repository. Link it from the source README, kit
  README, documentation index, and detailed installation guide.
- Prove normal upgrade on the installed `finance` repository and one bounded
  Roadmap Kit 0.2.0 upgrade on `finance-tracker`. Each target requires fresh
  read-only qualification and every separately required read and apply
  approval; planning grants no target access.

## Capabilities

### New Capabilities

- `toolkit-upgrade`: Define incoming-source assessment, privacy-gated candidate
  discovery, disposition planning, exact approval and replay, preservation,
  installed-state transition, recovery, normal upgrade, and the one bounded
  legacy acceptance path.

### Modified Capabilities

- `toolkit-installation`: Permit a distinct clean local-only Git target,
  require an explicitly selected worktree path and branch instead of a
  Finance-specific default, and provide accurate command-first quickstart
  routes while preserving trusted-source, assessment, approval, and
  installation safety contracts.

## Impact

- Toolkit Sync workflow and helper:
  `.agents/skills/osgk-toolkit-sync/SKILL.md` and
  `.openspec-kit/bin/toolkit-sync.mjs`.
- Target classification, provenance, installed-state, candidate discovery,
  canonical-plan, disposition, replay, preservation, failure, and recovery
  contracts under `.openspec-kit/config/`.
- Focused Toolkit Sync and distribution tests under `tests/`.
- Reusable owner guidance:
  `.openspec-kit/docs/getting-started.md`,
  `.openspec-kit/docs/toolkit-installation.md`, `.openspec-kit/README.md`, plus
  source entry points `README.md` and `docs/README.md`.
- Accepted contracts:
  `openspec/specs/toolkit-upgrade/spec.md` and
  `openspec/specs/toolkit-installation/spec.md` after completion.
- The separate complete `strengthen-project-exploration` plan overlaps the
  distributed skill inventory and shared workflows. Upgrade execution must use
  the current accepted baseline without concurrent exploration delivery;
  later exploration execution must requalify against the accepted upgrade.
- No general legacy compatibility matrix, repository template generator,
  hosted-repository creation, automatic remote creation, source auto-selection,
  release automation, global package mutation, product change, target access,
  destructive recovery, push, or publication is included.

## Evidence and Acceptance Plan

### Automated Evidence 1: Upgrade assessment is complete and privacy-gated

- **Check:** Run focused unit and disposable-repository integration tests for
  content-free inventory, explicit read gates, complete candidate discovery,
  stable dispositions, private/public plan separation, and refusal of
  unapproved content reads.
- **Expected result:** Every plausible candidate receives one disposition or
  remains explicitly unresolved, while target contents remain unread until the
  approved inspection stage.

### Automated Evidence 2: Approved upgrade is deterministic and preserves project work

- **Check:** Exercise delayed assess/apply, drift, collision, partial-failure,
  callback-capable Git, installed-state-last, exact worktree, recovery, and
  scoped-diff cases in disposable repositories.
- **Expected result:** Unchanged approved inputs produce the exact write set;
  drift or ambiguity refuses before writes; project-owned bytes and the primary
  checkout remain unchanged; failure reports exact completed effects and safe
  recovery choices.

### Automated Evidence 3: Local and existing installation commands are real

- **Check:** Run every quickstart command sequence in disposable directories,
  including a newly initialized local-only repository with an initial commit
  and an existing clean repository, then compare observed assessment and apply
  behavior with the documented result.
- **Expected result:** Neither target requires a GitHub remote, source and
  target remain distinct, the worktree path and branch are explicit, assessment
  is read-only, and installation still waits for exact target approval.

### Automated Evidence 4: Real normal and bounded legacy upgrades succeed

- **Check:** After fresh separately approved assessment and read/apply gates,
  upgrade the installed Finance target between recorded source commits and the
  inspected `finance-tracker` Roadmap Kit 0.2.0 target through its one bounded
  disposition plan; invoke one governed action after each result.
- **Expected result:** Both targets retain their project-owned work and Git
  state, record truthful new provenance, pass exact runtime and workflow
  discovery, and demonstrate no authority beyond the approved upgrade.

### Automated Evidence 5: Source contracts and documentation stay coherent

- **Check:** Run the complete source test suite, strict OpenSpec validation,
  distribution and link checks, exact-command documentation checks, UTF-8
  decoding, and `git diff --check`.
- **Expected result:** Implementation, delta specifications, installed payload,
  source entry points, quickstart, detailed guide, and generated/custom skill
  inventories agree without modifying unrelated project or upstream-generated
  surfaces.

### Human Acceptance 1: The three quickstart paths are usable

- **Observation:** After automated command trials and documentation fresh-reader
  review pass, the owner follows or inspects each copyable pathway and its
  stated prerequisites, prompts, approvals, stops, and expected results.
- **Expected result:** A new owner can distinguish the separate source and
  target repositories, create a local-only target without GitHub, install into
  an existing clean target, choose upgrade for non-clean kit state, and know
  exactly when approval is required.
- **Timing:** After stable Change Review and before acceptance.

### Human Acceptance 2: Upgrade inspection and approval are understandable

- **Observation:** Review the real Finance and `finance-tracker` assessment,
  read-scope request, candidate dispositions, exact write plan, preservation
  proof, failure/recovery explanation, and installed result.
- **Expected result:** The owner can identify what was inspected, what will or
  did change, what remains project-owned or unresolved, and which separate
  authority admitted each effect.
- **Timing:** After stable Change Review and before acceptance.

### Human Acceptance 3: The upgraded kit remains usable in real projects

- **Observation:** In fresh selected-agent sessions, inspect runtime and skill
  discovery and invoke one legitimate governed action in each upgraded target.
- **Expected result:** Normal and bounded legacy upgrades leave usable,
  discoverable governance without silently authorizing product work.
- **Timing:** After stable Change Review and before acceptance.
