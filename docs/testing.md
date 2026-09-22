# Test groups and proportional maintenance

Use this guide when proposing, changing, reviewing, or retiring tests in the
OpenSpec Governance Kit source repository. It records why each current group
exists and when its cost should be reconsidered. The reusable rule is
[Testing and Evidence](../.openspec-kit/standards/testing-and-evidence.md#keep-tests-and-verification-proportionate-over-time).

A group is a set of related tests assessed together because they protect the
same behavior or share substantial setup and maintenance costs.

The shared standard owns test admission and decides when project guidance is
required. This document contains only this repository's current test-group
rationale. The executable file and tier membership lives only in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs). Do not duplicate
that mapping here. Update this guide when a group's purpose, protected risk,
shared setup, trigger, limitation, or reconsideration condition changes—not for
every ordinary case added within an unchanged group.

## Current structural groups

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `distribution-boundary` | Protect distributable roots, the custom-skill namespace, and manifest names consumed by installation and discovery. | Manifest and filesystem reads; no repository fixture or subprocess. Low burden. | Run for payload, installation, or discovery changes. It proves structure, not documentation quality; revisit if payload or discovery format changes. |
| `documentation-target-review` | Protect resolvable documentation anchors and generated governance-qualification locators consumed by software. | Link, anchor, and generated JSON parsing; no repository fixture. Low burden. | Run for documentation ownership, link-target, or locator changes. It does not prove prose quality or compliance; reconsider if these stop being stable machine interfaces. |
| `improvement-organization` | Protect packet classes, structured metadata, paths, anchors, and archive links. | Filesystem, structured-field, and link inspection; no temporary repository. Low burden. | Run for improvement storage, metadata, or archive changes. It does not test permission, workflow judgment, or proposal quality; revisit when the machine-consumed storage or link contracts change. |
| `roadmap-organization` | Protect active-roadmap topology, owned history, and resolvable migrated links. | Filesystem and link resolution; no repository fixture. Low burden. | Run for roadmap storage, navigation, or archive changes. It does not test archive instructions or strategy quality; revisit when topology, links, or ownership change. |
| `governed-publication-policy` | Protect cadence tokens and legacy migration, direct and required-PR integration routing, bounded remote-base reasoning, GitHub setting discovery, and eligible topic cleanup. | Pure fixture responses for the read-only GitHub policy resolver plus one disposable bare remote with two sequential local clones; no live mutation or repository refs. | Run for governed Git publication, integration, GitHub rules, merge methods, completion, cleanup, or Paseo-base changes. It proves resolver decisions and Git topology, not ordinary prose quality, GitHub's UI, or live merge behavior; reconsider if a smaller accepted provider contract covers these transitions. |

## Current integration groups

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `governance-qualification` | Protect shared fact selection and presenter dispatch, Markdown-owned instruction order, conditional rules, exact-payload replay, supplier results, action assembly, frame/session contracts, deterministic rendering, checkpoint snapshots, fail-closed diagnosis, and read-only behavior. | Production code, subprocess suppliers, permission-restricted temporary session directories, and output comparisons. Setup and diagnosis are material. | Run for qualification, agent actions, frame/session state, checkpoint integration, configuration, supplier, or release changes. Narrow if the host provides a smaller accepted native contract. |
| `guidance-evaluation-harness` | Protect the accepted evaluation matrix, provenance, aggregation, adapter arguments, and golden evaluator results. | Registered JSON, temporary projections, subprocess adapters, and golden outputs. Maintenance is material. | Run for evaluation, adapter, aggregation, or release changes. Retire with the capability or when a smaller production boundary covers the calculations. |
| `openspec-feature-policy` | Protect `skip_specs`, conflicts, nested tasks, and scenario preservation against supported OpenSpec. | Short-lived isolated OpenSpec repositories and the real runtime. Repository shape and setup are necessary. | Run for OpenSpec policy, preflight, runtime, or release changes. Keep outside ordinary fast verification; narrow if OpenSpec exposes a smaller stable policy API. |
| `openspec-archive-transaction` | Protect synchronization, warnings, collisions, rollback, partial-state recovery, and cross-device failure. | Bounded temporary repositories and the real transaction. Filesystem state is necessary; setup and diagnosis are material. | Run for archive, OpenSpec, transaction, or release changes. Narrow only if upstream supplies equivalent transactional proof. |
| `openspec-preflight` | Protect runtime identity, Doctor and structured contracts, Windows launchers, ambiguity handling, and fail-closed diagnosis. | Many subprocess and temporary-project cases; setup and execution are a major suite cost. | Run for runtime, preflight, platform, launcher, or release changes. Narrow if OpenSpec provides a smaller stable admission API. |
| `pi-isolated-review` | Protect profile inputs, authentication, tools, timeout, cancellation, cleanup, hosted search, and Pi protocol compatibility. | Prepared dependency fixture, temporary roots, and adapter sessions. Synchronization and diagnosis are material. | Run for Pi, profiles, adapters, protocols, or releases. Narrow when Pi exposes a smaller native conformance boundary. |
| `osgk-updater` | Protect acquisition, manifest safety, installation, upgrade, user-content preservation, collision refusal, and recovery. | Temporary targets, bundles, archives, and one isolated Git project. Repository shape is required; setup and diagnosis are material. | Run for installer, updater, predecessor, platform, or release changes. Consolidate when supported predecessor and platform paths shrink. |
| `osgk-release-bundle` | Protect predecessor identities, bundle contents, publication stops, tag selection, launchers, and Pi release binding. | Temporary bundles and release candidates. Packaging and identity diagnosis are material. | Run for payload, packaging, predecessor, publication, Pi binding, or release changes. Reconsider if packaging gains a smaller accepted boundary. |

## Oversight boundaries

These groups are current rationale units, not permanent entitlements. Review
total lifecycle cost when scope or apparatus materially grows. Remove,
consolidate, re-tier, or narrow a group when its distinct protection no longer
earns that cost. Preserve faithful safety, installation, upgrade, recovery,
integration, platform, and release protection even when it is expensive.

Change-local evidence records what was observed and decided at delivery time.
This guide records current rationale. The executable inventory determines what
runs in each tier.
