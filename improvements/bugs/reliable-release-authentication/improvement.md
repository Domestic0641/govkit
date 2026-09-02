# Make release authentication reliable

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Make release authentication reliable
- **Classification:** `bug`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

The release command can publish an immutable tag and then fail while verifying
that same release because its contained Git environment cannot reuse the
operator's working GitHub credentials. The operator may have already completed
`gh auth login`, yet the command reports that Git cannot read an HTTPS username
because terminal prompts are disabled.

Release maintainers should be able to authenticate once, reuse a supported
existing Git or GitHub CLI credential, and receive an actionable login prompt
before any irreversible publication effect when authentication is unavailable.
The publication attempt and fresh canonical verification must use the same
explicitly qualified authentication route.

## Current understanding and evidence

The release command deliberately sets `GIT_CONFIG_GLOBAL=/dev/null` and
`GIT_TERMINAL_PROMPT=0`. Those controls prevent ambient configuration and
interactive Git prompts, but they also remove a GitHub CLI credential helper
configured in global Git settings. In the observed release, the exact tag was
published successfully and the subsequent fresh HTTPS clone failed to obtain a
username. The command correctly preserved and reported the immutable canonical
effect, but it discovered the credential failure too late.

GitHub CLI provides separate supported operations to inspect authentication,
perform interactive or device-flow login, expose a token to GitHub CLI, and
configure Git to use GitHub CLI as a credential helper. These capabilities make
it unnecessary to embed a token in a remote URL or disclose it in release
output.

The current observation covers GitHub.com HTTPS publication through GitHub CLI.
Planning must also preserve a working SSH route and non-GitHub-CLI Git
credential helpers when the canonical endpoint and security boundary support
them.

## Exploration, ideas, and options

The command could stop immediately and require maintainers to configure global
Git authentication themselves. That is simple, but it conflicts with the
contained environment and leaves the command unable to prove that its later Git
subprocesses can use the configured credential.

The command could inherit all global Git configuration. That would recover the
credential helper but would also reintroduce hooks, filters, URL rewriting, and
other callback or endpoint-changing behavior that containment intentionally
excludes.

The preferable direction is a narrow authentication bridge:

- determine the canonical endpoint and protocol before expensive release
  qualification;
- probe whether that exact endpoint is usable through an already supported SSH,
  Git credential, environment-token, or GitHub CLI route;
- when GitHub CLI is available but unauthenticated, explain the requirement and
  offer its interactive or device login in a terminal;
- on a headless host, show the manual device-flow action without treating a
  failed browser launch as failed authentication;
- inject only the selected credential mechanism into contained publication and
  verification subprocesses;
- recheck access immediately before the irreversible tag push; and
- keep raw credentials out of arguments, URLs, logs, diagnostics, evidence, and
  repository state.

Planning should choose the least privileged probe that faithfully establishes
push readiness. A read-only fetch proves repository access but not necessarily
permission to create a tag, while a write probe would itself be an external
effect. The final design must state this limitation honestly and retain the
owner's exact publication confirmation.

## Recommendation and likely value

Plan one bounded correction that introduces a contained authentication
preflight and credential bridge shared by the tag push and fresh verification
clone. Run the preflight before the expensive release checks, then revalidate
the selected route before publication without exposing secrets or relaxing the
existing Git callback protections.

This should prevent late authentication surprises, preserve secure containment,
make headless login understandable, and ensure that a release cannot report an
ordinary credential failure only after an immutable canonical effect.

## Related proposals and roadmap fit

No active improvement packet duplicates this defect. The proposed
`source-free-install-and-upgrade` feature also needs safe GitHub acquisition,
but it concerns public distribution and target setup rather than authenticated
release publication. The two packets should share reviewed credential and
download primitives only when planning shows that doing so preserves their
different permission boundaries.

No active roadmap objective currently owns this result.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references:
  [GitHub CLI authentication](https://cli.github.com/manual/gh_auth_login),
  [authentication status](https://cli.github.com/manual/gh_auth_status), and
  [Git credential-helper setup](https://cli.github.com/manual/gh_auth_setup-git)

## Boundaries and limitations

This packet does not select a credential-storage backend, request broader token
scopes, authorize login or account changes, relax Git containment, publish a
tag, or authorize implementation. It does not claim that a non-mutating probe
can prove write permission. Planning must cover multiple accounts, SSH and
HTTPS endpoints, headless terminals, missing GitHub CLI, expired credentials,
public versus private repositories, subprocess redaction, and the distinction
between a failed push and a successful push followed by failed verification.
