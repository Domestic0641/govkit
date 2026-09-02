# release-readiness Specification

## Purpose
Define the green, immutable, and internally consistent evidence gate for the Governance Kit's first usable `0.3.0` source release candidate.
## Requirements
### Requirement: A release candidate starts from one green supported source state

A supported release candidate SHALL be prepared only from a clean immutable
source commit whose release identity is derived from accepted durable history.
Every accepted specification and every supported active change SHALL pass
strict OpenSpec validation; every required source, distribution, link,
documentation, installation, upgrade, and release-selection check SHALL pass;
and no known product inconsistency SHALL remain across supported release
surfaces. A known unexplained failure or conflicting version identity SHALL
block candidate readiness. The product-state label V0.1 SHALL NOT imply a
second release version or tag.

#### Scenario: Supported baseline is green
- **WHEN** all accepted specifications, supported active changes, source checks, distribution checks, documentation checks, installation checks, upgrade checks, and release-selection checks pass at one clean commit
- **THEN** that commit may become the exact source candidate for the one release identity derived from accepted durable history

#### Scenario: One supported check fails
- **WHEN** any required supported check fails, a release identity conflicts, or a known product inconsistency remains unexplained
- **THEN** candidate readiness fails and identifies the failing claim without treating a partial pass as release evidence

### Requirement: Disposable installation and representative use prove the candidate

Before a candidate tag is pushed or documented as supported, release evidence
SHALL exercise a local unpublished annotated tag in a disposable normal full
canonical-shaped clone and SHALL prove source qualification, clean checkout,
installation into a clean disposable Git project, exact-release
`already-current`, recognized-current upgrade from every retained supported
predecessor class required by the release, target safety, checkpoint identity,
and cleanup. After independent Change Review reports the release source stable,
the owner SHALL review the exact tag name, source commit/tree, canonical remote,
push command, irreversibility, and prepublication evidence before separately
authorizing tag publication. After publication, release evidence SHALL verify
the same tag and source identity from a fresh normal full canonical clone before
final release acceptance.

The evidence SHALL reuse accepted installation and recognized-current upgrade
evidence whenever the release does not alter a claim, assumption, or product
surface on which that evidence depends. It SHALL repeat every invalidated claim
and SHALL state retained limitations. No deterministic fixture SHALL write the
canonical remote.

#### Scenario: Disposable release-candidate proof and later owner observation succeed
- **WHEN** the unpublished local candidate passes deterministic proof, independent review reports the exact source stable, the owner separately authorizes the exact tag push, and a fresh canonical clone resolves the published tag to the same commit/tree
- **THEN** release evidence records the local and canonical results, reviewed source identity, authorization, remote effect, installation and upgrade outcomes, checkpoints, cleanup, and limitations before final acceptance

#### Scenario: Accepted predecessor evidence remains valid
- **WHEN** a prior installation or upgrade claim depends only on unchanged behavior and evidence assumptions
- **THEN** the release packet cites that accepted evidence and states why the claim remains reliable instead of repeating real-target proof

#### Scenario: Candidate changes before publication
- **WHEN** review or validation requires a source correction before the candidate tag is pushed or documented as supported
- **THEN** the unpublished local candidate tag may be discarded and recreated against the replacement source, and every invalidated check repeats before publication authority is requested

### Requirement: Candidate preparation has no release-publication authority

Preparing and validating a local candidate SHALL NOT by itself create or push a
Git tag, publish a GitHub Release or package, deploy content, or grant release
authority. After the exact source is independently reviewed as stable, release
publication SHALL require explicit owner authorization naming the annotated tag,
exact source commit/tree, canonical remote, exact non-force push, and permanent
never-move/delete consequence. A supported published tag SHALL never be moved
or deleted. Tag signing SHALL NOT be required as a source trust or compatibility
prerequisite.

#### Scenario: Candidate passes its evidence gate
- **WHEN** all local candidate evidence passes but exact publication authority is absent
- **THEN** the workflow reports the immutable candidate and stops before tag creation on the canonical remote, push, package publication, GitHub Release creation, or deployment

#### Scenario: Exact tag publication is authorized
- **WHEN** independent review reports the source stable and the owner explicitly approves one tag, exact commit/tree, canonical remote, non-force push, and immutable consequence
- **THEN** the agent may create or verify the matching annotated tag locally, push only that tag, and proceed to fresh canonical-clone verification without gaining authority for any branch, package, GitHub Release, or deployment effect

#### Scenario: Published supported tag would change
- **WHEN** an operation proposes to move, force-update, or delete a tag already published and documented as supported
- **THEN** the operation stops because the immutable release contract forbids that effect

### Requirement: Source release evidence binds identity to the immutable commit

The supported source release evidence SHALL record the human-readable annotated
Git tag, immutable source commit and tree identity, compatibility revision,
distribution inventory, and focused integrity evidence. Product-facing
documentation, distribution inventory, release evidence, and getting-started
commands SHALL agree on that one identity and supported use. The tag SHALL be
an orientation and selection primitive; the resolved commit and tree SHALL
remain authoritative for source qualification, installation,
already-current recognition, upgrade, evidence, and compatibility. A package
name, package manifest, tarball, registry artifact, or duplicate source
identity SHALL NOT be required.

#### Scenario: Release is selected from its tag
- **WHEN** the supported annotated tag is resolved in a normal full canonical clone
- **THEN** release evidence binds the documented selector and distribution to that exact source commit and tree

#### Scenario: Identity conflicts across release surfaces
- **WHEN** documentation, distribution evidence, Git tag resolution, or source qualification names a conflicting release or source identity
- **THEN** release readiness fails until the surfaces agree

### Requirement: Owner guidance explains release selection and agent-assisted setup
Root project Getting Started SHALL lead an ordinary authenticated owner through
the external source-free bootstrap for a new project or existing clean project
and through the installed-repository command for upgrade or `already-current`.
It SHALL explain immutable stable-release selection, non-secret identity
display, target and mutation confirmation, credential-safe failure, and the
absence of a persistent Governance Kit checkout. Detailed runtime,
qualification, installation, upgrade, refusal, recovery, and cleanup mechanics
SHALL remain in one consolidated Toolkit Setup guide. The installed Kit
reference SHALL remain project-neutral and link to canonical source guidance
instead of duplicating release-specific commands. Accepted OpenSpec
specifications SHALL remain the normative behavior contracts.

#### Scenario: Owner starts without a prepared source checkout
- **WHEN** an authenticated owner follows Getting Started outside a Governance Kit checkout
- **THEN** the guide provides the supported inspectable bootstrap entry point for an absent or clean existing target without requiring clone preparation

#### Scenario: Installed owner upgrades the current repository
- **WHEN** an installed-kit owner follows local setup orientation
- **THEN** the guide directs them to the repository-bound installed command that uses the same verified incoming acquisition and installer flow

#### Scenario: Installed owner needs the canonical procedure
- **WHEN** an installed-kit reader needs to install elsewhere, upgrade, or diagnose setup
- **THEN** the local project-neutral reference directs them to the canonical current source-free instructions without duplicating release-selection or setup procedures

#### Scenario: Human needs setup troubleshooting detail
- **WHEN** authentication, acquisition, source verification, target assessment, installer execution, or cleanup stops
- **THEN** the human-facing guide explains the actionable boundary and links the consolidated focused setup reference without requiring internal protocol knowledge or exposing credentials

### Requirement: One project-owned command prepares and verifies a release

After the preceding Git-native release architecture is accepted and archived,
release maintainers and agents SHALL use one project-owned root command to
perform the supported release-readiness journey. The canonical repository
endpoint SHALL be credential-free HTTPS. Before expensive candidate
qualification, the command SHALL resolve that endpoint, its host, the active
GitHub CLI account, and a stable endpoint fingerprint. GitHub CLI SHALL be the
only supported authentication tool.

When no usable account exists and the command is running in an attended
terminal, it SHALL explain that GitHub CLI will start a web login and save the
token for later releases, then require explicit confirmation before invoking
`gh auth login` for HTTPS. It SHALL continue only when GitHub CLI confirms the
authenticated actor and the token is stored in the operating system credential
store or GitHub CLI's exact `hosts.yml` owned by the current user with no group
or other permission bits. It SHALL reject arbitrary or permission-exposed token
files, environment-token overrides, unattended login, automatic account
switching, and automatic scope expansion. In a
headless session it SHALL stop with an actionable login instruction instead of
starting an interactive flow.

The command SHALL fail before publication when GitHub CLI is missing, login is
declined, protected storage is unavailable, authentication is expired or
mismatched, or account selection is ambiguous. It SHALL NOT display or place a
raw credential in a URL or argument, retain it in diagnostics or evidence, or
claim that a read-only access probe proves permission to create a tag. The
exact credential-free endpoint MAY be supplied transiently to Git and displayed
for immediate publication approval, but routine diagnostics and durable
evidence SHALL retain only the sanitized host and endpoint fingerprint.

The command SHALL discover the latest unambiguous canonical stable
semantic-version tag, display the exact patch, minor, and major candidates,
ask the operator to select one with minor as the default, and accept mutually
exclusive `--patch`, `--minor`, or `--major` preselection overrides. It SHALL
use the same qualified host, account, endpoint, protocol, and contained
authentication route for private canonical tag inspection, candidate
qualification, immediate pre-publication revalidation, the exact tag push,
post-attempt canonical ref comparison, and fresh canonical verification. It
SHALL validate the calculated tag and source, execute every required OpenSpec
and project check without deliberately repeating the same test file, report
concise phase progress and elapsed timing, preserve actionable secret-safe
failure diagnostics, qualify and report the candidate while keeping its tag
disposable, and in the same invocation ask whether to publish it. Only exact
publication confirmation SHALL transfer the annotated tag locally and push
it. It SHALL produce exact commit/tree and evidence output and SHALL NOT infer
a bump class from changelogs or commits, silently select or mutate a candidate,
modify a published tag, push a branch, publish a package or GitHub Release,
deploy, or bypass independent review, exact publication authority, fresh
canonical-clone proof, or final Human Acceptance.

The final prompt SHALL ask `Publish now? [yes/no]:`; only `yes` authorizes the
disclosed publication, while `no`, blank input, or any other response cancels
without transferring or publishing the disposable tag.

#### Scenario: Maintainer prepares the default later candidate with one command
- **WHEN** the latest canonical stable tag is `v0.3.0` and a maintainer invokes the root release command without a bump flag from a clean qualified source with one supported authentication route
- **THEN** the command displays patch `v0.3.1`, minor `v0.4.0`, and major `v1.0.0`, reports the selected non-secret host, account, protocol, and route identity, asks for a selection with minor as default, runs each required check once, and asks whether to publish the exact selected candidate

#### Scenario: Maintainer selects another bump policy
- **WHEN** a maintainer invokes the command with exactly one of `--patch`, `--minor`, or `--major`
- **THEN** the command deterministically calculates and displays all three next versions, clearly marks the selected candidate, and uses it for the same invocation's publication decision

#### Scenario: Version selection is unsafe
- **WHEN** canonical version state is missing, malformed, ambiguous, or the selected calculated candidate conflicts locally or canonically
- **THEN** the command exits nonzero with exact version diagnostics and performs no candidate or publication mutation

#### Scenario: A saved GitHub CLI login is reused
- **WHEN** the canonical endpoint uses HTTPS and GitHub CLI reports one active authenticated account for that host
- **THEN** the command reports the non-secret account and endpoint fingerprint and reuses the GitHub CLI credential for every authenticated Git subprocess without prompting for login, printing the credential, embedding it in the endpoint or argv, or restoring unrelated Git configuration

#### Scenario: An attended maintainer needs to log in
- **WHEN** no usable GitHub CLI account exists and the command is running in an attended terminal
- **THEN** the command explains that the web login will persist in the operating system credential store or GitHub CLI's protected current-user file, obtains explicit confirmation, invokes GitHub CLI login for HTTPS, verifies the authenticated actor and protected storage, and then continues through the same release invocation

#### Scenario: Protected credential storage is unavailable
- **WHEN** GitHub CLI cannot save or confirm the token in the operating system credential store or its exact current-user-owned `hosts.yml` with no group or other permission bits
- **THEN** the command rejects the unsafe or unrelated source, stops before expensive qualification and publication, and explains how to protect GitHub CLI credential storage before retrying

#### Scenario: The canonical endpoint or authentication tool is unsupported
- **WHEN** the canonical endpoint is not credential-free HTTPS or authentication would require SSH, a generic Git helper, direct token discovery, or another tool
- **THEN** the command stops before authentication and publication and reports that HTTPS with GitHub CLI is the only supported release route

#### Scenario: Authentication is unavailable or unsafe
- **WHEN** GitHub CLI is missing, login is declined, authentication is expired or mismatched, account selection is ambiguous, or login is required in a headless environment
- **THEN** the command stops before expensive qualification and publication, reports an actionable next step without a secret, and performs no account switch, scope change, unsafe credential persistence, or canonical effect

#### Scenario: A validation or test phase fails
- **WHEN** any required release-readiness phase returns a failure or produces an unexplained inconsistent result
- **THEN** the command exits nonzero, identifies the failing phase, preserves its actionable secret-safe diagnostics and elapsed time, and performs no canonical publication effect

#### Scenario: Publication authority is absent
- **WHEN** read-only candidate qualification succeeds but stable independent review and exact owner approval for the named tag, commit/tree, remote, command, and immutable consequence are not both present
- **THEN** the command stops before push and reports the remaining gate without inferring tag-write permission or publication authority from successful authentication or checks

#### Scenario: Exact publication and canonical verification are authorized
- **WHEN** stable independent review exists, the owner separately authorizes the exact non-force tag-only publication operation for the prepared candidate, and immediate revalidation confirms the previously selected authentication identity and route
- **THEN** the same invocation displays and obtains immediate confirmation for the exact disposable annotated tag and credential-free endpoint plus a contained argv-based push with `--no-follow-tags`, hooks disabled, and exact endpoint/ref comparison, uses the qualified route to transfer and push only that tag after confirmation, verifies it through the same route from a fresh normal full canonical clone, records exact identity and supported setup results without credentials or the private repository URL, and stops for final Human Acceptance

#### Scenario: Authentication changes before publication
- **WHEN** immediate pre-publication revalidation cannot confirm the prepared candidate's selected host, account, protocol, endpoint, and authentication route
- **THEN** the command stops before push, reports the non-secret drift, and requires a new qualification rather than silently selecting another credential or identity

#### Scenario: Canonical verification fails after a successful push
- **WHEN** the exact approved tag push succeeds but fresh-clone authentication, identity, qualification, setup behavior, or cleanup verification fails
- **THEN** the command reports the exact successful canonical effect and failing phase without exposing credentials, preserves the immutable published tag without moving or deleting it, retains safe diagnostics and cleanup state, stops before final acceptance, and requires a separately governed superseding release

### Requirement: Release checks avoid fixed-delay and duplicate-suite friction

Release-readiness automation SHALL use observable readiness or process events
instead of fixed-duration sleeps for interactive test coordination wherever the
system exposes such an event. The release command SHALL maintain one explicit
nonduplicative tiered test selection: a fast default repository suite,
heavyweight integration qualification, and one final real release journey.
The default suite SHALL exclude repeated clone/install/upgrade/worktree/recovery
journeys and target completion within 30 seconds on the reference environment.
The release path SHALL retain mapped complete risk coverage without rerunning
the same test file merely because tiers overlap. Any retained wait or repeated
test SHALL have a documented risk-based reason and bounded timeout.

#### Scenario: Interactive fixture becomes ready early
- **WHEN** the child process exposes the expected approval prompt before its timeout
- **THEN** the test responds immediately without waiting for a fixed sleep interval

#### Scenario: Required test inventory overlaps
- **WHEN** focused and broader release-check groups contain the same test file
- **THEN** the release command schedules that file once while retaining the intended aggregate coverage

#### Scenario: Maintainer requests ordinary repository feedback
- **WHEN** a maintainer runs the documented default test command
- **THEN** deterministic repository coverage runs without heavyweight setup journeys and completes within 30 seconds on the reference environment

#### Scenario: Release qualification needs heavyweight proof
- **WHEN** the release command qualifies a candidate
- **THEN** it runs the fast tier once, the mapped integration tier once, and one real candidate journey while preserving every named release risk

#### Scenario: Readiness never arrives
- **WHEN** an interactive fixture does not expose the expected event within its bounded timeout
- **THEN** the test fails with the observed output and timeout reason rather than sleeping indefinitely or silently continuing

### Requirement: Release qualification proves source-free private setup
Release readiness SHALL prove that the supported immutable candidate can be
discovered and minimally acquired through private authenticated entry points
whose acquisition surface exposes only allowlisted read operations, with exact
release, distribution, compatibility, and predecessor
identity intact. Qualification SHALL exercise external absent-path and clean
project installation, repository-bound recognized upgrade, `already-current`,
authentication and integrity refusal, frozen-release drift, incoming-installer
failure, and both safe and uncertain temporary cleanup outcomes.

#### Scenario: Candidate supports complete source-free journeys
- **WHEN** focused and integration evidence passes for the immutable candidate on Linux, macOS, and Windows at depth proportional to each platform's launcher, authentication, filesystem, and cleanup risks
- **THEN** release readiness may report source-free setup supported while clearly recording simulated versus real observations and remaining limitations

#### Scenario: A required platform or journey is unproved
- **WHEN** any required real entry point, target class, integrity stop, failure boundary, or cleanup result lacks faithful evidence
- **THEN** the release candidate is not represented as supporting source-free setup

#### Scenario: Qualification would cause an external effect
- **WHEN** useful proof would require private download, authentication change, publication, installation outside disposable fixtures, push, or deployment
- **THEN** qualification stops at local evidence until that exact operational observation receives separate authority
