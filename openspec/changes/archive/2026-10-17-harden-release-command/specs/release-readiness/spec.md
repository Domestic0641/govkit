## MODIFIED Requirements

### Requirement: Failed release publication is reconciled through a superseding release
A failed, partial, or ambiguous publication SHALL reconcile exact external
state and require a separately governed superseding release; a published
immutable release SHALL never be edited, moved, or deleted. A published
immutable release whose attestation is only delayed SHALL follow the
delayed-attestation requirement instead.

#### Scenario: Release publication fails or is ambiguous
- **WHEN** a release publication attempt fails, is partial, or has an ambiguous result
- **THEN** the workflow reconciles the exact external state, requires a separately governed superseding release, and does not edit, move, or delete any published immutable release

## ADDED Requirements

### Requirement: A delayed attestation after publication is reported as unresolved verification
After publishing an immutable release, the release command SHALL retry only
release and asset verification, and only while the attestation is not yet
available, with a short fixed delay and a small attempt limit. When the limit
runs out it SHALL report `published-verification-unresolved`, meaning
published with verification pending, not a failed publication.

#### Scenario: Attestation is briefly unavailable after publication
- **WHEN** the release is published and immutable and release or asset verification reports that no attestation is available yet
- **THEN** only that verification step is retried after a short fixed delay up to a small attempt limit, and success returns the ordinary published result

#### Scenario: Attestation remains unavailable after the retry limit
- **WHEN** the verification-only retry limit runs out while the attestation is still unavailable
- **THEN** the command reports `published-verification-unresolved` with the tag, source commit, bundle digest and exact verification commands, and does not recreate the release, replace the asset or move the tag

#### Scenario: Later verification still fails
- **WHEN** the maintainer later runs the reported verification commands and they still fail
- **THEN** the case is a failed or ambiguous publication and follows the superseding-release requirement

#### Scenario: Verification fails for another reason
- **WHEN** release or asset verification fails with anything other than an unavailable attestation
- **THEN** the command fails immediately without retrying

### Requirement: The release command selects and isolates the canonical source
The release command SHALL build every candidate from the canonical
repository's current default-branch commit, inside a temporary detached
worktree at that commit using that commit's own builder. It SHALL report the
source commit with the candidate and remove the worktree afterwards. The
caller's branch, `HEAD`, index, working tree and existing tags SHALL be
unchanged.

#### Scenario: Maintainer runs the command from a topic branch
- **WHEN** the caller's checkout is on a non-default branch, possibly with local changes
- **THEN** the candidate's source commit is the fetched canonical default-branch commit, and the caller's branch, `HEAD`, index, working tree and existing tags are unchanged

#### Scenario: A local release tag conflicts with the canonical tag
- **WHEN** a local `v*` tag points somewhere other than the canonical tag of the same name
- **THEN** the command refuses with `release-tag-conflict`, leaves the local tag unchanged and adds only missing release tags

#### Scenario: Candidate construction fails
- **WHEN** fetching, worktree creation or the build fails
- **THEN** the command removes any temporary worktree it created, reports the failure, and leaves the caller's checkout unchanged

### Requirement: Non-interactive publication binds the approved source commit
Non-interactive publication SHALL require the source commit from the approved
release tuple and SHALL refuse, before building or any GitHub change, when it
is missing or differs from the fetched default-branch commit.

#### Scenario: Default branch moved after the tuple was approved
- **WHEN** `--publish --yes` is run with an approved source commit that differs from the fetched default-branch commit, or without one
- **THEN** the command refuses before building or making any GitHub change
