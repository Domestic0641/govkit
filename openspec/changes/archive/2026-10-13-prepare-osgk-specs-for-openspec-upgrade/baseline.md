# Migration planning baseline

## Current correction source

The current payload is based on accepted checkpoint `f8cb1762983ce90747d71782f972a0201fffd486`, incorporated through the owner-approved merge `ae58074b`. Fresh strict 1.14.1 source validation reports 330 overlong requirements and two placeholder Purposes; the indexed validator inventory matches all 330 MODIFIED source requirements. [The behavior map](planning-support/behavior-map.json) records current per-owner SHA-256 identities, and [the rehearsal](planning-support/behavior-rehearsal.json) records the authoritative inventory, corrected projection and both-runtime results.

The original baseline and diagnostic observations below remain historical. They do not identify the refreshed payload source or establish actual accepted completion.

## Historical qualified source and observations

- Source checkpoint: `e4dedceb1886cf7f2583cdd038ffbfd7ddf9f2d7`.
- Canonical repository: `/home/ubuntu/Dev/openspec-governance-kit`; current registered change worktree: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prepare-osgk-specs-for-openspec-upgrade`.
- Branch: `change/prepare-osgk-specs-for-openspec-upgrade`.
- No accepted specification was changed for these observations; the scaffold and first-plan draft are the only project writes.
- Existing package/CLI was invoked directly for candidate inspection; no package download, project pin change, extension activation or global tooling effect occurred.

## Actual strict results

`openspec validate --specs --strict --json` using the accepted shared 1.8.0 package exited 0: 23 passed, 0 failed. Candidate direct-Node `validate --specs --strict --json` exited 1: 0 passed, 23 failed, with 322 long-description warnings and 2 Purpose warnings; no errors or other warning classes.

These are historical source observations, not evidence that any conversion passed. The earlier owner-discussed 318 count and historical roadmap 21/249 inventory are superseded as current-baseline counts; their historical records remain unchanged.

## Candidate identity and applicability

- Observed package: `@fission-ai/openspec@1.14.1`; direct CLI `--version` reported `1.14.1`.
- Retained Linux scratch generation: `1.14.1-4f0d16fe2882f183c53de8ab0688b17ec396eba251420deb07ce4c3bbd2adfc7`.
- Package manifest SHA-256: `c0f84c16edaec5ce6c124f907366ff90c76b35b0ceb443d26d4c04e63288c63d`.
- CLI entry SHA-256: `ca136f0e9fd4951dcf93d8ed729ebc97b2d97d3980cd9dc9d42fc80e32e797c6`; the entry hash is not proof of all imported package bytes or version.
- The package was reused from prior scratch, not activated as an OSGK shared runtime. Requalify the real package/version/Node identity and full relevant source when executing; no availability or supply-chain guarantee is inferred from an old receipt.

## Accepted-owner inventory

Every owner below is within the whole-set preservation scope. Counts are actual candidate findings, not quotas. Blob IDs recover exact source bytes from the qualified source checkpoint.

| Accepted owner | Long-description warnings | Git source blob |
| --- | ---: | --- |
| `agent-action-runtime` | 38 | `d6ac8be559a91866222a3b04e833093bdb17553b` |
| `change-completion` | 9 | `32e0db599cbe00e7c8e66f6084048537c0a61aa9` |
| `change-execution` | 17 | `6290721a4ea7aa2317948cd1e506aa5a06f99cec` |
| `change-initiation` | 28 | `2be408a0399885266f1d6d2512c2cc8759824911` |
| `change-review` | 19 | `e3806256815d4208654e69afc3b18bf4ef0e8e6a` |
| `change-update` | 11 | `e39be60f4fd250c5ecf351e233e31d8909f7c24a` |
| `distribution-boundary` | 4 | `1da45e377606ca71f0b25953f0f458a183c1dff6` |
| `documentation-management` | 9 | `2f6b2dda4f2c2e56a1bd05a96621a94e2be18a59` |
| `evidence-driven-exploration` | 7 | `d51d95f793c1f70ab42219bbeab2226eb6f4e265` |
| `experiment-readiness` | 6 | `df3170bbd3344077aaa9bc6a580644ec28cd0d8f` |
| `governance-action-qualification` | 13 | `f5a33f35e00334633bdcde9c8558a17160e702e1` |
| `governed-review` | 16 | `b02fbb31756ab5f1119d9b40db90ed7871dac4e1` |
| `governed-work` | 61 | `617c929df1cc35efdba7edf3c0f5e88c3135fec0` |
| `improvement-reporting` | 11 | `5aee4dec7e03becff041bf542558878b30c5b6b8` |
| `openspec-runtime-integration` | 12 | `902c1e89af3909da9b5662477af68be4d9d410be` |
| `plan-review` | 21 | `5e36df27d313428677d5a940660aa505e2906974` |
| `private-release-acquisition` | 1 | `797fba542a65c6b6a8c5e15357ebcdbc69e675f0` |
| `project-runtime-selection` | 1 | `207b2f30824a666b063d47de98bb678d6d5f5834` |
| `release-readiness` | 4 | `f867aebaccb177bc88b23d1f1612d360fb9ee10d` |
| `roadmap-development` | 18 | `8f8ddc002521b7ec6d073610d2b9d5a221c27e21` |
| `same-context-rewrite` | 1 | `5a6ca98946859f64b4dbef7dc5c1aa8b93e6dd95` |
| `toolkit-installation` | 7 | `6f0459546faec9520c93b949e8c0039783d24c24` |
| `toolkit-upgrade` | 8 | `83fcc07820287f104ed55c0fdb5ab710649ecd5b` |

The placeholder Purpose owners are `governed-review` and `openspec-runtime-integration`. Conversion must preserve all requirements, conditions, exceptions, responsibilities and complete scenarios for every owner, including requirements with no current warning.

## Upstream write-route evidence

The inspected 1.8.0 implementation in `dist/core/specs-apply.js` uses a delta Purpose only when creating a capability. For an existing capability it ignores a differing delta Purpose and instructs the author to edit the main spec directly. `osgk-change-execute` prohibits accepted-spec edits; `osgk-change-complete` normally delegates synchronization/archive to upstream without a separate transaction. The owner authorized the precise two-Purpose completion exception in this conversation; no requirements-write or first-plan-readiness waiver follows from it. The owner subsequently approved a separate, bounded initial delta-readiness deferral; see [the design](design.md#initial-delta-readiness-exception) for its exact limits.

The current schema reports `proposal.md`, `design.md`, `tasks.md` and `specs/**/*.md`. Without applicable delta artifacts it reports `isPlanningComplete: false`. `skip_specs` cannot honestly exempt a proposed specification migration merely because behavioral meaning must remain unchanged.

## Overlap and freshness

Current repo-local OpenSpec List contains only this newly scaffolded change. Registered sibling worktrees and branches include telemetry and confirmation-performance work; they do not authorize migration or freeze the accepted source. The telemetry branch has a different/older lineage with accepted-spec differences, so comparing its tree to the current base alone is not an incoming-delta applicability result. Before conversion and incorporation, inspect actual relevant delta blocks and references, exact tips and intended integration order; retain original headers and stop affected surfaces for unresolved conflicts. Do not mutate or rebase another owner's change.

## Separate Dagster observation

Read-only direct candidate validation of `/home/ubuntu/Dev/dagster-etl` at `2bd42d2810a7accf55c1a2b8484caf3f1b9cfdfa`, branch `master`, exited 1: 62 accepted specs, 38 passed/24 failed, 81 long-description warnings and 3 Purpose warnings, with no other warning/error classes. The three Purpose owners are `canonical-publication-admission`, `reporting-model-release-packaging` and `single-excel-component`. The checkout was clean when inspected.

These refresh the historical 64/115/3 inventory only for that observed checkpoint. No Dagster 1.8.0 validation, plan, write-route exception, workspace, checkpoint or activation is claimed. Dagster needs its own governed admission, current baseline freeze and plan. Its repositories/roadmaps and ETL/Power BI authority boundaries remain independent.

## Evidence sources and reuse limits

- [Accepted strategy](../../../../roadmaps/openspec-and-governed-workflows/roadmap.md) supplies Item 2 scope and Item 1 completion, not implementation authority.
- [Prospective migration support](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/support/02-specification-migration.md) supplies the preservation method and historical limits; it is advisory, not an accepted converted spec.
- [Archived Linux assessment](../../../../improvements/archive/2026-10-10-project-local-openspec-runtime/linux-assessment.md) supplies historical validator/source observations; current strict counts above were independently refreshed.
- [Runtime delivery evidence](../2026-10-11-select-project-openspec-runtime/evidence.md#human-acceptance-1-and-2--evidence-based-owner-acceptance) and [roadmap](../../../../roadmaps/openspec-and-governed-workflows/roadmap.md) establish the predecessor's accepted scope and task 8.5 waiver, not a new package/model/cleanup grant. No waived result is represented as passed.

The selected evidence course is local source inspection and actual read-only validators. No external search is needed to settle these bounded current facts. A strict pass does not establish semantic preservation, candidate runtime adoption, or cross-host integration.
