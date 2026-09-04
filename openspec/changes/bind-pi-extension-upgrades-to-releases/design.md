## Context

The simplification change removed the source-free coordinator and old release orchestration. The exact classifier remains production code and tested, but the current updater does not call it and the current bundle builder does not enforce its release identity invariant.

## Goals / Non-Goals

**Goals:** compose the retained classifier once at the current updater result boundary; preserve its human and structured forms; enforce the two authoritative Pi identities in current candidate construction.

**Non-Goals:** publish a release, run `pi install`, restore retired bootstrap/history machinery, add another user procedure, or change the Pi runtime package.

## Decisions

### Attach compatibility to completed updater results

One helper enriches every safe install, upgrade, declined-publication, published-PR, and `already-current` result with the classifier object and its human rendering. The classifier remains advisory: unavailable or indeterminate Pi never reverses a successful Kit result. Calling Pi package mutation automatically was rejected because Pi is user-scoped.

### Gate candidate construction in the current bundle builder

The builder compares root `package.json` and `.openspec-kit/pi/package/extensions/**` with the latest supported predecessor. If either changed, the protocol tag, derived install specification, and extension self-tag must equal the candidate. The check runs before bundle construction and therefore before the separate publication path. Restoring the deleted release command was rejected.

### Preserve one canonical journey

`.openspec-kit/docs/install-or-upgrade.md` explains that the updater reports Pi compatibility and retains the direct read-only command for repetition. No competing Getting Started flow is added.

## Risks / Trade-offs

- **Optional Pi inspection can fail** → return `indeterminate` advice without changing the successful Kit result.
- **A changed surface can retain stale identity** → fail candidate construction with `pi-release-binding-mismatch`.
- **Tests can prove only retired paths** → test the exported current updater helper and current bundle-builder guard directly.

## Migration Plan

Apply these changes to the accepted current architecture. Publication remains a separately governed future operation. Revert the local code changes if review finds a defect.
