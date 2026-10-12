## Context

See [proposal](proposal.md) for the outcome and authority, [baseline](baseline.md) for current observations, and [roadmap Item 2](../../../roadmaps/openspec-and-governed-workflows/roadmap.md#2-meaning-preserving-osgk-specification-migration) for sequencing. This is upgrade preparation, not adoption. Accepted OSGK meaning at `e4dedceb1886cf7f2583cdd038ffbfd7ddf9f2d7`, including the completed runtime-selection work, is the starting source.

## Goals / Non-Goals

**Goals:** A complete converted set with every obligation and scenario accounted for, accurate Purposes, strict candidate validation and a bulk payload that OpenSpec can integrate faithfully. Retain exact source and result checkpoints for recovery.

**Non-Goals:** Runtime activation; ETL behavior changes or production runs; Power BI assets; generated skill regeneration; historical archive/evidence edits; permanent migration utilities, custom schemas, test frameworks or generalized semantic validators. Dagster mutation is outside this change.

## Decisions

### Smallest complete outcome and plan

The baseline outcome is the whole accepted OSGK set passing strict 1.14.1 without changed meaning and with 1.8.0 retained. A representative batch alone is useful evidence but not the migration outcome. The baseline plan is a frozen inventory, one hard early batch, small coherent conversion batches with immediate checks, complete semantic comparison and an existing-route integration rehearsal. Do not turn every finding into a change or owner approval.

Keep source-to-result mappings because a strict pass cannot detect missing obligations. Keep one disposable archive rehearsal because delta validation does not prove the merged accepted form. Keep a separate Purpose payload because the actual upstream merge cannot replace existing Purpose bodies. Remove new migration CLI infrastructure, synthetic application tests, production proof, broad host qualification and runtime activation: none is necessary for a specification-only result. Existing validators, Git blobs and direct inspection are sufficient. The original upgrade objective still owns this supporting work; later adoption remains roadmap Item 3.

### Conversion method

1. Freeze the actual source checkpoint, per-file blobs, requirement headers, complete scenario bodies and incoming active deltas. Use validator findings, not a hand-written length screen, as the affected inventory. Check upstream's JavaScript UTF-16 length semantics when investigating a discrepant finding.
2. In owned temporary copies, start with a bounded compound rule that contains authority limits, conditions, exceptions and several scenarios. Preserve each original header and scenario; identify independent obligations before shortening.
3. Keep the original requirement's one retained behavior and all of its applicable existing scenarios. Move genuinely independent obligations into named requirements with faithful scenarios. Examples may move to scenarios only when their applicability and normative meaning are unchanged. Do not turn an unconditional rule into an example, hide the entire old description below a synthetic scenario heading, truncate text or invent a permissive condition.
4. Record each source obligation's destination, including actor, condition, exception, authority limit, scenario and reference consequences. Explain every introduced obligation as preservation. Keep unchanged requirements unchanged unless a concrete reference dependency requires an edit.
5. After each bounded batch, run the cheapest relevant strict check and compare meaning immediately; fix locally within preserved meaning before continuing. Use coherent owner/behavior slices rather than arbitrary file quotas. Stop affected work for genuine ambiguity, missing scenarios, changed behavior or an incompatible active delta; continue only separable safe work.
6. Combine the full set, verify cross-references and scenario coverage, and build a bulk delta payload. Generate mechanical scaffolding if useful, but do not treat a generator, text diff or mapping checkbox as semantic review.
7. Exercise the actual 1.8.0 archive transaction in a disposable repository containing the actual source set and proposed deltas. Apply only the two proposed Purpose replacements there. Require whole-result equality with the converted target and strict success under both versions. Retain failed/inconclusive results and repeat only invalidated proof.

This is a reusable method description in the change's design, not a permanent migration service. Dagster can apply the method from its own locally preserved plan after repository admission; it is not dependent on completion of OSGK's migration.

### Write ownership and incorporation

Proposed execution outputs, requiring a stable plan and separate execution authority, are `delivery/projected-specs/`, `delivery/delta-payload/`, `delivery/purpose-repairs.md`, `delivery/meaning-map.md` and `evidence.md` under this change. These are supporting delivery outputs, not active planning deltas or accepted specifications. Keep temporary work outside maintained project surfaces. Ordinary scripts may be disposable; do not distribute them.

Only the governing planning owner may incorporate the concrete payload into the schema-reported `specs/**/*.md` artifacts through the existing Plan Review/Change Update route. Execute cannot silently modify the plan, populate schema deltas or edit canonical accepted specs. Before incorporation, compare the payload against every affected accepted owner and complete scenario set, record applicability, and use strict validation. Do not replace the normal archive transaction with a direct requirements patch.

Completion, after independent review, explicit acceptance and its own authority, uses upstream 1.8.0 archive/synchronization. The owner separately waived the ordinary direct-write prohibition solely to allow completion to replace `## Purpose` bodies in `openspec/specs/governed-review/spec.md` and `openspec/specs/openspec-runtime-integration/spec.md`. Verify original body hashes immediately before the write, replacement fidelity and unchanged surrounding requirements; preserve recoverable failure state. The exception does not cover Dagster, requirement text, runtime activation or skipping validation. Record it as waived, not passed.

The concrete Purpose prose is grounded only in each accepted owner's requirements. Produce and review it with the conversion, not as a broader capability claim. Actual accepted-spec validation is distinct from the projected-set and disposable-archive observations and is necessary before a successful completion claim.

### Initial delta-readiness exception

The owner approved deferring concrete migration deltas until the prepared delivery payload enters the existing Change Update and Plan Review route. For this initial planning checkpoint and initial Plan Review only, concrete delta realization/applicability, the resulting incomplete schema status and missing-delta strict-validation failure are **waived, not passed**. No other prerequisite is waived. This does not permit Execute to edit planning deltas directly, create a new schema, use `skip_specs`, or bypass any final integration/review guard.

The ordinary alternative would author the entire conversion as planning deltas now, before any execution. The approved sequence instead allows a task-based preparation plan first, keeping conversion in small build–check–fix increments. The trade-off is that initial Plan Review assesses the method and delivery obligations, not the correctness of as-yet-unwritten deltas. Before canonical integration, incorporate and reconcile every concrete delta through the existing route; retain full independent delivery review and final validation.

## Risks / Trade-offs

- Semantic loss despite a strict pass → preserve every original obligation/scenario with an inspectable destination and independent review of the full result.
- Excessively large execution context → task-sized owner/behavior slices with immediate checks; a cohort task stops when its coherent output is complete, not after all other cohorts finish.
- Source or incoming deltas change while conversion is prepared → requalify exact baseline and repeat only affected conversion, applicability and proof; stop inseparable overlap without rewriting another owner's change.
- Purpose repair is outside upstream's transaction → exact two-body exception, guarded original bytes, recorded replacement payload and actual-result validation; never claim a partial completion successful.
- Archive rehearsal diverges from the target → treat as a failed integration payload and correct it before reliance; do not implement a second archive engine.
- An available candidate disappears → stop candidate-dependent proof or request bounded package preparation; never download during invocation or change the project's accepted pin.

## Migration Plan

No runtime is deployed by this change. Conversion delivery remains reversible through its exact source baseline and Git lineage; preserve post-Item-1 runtime meaning. Before acceptance, ordinary governed restoration can discard a bad draft without changing packages. After acceptance or downstream reliance, corrections use a successor, not history rewriting. Never roll back shared/global packages merely to undo specification text.

The full payload is not the accepted result. Incorporation, independent delivery review, owner acceptance, completion/archive and Item 2 completion remain with their existing workflows, outside the delivery ledger. Item 3 is not started. Do not claim success while only some owners pass, Purpose repair remains outstanding, payload incorporation is missing or actual accepted validation has not run.

## Permissions and operational effects

Planning approval authorizes no execution effects. A later execution approval should explicitly cover owned local temporary copies, bounded local validator/archive processes and local delivery checkpoints. Prefer reuse of the existing exact 1.14.1 package after requalification. If unavailable, propose one scripts-disabled, exact-version package preparation with private cache/store and a clear size/time boundary; stop pending that authority. Prior changes' download or model grants do not carry forward.

Private ETL data, credentials, network package downloads, paid/model calls, publication, service changes, Power BI operations and production pipelines are excluded unless separately qualified. Isolated review uses the owning review's model-selection procedure, not an inferred authoring default.

## Documentation Plan

### Converted specification owners

Audience: maintainers and agents relying on accepted project contracts. Owner/location: each existing `openspec/specs/<capability>/spec.md`, reached only through the authorized integration route. Action: meaning-preserving splitting and reference repair, plus only the two scoped Purpose changes; no new general documentation programme. Consumers: inspect only actual links/header references and active deltas affected by the conversion; preserve or repair local references without changing their behavior. Proof: original-to-result mapping, complete scenario retention, focused link inspection, projected and actual strict validation, integration-target equality. Tasks 1.3 and groups 2–7 prepare each converted contract and Purpose with local mapping/checks; tasks 8.1–8.3 prove the integrated result. Completion owns canonical writes.

### Migration evidence and recovery

Audience: executor, reviewers and owner. Owner/location: this design for the method; `delivery/meaning-map.md`, `delivery/purpose-repairs.md` and `evidence.md` for concrete mapping, repairs and observations. Action: retain exact source/result identities, commands, failed/uncertain results, scope and recovery instructions; do not copy raw operational logs, credentials or old evidence. Proof: a fresh agent can locate every target and source obligation and reproduce the relevant checks without chat. Tasks 1.1–1.2 capture baseline/identity; each conversion task retains its local map; tasks 8.1–8.4 provide the integrated proof and recovery record.

### Existing guides, generated workflows and test guidance

`NONE`: accepted project behavior, runtime selection, installation, generated workflows, reusable kit instructions and test groups do not change. This change-local method needs no new permanent guide or navigation entry. Consult existing testing guidance before proposing any test changes; none are currently planned. If conversion reveals a real consumer-contract, procedure or test change, return that scope through the existing planning/review route rather than silently expanding migration.

## First-plan readiness and mutation scope packet

Run: owner-approved resumed first-plan authoring; immutable base `e4dedceb1886cf7f2583cdd038ffbfd7ddf9f2d7`; canonical branch `change/prepare-osgk-specs-for-openspec-upgrade`; registered worktree and actual Paseo session verified. No prior independently reviewed plan checkpoint exists. Checkpoint prefix/message: `initiate: plan bulk OSGK specification migration`.

Required schema paths are `proposal.md`, `design.md`, `tasks.md` and `specs/**/*.md`. Inspect the actual artifacts and the CLI-tracked ledger. The concrete spec artifacts, their applicability reconciliation, resulting `isPlanningComplete: false` and missing-delta-only strict failure are owner-waived for this initial checkpoint and Plan Review. All other task, documentation, evidence, coherence, placement, scope and checkpoint obligations remain required. Never report the schema or strict validation as passing. This packet's readiness is **admitted under exact owner waiver**, not ordinary complete-plan readiness.

Behavior reconciliation: all 23 accepted owners in [baseline](baseline.md#accepted-owner-inventory) remain unchanged-compatible by design: no new or removed behavior, conditions, exceptions, responsibilities or scenarios are authorized. This is a planned preservation claim, not completed semantic proof. There are no current deltas to reconcile; concrete owner/scenario applicability is deferred only as approved. Task batch evidence, complete integration proof and final actual-result validation must establish preservation before acceptance/completion.

Mutation-owned paths: `.openspec.yaml`, proposal, design, tasks and baseline under this change; only Item 2's eligible status and canonical execution pointer in `roadmaps/openspec-and-governed-workflows/roadmap.md`. No accepted-spec, runtime, generated workflow, implementation, Dagster or unrelated roadmap mutation is included. `.pi/git/` remains unrelated untracked state and must not be staged or removed. Publication policy is the existing balanced policy; this speculative planning checkpoint remains local.

Automatic handoff: after the exact-path working commit, enter Plan Review Preflight with the actual commit/tree, changed paths, waiver source and limits, CLI status/task ledger and validation reports. Review owns scope, rigor, reviewer configuration and stability. No execution or model choice is inferred. If review selects isolation, obtain an exact supported model/reasoning choice when none has been supplied.

Writing reconciliation: proposal, design, baseline and tasks are the material targets for owner, executor and reviewers. The outcome and exception wording were shortened around concrete effects and limits; each task states its independently verifiable result rather than a generic activity. Baseline identifiers and evidence limitations are retained for recovery and truthfulness. Necessary commands, paths, heading ranges and evidence labels remain exact. The prior timing ambiguity is resolved by the owner’s bounded approval, not by changing accepted rules or fabricating schema completeness.
