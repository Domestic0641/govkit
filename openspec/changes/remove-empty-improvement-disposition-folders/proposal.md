## Why

An improvement packet can be archived successfully in Git while its former
active directory remains as an untracked empty folder. That makes the active
layout misleading and leaves a local artifact that the disposition contract
does not currently detect.

## What Changes

- Require every authorized improvement disposition to verify removal of the
  selected active source directory after the intact packet reaches its archive
  destination.
- Make a residual source directory a failed disposition that must be repaired
  before the workflow reports success or checkpoints the result.
- State the same closure rule in the three workflow owners and the canonical
  improvement-proposal guide, with regression coverage for the contract.
- Repair the archived packet's direct change-plan locator so the focused link
  integrity check can cover the completed archive topology.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `improvement-reporting`: Improvement disposition now has an explicit source-directory cleanup and verification requirement.

## Impact

- Affects the Improvement Capture, Roadmap Develop, and Change Initiate
  workflow instructions; the canonical improvement guide; and the focused
  improvement-organization regression test.
- No external interfaces, dependencies, or unrelated active packets change.
  The sole historical-packet edit repairs its direct outbound change locator.
