## MODIFIED Requirements

### Requirement: Command-first setup selects a supported source release
The ordinary command-first setup path SHALL provide one external bootstrap
entry point that authenticates with read intent, freezes the highest supported
stable annotated release, verifies minimally acquired release material under
the private-release-acquisition contract, and invokes the verified incoming
root `osgk` command for an absent target or existing clean Git project. The
user SHALL NOT need to prepare or retain a Governance Kit source checkout.
Selection SHALL NOT weaken existing source identity, target, approval, replay,
staging, checkpoint, failure, or cleanup checks.

#### Scenario: Owner installs from the supported private release
- **WHEN** an authenticated owner invokes external bootstrap for an absent path or existing clean Git project
- **THEN** setup freezes and verifies one stable release, invokes only its incoming installer, and completes the existing create-and-install or install journey without a retained source checkout

#### Scenario: Owner installs from the supported release
- **WHEN** an owner uses the documented external bootstrap and authenticates to the private canonical repository
- **THEN** bootstrap selects the documented supported tag and independently qualifies its exact commit, tree, bounded object closure, and payload before recommending a target operation

#### Scenario: Moving development source is not a release
- **WHEN** current development `main` differs from the highest supported stable tag
- **THEN** bootstrap selects the immutable supported release and does not represent or execute arbitrary moving development content as the released product

#### Scenario: Owner remains on moving development
- **WHEN** an owner inspects current `main` without invoking the supported stable bootstrap
- **THEN** documentation does not represent that arbitrary development state as the supported released product

#### Scenario: Detached tagged checkout is qualified
- **WHEN** the bounded temporary repository materializes the selected annotated tag at its exact commit with every declared object present
- **THEN** qualification accepts its detached clean tree under the same identity and callback safeguards without requiring unrelated history

#### Scenario: Acquisition fails before installer handoff
- **WHEN** authentication, release discovery, bounded object acquisition, identity verification, or temporary containment fails
- **THEN** setup stops before target inspection or mutation with an actionable secret-safe result

## ADDED Requirements

### Requirement: Source-free setup preserves incoming-installer authority
The external bootstrap SHALL limit acquisition code to authentication,
immutable release selection, verified temporary materialization, exact target
handoff, and safe cleanup. Only the incoming release's existing installer SHALL
classify the target, disclose effects, obtain interactive approval, mutate,
validate, checkpoint, and report failure or recovery.

#### Scenario: Target is eligible for installation
- **WHEN** verified acquisition hands an absent path or clean existing repository to the incoming installer
- **THEN** the installer performs the accepted assessment and approval flow and acquisition code makes no independent target decision or write

#### Scenario: Target is unsupported
- **WHEN** the incoming installer classifies the target as damaged, partial, ambiguous, divergent, legacy, or otherwise unsupported
- **THEN** setup returns that safe-stop result without guessing a repair, selecting another target, or granting the older launcher mutation authority

### Requirement: Source-free bootstrap preserves exact target disclosure
External bootstrap SHALL require one explicit target, resolve it to one
canonical absolute Git root or one genuinely absent safe path, and pass that
same frozen target to the incoming installer. It SHALL reject unsafe,
source-equal, nested-source, missing-parent, or ambiguous targets before target
mutation.

#### Scenario: Explicit target remains stable
- **WHEN** acquisition and incoming assessment resolve the same safe target
- **THEN** the user receives the existing exact mutation disclosure and approval gate for that target

#### Scenario: Target identity drifts
- **WHEN** the supplied target resolves differently between bootstrap, assessment, or apply
- **THEN** setup stops before writes and requires a fresh invocation rather than guessing or replaying approval
