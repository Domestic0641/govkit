# Delivery evidence

## Delivery result

- Removed `.agents/skills/osgk-toolkit-sync/SKILL.md`; the canonical filesystem
  inventory now contains nine `osgk-*` skill directories and no direct setup
  skill.
- Root `AGENTS.md` and `.openspec-kit/templates/agents-block.md` now direct
  installation and upgrade to the repository-root `osgk` command and remain
  byte-synchronized under their managed block contract.
- Updated accepted `toolkit-installation`, `toolkit-upgrade`, and
  `distribution-boundary` requirements to remove direct-skill behavior, retain
  the internal engine, and include `osgk-improvement-capture` in the truthful
  nine-skill inventory.
- Preserved `.openspec-kit/bin/osgk.mjs` and
  `.openspec-kit/bin/toolkit-sync.mjs` unchanged. The coordinator still imports
  the engine from the qualified source and delegates assessment and apply.
- Preserved archived changes and the completed predecessor at `fd9adbf`
  unchanged. Immutable implementation baseline `9257f27` remains distinct.

## Automated Evidence 1: Distribution and discovery exclude the removed skill

- **Command:** `node --test tests/distribution-boundary.test.mjs tests/toolkit-sync.test.mjs`
- **Result:** passed 10/10. The namespace inventory is exactly the nine planned
  skills, and the engine lifecycle fixture installs a predecessor containing
  `osgk-toolkit-sync`, upgrades from a source without it, verifies its managed
  target path is removed, and reaches `already-current` normally.
- **Command:** `find .agents/skills -mindepth 1 -maxdepth 1 -type d -name 'osgk-*' -printf '%f\\n' | sort`
- **Result:** nine canonical directories; `osgk-improvement-capture` is present
  and `osgk-toolkit-sync` is absent.
- **Command:** live `rg` inventory excluding archived roadmap, change, and
  improvement evidence.
- **Result:** no current documentation or governance entry point presents
  `osgk-toolkit-sync` as callable. Remaining exact-name occurrences are the
  negative assertions and predecessor-removal fixture. The accepted upgrade
  requirement retains its exact historical title for archive identity, while
  its complete body authorizes only repository-root utility invocation.

## Automated Evidence 2: CLI setup behavior remains intact

- **Command:** `node --test tests/*.test.mjs`
- **Result:** passed with exit status 0 across the complete 122-case source
  inventory, including bootstrap, source qualification, installation, upgrade,
  checkpoint deletion, failure ledger, documentation, managed-block, release,
  and OpenSpec integration coverage.
- **Command:** `openspec validate remove-toolkit-sync-skill --strict`
- **Result:** passed under exact OpenSpec 1.8.0.
- **Command:** `openspec show remove-toolkit-sync-skill --json --deltas-only`
- **Result:** five `MODIFIED` requirements across `distribution-boundary`,
  `toolkit-installation`, and `toolkit-upgrade`; direct scenario-preservation
  comparison and strict validation show no accepted scenario loss.
- **Command:** `git diff --check`
- **Result:** passed.
- **Command:** verify both engine files and inspect the coordinator import.
- **Result:** `osgk.mjs` and `toolkit-sync.mjs` remain present; the coordinator
  still imports `toolkit-sync.mjs`; public setup documentation continues to use
  only `./osgk` and exposes no internal helper arguments.

## Changed paths and overlap

- Delivery paths: `.agents/skills/osgk-toolkit-sync/SKILL.md`, `AGENTS.md`,
  `.openspec-kit/templates/agents-block.md`, the three accepted capability
  specs, `tests/distribution-boundary.test.mjs`,
  `tests/toolkit-sync.test.mjs`, this evidence record, and the task ledger.
- Planning began at `6d3e1af`; corrections were consolidated after concurrent
  improvement-procedure commits. Checkpoint `d04a96f` contains the final plan
  correction alongside that separate completed workflow because its commit
  landed during the safe-amendment check. No unrelated content was reverted or
  included in the delivery diff.

## Limitations and acceptance

- Hosted source acquisition and external network behavior were not exercised;
  existing source-qualification tests use local Git fixtures.
- Archived records intentionally continue to use the historical Toolkit Sync
  name.
- Human Acceptance 1 remains pending: confirm that current source and installed
  orientation expose one understandable owner route through `./osgk`, while
  source maintainers can still identify the internal engine without seeing a
  second callable skill.

## Change Review

- **Preflight:** automatic first-delivery review of `7c9a5ba`; new coverage and
  isolated read-only Stage 1. Producer was Codex `gpt-5.6-sol` low;
  selected/requested reviewer was `gpt-5.6-sol` medium; actual reviewer
  configuration was not exposed; no fallback or override.
- **Finding:** Stage 1 identified two omitted phrases in the accepted
  `toolkit-installation` requirement bodies. Stage 2 accepted one bounded
  implementation-only correction batch; `findings.md` records the disposition.
- **Correction evidence:** `openspec validate remove-toolkit-sync-skill
  --strict`, the focused distribution/engine suite, live-reference inventory,
  and `git diff --check` pass after the accepted spec matches the reviewed
  delta. No reviewer redispatch was required for bounded return.
- **Result:** stable delivery. Automated Evidence 1 and 2 pass; Human
  Acceptance 1 remained the sole gate before Change Complete eligibility.

## Human Acceptance 1

- **Decision:** passed through the owner's exact post-review instruction
  `complete`.
- **Accepted observation:** current source and installed orientation expose one
  owner setup route through `./osgk`; maintainers can still identify the
  internal engine in source without a second callable skill.
- **Result:** the reviewed delivery is explicitly accepted and eligible for
  Change Complete. This decision authorizes no push, publication, deployment,
  release, successor work, or roadmap effect.

## Completion

- `openspec archive remove-toolkit-sync-skill --json --yes` succeeded on its
  first and only invocation with no warnings. It modified five requirements
  across `distribution-boundary`, `toolkit-installation`, and
  `toolkit-upgrade`, then moved the complete change to
  `openspec/changes/archive/2026-08-12-remove-toolkit-sync-skill/`.
- Post-archive verification found no active change copy, confirmed the archive
  path, and passed strict validation for all 16 accepted specifications and
  all 18 current specs/changes.
- No capability retirement, roadmap effect, or archive-link rewrite applies.
  Historical-name occurrences remain only in archived evidence, negative
  removal tests, and the exact accepted upgrade requirement identity.
