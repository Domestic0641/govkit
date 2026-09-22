## Why

Paseo workspaces created by the kit can compare a branch with itself, hiding
committed changes. Owners should see the complete branch diff and individual
branch commits against the repository's qualified default branch (`main` here)
without repairing workspace metadata.

## What Changes

- Set and verify the comparison base after the existing helper creates or
  reuses an exact workspace. Use the common ancestor for the branch diff.
- Preserve unrelated metadata, Git history, branch identity, and existing
  one-shot provisioning and read-only session-verification behavior.
- Report incompatible metadata or an unqualified base honestly; never return
  successful comparison setup or retry workspace creation after such a failure.
- Cover creation, reuse, preservation, and failure with focused checks; retain
  visible Changes-pane confirmation as Human Acceptance.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: add a comparison-base postcondition for helper-created and
  helper-reused Paseo workspaces. Existing provisioning requirements remain.

## Impact

Delivery is bounded to `.openspec-kit/bin/paseo-workspace.mjs`,
`.openspec-kit/lib/governed-workspace.mjs`, their existing
`tests/governed-workspace.test.mjs`, its test-inventory registration and rationale,
and the harness-workspace and governed-Git-lineage guidance. No new dependency
or service is needed. Direct Paseo creation outside this helper, global repair,
publication, agent launching, and workspace archival are outside the outcome.

### Authority and standalone relationship

The owner-supplied destination continuation authorizes this first plan and
automatic Plan Review, preserving the original instruction, “please initate
this as a change.” It explicitly excludes implementation. Its confirmed
explanation is: make kit-created and reused workspaces automatically show the
full branch diff from their common ancestor with `main`, plus individual branch
commits; set and verify the comparison base through the existing provisioning
helper; preserve other workspace metadata and Git history; qualify metadata
compatibility and default-branch handling; verify creation, reuse, and visible
Changes-pane behavior. Earlier backend repair is exploratory evidence only.

This is a standalone usability outcome. The active
[CLI experiment roadmap](../../../roadmaps/deterministic-governance-action-packets/roadmap.md)
has a different next usable state and no dependency on this fix. No roadmap
item or improvement packet is adopted, moved, or closed. Other active branches
do not change the helper; shared documentation and test-inventory edits must
be reconciled at delivery without importing their unrelated work.

- **Scope:** Automatic comparison-base setup through the existing helper.
- **Authority:** Owner-supplied continuation and the quoted initiation Direction.
- **Intended mutation surfaces:** This change's proposal, design, delta spec,
  delivery tasks, and planning/review support records.
- **Excluded authority:** Implementation, publication, acceptance, completion.
- **Authorized sequence:** Verify destination, admit and scaffold, complete and
  validate the plan, create an `initiate:` checkpoint, enter Plan Review.

## Evidence and Acceptance Plan

Primary real-use scenario: an owner opens a workspace created by the helper
for a branch with multiple commits. Paseo shows all branch changes and individual
commits against `main` without an owner editing metadata. Reusing the same
workspace produces the same result without another creation. Execution should
exercise this path early enough to reveal UI refresh or metadata incompatibility.

### Automated Evidence

#### Automated Evidence 1: Creation and reuse establish the qualified comparison base

- **Check:** Extend and run `node --test tests/governed-workspace.test.mjs` using
  the existing bounded Git fixture and fake public Paseo launcher. Cover one
  creation, exact reuse, already-correct metadata, version 1 and 2 metadata,
  `main`, and a differently named qualified default branch.
- **Expected result:** Both apply paths store the expected display name and
  exact local ref, re-read them before success, and create at most once. Reuse
  does not create; already-correct metadata needs no rewrite. Default selection
  never guesses from the change branch or hard-codes `main` for every repository.

#### Automated Evidence 2: Setup preserves unrelated state and fails safely

- **Check:** In the same focused suite compare metadata fields other than the
  two base fields, worktree contents/index, existing refs and commit identities
  before/after. Exercise missing, malformed, unsupported or changed metadata,
  unresolved default branch, failed write/readback, and conflicting placement.
  Check ordinary inspection and `--verify-session` for zero metadata writes.
- **Expected result:** Unrelated values and Git state remain intact (apart from
  existing authorized branch/worktree creation). Failure is explicit, preserves
  recovery state, and never triggers another create or a false ready result.

#### Automated Evidence 3: Paseo reads the full branch diff and commit history

- **Check:** After implementation, use an authorized helper-created workspace
  with multiple known commits, then its reuse path. Compare installed Paseo's
  actual Git reader results with `git diff <base>...HEAD` and
  `git log <base>..HEAD`; record version, refs, commits and observations in
  `evidence.md`. Include a base advanced independently after divergence so a
  tip-to-tip comparison cannot pass accidentally. Use read-only Git reader
  calls and keep any isolated test workspace within its authorized lifetime.
- **Expected result:** Paseo reports the merge-base branch diff and the expected
  individual branch commits. A fake launcher or plain Git result alone cannot
  satisfy this obligation. Missing runtime access is unresolved evidence.

#### Automated Evidence 4: Documentation and test entry points match the delivered contract

- **Check:** Inspect the Documentation Plan's affected guidance and links; run
  strict OpenSpec validation, `git diff --check`, the focused documentation
  check, and inventory validation. Register the existing workspace test in the
  integration tier and run the required integration entry point for that change.
- **Expected result:** One canonical explanation covers automatic setup and
  recovery; consumers link to it; the existing workspace tests run through the
  repository inventory without duplication. No prose-presence check substitutes
  for review of the instructions.

### Human Acceptance

#### Human Acceptance 1: The Changes pane shows the full branch comparison without manual repair

- **Observation or decision:** The owner opens the created workspace and the
  reused workspace result in Paseo, confirms the base is `main`, inspects the
  complete expected branch diff, and opens individual branch commits. An ordinary
  refresh is acceptable; manual JSON edits or base selection are not.
- **Expected result:** Both paths expose the expected changes and commit history
  without extra setup. Backend results do not establish this UI result.
- **Timing:** After independent Change Review; execution prepares the concrete
  evidence and observation prompts but does not record owner acceptance.
