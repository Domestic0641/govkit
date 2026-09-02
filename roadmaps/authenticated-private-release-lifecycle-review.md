# Authenticated private-release lifecycle roadmap review

This project-owned record holds the current reviewed baseline for the
[authenticated private-release lifecycle roadmap](authenticated-private-release-lifecycle-roadmap.md).
It is operational evidence, not canonical strategy or lifecycle authority.
The complete review episode is preserved in the
[roadmap review archive](reviews/archive/2026-09-02-authenticated-private-release-lifecycle-review.md).

## Current reviewed baseline

- **Result:** Stable after the original automatic Deep Roadmap Review and the
  2026-09-02 bounded GitHub CLI correction review.
- **Immutable base:** `1a66d6b475357ec354af88b003379adc8b0e1702`.
- **Current roadmap checkpoints:** GitHub CLI authoring `9ea423b`; bounded
  shared-boundary correction successor `3f46ae6`.
- **Objective:** Maintainers publish private releases through contained HTTPS
  with GitHub CLI, including a confirmed securely persisted login when needed.
  Each installer or upgrader authenticates independently through a
  read-qualified route and needs no persistent Governance Kit checkout.
- **Sequence:** Item 1, `make-release-authentication-reliable`, is Active. Item
  2, `install-or-upgrade-without-checkout`, remains Proposed until Item 1 is
  accepted and archived.
- **Boundaries:** Item 1 supports only HTTPS with GitHub CLI, permits only an
  explicitly confirmed attended login stored in the operating system
  credential store, and rejects plaintext fallback, unattended login,
  automatic account switching, and automatic scope expansion. The two items
  share only non-secret host/account identity, containment, failure, and
  redaction behavior; Item 2 retains its own transport decision.
- **Platform result:** Item 2 must support Linux, macOS, and Windows with
  proportional real-entry-point evidence.
- **Evidence limitation:** The bounded correction used current GitHub CLI
  documentation and source plus repository plan evidence. It did not perform
  login, secure-store access, private GitHub access, publication, download, or
  installation.
- **Authority:** No change initiation, implementation, authentication, private
  download, publication, installation, push, deployment, acceptance, or
  completion was authorized.

## Next governed action

Return the corrected Item 1 boundary through Change Update and Plan Review for
`make-release-authentication-reliable`; resume implementation only after that
plan is stable.
