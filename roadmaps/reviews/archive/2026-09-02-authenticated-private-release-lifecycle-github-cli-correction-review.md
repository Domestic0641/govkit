# Authenticated private-release lifecycle GitHub CLI correction review

## Entry and scope

- **Entry:** Automatic review after owner-authorized Roadmap Develop Authoring.
- **Source decision:** The owner chose `update now` after Plan Review found that
  the HTTPS, GitHub CLI, attended-login, and secure-persistence plan conflicted
  with Roadmap Item 1's SSH/helper/no-persistence boundary.
- **Coverage:** `bounded`; Item 1's authentication boundary, primary proof, and
  directly dependent shared-authentication wording.
- **Rigor and mode:** Focused context-integrated Stage 1. The owner had resolved
  the transport, tool, login, and storage decisions, and current official
  GitHub CLI documentation and source established the fallback and structured
  token-source behavior.
- **Immutable base:** `73d698d` immediately before Authoring.
- **Authoring checkpoint:** `9ea423b`.
- **Bounded correction successor:** `3f46ae6`; a concurrent dependent commit
  prevented safe amendment of the Authoring checkpoint.

## Reviewed correction

Item 1 now requires a credential-free HTTPS canonical endpoint and GitHub CLI
as the single release-authentication tool. When no usable account exists, the
release command may explain and, after attended confirmation, start GitHub
CLI's web login. It may continue only with operating-system credential-store
persistence and must reject plaintext fallback, unattended login, automatic
account switching, and automatic scope expansion. Human proof includes a first
login invocation and a second invocation that reuses the saved login.

The objective, two-item sequence, Item 2 dependency, exact tag authority,
contained Git execution, secret redaction, post-attempt comparison, immutable
recovery, and final Human Acceptance remain unchanged.

## Review finding and correction

- **Finding:** The first Authoring draft described GitHub CLI identity as a
  shared requirement for both roadmap items. That would preselect Item 2's
  acquisition authentication before its transport is planned.
- **Stage 2 assessment:** `accept`; blocking local roadmap correction; no owner
  choice or objective change.
- **Correction:** Keep GitHub CLI mandatory for Item 1 only. Share non-secret
  host/account identity, containment, failure, and redaction semantics; leave
  Item 2's transport, endpoint, permission, and credential use to Item 2.
- **Resolution:** `3f46ae6` applies the correction. The roadmap and support
  brief now state the boundary consistently. No new finding remains.

## Validation and limits

- The roadmap remains the sole canonical strategy surface; the support brief
  carries only directly relevant reasoning.
- Item 1 remains Active and Item 2 remains Proposed until Item 1 is accepted
  and archived.
- Links and Markdown diff checks pass, and the roadmap next action returns the
  corrected boundary through Change Update and Plan Review.
- Review performed no authentication, credential storage, private access,
  publication, download, installation, acceptance, or implementation.

## Result

The bounded roadmap correction is stable. This review authorizes no change-plan
mutation, implementation, login, private access, publication, acceptance,
completion, or archive effect beyond this review record.
