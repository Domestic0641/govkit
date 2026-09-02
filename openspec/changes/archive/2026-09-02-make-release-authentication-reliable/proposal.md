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

- Require one credential-free HTTPS canonical endpoint and use GitHub CLI as
  the only supported authentication tool.
- When no usable GitHub CLI account exists in an attended terminal, explain
  the effect, obtain confirmation, and run GitHub CLI's HTTPS web login. Allow
  the resulting token to persist in a system credential store or GitHub CLI's
  current-user-owned `hosts.yml` when no group or other permission bits are set.
- Fail before publication with secret-safe, actionable guidance when GitHub
  CLI is missing, authentication is expired or mismatched, more than one
  account needs resolution, the session is headless, or protected credential
  storage cannot be confirmed.
- Revalidate the selected route immediately before publication and use the
  same route for private tag inspection, the exact tag push, canonical ref
  comparison, and fresh canonical verification.
- Preserve the exact tag-only confirmation, callback containment,
  post-attempt effect detection, and superseding-release recovery behavior.
- Rewrite the maintainer procedure in short, ordered steps covering login,
  account verification, release approval, permission limits, and recovery.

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
- GitHub CLI may start one attended web login after explicit confirmation and
  save its token in the operating system credential store or its protected
  current-user `hosts.yml`. The command never permits arbitrary token files,
  unsafe file permissions, environment-token overrides, automatic account
  switching, unattended login, scope expansion, or a new publication effect.

## Evidence and Acceptance Plan

### Automated Evidence 1: GitHub CLI authentication is selected and contained

Deterministic command fixtures will prove HTTPS-only endpoint admission,
GitHub CLI account discovery, attended login confirmation, protected-storage
verification, multiple-account handling, and identical credential reuse for
tag inspection, push, ref comparison, and fresh verification. Assertions will
also prove that SSH, generic helpers, direct token discovery, unrestricted Git
configuration, hooks, filters, URL rewrites, and unapproved prompts remain
unavailable.

### Automated Evidence 2: Failures are early, actionable, and secret-safe

Focused tests will cover a missing GitHub CLI, declined login, successful
attended login, unsafe file storage, expired authentication,
host/account mismatch, ambiguous accounts, headless operation, push rejection,
ambiguous push outcome, and post-push verification failure. They will verify
publication timing, accurate effect reporting, redaction, cleanup, and the
absence of raw credentials from URLs, arguments, output, errors, and durable
evidence. They will distinguish the credential-free endpoint used transiently
by Git and immediate publication approval from the sanitized host and endpoint
fingerprint permitted in diagnostics and durable evidence.

### Automated Evidence 3: Existing release guarantees remain coherent

The release-command suite, documentation checks, strict OpenSpec validation,
and the mapped fast and integration inventories will verify that authentication
changes preserve exact candidate identity, explicit publication authority,
tag-only non-force publication, canonical verification, and immutable-tag
recovery.

### Human Acceptance 1: An authenticated maintainer reaches publication confirmation

Starting with a clean private-repository checkout and no saved GitHub CLI
account, a maintainer invokes `./osgk-release`, approves the explained web
login, completes it, sees the selected non-secret account and endpoint
fingerprint, and reaches the unchanged exact publication confirmation. A
second invocation reuses the protected stored login. Neither observation
performs a tag push unless separately authorized.

### Human Acceptance 2: Authentication trouble stops before publication

Using sanitized missing-tool, declined-login, unsafe-storage, expired,
mismatched, headless, and multiple-account states, a maintainer receives an
actionable next step before any canonical publication effect and no secret
enters displayed or retained evidence. A fixture proves only its modeled
contract; a read-only private probe proves repository access, not tag-write
permission. Real authentication, private access, or publication requires
separate operational authority.
