# private-release-acquisition Specification

## Purpose
Provide one credential-safe, immutable, and disposable path for acquiring the
minimum private Governance Kit release material needed by setup.
## Requirements
### Requirement: Acquisition freezes one authenticated stable release
The acquisition entry point SHALL use the accepted GitHub CLI identity boundary
through an allowlist that exposes only the read operations needed for private
release discovery and acquisition, resolve the highest supported stable
annotated tag once, and freeze its tag, commit, tree, canonical endpoint fingerprint, and authenticated
non-secret account before obtaining or executing release content. It SHALL use
credential-free displayed endpoints, SHALL NOT expose credentials in URLs,
arguments, diagnostics, plans, or evidence. A broader permission held by the
authenticated account SHALL NOT become an available write operation or
publication approval.

#### Scenario: Stable release is frozen before acquisition
- **WHEN** an authenticated user invokes setup and the private canonical repository exposes a supported stable tag
- **THEN** acquisition reports the non-secret selected identity and all later verification and installer work uses those exact frozen bytes even if a newer tag appears

#### Scenario: Authentication cannot be qualified
- **WHEN** GitHub CLI is missing, login is declined, storage is unsafe, the account or host is ambiguous, or read access fails
- **THEN** acquisition stops before release execution or target inspection with an actionable secret-free diagnostic and performs no account switch, scope change, target mutation, write operation, or publication effect

### Requirement: Minimal Git acquisition preserves accepted source evidence
The supported baseline SHALL create an unpredictable owned temporary Git
repository outside the target, fetch only the selected annotated release and
the explicitly supported predecessor objects and refs needed by the accepted
release and upgrade contracts, disable lazy acquisition and ambient Git
callbacks, and verify exact tag, commit, tree, distribution, compatibility,
object-closure, and predecessor identities before invoking incoming code. A
normal full-history clone SHALL NOT be the supported path.

#### Scenario: Minimum object closure verifies
- **WHEN** the selected release and every declared supported predecessor object can be acquired and the resulting bounded object graph satisfies existing release evidence
- **THEN** acquisition materializes the verified incoming release in owned temporary storage and passes its exact identity to the incoming installer

#### Scenario: Minimum object closure is incomplete
- **WHEN** any required tag, commit, tree, blob, predecessor, ref, or compatibility fact is missing, extra, ambiguous, shallow, promisor-backed, or lazily obtainable
- **THEN** acquisition stops before incoming code or target inspection and does not relax verification, silently fetch full history, or substitute a source archive

### Requirement: Bootstrap code is immutable and inspectable before execution
The external Linux, macOS, and Windows bootstrap instructions SHALL obtain or
construct only a small inspectable launcher whose immutable identity is bound
to the selected release before it executes acquisition logic. They SHALL NOT
pipe mutable network content directly to a shell or interpreter.

#### Scenario: User starts outside a Kit checkout
- **WHEN** a user follows the supported external bootstrap instruction
- **THEN** the user can identify the frozen release and launcher before execution and continue without cloning or retaining the Governance Kit source repository

#### Scenario: Bootstrap identity cannot be established
- **WHEN** the launcher source, selected version, digest, or canonical release binding cannot be verified
- **THEN** bootstrap stops before execution and reports the failed public identity without exposing credentials

### Requirement: Temporary cleanup is identity-bound and conservative
Acquisition SHALL retain the exact identity and containment facts for every
temporary path, reverify them without following links after the incoming
installer returns, and remove only a complete tree it still proves it owns.
Target state and installer failure evidence SHALL never be treated as
disposable acquisition material.

#### Scenario: Owned acquisition storage is unchanged
- **WHEN** the incoming installer returns and the temporary tree retains its expected root, type, containment, device, and descendants
- **THEN** acquisition removes that tree and reports the installer result without retaining a source checkout

#### Scenario: Cleanup safety is uncertain
- **WHEN** any temporary ownership, containment, type, link, device, mount, or descendant fact differs or cannot be proven
- **THEN** acquisition retains and reports only the uncertain temporary path, performs no recursive deletion, and preserves the incoming installer's honest target result

### Requirement: Artifact fallback requires failed minimal-route evidence
Release preparation and acquisition SHALL introduce no GitHub Release, package,
registry, duplicate release identity, or new publication effect while minimal
authenticated Git acquisition can preserve the accepted contracts. If a
focused implementation feasibility check contradicts that premise, execution
SHALL stop for plan reconciliation before adding the smallest necessary private
artifact and its separately governed publication effect.

#### Scenario: Minimal Git acquisition remains feasible
- **WHEN** focused tests can reconstruct and verify the bounded incoming and predecessor evidence without full history
- **THEN** implementation retains the Git-only acquisition route and creates no release artifact or publication channel

#### Scenario: Minimal Git acquisition is disproved
- **WHEN** focused tests demonstrate that a required accepted identity or predecessor claim cannot be preserved through the bounded Git route
- **THEN** implementation records the contradiction and stops for governed plan reconciliation without weakening the claim or creating an unplanned artifact
