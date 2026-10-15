# Canonicalize preflight root identity

## Why

OpenSpec preflight can report a false repository conflict when the same
checkout is reached through two different paths, for example a direct path and
a symbolic link. Preflight compares the selected project root with the Doctor,
Status and Context roots using lexical `resolve()` and publishes the raw
`git rev-parse --show-toplevel` output as `repositoryIdentity`. Two spellings
of one folder therefore look like two repositories. An earlier Windows
feasibility report recorded the same symptom for short-name paths
(`doctor_root_mismatch`, `context_unresolved`).

## What Changes

- Preflight resolves every root it checks to the real folder before comparing
  it: the selected project root, the Git top level, and the Doctor, Status and
  Context roots.
- `repositoryIdentity` reports that real Git top-level folder.
- Genuinely different repositories are still rejected with the existing
  `doctor_root_mismatch` and `context_unresolved` failures.
- When a required root cannot be resolved, preflight fails with a new
  structured `root_unresolvable` result instead of falling back to a text
  comparison.
- Four focused cases are added to the existing preflight test suite.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: the requirement "OpenSpec preflight uses
  generic Git placement" gains canonical root identity and the unresolvable-root
  failure. All five existing scenarios are kept unchanged.

## Impact

- `.openspec-kit/bin/openspec-preflight.mjs` (root comparison and identity only).
- `tests/openspec-preflight.test.mjs` (four focused cases, and one existing
  wrong-root assertion moved to a real separate directory).
- No change to runtime selection, placement authority, branch or remote
  identity, Windows launcher rules, workspace helpers or documentation.

## Roadmap and source origin

- **Roadmap relationship:** standalone owner objective. No active roadmap
  owns this defect; the source packet found no credible active-roadmap owner.
- **Source:** adopted improvement packet
  [Canonicalize OpenSpec preflight root identity](../../../../improvements/archive/2026-10-15-canonicalize-openspec-preflight-root-identity/improvement.md).
  A retired change used the name `canonicalize-openspec-preflight-root-identity`,
  so this change uses `canonicalize-preflight-root-identity`.
- **Dependency:** stacked on change `offer-paseo-session-handoffs`, branched
  from its delivered tip `c63748cc0a2a054f72001684d74c0d46c688c775`. This
  change must merge after that change.
- **Baseline:** the accepted generic-placement requirement established by the
  completed `make-governed-paseo-workspaces-predictable` change.

## Evidence and Acceptance Plan

### Automated Evidence 1: Same checkout through two paths passes

Preflight run on a fixture through its direct path and through a symbolic-link
path both pass, and both report the same real `repositoryIdentity`.

### Automated Evidence 2: Different repositories are still rejected

A Doctor root that names a real, different folder still fails with
`doctor_root_mismatch`.

### Automated Evidence 3: Unresolvable roots fail clearly

A Doctor root that does not exist fails with `root_unresolvable`, naming the
root role and the unresolved path, and does not report success.

### Automated Evidence 4: Existing behavior is preserved

The complete existing `openspec-preflight` suite passes, strict OpenSpec
validation passes, and `git diff --check` is clean.

### Human Acceptance 1: The fix matches the confirmed meaning

The owner confirms from the evidence that aliased paths no longer conflict,
different repositories are still rejected, and nothing outside preflight
changed.

### Proof Method Gate

Ordinary deterministic fixture tests in the existing suite are sufficient. No
controlled experiment is needed. Symbolic-link creation may be unavailable on
some Windows hosts; the alias case is skipped there with a recorded
limitation, and no Windows host run is planned.

## Confirmed planning authority and sequence

The owner approved this planning meaning in the source session ("Approve this
planing meaning") and launched this Change Initiate continuation at
`change/canonicalize-preflight-root-identity@c63748cc0a2a054f72001684d74c0d46c688c775`
in Paseo workspace `wks_c3570a72289cacbf`. Confirmed meaning:

- adopt the active improvement packet as the source;
- stack on `offer-paseo-session-handoffs` and merge after it;
- compare the real resolved folder for the project root, Git top level, and
  Doctor, Status and Context roots, and report that folder as the repository
  identity;
- still reject genuinely different repositories;
- return a clear structured failure when a root cannot be resolved;
- update the existing generic-placement requirement while keeping all its
  current scenarios; add four focused tests in the existing preflight suite;
  add no new subsystem;
- leave case-insensitive matching, caches and anything outside preflight out
  of scope.

Sequence: Initiate → Plan Review → Execute → Change Review → Complete. This
approval grants no implementation authority.
