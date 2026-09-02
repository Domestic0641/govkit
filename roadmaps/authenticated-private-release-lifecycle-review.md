# Authenticated private-release lifecycle roadmap review

This project-owned record holds the current reviewed baseline for the
[authenticated private-release lifecycle roadmap](authenticated-private-release-lifecycle-roadmap.md).
It is operational evidence, not canonical strategy or lifecycle authority.
The complete review episode is preserved in the
[roadmap review archive](reviews/archive/2026-09-02-authenticated-private-release-lifecycle-review.md).

## Current reviewed baseline

- **Result:** Stable after the original automatic Deep Roadmap Review, the
  2026-09-02 bounded GitHub CLI correction review, and the trusted-single-user
  VPS storage correction.
- **Immutable base:** `1a66d6b475357ec354af88b003379adc8b0e1702`.
- **Current roadmap checkpoints:** GitHub CLI authoring `9ea423b`; bounded
  shared-boundary correction successor `3f46ae6`; operation-level acquisition
  containment correction `02111ff` (working checkpoint before review amendment).
- **Objective:** Maintainers publish private releases through contained HTTPS
  with GitHub CLI, including a confirmed protected persistent login when needed.
  Each installer or upgrader authenticates independently through a contained
  read-operation route and needs no persistent Governance Kit checkout.
- **Sequence:** Item 1, `make-release-authentication-reliable`, is Done and
  archived. Item 2, `install-or-upgrade-without-checkout`, is Active.
- **Boundaries:** Item 1 supports only HTTPS with GitHub CLI and permits an
  explicitly confirmed attended login stored in the operating system
  credential store or GitHub CLI's current-user-owned, mode-protected
  `hosts.yml`. It rejects arbitrary or permission-exposed token files,
  environment-token overrides, unattended login, automatic account switching,
  and automatic scope expansion. The two items
  share only non-secret host/account identity, containment, failure, and
  redaction behavior; Item 2 retains its own transport decision. Acquisition
  exposes only allowlisted read operations even when the user's account has
  broader repository permission; that privilege supplies no publication
  authority.
- **Platform result:** Item 2 must support Linux, macOS, and Windows with
  proportional real-entry-point evidence.
- **Evidence limitation:** Human Acceptance observed the upgraded GitHub CLI
  reporting `Domestic0641` from the VPS `hosts.yml`; it did not expose the
  token or perform publication. Ownership and permission enforcement remains
  for the corrected change delivery to prove.
- **Authority:** No change initiation, implementation, authentication, private
  download, publication, installation, push, deployment, acceptance, or
  completion was authorized.
- **2026-09-02 correction:** During Plan Review for
  `install-or-upgrade-without-checkout`, the owner selected operation-level
  read containment instead of requiring proof that the authenticated GitHub
  account itself has no write permission. This correction authorizes only the
  roadmap and plan reconciliation already in review.
- **Bounded roadmap review:** Automatic context-integrated Verification at the
  `02111ff` working checkpoint found the correction confined to the shared
  acquisition authority boundary. The objective, two-item sequence, Item 1
  accepted behavior, Item 2 outcome, separate authentication, secret handling,
  transport decision, and external-effect gates remain unchanged. The roadmap,
  support brief, and current baseline consistently distinguish broader account
  permission from the acquisition process's allowlisted read operations. No
  remaining roadmap finding blocks return to the active plan correction.

## Next governed action

Invoke Change Initiate for `install-or-upgrade-without-checkout` when the owner
authorizes planning. No successor work is started by Item 1 completion.
