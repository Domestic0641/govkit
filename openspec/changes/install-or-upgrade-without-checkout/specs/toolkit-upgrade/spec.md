## ADDED Requirements

### Requirement: Installed repositories expose a target-bound upgrade entry point
A recognized installed Governance Kit SHALL expose one small launcher that,
when invoked from within its repository, resolves and freezes that repository's
exact Git root as the sole target and starts the same private-release-acquisition
path used by external bootstrap. The installed launcher SHALL only discover the
target, acquire and verify the incoming release, invoke its installer, and
clean up owned temporary material; it SHALL NOT classify or mutate with older
installed implementation authority.

#### Scenario: Owner upgrades from the installed repository
- **WHEN** an owner invokes the installed upgrade entry point within a valid recognized older installation
- **THEN** the launcher binds that exact repository root, acquires one verified newer stable release, and lets only the incoming installer assess and offer the recognized-current upgrade

#### Scenario: Exact current release is installed
- **WHEN** the same entry point acquires the release already recorded by a completely valid current installation
- **THEN** the incoming installer returns the accepted `already-current` successful no-op without mutation approval, target writes, or a checkpoint

#### Scenario: Invocation is not inside a recognized installation
- **WHEN** the installed entry point cannot bind exactly one valid containing installation and Git root
- **THEN** it stops without guessing a repository or target and directs the user to the external bootstrap journey

### Requirement: Minimally acquired predecessor evidence supports recognition
Incoming upgrade assessment SHALL accept a bounded, fully present,
non-promisor Git object graph acquired under the private-release-acquisition
contract when it contains the selected incoming identity and every exact
supported predecessor object and source-side evidence required by the existing
v1 and v2 recognition rules. It SHALL NOT require unrelated repository history
or relax any installed-state, checkpoint, ancestry, managed-surface, plan, or
compatibility validation.

#### Scenario: Required predecessor closure is present
- **WHEN** bounded acquisition provides the exact incoming release and the declared predecessor evidence required for the target's installed identity
- **THEN** assessment applies the existing recognized-current checks and may produce the same upgrade or `already-current` result as a qualified full clone

#### Scenario: Required predecessor closure is absent
- **WHEN** any predecessor object or authoritative source-side evidence needed by recognition is missing or ambiguous
- **THEN** assessment stops unsupported before target mutation and neither fetches unrelated history nor infers compatibility from tag names

### Requirement: Source-free upgrade retains existing mutation consent
Acquisition and installed-launcher invocation SHALL authorize only read-only
release and target assessment. Upgrade mutation SHALL still require the
incoming installer's fresh interactive confirmation bound to the unchanged
source, target, predecessor, plan, ordered effects, validation, checkpoint,
failure, and recovery facts.

#### Scenario: Owner approves an unchanged upgrade plan
- **WHEN** incoming assessment recognizes the target and the owner confirms the exact displayed plan in the same interactive process
- **THEN** only the incoming installer performs and verifies the accepted upgrade operations and local checkpoint

#### Scenario: Approval is absent or stale
- **WHEN** the owner declines, invocation is noninteractive, or any bound acquisition or target fact drifts
- **THEN** upgrade performs no unapproved target mutation and requires a fresh assessment
