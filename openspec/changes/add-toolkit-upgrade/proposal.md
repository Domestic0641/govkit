## Why

Toolkit installation created the first real consumer state, but the kit cannot
yet carry a later trusted source release into a repository containing current,
older, partial, damaged, or locally varied kit state. The setup boundary also
still overfits its original Finance proof: it assumes a hosted target and a
mandatory linked worktree, and it lacks exact-command guidance for creating a
local repository, installing into an existing repository, or upgrading a
kit-enabled repository.

**Roadmap:** [OpenSpec Governance Kit V1 item 10](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#10-add-toolkit-upgrade).
The corrected item combines generalized migration assessment with the shared
local installation and three-path quickstart correction.

## What Changes

- Extend the incoming-source Toolkit Sync engine with a separately gated
  upgrade route for selected clean Git repositories containing current,
  recognized older, partial, damaged, or locally varied Governance Kit state.
- Inventory every non-Git repository entry without reading file contents,
  obtain exact approval before text search or content inspection, and identify
  each file or rule that appears kit-created, kit-managed, OpenSpec-generated,
  copied from an earlier wrapper, or in conflict with incoming kit behavior.
- For every candidate, record observed evidence, likely owner, affected
  behavior, uncertainty, and one proposed `preserve`, `replace`, `remove`,
  `merge`, or `unresolved` disposition. Produce either a complete
  target-specific migration plan or an explicit `no-safe-plan`; never promise
  that every unknown state can be migrated.
- Account for every inventory entry, then bind one named read-only
  `migration-plan-review/v1` result over the complete private packet before an
  apply-ready plan can be approved.
- Bind inventory, approved inspection, dispositions, immutable source and
  target state, mutation topology, runtime, validation, checkpoint, failure,
  recovery, and private/public packet identities. The helper proves structural
  closure; agent review and owner-visible limitations assess semantic adequacy.
- Protect private inspection and execution packets throughout their lifecycle,
  using structured stdin and one restricted pre-opened result descriptor; keep
  arbitrary ref names private, refuse drift, and treat installed state as
  successful only when its exact blob is in the verified checkpoint at `HEAD`.
- Preserve project-owned governance, instructions, roadmaps, OpenSpec state,
  code, data, documentation, CI, Git state, and ambiguous files. Change a
  legacy path only when the approved plan establishes the effect safely.
- Generalize target identity so the trusted source remains the distinct
  canonical GitHub checkout while a clean target may have one safe GitHub
  identity or no remote. Toolkit Sync never creates or changes a target remote.
- Make mutation of the exact clean current target branch the normal install and
  upgrade topology. Permit a linked worktree only when it is separately
  selected, assessed, and approved; preserve every existing checkout and
  common-Git effect when that option is used.
- Publish a command-first three-path quickstart at
  `.openspec-kit/docs/getting-started.md` and a complete upgrade guide at
  `.openspec-kit/docs/toolkit-upgrade.md`, with exact commands for creating a
  local Git repository, installing in an existing repository, and upgrading a
  kit-enabled repository.
- Prove the shared method with a genuine new local installation, normal Finance
  upgrade, and separately authorized assessment and safe-plan-dependent upgrade
  attempts for `finance-tracker` and `dagster-etl`. These are examples, not a
  universal compatibility promise.

## Capabilities

### New Capabilities

- `toolkit-upgrade`: Define incoming-source admission, complete metadata
  inventory, privacy-gated inspection, target-specific disposition planning,
  plan-or-no-safe-plan outcomes, exact approval and replay, direct or optional
  worktree mutation, preservation, installed-state transition, recovery, and
  real varied-state proof.

### Modified Capabilities

- `toolkit-installation`: Permit a distinct clean local-only target, make the
  clean current branch the normal mutation topology with optional approved
  worktree isolation, protect private branch and path identity, and provide the
  exact-command quickstart routes.

## Impact

- Toolkit Sync workflow and helper:
  `.agents/skills/osgk-toolkit-sync/SKILL.md` and
  `.openspec-kit/bin/toolkit-sync.mjs`.
- Versioned plan, inventory, inspection, installed-state, candidate,
  disposition, replay, preservation, private-packet, failure, and recovery
  contracts under `.openspec-kit/config/`.
- Focused Toolkit Sync, schema, privacy, topology, varied-state, distribution,
  and documentation tests under `tests/`.
- Reusable guidance: `.openspec-kit/docs/getting-started.md`,
  `.openspec-kit/docs/toolkit-installation.md`,
  `.openspec-kit/docs/toolkit-upgrade.md`, `.openspec-kit/README.md`, `README.md`,
  and `docs/README.md`.
- Accepted contracts: `toolkit-upgrade` and `toolkit-installation` after
  completion.
- The separate `strengthen-project-exploration` plan overlaps the distributed
  workflow inventory. Upgrade executes first; exploration must later
  requalify against the accepted result.
- Excluded: repository templates, hosted-repository creation, remote mutation,
  automatic source selection, a fixed legacy compatibility matrix, guaranteed
  migration of unknown states, release automation, global package mutation,
  product change, unapproved target access, destructive recovery, push, or
  publication.

## Evidence and Acceptance Plan

### Automated Evidence 1: Inventory and inspection are complete, staged, and private

- **Check:** Exercise exhaustive non-Git metadata traversal, explicit collapsed
  roots, no-follow links, binary/encoding/search semantics, complete result
  indexes, candidate-or-exclusion closure, withheld reads, and private packet
  creation/output/error/retention/cleanup paths.
- **Expected result:** The helper proves structural closure without unapproved
  content reads or leakage; unresolved semantic relevance is visible and blocks
  apply rather than being called complete.

### Automated Evidence 2: Approved migration is deterministic and preserving

- **Check:** Exercise schema v1/v2 compatibility, plan/no-safe-plan results,
  delayed replay, drift, collision, direct-branch and optional-worktree
  topology, callback-capable Git, partial failure, installed-state-last,
  preservation, and recovery in disposable varied-state repositories.
- **Expected result:** Unchanged approved inputs produce only the exact write
  set; drift or ambiguity refuses before writes; existing project bytes,
  checkouts, refs, and Git state remain within the approved effects.

### Automated Evidence 3: Quickstart shell and helper paths are real

- **Check:** Execute fail-closed shell setup blocks in disposable locations,
  and separately test assessment/apply mechanics through helper integrations
  for a new local-only target, an existing clean target, and an upgrade target.
- **Expected result:** No target needs a GitHub remote, source and target remain
  distinct, direct-current-branch is normal, optional worktree is explicit,
  and no read or write approval is bypassed.

### Automated Evidence 4: Mechanized facts from four authorized real-use runs are recorded

- **Check:** For each separately authorized new-local, Finance,
  `finance-tracker`, and `dagster-etl` run, mechanically verify bound source and
  target inputs, structural accounting, semantic-review record identity,
  approved operations when applicable, preservation, checkpoint/result, and
  `no-safe-plan` behavior.
- **Expected result:** The recorded mechanics match each exact authorization
  and plan, project-owned state remains within approved effects, and unsafe or
  unresolved variants remain unchanged with `no-safe-plan`. Authority validity,
  semantic adequacy, and usability are delegated to their source records,
  named review, and Human Acceptance rather than claimed by automation.

### Automated Evidence 5: Source contracts and documentation stay coherent

- **Check:** Run the source test suite, strict OpenSpec validation, distribution
  and link checks, exact-command documentation checks, UTF-8 decoding, archive
  applicability, and `git diff --check`.
- **Expected result:** Implementation, deltas, installed payload, quickstart,
  installation and upgrade guides, source entry points, and workflow
  inventories agree without changing unrelated generated or project state.

### Human Acceptance 1: A genuine local repository can be created and installed

- **Observation:** The owner uses the documented commands to create and commit
  a new local-only Git repository and follows the separately gated install.
- **Expected result:** Installation succeeds without GitHub, without hidden
  worktree creation, and with every approval stop understandable.
- **Timing:** After stable Change Review and before acceptance.

### Human Acceptance 2: Finance upgrade is understandable and usable

- **Observation:** Review and use the Finance inventory, inspection request,
  candidate dispositions, exact plan, preservation proof, result, and one
  separately authorized governed action.
- **Expected result:** The prior installation upgrades safely while every
  existing checkout and project-owned surface remains accounted for.
- **Timing:** After stable Change Review and before acceptance.

### Human Acceptance 3: Varied repositories receive honest target-specific outcomes

- **Observation:** Review the separately authorized `finance-tracker` and
  `dagster-etl` assessments, candidate evidence, limitations, and resulting
  safe plan or `no-safe-plan`; inspect any approved result and later governed
  action.
- **Expected result:** The owner can see why each candidate matters, what would
  change, what remains unresolved, and why the examples do not imply universal
  compatibility.
- **Timing:** After stable Change Review and before acceptance.
