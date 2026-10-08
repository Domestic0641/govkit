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
| `agent-action-runtime` | Protect single executable route/projection source, minimal actions, collector reuse/explicit rechecks, strict non-null four-mode inputs, native typed transport, current-branch history, fresh context, truthful failures and pure inspection. | One disposable Git fixture plus pinned Pi public bash/SessionManager; synthetic native results and append-failure injection, no model. | Run for action/source/adapter/history/result changes. SDK fixtures do not prove authentic approval or ordinary Paseo launch/trust; those claims require separate bounded qualification. No state/note/reset/snapshot, OSGK quota/expiry or cleanup subsystem remains. |
| `guidance-evaluation-harness` | Protect the accepted evaluation matrix, provenance, aggregation, adapter arguments, and golden evaluator results. | Registered JSON, temporary projections, subprocess adapters, and golden outputs. Maintenance is material. | Run for evaluation, adapter, aggregation, or release changes. Retire with the capability or when a smaller production boundary covers the calculations. |
| `openspec-feature-policy` | Protect `skip_specs`, conflicts, nested tasks, and scenario preservation against supported OpenSpec. | Short-lived isolated OpenSpec repositories and the real runtime. Repository shape and setup are necessary. | Run for OpenSpec policy, preflight, runtime, or release changes. Keep outside ordinary fast verification; narrow if OpenSpec exposes a smaller stable policy API. |
| `openspec-archive-transaction` | Protect synchronization, warnings, collisions, rollback, partial-state recovery, and cross-device failure. | Bounded temporary repositories and the real transaction. Filesystem state is necessary; setup and diagnosis are material. | Run for archive, OpenSpec, transaction, or release changes. Narrow only if upstream supplies equivalent transactional proof. |
| `openspec-preflight` | Protect runtime identity, Doctor and structured contracts, Windows launchers, ambiguity handling, Paseo applicability and the admitted-placement gate, and fail-closed diagnosis. | Many subprocess and temporary-project cases, including temporary Git worktrees and a fake `paseo`; setup and execution are a major suite cost. | Run for runtime, preflight, platform, launcher, Paseo applicability, or release changes. Reconsider the Paseo cases if the placement check moves to a smaller shared boundary. Narrow if OpenSpec provides a smaller stable admission API. |
| `pi-isolated-review` | Protect profile inputs, authentication, tools, timeout, cancellation, cleanup, hosted search, and Pi protocol compatibility. | Prepared dependency fixture, temporary roots, and adapter sessions. Synchronization and diagnosis are material. | Run for Pi, profiles, adapters, protocols, or releases. Narrow when Pi exposes a smaller native conformance boundary. |
| `osgk-updater` | Protect acquisition, manifest safety, installation, upgrade, user-content preservation, collision refusal, and recovery. | Temporary targets, bundles, archives, and one isolated Git project. Repository shape is required; setup and diagnosis are material. | Run for installer, updater, predecessor, platform, or release changes. Consolidate when supported predecessor and platform paths shrink. |
| `osgk-release-bundle` | Protect predecessor identities, bundle contents, publication stops, tag selection, launchers, and Pi release binding. | Temporary bundles and release candidates. Packaging and identity diagnosis are material. | Run for payload, packaging, predecessor, publication, Pi binding, or release changes. Reconsider if packaging gains a smaller accepted boundary. |

The Governance runtime tests prove finite action routing, source assembly,
four-mode result contracts and bounded native entry/context behavior. They
separate current semantic validation from recording availability and instruction
delivery from agent compliance. Historical state/note/generation/reset/snapshot
cases are superseded. Authentic authority handling and the ordinary Pi/Paseo
route remain separately qualified claims.

Catalog inspection is tested as pure source inspection. Read observations and write-effect outcomes are distinct; typed failures select no recovery action. Legacy/null-entry execution and A–E profiles are retired. Exact text comparison may prove delivery of a chosen source, but ordinary wording presence does not prove semantic comprehension or governed behavior.

Inspect complete outputs for semantic sufficiency and harmful duplication. Use only the residual real-agent observations needed to show recognition of changed boundaries. Do not run a broad adherence benchmark or a live-rule hot-reload matrix for this correction.

## Oversight boundaries

Task 25's four-turn real-agent observation is reviewed in the
[direct evidence record](../openspec/changes/confirm-governed-frame/evidence/task25-direct-review.md).
The retired conformance checker, fixture, runner, protocol, and golden-log
tests are not a current test group. Focused runtime and public CLI tests still
protect mechanical contracts; the governed reviewer and later independent
Change Review assess the agent's target and authority decisions. The separate
`confirm-frame-eval` group remains for the historical paired comparison and
its later pre-default gate.

The corrected proof uses one bounded integrated actual Pi/Paseo journey and
uncovered critical residual claims. The predecessor A/B/C protocols remain
historical. Do not revive them or the Codex paired runner as current obligations.
Qualify the ordinary route and collector, then freeze candidate, prompts,
permitted effects, ceilings and verified stop before separately authorized
dispatch. Fixture output is not approval or restoration evidence.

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


### Focused external-review corrections

The current runtime group checks matching resume/reload through the existing
history validator, fresh new/fork/tree contexts and preserved mismatch refusal.
It verifies declared include/reference delivery, structural-schema agreement
with runtime checks, named successful/refused location and selected-target
rechecks, and omitted duplicate native-binding facts. A disposable action YAML
edit makes branch visible while preserving the continuation route and command
source; source is restored afterward. This proves mechanical editability, not
owner comprehension. SDK captures include operate and read-only continuations.
Actual ordinary Pi/Paseo resume, trust/loading and agent decisions remain live
qualification work. The accepted same-user bash boundary is documented in the
[runtime reference](../.openspec-kit/docs/agent-action-runtime.md#pi-adapter-and-context).

### Concise target discovery and actual-fact review

The existing runtime fixture group protects fetched branch-only discovery, same-revision title provenance, identity deduplication, archive conflicts and incomplete-scan absence refusal. A small disposable Git tree is needed because these claims depend on ref/tree and archive topology; it performs no fetch or model run. Run it when target collection/qualification/presentation changes. The generated source preview is not scale proof: use the existing projection script with `--repository-facts` from committed source for exact current repository values and omitted evidence. This capture is local read-only collection plus evidence-file output, not native append, owner comprehension or burden-reduction proof. Preserve previous captures; narrow these checks if an equivalent smaller production boundary becomes available.

The identifier-only refinement also checks Bug/Feature path grouping, omission of titles/archived conflict rows, actual branch/default/detached/unknown placement, and missing-default uncertainty. Archive qualification fixtures remain unchanged. The actual-fact capture reports a matched-data character comparison and labels chars/4 as an estimated token proxy; it introduces no tokenizer or model dependency.

The existing runtime integration tests now use the real Pi SDK with a synthetic
stream function to check hook order and first-request context without a model
request. They also check request-only projection, bounded non-chat receipts, missing/failed
projection across reopen, zero native guidance-message events/history rows,
pre-model versus tool origin, explicit validated submission, healthy
continuation without retrieval, filtering old context without history edits, and
exact single-use questions after renewal, failed append, source drift or
interruption. Run these checks when changing delivery or question handling. Reuse
the existing bounded fixture; reconsider its setup if Pi exposes a smaller native
contract. Synthetic responses do not prove model judgment or cost improvement;
the frozen three-arm comparison remains a separate delivery obligation.

The matched parity check reuses that fixture and rewinds the same native session
to its identical baseline leaf before exercising each transport. It compares actual
CLI output with actual request-hook output for fresh establishment and all four
healthy modes. Complete command/state/action/instruction/fact/rule text and runtime
output digests match exactly. Only the exact transport label, narrowly checked
recording lines, origin/correlation identities and observation/execution times may
differ; facts including value hashes and provenance must match. Extra instructions
fail rather than disappear through normalization. Synthetic prompts and responses
are not live transcripts. The owner reviews actual live correctness transcripts,
with injected context separate, before the existing comparative evaluation starts.

The change-local private-delivery qualification applies the installed Paseo 0.8.0
Pi live/history mapper methods to that real SDK synthetic capture. A positive
control proves display:false custom messages would be rendered as assistant chat;
the private path supplies no guidance to either mapper. This is supported-host
contract proof without a model, UI automation or daemon modification, not a live
model-run acceptance claim.


The existing runtime fixture also checks preparation lifetime across multiple
requests within one user turn. A validated native establishment removes the
old private preparation, including append failure, listener failure after append
and oversize unrecorded valid results. Ordinary tools and retrieval do not retire
it; uncertain recording still establishes fresh on the next turn. This closes the
post-validation stale-context gap exposed by the failed live correctness journey.
It proves deterministic delivery behavior, not that a live model will stop looping;
a replacement live run remains separately authorized and transcript-reviewed.


Compact frame checks use the existing runtime fixture, not a second harness.
Fresh Establish and common Continue include the same canonical compact body and
branch only; full Resolve includes authoritative definitions and target catalog.
Clear authorized changes can submit directly, while native GOVERNED validation
still collects current evidence and refuses incompatible, archived or changed targets.
Matched manual/injected parity covers fresh and all reusable modes. Explicit full
preparation retires older compact projection without validating a frame; exact
native questions consume once. Run for compact rules, action destinations,
fact selection, preparation retirement or question-source changes. These are
no-model interface and native-binding checks, not proof of model judgment,
footer conformance, performance or owner acceptance. Live observations require
separate authority; historical preparation-first comparisons remain historical.


Local-worktree discovery extends the existing bounded runtime fixture rather than
adding a harness. It protects uncommitted active/archive markers in other registered
same-repository worktrees, NUL-safe space paths, detached branches, provenance/title
ownership, incomplete missing/unsafe sources and fail-closed selected archive checks.
Run these cases for catalog scope or placement changes; all reads are local, fixtures
are disposable, and no fetch/model/other-project-code execution occurs. Reconsider
if Git offers a smaller native inventory boundary. Source snapshots and passing
fixtures do not prove remote freshness or owner comprehension.


Compact target presentation uses the same fixture/presenter and keeps complete local
collection. Regressions cover inspected local/origin default priority, a single preferred
observed own/fallback/remote-only branch without duplicate copies, detached/unknown
placement, short known-absence notes and essential incomplete-source diagnostics.
Matched-source old/new render sizes show characters only, not model tokens or costs.


### Single-frame typed CLI successor

For Task 65/66, owner rendered-action/journey Gate 1 precedes fixture Gate 2. The current runtime suite needs migration from public --state/prepared/Resolve expectations to typed arguments, selective continuation and pure facts. No successor pass is implied by generating previews. Reuse existing bounded SDK/native fixtures for delivered-source A-to-B refusal/fresh recovery, exact one-use questions, argv validation and independent target qualification; do not add a new harness or infer model judgment from prose assertions. Live correctness and A/B remain separate authorized gates.

### Delivered-input repair qualification

The existing runtime/SDK apparatus owns the candidate's delivered-input risks:
ordinary preparation binds once; direct steering is recognized after native
persistence and after delivery retirement; identical messages and ordered batches
retain all occurrences/restrictions; new-awaiting input is not a failed prior
attempt. Queued-question checks need exact predecessor ancestry and full-current-
branch consumption/failure/supersession evidence. Finalized assistant and manual
results, source drift, receipts, recording uncertainty, compaction/reopen and
canceled queues remain independently qualified.

Do not execute fixtures until the owner reviews changed source-bound renders.
Syntax-only transformation and generation do not prove loaded hooks, actual
delivery or model judgment. Preserve all 29 failed-assertion migration duties.
Paseo follow-up availability remains unqualified; no fixture, model, comparison
or activation permission follows from this guide. Reuse the current bounded
apparatus; add no controller, store or generalized input framework.


### Generated working-state obligations candidate

The existing runtime group must now account for generated Frame Decision Rules
and Working-state obligations, with common plus exactly the matching mode in full
Continue/post-validation fallback. Post-validation declarations no longer have an
empty rules list; continuation includes three sections rather than two. Earlier
assertions about those declarations are obsolete expectations, not evidence that
admission or permission may be dropped. Migrate them within the existing group
only after owner changed-render review; keep all prior 29 migration duties.

Check action-to-AGENTS links and canonical/generated ownership with direct source
inspection and generation before that gate. Existing SDK/native fixtures later
qualify both-section matching loading, partial/absent loading, stale A/B, delivered
new input and unresolved/manual recovery. Compare complete effective instructions,
not only shortened dynamic bytes. All four static branches are available, but only
the current mode applies; other three bodies stay absent from dynamic output.
GOVERNED admission/resumption, OPERATE scope, informed bounded DIRECT/new protected
implications and READ-ONLY no-effects must survive reduced prompts.

Generation and source renders are not fixture success, actual host loading or
model compliance. The current adapter retains full prepared instructions after body retirement,
without creating a new human input or assessment receipt, and uses complete serving;
duplicate omission remains unimplemented/unqualified. No new test group or harness,
provider observation, activation or run authority follows from this guide. Revisit
only affected composition/source/consumer assumptions when omission is implemented;
reuse unchanged target/typed-parser/native safeguards by exact evidence basis.


### Reference-only actions and stable project policy

Hosted projects load AGENTS when the session starts and normally keep Governance
policy stable during work. All nine action rule declarations use reference delivery:
action and journey views contain procedures and AGENTS references, not rule bodies.
This supersedes earlier full-insertion candidate descriptions above. No routine
policy reread or additional loaded-policy qualification is required for thin actions.
The existing Pi work context reuses reference-only prepared instructions; injection
is not activated by these source changes.

When kit self-development changes policy during evaluation, use explicit inspection
of the changed sections or a fresh test session where necessary. Keep evaluated
snapshots distinct in evidence. This is a maintainer mitigation, not normal hosted-
project machinery or an automatic reload. Existing admission, permission and native
source/result/question safeguards remain. Actual host/model observations and fixtures
still require their own gates; smaller action text alone establishes no savings.


### Reference-only fixture migration after owner review

After approval of the current journey, the existing runtime group checks one
matching-mode reference after validation, common/matching references on Continue,
canonical Submission references and exact manual/injected parity. Procedure links
are compared after repository-root normalization. Governance actions never insert
policy bodies; generic renderer include/deduplication and invalid-anchor contracts
remain separately tested. Earlier empty-rules/inline-policy expectations above are
superseded, not weaker authority checks.

The same disposable fixture now includes AGENTS and tests canonical/generated
parity plus ambiguous markers, entry drift and symlink refusal. No new harness,
tier or inventory membership is needed. This checks a named managed-entry ownership
and navigation risk cheaply; it does not prove actual host loading or agent judgment.
Narrow these cases if the generation/entry boundary is retired or moves upstream.
