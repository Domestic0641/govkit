# Authenticated private-release lifecycle — support brief

This brief supports the
[authenticated private-release lifecycle roadmap](authenticated-private-release-lifecycle-roadmap.md).
It preserves the reasoning that would overload the roadmap. The roadmap is the
sole canonical source of objective, sequence, item status, dependencies, and
next action.

## Problem and direct project evidence

The owner confirmed that the canonical Governance Kit repository is private.
Authentication is therefore required on both sides of the supported lifecycle:
maintainers publish and verify private immutable tags, while users must
authenticate to acquire a private stable release before installation or
upgrade.

The existing release command deliberately runs Git with system and global
configuration disabled and terminal prompting suppressed. This protects the
release from ambient hooks, filters, URL rewriting, and other callbacks, but it
also hides ordinary GitHub CLI authentication from contained Git operations.
The preserved release-authentication packet records an observed tag publication
followed by a failed fresh HTTPS verification clone because credentials were
not available inside that environment.

The existing setup command has a different limitation. It qualifies a complete
clean canonical source clone, including predecessor objects used to validate
recognized installations, before invoking the incoming installer. Its target
classification and mutation behavior are already established; acquisition and
safe disposal of the incoming source are missing.

These are direct repository and owner facts. The owner later selected HTTPS
with GitHub CLI as the only release-authentication route and approved an
attended web login. Human Acceptance showed that the trusted single-user VPS
uses GitHub CLI's mode-protected `hosts.yml` fallback, like its other
file-backed secrets. The owner therefore approved that GitHub CLI-owned file
when it is owned by the current user and inaccessible to group and other users;
the operating system credential store remains accepted where available.
The exact future private artifact transport remains a planning question for
Item 2. The owner later selected operation-level containment: an independently
authenticated GitHub CLI account may have broader repository permission, but
acquisition exposes and authorizes only the allowlisted read operations needed
for discovery and download.

Only the packets' private-repository-relevant evidence and reasoning are
adopted. Their source-free architecture, target binding, integrity,
compatibility, cleanup, containment, and credential-handling observations
remain useful. References to public acquisition or public distribution are
superseded for this roadmap by the owner's confirmed private canonical
repository and do not create a public-release requirement.

## Decision: share identity and secret handling, not authority

One authentication framework spanning arbitrary providers and transports would
be unnecessary generality. Duplicating account selection, credential discovery,
redaction, and failure behavior in release and setup paths would instead risk
inconsistent identities and secret exposure.

The roadmap therefore selects a narrow middle boundary:

```text
shared GitHub identity boundary
            |
        host + account
 read-only operations + redaction
            |
      +-----+-----+
      |           |
 write-capable   read-only operations
 release Git     private acquisition
      |           |
 push + clone   download + verify
```

The shared result supplies host/account selection, non-secret identity
reporting, containment, failure, and redaction behavior. Actual credentials
remain scoped to the actor who supplied them. Item 1 implements that boundary
with GitHub CLI. Item 2 still selects its own transport and supplies the exact
endpoint and operation. Its acquisition process exposes only allowlisted reads
and cannot treat broader account permission as publication approval; it does
not claim the account itself lacks write permission. An installer cannot
receive a maintainer's credential, ask for write authority, or derive
publication authority from an acquisition credential. Item 1's HTTPS bridge does not dictate how a later
GitHub asset client supplies an authorization header.

Item 1 owns this boundary because it has a current release consumer, an observed
failure, and standalone operational value. It should implement no acquisition
transport merely for possible reuse. Item 2 reuses the accepted parts that fit
its selected transport and adds only the read-side adapter it actually needs.

## Alternatives considered

### Combine publication and source-free setup in one change

Rejected. Publication authentication can be delivered and proved independently.
Source-free setup also needs bundle identity, predecessor evidence, temporary
ownership, target binding, cross-platform entry points, and complete installer
journeys. Their permission, failure, rollback, documentation, and acceptance
surfaces are materially different enough to require separate governed changes.

### Build a general authentication subsystem first

Rejected. The evidence supports GitHub release and acquisition consumers, not
an extensible provider, token-store, scope-management, or transport framework.
The smallest stable security boundary is sufficient.

### Require an operating system credential store everywhere

Rejected. It is appropriate on desktop systems but makes the release unusable
on the owner's trusted single-user VPS. Accepting only GitHub CLI's own
current-user-owned, mode-protected file matches that environment's existing
secret boundary without permitting arbitrary token files or environment-token
overrides.

### Duplicate authentication identity logic in both items

Rejected. The private repository makes host/account consistency and secret-safe
handling a real shared dependency. Independent implementations would increase
the chance that installation selects a different account or exposes credentials
that release publication contains.

### Inherit unrestricted global Git configuration

Rejected. It restores some credential helpers by also restoring unrelated
callbacks and endpoint-changing behavior that release containment intentionally
excludes.

### Require a persistent or temporary full clone for setup

Rejected as the terminal design. A temporary full clone could reuse current
qualification but would not satisfy the confirmed source-free outcome. It may
remain a diagnostic fallback only if Item 2 planning proves that fallback
preserves the user promise and does not silently become the supported path.

## Private acquisition questions reserved for Item 2

Item 2 planning must compare credible immutable GitHub-backed acquisition
routes against the accepted trust claims. At minimum it must settle:

- how an unauthenticated user is directed through attended or headless login;
- how the selected host and account remain frozen through download;
- which read operations are necessary and how acquisition prevents broader
  account permission from becoming an available write operation or publication
  authority;
- how tag, commit, tree, payload, compatibility, and predecessor identities are
  represented and verified without complete source history;
- whether release preparation must create a bundle or metadata asset and how
  that effect is governed separately from tag publication;
- how bootstrap obtains an inspectable launcher without mutable remote
  execution;
- how Linux, macOS, and Windows entry points preserve the same trust and
  approval model; and
- what remains after interruption or an unsafe cleanup decision.

The final design should use the simplest route that answers those questions.
The roadmap does not assume that a GitHub source archive, release asset, Git
partial fetch, or package registry already satisfies them.

## Evidence limits and revisit triggers

Local code and preserved operator evidence establish the current containment
and checkout failures. They do not establish production permission scopes,
all GitHub account configurations, or the correctness of a future artifact
format. Disposable fixtures should drive early design; separately authorized
sanitized private-repository observations are required only when local evidence
cannot resolve a material compatibility or permission question.

Revisit this strategy if Item 1 cannot provide a reliable non-secret identity
boundary without constraining Item 2's transport, if private acquisition needs
write authority, if the minimum verified bundle
becomes independently useful enough to deserve its own change, or if a
supported GitHub mechanism eliminates a material part of the planned work.
