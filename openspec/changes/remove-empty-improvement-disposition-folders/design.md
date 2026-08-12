## Context

See proposal.md. Current disposition guidance requires an intact packet to be
moved to `improvements/archive/`, but it does not require the workflow to
confirm that the original active directory has disappeared. Git hides this
failure because it does not track empty directories.

## Goals / Non-Goals

**Goals:**

- Make source-directory removal and absence verification an explicit part of
  every improvement disposition.
- Keep the same fail-closed rule in each workflow that can archive a packet.
- Cover the rule with focused contract-level regression testing.

**Non-Goals:**

- Reorganizing historical archive packets, beyond repairing the observed
  outbound locator in the selected archived packet, or deleting any nonempty
  packet.
- Adding a generic filesystem utility or changing unrelated archive workflows.

## Decisions

### Verify the active directory after the intact move

Each workflow will move the selected packet, add its disposition record, then
remove the now-empty active source directory and verify it is absent. A
residual directory is a failed disposition, not cosmetic cleanup. This is
more reliable than relying on Git status, which cannot represent an empty
directory.

### Keep cleanup narrowly scoped to the selected source

The rule operates only on the exact source packet selected by an authorized
disposition and only after collision and archive-destination checks. It will
not recursively remove a broader classification directory or remove a
nonempty directory; either condition stops with the residual state.

### Test the contract and the observed regression

The existing improvement-organization test will assert that the formerly
archived packet has no active source directory and that the canonical contract
names removal and verification. This prevents the original gap while avoiding
a mock implementation of an agent filesystem move.

## Risks / Trade-offs

- [A cleanup instruction could delete the wrong directory] → constrain it to
  the exact selected source path and fail closed when it is not empty.
- [Static contract testing may not prove every future agent action] → combine
  explicit workflow language, the retained archive/source topology assertion,
  and real disposition verification at runtime.

## Migration Plan

No data migration is required. The current empty local directory can be
removed as part of the regression fixture cleanup. The selected historical
packet receives only its direct locator repair; all other archive content
remains unchanged. Rolling back reverts only the guidance, link, and focused
test changes.
