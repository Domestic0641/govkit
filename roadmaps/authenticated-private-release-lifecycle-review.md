# Authenticated private-release lifecycle roadmap review

This project-owned record holds the current reviewed baseline for the
[authenticated private-release lifecycle roadmap](authenticated-private-release-lifecycle-roadmap.md).
It is operational evidence, not canonical strategy or lifecycle authority.
The complete review episode is preserved in the
[roadmap review archive](reviews/archive/2026-09-02-authenticated-private-release-lifecycle-review.md).

## Current reviewed baseline

- **Result:** Stable after automatic Deep Roadmap Review, three accepted local
  corrections, and a passing bounded recheck.
- **Immutable base:** `1a66d6b475357ec354af88b003379adc8b0e1702`.
- **Frozen Authoring checkpoint:** `e3d33f82703e786aba30248a137529a431978976`;
  the final amended `roadmap:` checkpoint is reported by the Roadmap Develop
  handoff.
- **Objective:** Maintainers publish private releases through contained
  write-qualified authentication. Each installer or upgrader authenticates
  independently through a read-qualified route and needs no persistent
  Governance Kit checkout.
- **Sequence:** Item 1, `make-release-authentication-reliable`, is Ready. Item
  2, `install-or-upgrade-without-checkout`, remains Proposed until Item 1 is
  accepted and archived.
- **Boundaries:** Share non-secret host/account selection, credential-source
  discovery, containment, failure, and redaction behavior; never transfer
  credentials or authority between actors or read/write consumers.
- **Platform result:** Item 2 must support Linux, macOS, and Windows with
  proportional real-entry-point evidence.
- **Evidence limitation:** Local validation did not perform private GitHub
  authentication, download, publication, or installation. The broad suite
  passed 164/166 checks; the focused packet-organization suite passes 4/4, and
  the remaining broad failure is an unrelated unavailable Pi dependency.
- **Authority:** No change initiation, implementation, authentication, private
  download, publication, installation, push, deployment, acceptance, or
  completion was authorized.

## Next governed action

With separate owner direction, initiate Roadmap Item 1 through
`osgk-change-initiate make-release-authentication-reliable`.
