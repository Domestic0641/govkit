## Why

Installation and upgrade instructions currently live inside the distributable
kit even though readers need them before installing the kit and maintainers
reach them through the source repository. This obscures ownership and ships
source-acquisition guidance into projects where it is no longer the primary
task.

## What Changes

- Move the complete Getting Started and Toolkit Setup guides into root
  project documentation under `docs/`.
- Make the root README and documentation index the canonical entry points for
  cloning, installation, upgrade, qualification, approval, and recovery.
- Replace the distributable setup guides with concise installed-kit
  orientation that links to the canonical repository documentation for future
  installation or upgrade work.
- Update every directly affected source and distributable link while
  preserving the minimum local prerequisites and stop rules a reader needs
  before following the canonical procedure.
- Preserve all accepted setup behavior, permission, source qualification,
  version selection, recovery, and structured-diagnostic contracts.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a behavior-preserving documentation relocation, so
`skip_specs: true` is declared and no delta specification is created.

## Impact

- Root project documentation gains the canonical setup guides and their
  discoverability links.
- Distributable `.openspec-kit` documentation and Toolkit Sync references
  become thin consumers of the canonical repository guides.
- Documentation link and structure tests change; runtime code, accepted
  specifications, setup behavior, and distribution membership do not.

## Governance and confirmation

- **Owner direction:** The owner approved the exact documentation-relocation
  batch after Documentation Management identified the distributable-kit
  boundary, then directed Change Initiate and requested uninterrupted progress
  through routine gates.
- **Protected meaning:** Root project docs own the complete install and upgrade
  procedures; installed-kit docs keep only necessary local orientation and
  link back to the canonical repository. No setup behavior or authority rule
  changes.
- **Relationship:** Standalone change. No active roadmap applies. The broader
  operational-documentation-architecture improvement remains active advisory
  material and gains no lifecycle effect from this narrower relocation.
- **Authorized sequence:** Initiate the complete plan and hand it automatically
  to Plan Review. Execution still requires a stable plan and separately
  qualified execution authority.

## Evidence and Acceptance Plan

### Automated Evidence 1: Canonical ownership and links are coherent

- **Check:** Inspect all affected entry points and run focused documentation
  link and structure tests.
- **Expected result:** Root `docs/` owns both complete guides; every affected
  source and installed-kit link resolves to the intended canonical content;
  no obsolete complete copy remains in the distributable payload.
- **Negative result:** A broken link, competing complete owner, or missing
  reader route blocks delivery.
- **Timing/limitation:** During execution and review; hosted rendering is not
  exercised.

### Automated Evidence 2: Setup contracts remain unchanged

- **Check:** Run focused documentation, distribution-boundary, Toolkit Sync,
  and strict OpenSpec validation selected by affected claims.
- **Expected result:** Documentation placement changes without altering
  source qualification, approval, installation, upgrade, recovery, payload,
  or release-selection behavior.
- **Negative result:** Any behavioral or distribution change requires plan
  correction rather than being accepted as relocation.
- **Timing/limitation:** Before review; broad unrelated tests are excluded.

### Human Acceptance 1: Readers can find the right setup instructions

- **Observation:** A fresh reader starts once from the source repository and
  once from installed-kit orientation, then identifies where to install,
  upgrade, troubleshoot, and resume ordinary kit use.
- **Expected result:** Both journeys reach one complete canonical procedure
  without ambiguity or unnecessary duplication.
- **Negative result:** Confusing ownership, missing local context, or a dead-end
  link requires correction.
- **Timing:** After stable Change Review and before completion.
