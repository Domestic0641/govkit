## Context

See [proposal](proposal.md) for the outcome and authority, [baseline](baseline.md) for current observations, and [roadmap Item 2](../../../../roadmaps/openspec-and-governed-workflows/roadmap.md#2-meaning-preserving-osgk-specification-migration) for sequencing. This is upgrade preparation, not adoption. Accepted OSGK meaning at `e4dedceb1886cf7f2583cdd038ffbfd7ddf9f2d7`, including the completed runtime-selection work, is the historical starting source. The current payload is refreshed to accepted source `f8cb1762983ce90747d71782f972a0201fffd486`, incorporated by the approved merge `ae58074b`.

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
3. Split by behavior, not by clause. A unit is one behavioral promise: one actor, one trigger or situation, and its observable result, together with its conditions, exceptions, refusals, stops, recovery and limits. Apply these rules:
   - Never separate a permission, exception or override from its limits.
   - Keep closed lists (“only”, “exactly”, complete enumerations) whole. A conjunctive must-list may be divided only when each part repeats its binding lead.
   - Keep text without SHALL/MUST with the obligation it qualifies, or with an adjacent related obligation; do not add SHALL. Where no host fits within 500 characters, the minimal keyword normalization is an owner decision.
   - Every requirement names its own subject. Replace a pronoun that points to another requirement only with the exact actor named in the source. A demonstrative, self-scope reference or relative position (“this requirement”, “this rule”, “those facts”, “that result”, “below”) whose referent now sits in another requirement is replaced with the exact source referent or the quoted requirement header and recorded as `antecedent-repair`. Verbatim pre-existing references to the originating historical change stay unchanged.
   - The MODIFIED block keeps the original header, the leading or umbrella behavior and every original scenario verbatim.
   - Each ADDED requirement gets a verbatim copy of an original scenario that exercises it or, if none does, a minimal derived scenario that adds no condition, outcome or route.
   - ADDED requirements follow source order and are named after the responsibility they carry.
   - Do not use validator measurement gaps (`**Label**:` lines or inner headers) to shorten descriptions.
   - Record every destination's source sentences and edit class (`verbatim`, `antecedent-repair`, `compression`, `keyword-normalization`, `wrap-join`) and its scenario basis in `planning-support/behavior-map.json`.
Witness copies repeat an original scenario name and body across requirements by design. The accepted Plan Review repeated-name rule governs repetition inside one requirement and runtime-required pre-archive multiplicity, per its originating change `repair-governed-git-continuation-and-recovery`; the payload has no repeat inside any requirement.

4. Record each source obligation's destination, including actor, condition, exception, authority limit, scenario and reference consequences. Explain every introduced obligation as preservation. Keep unchanged requirements unchanged unless a concrete reference dependency requires an edit.
5. After each bounded batch, run the cheapest relevant strict check and compare meaning immediately; fix locally within preserved meaning before continuing. Use coherent owner/behavior slices rather than arbitrary file quotas. Stop affected work for genuine ambiguity, missing scenarios, changed behavior or an incompatible active delta; continue only separable safe work.
6. Combine the full set, verify cross-references and scenario coverage, and build a bulk delta payload. Generate mechanical scaffolding if useful, but do not treat a generator, text diff or mapping checkbox as semantic review.
7. Exercise the actual 1.8.0 archive transaction in a disposable repository containing the actual source set and proposed deltas. Apply only the two proposed Purpose replacements there. Require whole-result equality with the converted target and strict success under both versions. Retain failed/inconclusive results and repeat only invalidated proof.

This is a reusable method description in the change's design, not a permanent migration service. Dagster can apply the method from its own locally preserved plan after repository admission; it is not dependent on completion of OSGK's migration.

### Write ownership and native integration

Change Initiate owns the incomplete first plan's converted native `specs/**/*.md` files and change-local planning support. These deltas are the sole canonical payload; there is no separate authoritative `delivery/delta-payload/`. Significant drafts, clause maps, exact Purpose patches and observations remain under `planning-support/`; temporary projected trees remain copied proof material, not accepted requirements. No permanent migration utility is introduced.

Before broad scaling, inspect one faithful compound authority rule and one Purpose draft, and perform an actual more-than-ten-operation Show/strict/archive known-answer check with selected 1.8.0. An unchanged identity projection does not prove synchronization. Account for upstream whitespace normalization in the target frozen before archive; preserve failed comparisons. Keep the later complete-payload archive rehearsal: the small probe cannot prove the full migration.

Complete all 23 owners and source scenarios, source-to-result and result-to-source maps, parsed applicability, fresh schema Status, strict deltas, focused references, whole-projection strict results and whole-copy archive/Purpose equality before ordinary stable Plan Review. Schema completion alone does not establish whole-outcome readiness. Rewrite oversized tasks into bounded verification units after the exact realization exists. Execute must not author missing planning artifacts; later material defects use the ordinary review/update route.

### Completion and exact Purpose exception

The existing owner exception permits only completion-time replacement of Purpose bodies in `openspec/specs/governed-review/spec.md` and `openspec/specs/openspec-runtime-integration/spec.md`, after independent review, explicit acceptance and separate completion authority. It remains **waived, not passed**; do not request it again.

Before actual archive, prequalify both original body bytes/hashes, reviewed replacement bodies, projected target, successful complete-copy archive-then-Purpose rehearsal, paths, downstream authority and recovery ownership. Archive once using upstream 1.8.0. Qualify its actual result and warnings, verify each file’s `postArchivePrePurposeSha256` from `planning-support/purpose-body-patches.json`, then apply the exact two body-only repairs before dependent link/roadmap/successful checkpoint/integration effects. Verify surrounding requirement/scenario bytes, combined actual-target equality, strict whole-set 1.14.1 and retained operational 1.8.0.

If archive succeeds but either repair or final validation fails, preserve and report actual partial archived/accepted state, stop dependent effects and obtain exact existing-procedure recovery authority. Do not archive twice, destructively restore the active change, blindly retry or claim successful completion. Necessary failure/recovery recording remains permitted by its owner. Copy success is never actual accepted-result evidence.

### Historical initial delta-readiness exception

The initial checkpoint and initial Plan Review's false Status and missing-delta-only strict failure remain historically **waived, not passed**. The correction does not extend that exception to later admission. External Stage 2 found that Execute and Change Update both require complete plans. The owner approved returning this incomplete first plan to Change Initiate and moving native realization into planning; ordinary stable review and separate execution authority follow full readiness.

## Risks / Trade-offs

- Witness copies duplicate original scenario bodies across requirements → a later change that modifies an original scenario must locate and reconcile its copies by searching the owner for the scenario name.

- Semantic loss despite a strict pass → preserve every original obligation/scenario with an inspectable destination and independent review of the full result.
- Excessively large execution context → task-sized owner/behavior slices with immediate checks; a cohort task stops when its coherent output is complete, not after all other cohorts finish.
- Source or incoming deltas change while conversion is prepared → requalify exact baseline and repeat only affected conversion, applicability and proof; stop inseparable overlap without rewriting another owner's change.
- Purpose repair is outside upstream's transaction → exact two-body exception, guarded original bytes, recorded replacement payload and actual-result validation; never claim a partial completion successful.
- Archive rehearsal diverges from the target → treat as a failed integration payload and correct it before reliance; do not implement a second archive engine.
- An available candidate disappears → stop candidate-dependent proof or request bounded package preparation; never download during invocation or change the project's accepted pin.

## Migration Plan

No runtime is deployed by this change. Conversion delivery remains reversible through its exact source baseline and Git lineage; preserve post-Item-1 runtime meaning. Before acceptance, ordinary governed restoration can discard a bad draft without changing packages. After acceptance or downstream reliance, corrections use a successor, not history rewriting. Never roll back shared/global packages merely to undo specification text.

The full payload is not the accepted result. Incorporation, independent delivery review, owner acceptance, completion/archive and Item 2 completion remain with their existing workflows, outside the delivery ledger. Item 3 is not started. Do not claim success while only some owners pass, Purpose repair remains outstanding, native realization is incomplete or actual accepted validation has not run.

## Permissions and operational effects

The owner’s correction approval covers bounded owned local temporary copies and existing exact-runtime validator/archive processes during first-plan realization, plus the complete corrected planning checkpoint. It does not authorize Execute, real archive or accepted-spec mutation. Prefer reuse of the existing exact 1.14.1 package after requalification. If unavailable, propose one scripts-disabled, exact-version package preparation with private cache/store and a clear size/time boundary; stop pending that authority. Prior changes' download or model grants do not carry forward.

Private ETL data, credentials, network package downloads, paid/model calls, publication, service changes, Power BI operations and production pipelines are excluded unless separately qualified. Isolated review uses the owning review's model-selection procedure, not an inferred authoring default.

## Documentation Plan

### Converted specification owners

Audience: maintainers and agents relying on accepted project contracts. Owner/location: each existing `openspec/specs/<capability>/spec.md`, reached only through the authorized integration route. Action: meaning-preserving splitting and reference repair, plus only the two scoped Purpose changes; no new general documentation programme. Consumers: inspect only actual links/header references and active deltas affected by the conversion; preserve or repair local references without changing their behavior. Proof: original-to-result mapping, complete scenario retention, focused link inspection, projected and actual strict validation, integration-target equality. Initiate owns the native drafts and `planning-support/purpose-body-patches.json`. After review, groups 2–6 verify each frozen owner; tasks 7.1–7.2 verify both exact Purpose inputs; tasks 8.1–8.3 verify whole-result applicability and copied integration. Completion alone owns canonical writes.

### Migration evidence and recovery

Audience: executor, reviewers and owner. Owner/location: this design for the method; `planning-support/behavior-map.json`, reviewed Purpose-body support and `evidence.md` for concrete mapping, repairs and observations. Action: retain exact source/result identities, commands, failed/uncertain results, scope and recovery instructions; do not copy raw operational logs, credentials or old evidence. Proof: a fresh agent can locate every target and source obligation and reproduce the relevant checks without chat. Tasks 1.1–1.4 qualify baseline, runtime, overlap and reusable early proof; groups 2–7 record bounded owner checks; tasks 8.1–8.4 provide whole-result and recovery evidence. Exact Purpose drafts are in `planning-support/purpose-body-patches.json`; planning observations remain in `planning-support/realization-progress.md` and the local rehearsal record.

### Existing guides, generated workflows and test guidance

`NONE`: accepted project behavior, runtime selection, installation, generated workflows, reusable kit instructions and test groups do not change. This change-local method needs no new permanent guide or navigation entry. Consult existing testing guidance before proposing any test changes; none are currently planned. If conversion reveals a real consumer-contract, procedure or test change, return that scope through the existing planning/review route rather than silently expanding migration.

## Current realization and readiness

The current accepted source is `f8cb1762983ce90747d71782f972a0201fffd486`, incorporated by owner-approved merge `ae58074b`. The historical base `e4dedceb`, reviewed predecessors `a9a5a6cd`, `8e05132a`, `7ad3d59f` and `f931595a`, Stage 2 successor `72551deb`, and the merge remain preserved. This Change Update starts at `ae58074b`; it changes only this existing plan and its local support.

The corrected payload has 330 MODIFIED and 1,260 ADDED requirements across all 23 owners. Its projected accepted set has 1,645 requirements. The accepted governance-confirmation change has landed; [source drift](planning-support/source-drift.json) records its complete 7-owner operation inventory and incorporation. All 19 keyword normalizations retain owner approval. The method, runtime decision, exclusions, Purpose exception and historical delta deferral remain unchanged; the two exceptions remain **waived, not passed**.

[The behavior map](planning-support/behavior-map.json) records exact source/delta identities, edited destinations, predecessor entry indices, and reference/witness audit limits. [The rehearsal](planning-support/behavior-rehearsal.json) records archive-once equality with the target frozen before archive, original-scenario retention, all 55 unchanged requirements, and strict success for all 23 copied owners under both runtimes. This is copied proof, not actual accepted-result or semantic proof. Completion’s two pre-Purpose hashes are realized in the patch record.

The shared complete-plan readiness result is recorded in [realization progress](planning-support/realization-progress.md#complete-plan-readiness). The corrected plan awaits Plan Review. Stable review, separate execution authority, independent delivery review, owner acceptance and completion authority remain required before their respective effects.

## Bounded post-delivery correction

Change Review findings CR-S1-01–02, approved by the owner, repair one split subject and replace one unrelated copied witness with two source-derived scenarios in `agent-action-runtime`. The existing method and outcome remain unchanged. Exact corrections and nearby-check boundaries are in [findings](findings.md); current descriptions, source basis and hashes are in the behavior map. The fresh rehearsal replaces invalidated whole-payload proof. Plan Review must assess the correction before the six reopened verification tasks resume and return to Change Review. All original scenarios, runtime constraints, migration-first order and Completion boundaries remain preserved.
