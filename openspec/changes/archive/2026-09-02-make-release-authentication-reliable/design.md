## Context

See [proposal.md](proposal.md) for the confirmed outcome. Today
`scripts/release.mjs` constructs one contained Git environment with system and
global configuration disabled and terminal prompting off. That environment
protects endpoint and callback integrity, but it also hides ordinary GitHub
CLI configuration. Endpoint discovery, remote tag
inspection, push-result comparison, and fresh verification all call Git
through that environment.

The accepted release contract requires one exact credential-free canonical
fetch/push URL, an explicit tag-only publication decision, callback-neutral
Git execution, post-attempt effect detection, and fresh canonical verification.
Authentication must fit inside those constraints rather than relax them.

GitHub CLI tracks an active account for each host, can start an HTTPS web login,
and can return the active account's token to a bounded caller. Its normal login
stores the token in the operating system credential store but can fall back to
its `hosts.yml` file. The release command must therefore verify that persistence
uses either the credential store or GitHub CLI's exact current-user-owned file
with no group or other permission bits.

## Goals / Non-Goals

**Goals:**

- Build one immutable authentication context containing the non-secret
  canonical host, account, HTTPS endpoint, endpoint fingerprint, and the exact
  contained Git configuration needed to reuse GitHub CLI authentication.
- Qualify the route before heavyweight checks, revalidate it immediately
  before push, and reuse it without rediscovery for every authenticated
  publication and verification operation.
- Give attended maintainers a confirmed GitHub CLI web-login path that persists
  in protected storage for future releases, while missing tools, unsafe storage,
  headless sessions, expired credentials, and ambiguous accounts stop safely.
- Keep authentication evidence honest about the difference between repository
  access and tag-write permission.

**Non-Goals:**

- A general authentication framework, credential store, token broker, or new
  transport abstraction.
- Unattended login, automatic account switching, scope changes, arbitrary or
  permission-exposed token files, SSH support, generic Git helpers, or direct
  token routes.
- A pre-publication write probe. Exact publication confirmation remains the
  only authority for the real tag effect.
- Moving private installation or acquisition behavior from Roadmap Item 2 into
  this change.

## Decisions

### Represent authentication as one sealed invocation context

Resolve canonical endpoint identity first, then create one context that owns
the selected route for the invocation. Pass it explicitly to remote inspection,
candidate preparation, push, canonical comparison, and verification rather
than allowing those functions to rediscover credentials independently.

The ordinary non-secret view contains the sanitized host, account, protocol,
stable endpoint fingerprint, and route type for progress, diagnostics,
evidence, and drift checks. The exact credential-free endpoint is a separate
transient field supplied to Git and shown only in immediate publication
disclosure, where the owner must approve the real destination. It is not
retained in durable evidence. Any secret-bearing value remains private to
credential discovery and the transient responder, is never placed in command
arguments or returned diagnostic objects, and is discarded with the process
invocation.

Alternatives rejected:

- Per-command discovery could select a different active account between
  preparation and publication.
- Embedding credentials in URLs or argv makes disclosure through errors,
  process inspection, or evidence too easy.

### Use HTTPS and GitHub CLI only

Parse the required single canonical fetch/push URL before authentication and
accept only a credential-free HTTPS endpoint. Query GitHub CLI for the active
account on that host and confirm the actor through `gh api user`. Do not inspect
SSH identities, generic Git credential helpers, or token environment variables
as separate release routes.

If no usable account exists, distinguish attended from headless execution. In
an attended terminal, explain that login will open a web flow and save a token
for later invocations. Continue only after exact confirmation, then invoke
`gh auth login --hostname <host> --git-protocol https --web`. Verify the actor
through `gh api user`, then run `gh auth status --active --hostname <host>
--json hosts` without `--show-token`. Require one successful active entry whose
`tokenSource` identifies either the operating system credential store or a
config-file path. Accept a file path only when its resolved path is GitHub
CLI's active `hosts.yml`, the file is owned by the current effective user, and
no group or other permission bits are set. Reject environment-variable and
arbitrary file sources. If a newly created login uses an unsafe file, use the
newly verified login name to remove only that login, report the stop, and
require protected storage before retry. In a headless session, do not invoke
login; print the exact preparation command for an attended terminal.

After qualification, obtain the active credential through GitHub CLI and keep
it in the parent process. Network Git receives one fixed project responder over
a mode-restricted local IPC channel. The responder serves only exact HTTPS
host and repository-path `get` requests and ignores `store` and `erase`. It and
its invocation state are removed during cleanup. Do not call `gh auth setup-git`
or restore ambient Git configuration.

Alternatives rejected:

- SSH, generic helpers, and direct token discovery add routes the owner does
  not use and multiply identity, containment, platform, and troubleshooting
  paths.
- Arbitrary or permission-exposed token files conflict with the approved
  protected-persistence boundary.
- Parsing human-oriented login output alone is too brittle to prove storage;
  GitHub CLI's structured auth-status entry supplies the active login, state,
  host, protocol, and token source without disclosing the token.
- Running `gh auth switch` would mutate an existing account choice without the
  owner selecting it.
- Restoring global Git configuration would also restore hooks, filters, URL
  rewrites, includes, and endpoint-changing callbacks.

### Separate availability, access, and write authority

Route discovery checks that the credential mechanism is present and identifies
the actor. A contained read-only operation against the exact repository checks
that the route can authenticate and access it. Neither claim is described as
tag-write permission. The real push remains behind stable review, exact owner
authority, the existing `Publish now? [yes/no]:` confirmation, and immediate
identity/route revalidation.

The early access check runs before heavyweight release checks. The immediate
revalidation repeats only the minimum identity and access facts required to
detect expired credentials, account switching, or route drift; it does not
repeat the heavyweight suite.

Alternative rejected: a temporary write/delete probe would create an external
effect, require additional recovery, and weaken the exact tag-only publication
boundary.

### Redact at the subprocess boundary

Authentication adapters return classified outcomes rather than raw child
results. Only allowlisted non-secret fields may reach release output or error
details. Routine diagnostics and durable evidence use the sanitized host and
endpoint fingerprint; the exact credential-free endpoint appears only in the
transient Git input and immediate publication disclosure. Errors from Git and
GitHub CLI are converted to stable failure classes with
actionable guidance; raw output is retained only inside the smallest scope
needed to classify the result and is never attached to a thrown release error
when it could contain a credential or private repository URL.

Tests use sentinel secrets, private repository locators, and hostile GitHub CLI
output to prove that argv, normal progress, failures, durable evidence,
ambiguous push recovery, and cleanup diagnostics preserve these distinct
disclosure boundaries.

Alternative rejected: applying a final regular-expression scrub to arbitrary
captured output cannot reliably identify every credential form.

## Risks / Trade-offs

- **GitHub CLI may fall back to file token storage** → Accept only its exact
  current-user-owned `hosts.yml` with no group or other permission bits; remove
  only a newly created unsafe login and stop with setup guidance.
- **A read check can pass while tag creation is forbidden** → State the limit
  at qualification and confirmation, retain exact authority, and classify a
  rejected push through existing no-effect/ambiguous-effect comparison.
- **Authentication can change during long qualification** → Seal the chosen
  identity and route, then revalidate it immediately before publication.
- **GitHub CLI output can contain sensitive material** → Classify inside the
  adapter and expose only allowlisted fields and stable guidance.
- **Strict ambiguity handling can require a maintainer choice** → Report the
  host and non-secret account/route candidates and an attended corrective
  command, then require a fresh invocation; never switch automatically.
- **Protected-storage behavior differs by platform** → Cover observable login and
  storage outcomes with deterministic fixtures and claim real platform support
  only from observed evidence.

## Migration Plan

1. Remove SSH, generic-helper, and direct-token route admission; accept HTTPS
   with GitHub CLI only.
2. Add confirmed attended login, protected-storage verification, and unsafe-login
   cleanup before threading the sealed context through remote Git operations.
3. Replace broad route fixtures with focused GitHub CLI login, reuse, failure,
   redaction, and persistence tests.
4. Rewrite maintainer guidance and rerun the release and documentation suites.
   Code rollback does not remove a valid login the owner chose to persist;
   unsafe login cleanup is part of the failed invocation.

## Documentation Plan

Update `docs/release-readiness.md`, the project-owned maintainer procedure, in
the order a maintainer encounters the workflow:

- state the only prerequisite: an installed GitHub CLI and an HTTPS canonical
  remote;
- explain the attended login prompt, secure credential persistence, later
  reuse, and the safe stop for headless or unsafe-storage conditions;
- explain how the command reports its host, account, and endpoint fingerprint,
  and how ambiguity is resolved outside the release invocation;
- distinguish authentication/access checks from tag-write permission and
  retain the exact publication authority and confirmation steps;
- use short sentences and ordered steps, with commands next to the action they
  perform; and
- explain safe failure handling when authentication changes before push or
  fresh verification fails after a successful immutable effect.

Keep installed Kit documentation unchanged: release maintenance is
project-owned and `docs/release-readiness.md` is already the canonical entry
point. Extend `tests/toolkit-documentation.test.mjs` only with stable contract
assertions that help prevent ownership, authority, or secret-handling drift;
do not lock tests to incidental prose.
