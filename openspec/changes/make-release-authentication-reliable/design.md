## Context

See [proposal.md](proposal.md) for the confirmed outcome. Today
`scripts/release.mjs` constructs one contained Git environment with system and
global configuration disabled and terminal prompting off. That environment
protects endpoint and callback integrity, but it also hides ordinary GitHub
CLI and Git credential-helper configuration. Endpoint discovery, remote tag
inspection, push-result comparison, and fresh verification all call Git
through that environment.

The accepted release contract requires one exact credential-free canonical
fetch/push URL, an explicit tag-only publication decision, callback-neutral
Git execution, post-attempt effect detection, and fresh canonical verification.
Authentication must fit inside those constraints rather than relax them.

Current primary documentation establishes that Git accepts one or more
explicit `credential.helper` entries, an empty helper clears lower-priority
helpers, GitHub CLI tracks an active account for each host, and `gh auth token`
can select a host and user. Those interfaces support a narrow in-memory bridge;
they do not justify running persistent `gh auth setup-git`, inheriting a whole
config file, or exposing the returned credential.

## Goals / Non-Goals

**Goals:**

- Build one immutable authentication context containing non-secret canonical
  host, account, endpoint, protocol, route type, and the exact contained Git
  environment/config additions needed by that route.
- Qualify the route before heavyweight checks, revalidate it immediately
  before push, and reuse it without rediscovery for every authenticated
  publication and verification operation.
- Give maintainers a useful, secret-safe route to correct missing, expired,
  mismatched, headless, and multiple-account states before publication.
- Keep authentication evidence honest about the difference between repository
  access and tag-write permission.

**Non-Goals:**

- A general authentication framework, credential store, token broker, or new
  transport abstraction.
- Automatic login, browser or device-flow completion, account switching,
  scope changes, SSH key creation/upload, or persistent Git configuration.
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

- Per-command discovery could select different active accounts or helpers
  between preparation and publication.
- Embedding credentials in URLs or argv makes disclosure through errors,
  process inspection, or evidence too easy.

### Select only endpoint-compatible routes

Parse and validate the already required single canonical fetch/push URL before
route discovery. SSH endpoints use only a contained, batch/non-interactive SSH
route. HTTPS endpoints consider applicable environment-provided GitHub
credentials, a narrowly discovered existing Git credential helper, and the
active GitHub CLI host/account. Route adapters must establish a non-secret
account identity and demonstrate access to the exact private repository. If
selection or identity is ambiguous, stop and name the conflicting non-secret
choices rather than silently applying a precedence rule that could publish as
the wrong actor.

Environment variables are allowlisted by supported host semantics; the command
does not forward an arbitrary credential-shaped environment. Helper discovery
reads only the direct system and user helper keys with includes disabled and
records their configuration origin. It accepts exactly one specification that
can be parsed without a shell into either a resolvable helper name or an
absolute executable plus literal safe arguments. It rejects `!` shell
snippets, substitutions, metacharacters, unresolved or ambiguous executables,
unsafe argument forms, included configuration, and multiple eligible helpers.

The adapter invokes an admitted helper directly with an argv array and only
the `get` operation, using the exact protocol, host, and repository path on
stdin. It never sends `store` or `erase`. The returned credential is sealed in
memory with the other supported HTTPS sources. Network Git subprocesses do not
receive the ambient helper at all: they receive one fixed, audited project-
owned transient responder, configured through a constant helper command, that
answers `get` from the sealed invocation state and ignores `store` and `erase`.
The responder and sealed state are removed at invocation cleanup. A GitHub CLI
route invokes the supported credential interface transiently for the selected
host/account; it does not call `gh auth setup-git`.

Alternatives rejected:

- Restoring the global config would also restore hooks, filters, URL rewrites,
  includes, and other endpoint-changing callbacks.
- Reconstructing an ambient helper for every Git subprocess would retain Git's
  shell-executed callback and credential-store mutation surface. One direct
  `get` followed by a fixed responder is smaller and keeps later operations on
  the sealed route.
- Always preferring GitHub CLI would break working SSH and independent Git
  helper routes and could hide a multiple-account mistake.
- Running `gh auth switch` would mutate user state and cannot be inferred from
  a release invocation.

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
transient Git input and immediate publication disclosure. Errors from Git,
SSH, helpers, and GitHub CLI are converted to stable failure classes with
actionable guidance; raw output is retained only inside the smallest scope
needed to classify the result and is never attached to a thrown release error
when it could contain a credential or private repository URL.

Tests use sentinel secrets, private repository locators, and hostile helper
output to prove that argv, normal progress, failures, durable evidence,
ambiguous push recovery, and cleanup diagnostics preserve these distinct
disclosure boundaries.

Alternative rejected: applying a final regular-expression scrub to arbitrary
captured output cannot reliably identify every credential form.

## Risks / Trade-offs

- **A generic helper may not expose a trustworthy account identity** → Require
  the selected adapter to establish one non-secret actor identity or stop as
  unsupported; do not weaken the roadmap's account-selection outcome.
- **A read check can pass while tag creation is forbidden** → State the limit
  at qualification and confirmation, retain exact authority, and classify a
  rejected push through existing no-effect/ambiguous-effect comparison.
- **Authentication can change during long qualification** → Seal the chosen
  identity and route, then revalidate it immediately before publication.
- **Helper or CLI stderr can contain sensitive material** → Classify inside
  the adapter and expose only allowlisted fields and stable guidance.
- **An ambient helper can be an arbitrary shell callback or mutate storage** →
  Admit only direct, non-shell, unambiguous helper forms for one argv-based
  `get`; use the fixed project responder for network Git and ignore later
  mutation operations.
- **Strict ambiguity handling can require a maintainer choice** → Report the
  host and non-secret account/route candidates and an attended corrective
  command, then require a fresh invocation; never switch automatically.
- **Platform-specific SSH and credential managers differ** → Keep the contract
  adapter-based and cover Linux, macOS, and Windows-relevant command shapes
  with deterministic fixtures; claim real platform support only from observed
  evidence.

## Migration Plan

1. Add deterministic parsing, route adapters, redaction, and drift checks
   behind the existing release entry point; introduce no persistent state.
2. Thread the sealed context through all remote Git operations while retaining
   their existing endpoint/ref and callback controls.
3. Extend focused fixtures and run the affected release and documentation
   suites before any real private-repository observation.
4. Update maintainer guidance, then use the unchanged governed release process
   for a later release. Rollback before acceptance is ordinary Git restoration
   to the reviewed-plan base; no credential or account state needs reversal.

## Documentation Plan

Update `docs/release-readiness.md`, the project-owned maintainer procedure, in
the order a maintainer encounters the workflow:

- list the supported SSH, selected Git-helper, environment-token, and GitHub
  CLI prerequisites without displaying credential values;
- explain how the command reports its chosen host, account, protocol, and
  route, how immediate approval shows the exact credential-free endpoint,
  which sanitized endpoint identity enters durable evidence, and how
  ambiguity is resolved outside the release invocation;
- distinguish authentication/access checks from tag-write permission and
  retain the exact publication authority and confirmation steps;
- provide attended and headless guidance for missing or expired
  authentication without promising automatic login; and
- explain safe failure handling when authentication changes before push or
  fresh verification fails after a successful immutable effect.

Keep installed Kit documentation unchanged: release maintenance is
project-owned and `docs/release-readiness.md` is already the canonical entry
point. Extend `tests/toolkit-documentation.test.mjs` only with stable contract
assertions that help prevent ownership, authority, or secret-handling drift;
do not lock tests to incidental prose.
