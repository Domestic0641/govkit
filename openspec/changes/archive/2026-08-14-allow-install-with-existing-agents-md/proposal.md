## Why

OSGK v1.0.0 cannot install into an otherwise eligible project that already
tracks root `AGENTS.md`: collision assessment rejects the path before the
installer's declared managed-block merge can run. This blocks the documented
existing-project pathway and a real downstream migration while contradicting
the kit's project-owned-instructions contract.

## What Changes

- Permit clean installation when the only planned-path overlap is the tracked
  root `AGENTS.md` file owned by the managed-block operation.
- Preserve all project-owned content outside the marked OSGK block and retain
  fail-closed handling for duplicate, malformed, or ambiguous managed markers.
- Keep every other tracked, untracked, prefix, projection, generated-workflow,
  payload, configuration, plan, and state collision rejected.
- Add direct engine and repository-root command evidence for an existing clean
  project with project-owned `AGENTS.md`, including transform-attribute and
  collision regression cases.
- Prepare the corrected source for the ordinary reviewed release-readiness
  workflow; publishing remains separately authorized.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `toolkit-installation`: Make the documented existing-project installation
  pathway accept and safely merge one tracked project-owned root `AGENTS.md`.

## Impact

The change affects `.openspec-kit/bin/toolkit-sync.mjs`, installer tests and
fixtures, the installation contract, and any narrowly necessary setup or
release documentation. It does not change upgrade behavior, selected tools,
payload boundaries, target recovery, product repositories, or publication
authority.
