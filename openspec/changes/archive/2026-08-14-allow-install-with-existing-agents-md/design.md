## Context

`installAssess()` includes `AGENTS.md` in `plannedPaths` and later declares a
`managed-block` operation. `assertNoInstallCollisions()` currently rejects
`tracked.has(path)` for every planned path, so its later `AGENTS.md` prefix
special case is unreachable for the common tracked-file case. A canonical
v1.0.0 disposable-clone assessment reproduced the failure after earlier Git
attribute blockers were removed.

This is a standalone source defect. The v1 roadmap is complete and archived;
no active roadmap owns a broader objective. The authorized outcome is the
smallest releaseable correction needed by existing-project installation.

## Goals / Non-Goals

**Goals:**

- Make tracked regular root `AGENTS.md` eligible only as managed-block input.
- Preserve its project-owned content and exact safety/identity proof.
- Keep every unrelated collision and ambiguous marker fail-closed.
- Produce evidence suitable for Change Review and later release readiness.

**Non-Goals:**

- Change upgrade, legacy migration, tool selection, payload scope, or recovery.
- Permit arbitrary planned-path overwrite or untracked `AGENTS.md` input.
- Publish, tag, push, or install the corrected source into a downstream target.

## Decisions

### Model `AGENTS.md` as a qualified operation input, not a generic collision

Refactor collision admission so the exact tracked root `AGENTS.md` path is
accepted only when it is a regular tracked file, contains no current or
ambiguous managed marker, and is owned by the planned managed-block operation.
Derive its original blob from the already-bound baseline commit/tree and carry
that precondition only in the private execution payload. Bind the exact
post-merge blob through the operation and checkpoint candidates. Recompute both
before mutation; retain only the accepted baseline linkage and post-install
managed identity in durable state. This change adds no installed-state field or
public-plan identity input. All other exact and prefix collisions retain
existing rejection.

This follows the already accepted contract that the project owns surrounding
instructions and the installer owns only the marked block. Deleting the file or
requiring a post-install rewrite would lose project guidance or invalidate
managed identity.

### Prove assessment and apply through public entry points

Extend the existing installer test surface with fixtures for absent
`AGENTS.md`, tracked project content ending with and without a newline,
non-ASCII and multi-section content, existing/duplicate/malformed markers,
symlink or unsupported type, unrelated planned-path collisions, and Git
transform attributes. At least one repository-root command case must prove the
assessment disclosure and approved apply preserve the original bytes as the
exact result prefix, followed only by the defined separator and canonical
block, then create a verified checkpoint.

### Release only through the existing release workflow

Implementation records the appropriate semantic-version recommendation and
runs release-readiness checks, but Change Execute does not tag, push, or
publish. A later explicit release action owns the immutable successor, after
review and acceptance required by the repository contract.

## Risks / Trade-offs

- An overly broad exception could overwrite project files. Exact-path and
  operation-kind tests constrain the exception.
- Marker parsing may expose another state classification edge. Tests cover
  clean project content separately from current, partial, and ambiguous state.
- Downstream migration remains blocked until a reviewed successor is actually
  released and its plan is rebound; source tests alone do not prove that step.

## Evidence and Acceptance

### Automated Evidence 1: Collision admission remains narrow

- **Check:** Unit and table-driven assessment cases for the full collision set.
- **Expected:** Only qualified tracked root `AGENTS.md` advances; every other
  collision retains its prior code and no target mutation occurs.

### Automated Evidence 2: Managed-block preservation is exact

- **Check:** Repository-root installs in disposable Git projects whose original
  instructions exercise newline/no-newline, non-ASCII, and multi-section cases.
- **Expected:** Every original byte sequence is the exact result prefix,
  followed only by the defined separator and one canonical block; checkpoint
  candidates and accepted durable state identities verify without a state-schema
  expansion.

### Automated Evidence 3: Distribution and release readiness remain sound

- **Check:** Focused installer tests, full kit tests, distribution verification,
  strict OpenSpec validation, release-readiness checks, and `git diff --check`.
- **Expected:** All pass with no distribution or unrelated contract drift.

### Human Acceptance 1: Existing-project installation behavior

- **Observation:** Review the disclosed plan and resulting `AGENTS.md` diff in
  a representative existing project.
- **Expected:** The owner confirms project guidance is preserved and only the
  marked OSGK block is added. Acceptance remains pending until Change Review.

## Documentation Plan

Update setup guidance only if it currently implies a restriction inconsistent
with the corrected behavior. Keep the durable behavioral rule in
`toolkit-installation`; avoid duplicating collision internals in user docs.
