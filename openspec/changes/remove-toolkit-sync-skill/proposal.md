## Why

Installation and upgrade already have one supported owner interface in the
repository-root `osgk` command. Distributing a second agent-facing Toolkit Sync
skill duplicates that interface, exposes internal helper concepts, and makes
the supported setup route less clear.

## What Changes

- **BREAKING:** Remove the `osgk-toolkit-sync` custom skill and stop projecting
  or advertising direct agent invocation as a supported install or upgrade
  route.
- Make the repository-root `osgk` command the sole supported owner entry point
  for project creation, installation, recognized-current upgrade, and
  `already-current` assessment.
- Retain `.openspec-kit/bin/toolkit-sync.mjs` as the private engine used by the
  public coordinator, preserving all qualification, approval, mutation,
  checkpoint, refusal, and recovery behavior.
- Reconcile the managed agent block, distribution inventory expectations,
  documentation, accepted contracts, and tests with an eight-skill custom
  workflow set.
- Preserve archived change records as historical evidence.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `toolkit-installation`: Require the repository-root command as the only
  supported owner setup route and remove the direct supporting-skill contract.
- `toolkit-upgrade`: Remove direct skill invocation and installed-helper
  terminology while preserving incoming-source engine authority and bounded
  assessment behavior through the root command.
- `distribution-boundary`: Remove `osgk-toolkit-sync` from the canonical
  distributed custom-skill set and update discovery counts and orientation.

## Impact

- Removes `.agents/skills/osgk-toolkit-sync/SKILL.md` from source and future
  distributions.
- Updates `AGENTS.md`, `.openspec-kit/templates/agents-block.md`, accepted
  OpenSpec specifications, focused documentation/distribution tests, and any
  current inventories that require the skill.
- Does not remove or rename `osgk`, `.openspec-kit/bin/toolkit-sync.mjs`, its
  programmatic API, installed-state formats, or supported runtime behavior.
- Uses `9257f27` as its immutable implementation baseline and depends on the
  accepted and archived `relocate-toolkit-setup-documentation` result completed
  at `fd9adbf`; that predecessor's records remain unchanged.

## Governance and confirmation

- **Owner direction:** After reviewing the distinction between the CLI and the
  supporting skill, the owner directed removal and then confirmed the exact
  initiate-to-execute sequence with “initiate and execute. do not stop.”
- **Protected meaning:** The public `osgk` command remains the single setup
  interface. The internal Toolkit Sync engine and every established safety,
  approval, checkpoint, and recovery behavior remain unchanged.
- **Relationship:** Standalone change. No active roadmap applies.
- **Authorized sequence:** Initiate the complete plan, hand it automatically
  to Plan Review, and execute the stable reviewed result without another
  prompt if no material scope, risk, or behavior change appears.

## Evidence and Acceptance Plan

### Automated Evidence 1: Distribution and discovery exclude the removed skill

- **Check:** Run focused distribution, documentation, link, and workflow
  inventory tests and inspect the namespace-filtered payload.
- **Expected result:** Exactly eight canonical `osgk-*` skills remain; no live
  source, template, installed documentation, or test presents
  `osgk-toolkit-sync` as callable.
- **Negative result:** Any live direct-skill route, stale count, broken link, or
  projected removed skill blocks delivery.
- **Timing/limitation:** During execution and review; archived historical
  records are intentionally excluded.

### Automated Evidence 2: CLI setup behavior remains intact

- **Check:** Run the focused bootstrap, Toolkit Sync engine, installation,
  upgrade, checkpoint, failure-ledger, and strict OpenSpec validation suites.
- **Expected result:** `./osgk` continues to use the internal engine and all
  accepted setup behavior passes unchanged.
- **Negative result:** Any CLI, engine, approval, safety, or recovery regression
  blocks delivery.
- **Timing/limitation:** Disposable repositories exercise local behavior;
  hosted network acquisition is not exercised.

### Human Acceptance 1: Setup exposes one understandable owner route

- **Observation:** Review source and installed orientation plus discovered
  custom skills.
- **Expected result:** Owners are directed only to `./osgk`; maintainers can
  still identify the internal engine in source without being offered a second
  skill interface.
- **Negative result:** A reader can reasonably interpret a skill or helper
  command as another supported setup route.
- **Timing:** After stable Change Review and before completion.
