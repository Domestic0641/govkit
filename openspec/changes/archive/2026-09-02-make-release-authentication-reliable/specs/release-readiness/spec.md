## MODIFIED Requirements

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
