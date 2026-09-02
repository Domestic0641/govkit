# Authenticated private-release lifecycle roadmap

## Objective

- **Audience:** Governance Kit release maintainers and users who publish,
  install, or upgrade the Kit through its private canonical GitHub repository.
- **Functional outcome:** A maintainer authenticates through a supported
  contained write-qualified route and publishes an immutable private
  Governance Kit release. Each installer or upgrader authenticates independently
  through a read-qualified route and installs or upgrades that verified release
  without retaining a Governance Kit source checkout.
- **Next usable state:** The release command discovers and validates one
  supported credential route before irreversible publication, then uses that
  same qualified account, host, endpoint, and mechanism for the tag push and
  fresh canonical verification.
- **Terminal truth:** A private stable release can be published, acquired,
  verified, installed, and upgraded through supported commands without secret
  disclosure, implicit write authority, or a persistent source checkout.

The [support brief](authenticated-private-release-lifecycle-brief.md) records
the evidence, architecture boundary, alternatives, and decisions behind this
sequence. The adopted
[release-authentication](../improvements/archive/2026-09-02-reliable-release-authentication/improvement.md)
and
[source-free setup](../improvements/archive/2026-09-02-source-free-install-and-upgrade/improvement.md)
packets remain advisory support.

## Strategic boundary

The roadmap shares only non-secret behavior needed by both items: canonical
host and account selection, supported credential-source discovery,
least-privilege intent, contained subprocess injection, redaction, and
actionable authentication failure. Credentials remain bound to the actor and
session that supplied them. Each transport still qualifies its own endpoint,
operation, permission, and credential use.

Publication may use write-capable Git authentication. Each user performing
private acquisition supplies an independently qualified read credential; the
system does not transfer a maintainer credential or derive read authority from
a write credential. Private acquisition must never inherit publication
authority merely because it uses the same host, account-selection behavior, or
credential-source type. Anonymous public
distribution, a general authentication framework, automatic token-scope
changes, credential storage, account mutation, unattended target mutation,
package-registry publication, deployment, and damaged-installation repair are
outside this objective.

The roadmap does not preselect the private artifact transport. Item 2 planning
must choose the smallest immutable GitHub-backed route that can preserve the
required release, payload, predecessor, and compatibility evidence without a
full source checkout. That choice may extend release preparation to create the
minimum acquisition artifact, but it must not weaken existing release identity
or installer qualification merely to avoid a clone.

## Sequence

### Item 1 — Make release authentication reliable

- **Status:** Active
- **Outcome:** The project-owned release command resolves the canonical host,
  account, protocol, and supported credential route before expensive
  qualification; fails with actionable login guidance before publication when
  authentication is unavailable; and uses the same contained route for
  private tag inspection, the exact tag push, and fresh canonical verification.
- **Why first:** Item 2 needs a reviewed credential-source and redaction
  contract. This item also provides immediate independent value by preventing
  an ordinary credential failure from appearing only after an immutable tag
  has been published.
- **Dependencies:** Existing release-readiness, immutable tag, publication
  confirmation, endpoint identity, callback containment, and ambiguous-effect
  recovery contracts. No other roadmap item must complete first.
- **Boundaries:** Support compatible SSH and Git credential-helper routes and
  GitHub CLI authentication without inheriting unrestricted global Git
  configuration. Do not embed secrets in URLs or arguments, print or persist
  them, broaden scopes, perform login without attended approval, weaken hooks
  or callback controls, or claim that a read-only probe proves tag-write
  permission.
- **Primary real-use proof:** From a clean private-repository fixture or a
  separately authorized sanitized private GitHub journey, an already
  authenticated maintainer reaches exact publication confirmation and the
  same qualified identity can perform contained push and fresh verification;
  missing, expired, mismatched, headless, and multiple-account states stop
  before publication with no credential disclosure. Any real tag effect
  requires separate publication authority.
- **Candidate change:** `make-release-authentication-reliable`

### Item 2 — Install or upgrade without a Governance Kit checkout

- **Status:** Proposed
- **Outcome:** One external bootstrap entry point and one installed-repository
  upgrade entry point acquire a verified private stable release into owned
  temporary storage, invoke only the incoming release's installer for target
  assessment and mutation, and complete supported install, upgrade, and
  `already-current` journeys without a retained source checkout on Linux,
  macOS, and Windows.
- **Why second:** Safe private acquisition depends on Item 1's reviewed
  credential-source, account-selection, containment, failure, and redaction
  contract. Bundle and installer decisions remain here because they have no
  honest standalone value outside the source-free setup journey.
- **Dependencies:** Item 1 Done; accepted installation and upgrade contracts;
  an immutable private acquisition mechanism that preserves release identity,
  distribution inventory, compatibility metadata, and the predecessor
  evidence required by recognized upgrades.
- **Boundaries:** Acquisition receives only read authority. Keep the older
  installed launcher limited to target discovery and verified incoming-source
  acquisition; the incoming installer retains classification, disclosure,
  approval, apply, validation, checkpoint, and failure ownership. Do not use
  mutable remote execution, guess target paths, silently select newer bytes
  after assessment, delete unproven temporary paths, repair unsupported
  installations, or create a second package or publication ecosystem.
- **Primary real-use proof:** Starting outside a Governance Kit checkout, an
  authenticated user installs into an absent path and an existing clean Git
  project; starting inside a recognized older installation, the user upgrades
  that exact repository and can receive `already-current`. Private download,
  frozen-release drift, interruption, integrity failure, wrong invocation,
  incoming-installer failure, and cleanup uncertainty retain actionable and
  safe outcomes without exposing credentials. Exercise the real entry point on
  Linux, macOS, and Windows with evidence proportional to each platform's
  distinct launcher, authentication, filesystem, and cleanup risks.
- **Candidate change:** `install-or-upgrade-without-checkout`

## Dependency and activation rule

Item 1 is the only Ready item and the roadmap's next action. Item 2 remains
Proposed until Item 1 is accepted and archived, its credential-source contract
is available as an accepted dependency, and no new evidence requires the
private acquisition or release-artifact strategy to return to Roadmap Develop.
Completing Item 1 does not automatically authorize or initiate Item 2.

## Evidence and acceptance strategy

Use the least elaborate faithful method. Begin with deterministic credential
fixtures and disposable local repositories that exercise account selection,
contained Git configuration, read/write intent, redaction, and failure timing.
Use focused command and contract tests for each item, then the existing release
and install/upgrade integration suites whose claims are affected.

Real GitHub authentication, private downloads, tag publication, or installation
are operational observations with separate access and external-effect
authority. When authorized and necessary, record only sanitized identities,
commands, outcomes, and limitations; never retain tokens, credential-helper
output, private URLs, or account-sensitive diagnostics. A fixture proves its
modeled contract, not production account permissions. A read-only probe proves
repository access, not permission to create a tag.

Human acceptance for Item 1 starts where a maintainer authenticates and invokes
the release command. Human acceptance for Item 2 starts where a user without a
Kit checkout invokes bootstrap or runs upgrade from the target repository.
Neither item is complete if reproducible discovery, selection, verification,
or cleanup work is shifted back to the user beyond authentication, exact
effect approval, and unavailable institutional decisions.

## Documentation consequences

Item 1 updates the project-owned release-readiness procedure with supported
authentication routes, early failure, headless guidance, permission limits,
and secret-safe diagnostics. Item 2 updates Getting Started and Toolkit Setup
so the supported private bootstrap and in-repository upgrade journeys replace
the source-checkout prerequisite without duplicating installer internals.
Installed Kit reference remains project-neutral and links to canonical source
instructions where release-specific details belong.

## Risks and reconsideration conditions

- Reconsider the shared boundary if Item 1 cannot expose credential discovery
  without coupling consumers to write authority or a specific transport.
- Return to Roadmap Develop if private acquisition requires a publication
  channel, trust root, compatibility protocol, or predecessor-evidence model
  that materially changes this objective or needs another independently useful
  change.
- Stop rather than relax containment if a supported helper requires ambient
  hooks, filters, URL rewrites, or uncontrolled callbacks.
- Revisit the two-item sequence if Item 1 cannot be independently useful and
  safely delivered, or if Item 2 can no longer preserve the accepted installer
  and release identity contracts.

## Next governed action

Review the delivered active Item 1 through
`osgk-change-review make-release-authentication-reliable`. Change Execute
enters that review's Preflight automatically; independent review and Human
Acceptance remain required before completion.
