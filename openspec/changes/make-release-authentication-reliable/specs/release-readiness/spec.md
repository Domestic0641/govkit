## MODIFIED Requirements

### Requirement: One project-owned command prepares and verifies a release

After the preceding Git-native release architecture is accepted and archived,
release maintainers and agents SHALL use one project-owned root command to
perform the supported release-readiness journey. Before expensive candidate
qualification, the command SHALL resolve the canonical repository's one
unambiguous credential-free endpoint, host, protocol, account, and supported
authentication route. It SHALL support contained SSH, a narrowly selected Git
credential helper, an applicable environment-provided GitHub token, or the
active GitHub CLI account without inheriting unrestricted global or system Git
configuration. A Git-helper route SHALL inspect only direct system or user
helper keys with configuration includes disabled; reject shell snippets,
unresolved or ambiguous executables, and unsafe argument forms; invoke one
admitted helper directly and only for credential `get`; seal its result in the
invocation; and use a fixed project-owned transient responder that ignores
`store` and `erase` for later network Git operations. It SHALL fail before
publication with actionable attended or headless guidance when the route is
absent, expired, mismatched, unsupported, or ambiguous. It SHALL NOT display,
place in a URL or argument, persist, or retain a raw credential in diagnostics
or evidence; perform login or account switching without attended approval;
broaden credential scope; or claim that a read-only access probe proves
permission to create a tag. The exact credential-free endpoint MAY be supplied
transiently to Git and displayed for immediate publication approval, but
durable diagnostics and evidence SHALL retain only a sanitized host and stable
endpoint fingerprint rather than a private repository URL.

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

#### Scenario: Existing SSH authentication is supported
- **WHEN** the canonical endpoint uses the supported SSH form and the exact host and account are available through a contained non-interactive SSH route
- **THEN** the command qualifies and reuses that route without reading HTTPS credentials, enabling terminal prompts, uploading or creating keys, or inheriting ambient Git callbacks

#### Scenario: Existing HTTPS authentication is supported
- **WHEN** the canonical endpoint uses HTTPS and exactly one supported environment-token, selected Git-helper, or active GitHub CLI account route qualifies for that host and repository
- **THEN** the command seals the credential in memory and supplies it to every authenticated Git subprocess through the fixed project-owned transient responder without printing the credential, embedding it in the remote URL or argv, invoking persistent GitHub CLI setup, or restoring unrelated Git configuration

#### Scenario: Ambient Git helper is unsafe
- **WHEN** a discovered helper comes from an included configuration file, uses a shell snippet, has an unresolved or ambiguous executable or unsafe argument form, or attempts an operation other than bounded credential `get`
- **THEN** the command rejects that route before expensive qualification, does not execute or reconstruct it in network Git subprocesses, and performs no helper-store mutation or canonical effect

#### Scenario: Authentication is unavailable or unsafe
- **WHEN** authentication is missing, expired, mismatched to the canonical host or account, ambiguous across accounts or routes, unsupported, or cannot complete in the current attended or headless environment
- **THEN** the command stops before expensive qualification and publication, reports the non-secret failed route and an actionable attended or manual next step, and performs no login, account switch, scope change, credential persistence, or canonical effect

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
