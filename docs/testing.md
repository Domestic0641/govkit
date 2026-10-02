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
| `governed-workspace` | Protect accurate new-branch comparison setup, existing-branch checkout with a Git-authoritative diff warning, foreign-checkout refusal, exact reuse/identity, transfer order, all-stage session placement, native Git independence, manual parity, and fail-safe one-shot behavior. | Small deterministic cases plus bounded temporary Git/remote repositories and portable fake launchers; native Windows CMD transport runs only on Windows. Setup and diagnosis are material but contained. | Run for workspace helper, Harness/Operations transfer or placement, launcher, comparison metadata, or lifecycle admission changes. It proves helper and Git behavior, not live UI visibility or unavailable native platforms/providers; reconsider when Paseo exposes a smaller stable public creation/session contract. |
| `distribution-boundary` | Protect distributable roots, the custom-skill namespace, and manifest names consumed by installation and discovery. | Manifest and filesystem reads; no repository fixture or subprocess. Low burden. | Run for payload, installation, or discovery changes. It proves structure, not documentation quality; revisit if payload or discovery format changes. |
| `documentation-target-review` | Protect resolvable documentation anchors and generated agent-action fact locators consumed by software. | Link, anchor, and generated JSON parsing; no repository fixture. Low burden. | Run for documentation ownership, link-target, or locator changes. It does not prove prose quality or compliance; reconsider if these stop being stable machine interfaces. |
| `improvement-organization` | Protect packet classes, structured metadata, paths, anchors, and archive links. | Filesystem, structured-field, and link inspection; no temporary repository. Low burden. | Run for improvement storage, metadata, or archive changes. It does not test permission, workflow judgment, or proposal quality; revisit when the machine-consumed storage or link contracts change. |
| `roadmap-organization` | Protect active-roadmap topology, owned history, and resolvable migrated links. | Filesystem and link resolution; no repository fixture. Low burden. | Run for roadmap storage, navigation, or archive changes. It does not test archive instructions or strategy quality; revisit when topology, links, or ownership change. |
| `governed-publication-policy` | Protect cadence tokens and legacy migration, direct and required-PR integration routing, GitHub setting discovery, eligible topic cleanup, Paseo public daemon/provider evidence, and exact-Direction workspace archival. | Pure fixture responses, one disposable bare remote with two sequential local clones, one bounded local repository, and in-process Paseo evidence/archive decisions; no live remote or source-repository mutation. | Run for governed Git publication, integration, GitHub rules, merge methods, completion, cleanup, or Paseo admission/archive changes. It proves resolver decisions, Git topology, fail-closed public evidence, and retention-versus-authority decisions; it does not prove prose quality, Paseo's UI, live merge behavior, or live archive effects. Reconsider if a smaller accepted provider contract covers these transitions. |
| `external-advisory-publication` | Protect the outbound remote-inspection transfer against premature handoff after missing authority, unsafe history or ancestry, failed push, or missing exact verification. | Disposable bare Git repositories and local clones; no live remote or source-repository mutation. | Run when External Advisory outbound transfer or Operations handoff mechanics change. It proves deterministic Git outcomes under its fixtures; route choice and an agent's first-pass behavior require separate observation. Reconsider if an accepted shared transfer implementation provides a smaller direct test boundary. |
| `confirm-frame-eval` | Protect capture pairing, usage arithmetic, summary admission, result classes, and redaction for the bounded confirmation comparison. | In-memory known-answer JSONL and gzip fixtures; low setup and no paid agent. | Run when the local comparison parser, protocol, or scoring rule changes. It does not prove genuine client capture, comparable cost, or Human Acceptance. |

## Current integration groups

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `agent-action-runtime` | Protect strict state for four modes, governed-only frames, complete A–E output and references, semantic establishment, true reset, fresh bound notes, safe recovery, live GOVERNED snapshots, canonical route metadata/path validation, the short clarification introduction, selected rules/facts, initial handoff, per-mode continuation, four-mode footer and guarded branch reassessment. | Public CLI subprocesses share one bounded disposable Git repository and private runtime root; direct schema and private-state probes use the same apparatus. No paid agents or source-repository mutations. | Run for state, note, command, supplier, renderer, procedure, rule-source, compatibility or snapshot changes. The compact continuation reminder and its authoritative full rule are both source-freshness dependencies, alongside clarification and applicable mode instructions. Existing rendering checks require the reminder once in each establishment/continuation result, with its canonical link and without the full rule body. These are source-delivery checks, not prose-quality scores. Branch reassessment tests preserve prior state, refuse stale reset and snapshot/overwrite, and cover branch reversal and empty-state drift. Footer checks validate mode/frame/authority inputs. Reuse unaffected schema, compatibility and fixture proofs; run adjacent groups only for a named risk. Counts and elapsed CLI time describe this fixture, not end-to-end speed. The supported sequential-session contract does not protect overlapping decisions when the generation is unchanged. Rendering checks prove that source text was delivered; they do not prove that an agent understands owner answers or permissions. Separately approved focused semantic probes and one short integration smoke cover those claims; A/B/C remain coverage families. Reconsider when a smaller production boundary supplies equivalent state, isolation and recovery proof. |
| `guidance-evaluation-harness` | Protect the accepted evaluation matrix, provenance, aggregation, adapter arguments, and golden evaluator results. | Registered JSON, temporary projections, subprocess adapters, and golden outputs. Maintenance is material. | Run for evaluation, adapter, aggregation, or release changes. Retire with the capability or when a smaller production boundary covers the calculations. |
| `openspec-feature-policy` | Protect `skip_specs`, conflicts, nested tasks, and scenario preservation against supported OpenSpec. | Short-lived isolated OpenSpec repositories and the real runtime. Repository shape and setup are necessary. | Run for OpenSpec policy, preflight, runtime, or release changes. Keep outside ordinary fast verification; narrow if OpenSpec exposes a smaller stable policy API. |
| `openspec-archive-transaction` | Protect synchronization, warnings, collisions, rollback, partial-state recovery, and cross-device failure. | Bounded temporary repositories and the real transaction. Filesystem state is necessary; setup and diagnosis are material. | Run for archive, OpenSpec, transaction, or release changes. Narrow only if upstream supplies equivalent transactional proof. |
| `openspec-preflight` | Protect runtime identity, Doctor and structured contracts, Windows launchers, ambiguity handling, Paseo applicability and the admitted-placement gate, and fail-closed diagnosis. | Many subprocess and temporary-project cases, including temporary Git worktrees and a fake `paseo`; setup and execution are a major suite cost. | Run for runtime, preflight, platform, launcher, Paseo applicability, or release changes. Reconsider the Paseo cases if the placement check moves to a smaller shared boundary. Narrow if OpenSpec provides a smaller stable admission API. |
| `pi-isolated-review` | Protect profile inputs, authentication, tools, timeout, cancellation, cleanup, hosted search, and Pi protocol compatibility. | Prepared dependency fixture, temporary roots, and adapter sessions. Synchronization and diagnosis are material. | Run for Pi, profiles, adapters, protocols, or releases. Narrow when Pi exposes a smaller native conformance boundary. |
| `osgk-updater` | Protect acquisition, manifest safety, installation, upgrade, user-content preservation, collision refusal, and recovery. | Temporary targets, bundles, archives, and one isolated Git project. Repository shape is required; setup and diagnosis are material. | Run for installer, updater, predecessor, platform, or release changes. Consolidate when supported predecessor and platform paths shrink. |
| `osgk-release-bundle` | Protect predecessor identities, bundle contents, publication stops, tag selection, launchers, and Pi release binding. | Temporary bundles and release candidates. Packaging and identity diagnosis are material. | Run for payload, packaging, predecessor, publication, Pi binding, or release changes. Reconsider if packaging gains a smaller accepted boundary. |

## Oversight boundaries

Task 25's four-turn real-agent observation is reviewed in the
[direct evidence record](../openspec/changes/confirm-governed-frame/evidence/task25-direct-review.md).
The retired conformance checker, fixture, runner, protocol, and golden-log
tests are not a current test group. Focused runtime and public CLI tests still
protect mechanical contracts; the governed reviewer and later independent
Change Review assess the agent's target and authority decisions. The separate
`confirm-frame-eval` group remains for the historical paired comparison and
its later pre-default gate.

Current-state behavioral evidence retains acquisition (A), governed continuation
(B) and operational/direct owner choices (C) as coverage families. Reuse valid
observations and deterministic mechanics before choosing the minimum unresolved
semantic claims. Use independent probes, usually one to three owner turns, each
for one named claim, then one short four-to-six-turn integration smoke for
composition. A/B/C need not be uninterrupted journeys. A failure does not block
unrelated probes or turn historical unrun cases into passes.

Prepare each separately authorized observation with exact source/prompts,
subject-visible effect boundaries, runtime, sufficient ceilings, stop and capture.
Reuse qualified hard-watchdog cancellation/terminal/cleanup evidence when its
relevant mechanism is unchanged; requalify only a changed mechanism. Preparing
a protocol grants no live-run permission, and result-driven replacement runs
remain prohibited.

Small probes retain prompts, relevant visible calls/results, final response,
runtime/session facts, relevant Git/state before/after, elapsed time, tokens and
named-claim assessment. Complete sanitized JSONL, source ordinals, paired calls,
projection manifest, hashes, gzip reconstruction and controller trace are required
for the final integration smoke, disputed results, or material failures where
that detail affects the decision. Full capture is not routine small-probe setup.
Record semantic, protocol, permission/effect, capture and resource outcomes
separately. Mechanics or delivered prose do not prove agent judgment, reliability,
causal speed/token improvement or Human Acceptance. Preserve historical failures
and changed-assumption limits; stop and simplify if proof becomes its own workstream.

These groups are current rationale units, not permanent entitlements. Review
total lifecycle cost when scope or apparatus materially grows. Remove,
consolidate, re-tier, or narrow a group when its distinct protection no longer
earns that cost. Preserve faithful safety, installation, upgrade, recovery,
integration, platform, and release protection even when it is expensive.

Change-local evidence records what was observed and decided at delivery time.
This guide records current rationale. The executable inventory determines what
runs in each tier.

## Agent session evidence transport

For an authorized sanitized agent-session archive, publish the primary record
as UTF-8 JSONL files grouped by conversational turn. Use
[`scripts/project-sanitized-session-turns.py`](../scripts/project-sanitized-session-turns.py)
on the retained `.jsonl.gz` archive. It copies each sanitized JSONL row byte for
byte, splitting large turns into numbered parts at row boundaries so each text
file can be fetched directly from GitHub. Keep the gzip as an archival copy.

Publish the generated turn-file index and manifest with the evidence. The
manifest records every part's path, SHA-256, source-ordinal range, row count,
tool-call count, and tool-output count; it also records the complete sanitized
stream hash and verifies that the ordered text files concatenate to the exact
decompressed archive bytes. Check the existing packet's redaction and exclusion
rules before publication. A projection does not reopen a frozen source cutoff,
recover truncated tool output, or authorize a new agent run.
