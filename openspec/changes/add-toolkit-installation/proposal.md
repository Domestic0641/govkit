## Why

The Governance Kit now has an accepted lifecycle and documentation contract,
but a real project cannot install it safely from source. This change supplies
the bounded, plan-first installation route needed to create the first genuine
consumer state without taking ownership of that project's code, documentation,
Git state, or OpenSpec work.

## What Changes

- Add a source-driven `toolkit-sync` supporting skill and one deterministic
  helper that assesses an existing Git project without writing, classifies its
  governance state, presents the exact installation plan, stops for explicit
  target-write approval, and applies only an unchanged approved
  `clean-install` plan.
- Bind assessment and installation to one clean incoming source checkout and
  exact commit. Install only the two roots declared by
  `.openspec-kit/distribution.txt`, plus the exact marked governance block in
  the target's root `AGENTS.md`.
- Add a project-private, exact-versioned OpenSpec 1.6.0 runtime under
  `.openspec-kit/runtime/`. Install its locked dependencies locally without
  package lifecycle scripts, invoke its package entry point directly, and do
  not alter the consumer application's package files or global OpenSpec
  configuration.
- Record the installed source commit, source repository, runtime version,
  approved-plan identity, target baseline, and validation result in concise
  target-local installation state written only after successful validation.
- Preserve project-owned instructions, skills, OpenSpec and roadmap state,
  documentation, application files, CI, and unrelated Git changes. Recognize
  current, legacy, damaged, partial, and ambiguous governance fingerprints
  before apply; refuse installation and route those targets to upgrade or an
  owner decision instead of creating a second governance system.
- Ground the classifier in the owner-authorized read-only sample recorded in
  `research.md`, including old Roadmap Kit states with and without
  `.roadmap-kit/`, the distinct maintenance state, generic project governance
  that must not be treated as legacy by name alone, and transient paths that
  must not become evidence.
- Add focused deterministic regression checks, installed-user documentation,
  source-maintainer index updates, and real installation evidence from the
  owner-selected `property-tax` repository.
- Leave upgrade writes, legacy reconciliation, release automation, arbitrary
  file merging, project OpenSpec initialization, and product-package
  modification to later work or outside this objective.

## Capabilities

### New Capabilities

- `toolkit-installation`: Define exact-source assessment, approval-bound
  installation, project preservation, private runtime isolation, installed
  provenance, validation, recovery, and the supporting-skill stop boundaries.

### Modified Capabilities

- `distribution-boundary`: Add `toolkit-sync` to the canonical distributable
  repository skill set while keeping maintenance records and generated source
  integration outside the two-root payload.

## Impact

- **Likely kit-source implementation paths:**
  `.agents/skills/toolkit-sync/`, the OpenSpec-using change skills,
  `.openspec-kit/bin/`, `.openspec-kit/runtime/`,
  `.openspec-kit/docs/toolkit-installation.md`,
  `.openspec-kit/templates/agents-block.md`, `.openspec-kit/README.md`, the
  synchronized root `AGENTS.md` managed block, focused maintenance checks, and
  the source documentation index.
- **Accepted capability paths:** `openspec/specs/toolkit-installation/spec.md`
  and `openspec/specs/distribution-boundary/spec.md` after completion.
- **External target:** `C:\Dev\property-tax` at
  `314e75ea60c04807d0400db47b9b21ff6f2c60ec` on `master`, with the unrelated
  deleted `~$2_Clinton_Photos.docx` path preserved. Execution may assess this
  repository read-only, but installation writes require a separate exact
  approval of the helper's complete unchanged target plan.
- **Read-only legacy canaries:** the owner-authorized repositories summarized
  in `research.md`, especially `finance-tracker`, the DataSync Roadmap Kit
  adopters, and the maintenance repository. Execution may inspect only their
  governance metadata to prove deterministic refusal and false-positive
  guards; it may not write, migrate, stage, or checkpoint them.
- **Potential approved target writes:** the tracked payload under
  `.agents/skills/` and `.openspec-kit/`, the marked block in root
  `AGENTS.md`, and an explicit-path installation checkpoint. The approved plan
  may not write product packages, application code, data, generated evidence,
  project documentation, CI, `openspec/`, or `roadmaps/`.
- **Runtime dependency:** exact `@fission-ai/openspec` 1.6.0 with Node.js
  20.19.0 or newer. The installed dependency directory is ignored and is not
  committed.
- **Safe sequence:** finish and validate the source implementation; produce
  and approve the real target assessment; install and validate without
  disturbing the recorded dirty path; then checkpoint only exact installation
  paths. Any source, target, plan, or relevant dependency change invalidates
  the target plan and requires reassessment.

## Roadmap Trace

- **Roadmap:** [OpenSpec Governance Kit v1 roadmap, item 6](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#6-add-toolkit-installation).
- **Supporting background:** [OpenSpec Governance Kit v1 brief](../../../roadmaps/openspec-governance-kit-v1-brief.md#installation-runtime-and-upgrade-architecture).
- **Objective contribution:** Make the complete governed kit installable in a
  production repository while keeping consumer work project-owned.
- **Dependency closure:** `add-documentation-management` is accepted and
  archived; this plan uses its documentation ownership and effectiveness
  rules together with the accepted lifecycle, evidence, and checkpoint
  foundations.
- **Primary real-use scenario:** From a clean incoming source checkout, assess
  and then install into the existing `property-tax` repository. Preserve all
  Python code, data, generated evidence, documentation, and its unrelated
  deleted temporary Word file; prove CI, agent instructions, and OpenSpec state
  were absent rather than claiming they were preserved; install only the
  approved payload, private runtime, marked `AGENTS.md` block, and provenance;
  then start a fresh Codex session and successfully invoke one installed
  governed read-only action.
- **Past context:** Earlier Roadmap Kit work proved exact-commit identity,
  plan-before-write, and Git-based recovery, but its release controller,
  ownership database, generated inventory, compatibility machinery, and
  fixture ecosystem were rejected as disproportionate for this kit.
- **Future boundary:** Toolkit upgrade will reuse the narrow assessment and
  classification contract plus recorded installation provenance. This change
  detects and refuses non-clean states but implements no upgrade write,
  legacy replacement, ownership reconciliation, or compatibility promise.
- **Non-goals:** Generic package management, release or tag automation,
  source-repository self-copy, custom OpenSpec schemas, automatic OpenSpec
  initialization, controller or lock services, arbitrary merges, product
  dependency changes, and synthetic-repository acceptance.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Classification is read-only, fail-closed, and bound to the approved state

- **Check:** Run the focused Node regression checks against temporary Git
  worktrees covering clean source identity, current installation, direct and
  correlated legacy signatures, damaged or partial state, generic governance
  that is not sufficient by itself, transient-path exclusions, unchanged
  target plan identity, allowed pre-existing dirt, target drift, and source
  drift.
- **Expected result:** Assessment changes no target path, reports stable
  fingerprint evidence, and classifies deterministically; apply accepts only
  `clean-install`, refuses every other or changed class, and writes only the
  exact operations whose source, target, classification, and plan identities
  still match.

#### Automated Evidence 2: Observed legacy canaries are refused without false confidence

- **Check:** Re-run governance-only assessment against the authorized
  representative repositories in `research.md`, then exercise exact payload
  copying, managed-block creation, project-skill preservation, runtime
  staging, state-last behavior, scoped staging, and injected failure with the
  smallest representative temporary inputs.
- **Expected result:** Known adopter and maintenance states are refused,
  legacy states without `.roadmap-kit/` are still recognized, generic project
  governance is not classified from a shared name alone, and no canary
  changes. For the clean path, project-owned and dirty paths remain unchanged
  and unstaged; failure records no false success.

#### Automated Evidence 3: The private runtime and installed payload are self-contained

- **Check:** Install locked runtime dependencies with lifecycle scripts
  disabled, invoke the package entry point for `--version`, enumerate the
  tracked source payload and target installation, validate Markdown links and
  managed-block identity, and inspect target package files and global OpenSpec
  state before and after.
- **Expected result:** The private CLI reports OpenSpec 1.6.0; the target
  contains the complete approved payload and no maintenance content; product
  packages and global configuration are unchanged.

#### Automated Evidence 4: The real `property-tax` installation preserves its qualified state

- **Check:** Record the target commit, branch, status, absent governance
  surfaces, complete approved write plan, resulting explicit-path diff and
  checkpoint, installed-state record, private-runtime result, and a fresh
  installed-skill invocation.
- **Expected result:** The target remains based on commit
  `314e75ea60c04807d0400db47b9b21ff6f2c60ec`; the unrelated deleted Word file
  remains unrelated and unstaged; only approved installation paths change; a
  fresh Codex session discovers the installed skills and follows the managed
  governance block.

#### Automated Evidence 5: Source contracts and documentation remain coherent

- **Check:** Run strict OpenSpec validation, the distribution-boundary check,
  focused documentation-link and fresh-reader checks, the helper regression
  checks, and `git diff --check` over the exact source implementation paths.
- **Expected result:** Requirements, design, tasks, skill, helper,
  installation guide, source index, payload, and roadmap trace agree without
  stale links, duplicated responsibility, or unplanned files.

### Human Acceptance

#### Human Acceptance 1: The installation plan makes preservation and authority clear

- **Observation or decision:** Review the real `property-tax` assessment,
  classification and fingerprint evidence, proposed operations, conflicts,
  preserved paths, runtime effects, validation, recovery, and exact approval
  request; compare it with one blocked legacy-canary explanation.
- **Expected result:** The owner can identify every proposed target write,
  distinguish project-owned from kit-owned content, understand why a legacy
  target cannot use install, see that the unrelated deletion is preserved, and
  decide whether to authorize installation without hidden effects.
- **Timing:** After independent review

#### Human Acceptance 2: One source-clone prompt produces an understandable installed kit

- **Observation or decision:** Review the documented prompt and its recorded
  `property-tax` use, then inspect the installed guide, marked root block,
  skill locations, and provenance record and judge the workflow's clarity.
- **Expected result:** A project owner can understand where the kit came from,
  what it owns, what it preserved, how to invoke it, and where recovery or a
  future upgrade would begin.
- **Timing:** After independent review

#### Human Acceptance 3: The installed governance is usable in real work

- **Observation or decision:** In a fresh Codex session rooted at
  `property-tax`, invoke one installed governed read-only action and inspect its
  state declaration or handoff.
- **Expected result:** Codex automatically discovers the repository skills and
  root `AGENTS.md` guidance, the action respects its read-only boundary, and
  the owner is satisfied that the installation is usable without changing
  product work.
- **Timing:** After independent review
