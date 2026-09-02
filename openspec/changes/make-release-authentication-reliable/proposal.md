## Why

The contained release command currently removes ambient Git configuration and
disables terminal prompts without supplying another credential route. A
maintainer can therefore publish an immutable tag and discover only during
fresh canonical verification that the command cannot reuse their working
GitHub authentication.

Roadmap Item 1, “Make release authentication reliable,” makes authentication a
qualified pre-publication dependency while preserving the release command's
containment, exact-effect approval, and immutable-effect recovery contracts.
The owner confirmed this outcome, boundary, and Initiate-to-Plan-Review
sequence in the 2026-09-02 Change Initiate conversation.

## What Changes

- Resolve the canonical host, repository endpoint, protocol, account, and one
  supported credential route before expensive release qualification.
- Support contained SSH, narrowly selected Git credential-helper, environment
  token, and GitHub CLI routes without restoring unrestricted global Git
  configuration.
- Fail before publication with secret-safe, actionable attended or headless
  guidance when authentication is missing, expired, mismatched, or ambiguous.
- Revalidate the selected route immediately before publication and use the
  same route for private tag inspection, the exact tag push, canonical ref
  comparison, and fresh canonical verification.
- Preserve the exact tag-only confirmation, callback containment,
  post-attempt effect detection, and superseding-release recovery behavior.
- Document supported authentication preparation, account and protocol
  selection, permission limits, headless operation, and safe troubleshooting.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release-readiness`: Require early contained release-authentication
  qualification, consistent credential-route reuse, actionable pre-publication
  failure, and secret-safe diagnostics throughout publication and verification.

## Impact

- Release orchestration and subprocess environment construction in
  `scripts/release.mjs` and the root `osgk-release` journey.
- Release fixtures and contract coverage in `tests/release-command.test.mjs`,
  with documentation assertions where needed.
- Project-owned maintainer guidance in `docs/release-readiness.md`.
- No new credential store, authentication framework, publication channel,
  package dependency, login authority, scope-management behavior, or release
  effect is introduced.

## Evidence and Acceptance Plan

### Automated Evidence 1: Credential routes are selected and contained

Deterministic command fixtures will prove canonical endpoint and protocol
classification; SSH, selected Git-helper, environment-token, and GitHub CLI
route selection; multiple-account handling; and identical route injection into
tag inspection, push, ref comparison, and fresh verification. Assertions will
also prove that unrestricted global configuration, hooks, filters, URL
rewrites, prompts, and unselected helpers remain unavailable. Helper fixtures
will cover direct configuration sources, disabled includes, rejected shell
snippets and unsafe arguments, direct `get`-only discovery, ignored `store` and
`erase`, and the fixed transient responder used by network Git operations.

### Automated Evidence 2: Failures are early, actionable, and secret-safe

Focused tests will cover missing tools or credentials, expired authentication,
host/account/protocol mismatch, ambiguous accounts, headless operation, helper
failure, push rejection, ambiguous push outcome, and post-push verification
failure. They will verify publication timing, accurate effect reporting,
redaction, cleanup, and the absence of raw credentials from URLs, arguments,
output, errors, and durable state. They will also distinguish the exact
credential-free endpoint used transiently by Git and immediate publication
approval from the sanitized host and endpoint fingerprint permitted in
diagnostics and durable evidence.

### Automated Evidence 3: Existing release guarantees remain coherent

The release-command suite, documentation checks, strict OpenSpec validation,
and the mapped fast and integration inventories will verify that authentication
changes preserve exact candidate identity, explicit publication authority,
tag-only non-force publication, canonical verification, and immutable-tag
recovery.

### Human Acceptance 1: An authenticated maintainer reaches publication confirmation

Starting with a clean private-repository checkout and an already supported
authentication route, a maintainer invokes `./osgk-release`, sees the selected
non-secret host/account/protocol/route identity, completes qualification, and
reaches the unchanged exact publication confirmation without repeating
reproducible credential configuration. This observation performs no tag push
unless separately authorized.

### Human Acceptance 2: Authentication trouble stops before publication

Using sanitized missing, expired, mismatched, headless, and multiple-account
states, a maintainer receives an actionable next step before any canonical
publication effect and no secret enters displayed or retained evidence. A
fixture proves only its modeled contract; a read-only private probe proves
repository access, not tag-write permission. Real authentication, account
mutation, private access, or publication requires separate operational
authority.
