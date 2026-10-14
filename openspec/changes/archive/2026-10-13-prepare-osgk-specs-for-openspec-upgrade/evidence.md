# Execution evidence

## Result: blocked on incoming-change sequencing

The owner requested execution of this change. The stable plan is reviewed at `3a7677fc0b4ad6c933121fa35419e2b6545f18a8`; entry checkpoint `f83e5b8fc26e410521401aaa647802fbe7b11d23` adds only its terminal Plan Review record. Execute has verified the frozen inputs, but task 1.3 cannot pass until the owner settles the overlapping `offer-paseo-session-handoffs` change. No accepted specification, delta, planning support, runtime configuration or generated integration was changed.

## Automated Evidence 1 — qualified inputs

Task 1.1 is complete. Current branch is `change/prepare-osgk-specs-for-openspec-upgrade`, in its unique registered non-primary worktree at `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prepare-osgk-specs-for-openspec-upgrade`. Generic placement and `paseo-workspace.mjs --verify-session` pass; startup/session cwd match. All 23 source SHA-256 and delta SHA-256 values equal [the reviewed behavior map](planning-support/behavior-map.json). The accepted source remains `f8cb1762983ce90747d71782f972a0201fffd486`. The only difference from the reviewed plan checkpoint is `plan-review.md`. Unrelated `.pi/git/.gitignore` remains excluded.

Task 1.2 is complete. Fresh `node .openspec-kit/bin/openspec-preflight.mjs --change prepare-osgk-specs-for-openspec-upgrade` reports ready, exact selected `@fission-ai/openspec@1.8.0`, healthy Doctor and placed-here. Node is `v22.23.3`. The existing candidate CLI reports `1.14.1`; its package requires Node >=20.19.0 and manifest SHA-256 is `c0f84c16edaec5ce6c124f907366ff90c76b35b0ceb443d26d4c04e63288c63d`. Its exact path is preserved in [the rehearsal runtime record](planning-support/behavior-rehearsal.json). Selected package manifest SHA-256 is `3c8dbdcde52bc84e1dc7048919f76e8893be1ee71780e49a9c2db93462befed1`; the fresh preflight resolves its shared generation and CLI. No download, preparation, installation, fallback or pin change occurred.

## Task 1.3 — unresolved overlap

Read-only worktree and active-delta inspection identified `offer-paseo-session-handoffs` at `3281ea3d1895f77cd279798bd279fbf8433812ef`, in its independently owned workspace. Its delta changes seven original requirements migrated here:

- `governed-work`: “Paseo provisioning creates one exact workspace with a qualified base”.
- `governed-work`: “Governed mutation uses generic Git placement”.
- `plan-review`: “Plan Review preserves the governed lineage and relied-upon baseline”.
- `governed-review`: “Isolated Stage 1 retains one bounded owner-selected profile without web”.
- `change-review`: “Change Review keeps review and acceptance on the governed branch”.
- `change-execution`: “Change Execute uses the already-open canonical worktree”.
- `change-initiation`: “New-change initiation qualifies runtime then provisions the canonical branch”.

This is substantive overlap, not just shared filenames. For example, its Change Execute delta adds an owner-approved session-launch exception to the original no-provider-launch contract that this migration preserves and splits. Applying either payload after the other without source reconciliation could replace the other's meaning or miss its added behavior. Neither change is absorbed or edited here.

`collect-agent-session-telemetry` at `a106d63997a03980ff520da37a1c3657df124e4e` has active deltas for `agent-session-telemetry` and `self-hosted-telemetry-operations`, outside these 23 owners. Current frozen-source checks remain applicable, but do not prove future composition or clearance for the overlapping handoff change. No sequencing approval for this newly observed overlap was found in the controlling plan.

Recommend completing this already-stable migration first, with the handoff change subsequently reconciling its deltas against the migrated accepted owners. Alternatively, if the handoff change lands first, this migration needs affected planning corrections and Plan Review before verify-only Execute can resume. This execution request does not authorize either change's acceptance, integration or source refresh.

## Additional observations — not completed delivery

Existing exact CLIs ran `validate prepare-osgk-specs-for-openspec-upgrade --strict --json`: both 1.8.0 and 1.14.1 pass, with no issues. Selected 1.8.0 `show --json --deltas-only` parses 1,590 operations. Direct comparison finds all 1,590 mapped descriptions unchanged (normalizing whitespace only), and all 330 MODIFIED requirements retain their complete original scenario bodies byte-for-byte. All 23 preserved rehearsal outputs match their recorded SHA-256 values. Both exact CLIs ran `validate --specs --strict --json` in the existing rehearsal copy: 23/23 pass, without issues.

The first comparison mistakenly compared wrapped descriptions with single-line map text and reported false mismatches. Correcting the whitespace comparison against the same inputs yields zero mismatches; this was a diagnostic error, not a payload correction. Scenario comparisons did not normalize internal body bytes.

These checks support the frozen current-copy claims only. They reuse the existing archive result; no archive was rerun. Structural matching is not new semantic review, and these observations do not close task 1.3, all owner verification tasks, Automated Evidence 2–3, independent Change Review, Automated Evidence 4 or Human Acceptance 1. Earlier failed and superseded rehearsals remain historical, as recorded in planning support.

## Checkpoint and resume boundary

Source mutation owner: Change Execute. Entry route: owner execution request. Run base: `f83e5b8f`; relied-upon reviewed plan `3a7677fc` and every earlier checkpoint remain immutable. Select one local `execute:` successor containing only `evidence.md` and the completion marks for tasks 1.1–1.2 in `tasks.md`, message `execute: record migration input checks and sequencing blocker`. No amend or publication. Delivery remains incomplete and is not handed to Change Review.

Resume after the owner settles the integration order, then recheck only changed source/overlap premises. Continue remaining authorized tasks if the migration is sequenced first; route actual source or plan changes through the owning review/update workflow. Purpose replacements, actual archive, acceptance, roadmap changes and runtime activation remain outside Execute.

## Writing reconciliation

The execution result, overlap explanation and owner recommendation were rewritten in this context for the owner and receiving executor. The result now leads with the decision and keeps evidence, limits and resume conditions separate. Exact requirement names, hashes, commands, task labels and authority boundaries were retained for reconstructibility; no unresolved protected wording was guessed. No reusable guide or navigation change is needed for this change-local evidence record.

## Resumed Execute — complete verify-only delivery

### Authority and sequencing

The owner answered “yes proceed with this migration” to the recommendation that this migration land before `offer-paseo-session-handoffs`. The overlap stop above is historical and now resolved by that exact sequencing decision, not by combining payloads. Resume base is `547ef756ab28be11c8fce0eaca2dcfdd49073c2c`. Fresh exact-version preflight and actual Paseo session verification pass at this base. Both overlapping-workspace tips remain as recorded above. The handoff change must reconcile with the migrated accepted owners before its own integration; this record does not authorize effects in that workspace.

### Automated Evidence 1 — supported within checked conditions

All 23 accepted-source and native-delta SHA-256 values still match the reviewed map. The runtime identities and Node remain unchanged. Task 1.3 passes under the owner-approved migration-first order; no concurrent source mutation or evidence-path write was observed. Task 1.4 qualifies reuse rather than rerunning unchanged early proof. Current accepted source, map, native payload, Purpose patches and rehearsal are unchanged from the stable reviewed realization.

### Automated Evidence 2 — reused with explicit limits

The early known-answer archive receipt at `/tmp/osgk-spec-migration-known-target-p1wx7zli/report-archive.json` records actual synchronization of 11 MODIFIED operations and `specsUpdated: true`. Both output files still match `expected-target-sha256.json`. This is actual copied synchronization, not an identity/no-update probe. The earlier insufficient probe and blank-line prediction failures remain failures. Representative waiver/Purpose semantic conclusions are reused from the stable Plan Review and its applicable predecessor evidence; they are not newly inferred from hash equality. The current revised runtime Purpose is separately checked against the accepted contract and final rehearsal. The early probe is native-feasibility evidence only and does not establish whole-set preservation or accepted completion.

### Owner-scoped verification — tasks 2–6

Each owner below passed source/delta identity, mapped description, MODIFIED complete-scenario retention, ADDED header collision, untouched-requirement retention and copied-target identity checks. Descriptions were compared with whitespace normalization; original scenario bodies and unchanged requirement blocks were compared without internal normalization. The reviewed reference/witness/edit judgments in the behavior map and stable Plan Review remain applicable because their sources and destinations are unchanged. Execute does not replace those judgments with a lexical or hash claim.

- `agent-action-runtime`: 148 mapped operations; verified.
- `change-completion`: 52 mapped operations; verified.
- `change-execution`: 62 mapped operations; verified.
- `change-initiation`: 126 mapped operations; verified.
- `change-review`: 92 mapped operations; verified.
- `change-update`: 47 mapped operations; verified.
- `distribution-boundary`: 9 mapped operations; verified.
- `documentation-management`: 54 mapped operations; verified.
- `evidence-driven-exploration`: 23 mapped operations; verified.
- `experiment-readiness`: 17 mapped operations; verified.
- `governance-action-qualification`: 48 mapped operations; verified.
- `governed-review`: 132 mapped operations; verified.
- `governed-work`: 386 mapped operations; verified.
- `improvement-reporting`: 74 mapped operations; verified.
- `openspec-runtime-integration`: 76 mapped operations; verified.
- `plan-review`: 99 mapped operations; verified.
- `private-release-acquisition`: 2 mapped operations; verified.
- `project-runtime-selection`: 2 mapped operations; verified.
- `release-readiness`: 11 mapped operations; verified.
- `roadmap-development`: 80 mapped operations; verified.
- `same-context-rewrite`: 7 mapped operations; verified.
- `toolkit-installation`: 24 mapped operations; verified.
- `toolkit-upgrade`: 19 mapped operations; verified.

### Exact Purpose inputs — tasks 7.1–7.2

Both original source SHA-256 values and exact Purpose regions match `planning-support/purpose-body-patches.json`. Both copied replacement regions match their approved text; both post-archive/pre-Purpose hashes match the final rehearsal. The runtime Purpose explicitly retains operational 1.8.0 and the older global route. These bodies describe the accepted owners and add no activation or capability promise. No accepted Purpose was written. Completion alone owns guarded body-only application after acceptance and separate authority.

### Automated Evidence 3 — supported for the frozen copied result

All 1,590 mapped destinations (330 MODIFIED and 1,260 ADDED), all original MODIFIED scenarios, all 55 unchanged requirements, and all 23 projected file hashes reconcile with current sources and `planning-support/behavior-rehearsal.json`. All source headers survive in the copied projection; ADDED destinations do not collide with accepted headers. Original scenario bodies remain byte-identical. Recorded non-verbatim edits, witness relevance and affected references retain the reviewed inspection result; no changed premise requires a new semantic rewrite.

Actual commands on resume:

1. Both exact existing CLIs: `validate prepare-osgk-specs-for-openspec-upgrade --strict --json` — 1/1 pass, no issues for each runtime.
2. Both exact existing CLIs in `/tmp/osgk-c1-c7-rehearsal-0iao6scj`: `validate --specs --strict --json` — 23/23 pass, no issues for each runtime.
3. Selected 1.8.0 `show prepare-osgk-specs-for-openspec-upgrade --json --deltas-only` — 1,590 parsed operations, consistent with the map.
4. Direct complete source/destination/scenario/guard comparisons — no mismatch. Existing known-answer output comparison — both expected hashes match.

The complete archive-plus-Purpose rehearsal is reused, not replayed: exact source/delta/patch inputs and all resulting hashes remain identical. Its pre-frozen native equality, combined Purpose equality and strict results remain applicable. The original archive ran once per owned copy; this execution invokes no archive. Preserve its reporting-reader interruption and superseded-payload attempts as recorded, not as passed predictions. Frozen-target equality proves copied transaction fidelity; semantic fidelity remains the applicable reviewed judgment, not a mathematical consequence of equality.

### Delivery scope packet and recovery

Delivery changes only this `evidence.md` and task completion marks in `tasks.md`. No native delta, accepted spec, plan meaning, map, Purpose patch, runtime pin, compatibility configuration, generated workflow, roadmap or other change was edited. All 33 CLI-tracked delivery tasks have implementation/proof, including the reusable reviewed proof qualified above. Automated Evidence 1–3 are supported within the stated frozen-input/copied-result limits. Automated Evidence 4, independent Change Review, Human Acceptance 1 and actual Completion remain pending.

Completion inputs are the reviewed 23 native delta files, the exact Purpose patch record, the source identities and the projected hashes in the final rehearsal. Follow the design's archive-once → guarded Purpose writes → actual combined verification boundary. Partial archive/Purpose/validation failure preserves actual state and stops dependent effects; no second archive or destructive restoration. Actual source drift or premature integration of the handoff change invalidates affected applicability and requires the existing planning/review route before verification can resume.

Entry route: owner-approved resumed Execute. Source mutation owner: Change Execute. Prior checkpoint `547ef756` is relied upon and preserved. Choose one local `execute:` successor, exact paths `evidence.md` and `tasks.md`, message `execute: verify reviewed bulk specification migration`. No amendment or publication. Automatically hand this frozen complete delivery to Change Review Preflight; the review owner classifies scope and selects Stage 1. This packet grants no acceptance or archive effect.

### Writing reconciliation for resumed delivery

The resumed outcome, evidence reuse, owner results and recovery handoff were rewritten for the owner and next reviewer. The final text leads with the resolved order, separates observed checks from reused semantic judgment and future accepted-result proof, and links canonical realization rather than duplicating it. Exact identities, commands, requirement counts, evidence labels and stops remain for reconstruction. Task descriptions are retained verbatim; only completion marks change. No unresolved meaning or durable guide change remains.

## Change Review — not acceptance-ready

Automatic review baseline is delivered `f64781c8`. First delivery selects isolated Stage 1, coverage new, Deep rigor: large source splitting and copied transaction evidence create semantic/witness risks; configuration and operational runtime remain unchanged. Owner supplied Sol 6.1 medium; active model catalog resolves `gpt-6.1-sol`. One sanctioned isolated tool returned two material findings. Actual model/reasoning is not independently exposed and remains unavailable. Full substantive findings, inspected-source scope, limitations, accepted/narrow remediation and preserved proof are in [findings](findings.md).

Stage 2 independently compared the named native descriptions/scenarios with accepted `agent-action-runtime`. Both findings are accepted blocking plan corrections. Fresh exact 1.8.0 preflight, canonical Git checkpoint/scope, actual Paseo session check and previously observed CLI-reported 33/33 progress qualify receipt. Only evidence/task marks comprise delivery; accepted/delta identities are unchanged. Structural proof remains applicable within its limits, but exhaustive reference/witness readiness is reopened by concrete counterexamples. No acceptance request is eligible yet; AE4 and Human Acceptance 1 remain pending.

Checkpoint choice: automatic review within Execute run; source owner Change Execute. Substantively reviewed `f64781c8` is immutable. Choose one local terminal record successor containing only `findings.md` and `evidence.md`, message `execute: record isolated migration review findings`. No amend/push. This preserves the review result pending exact protected-plan correction approval.

Same-context rewrite covered the two dispositions, scope/evidence consequence and owner correction briefing. The explanation leads with the concrete defects and smallest faithful repair, separates reviewed structural proof from invalidated semantic claims, and retains labels, exact owner/header/identifier references, limitations, sequencing and authority boundaries. Exact technical terms remain where needed to reconstruct the correction. No ambiguous referent is guessed or plan mutation performed.

## Approved CR-S1-01–02 Change Update return

Owner replied “approve.” to the exact bounded correction briefing and Update → Plan Review → Execute → originating Change Review sequence. Run base `9fefbe244f07b7e5ec432a6afa5e54ddfa08c249` remains immutable. No incoming review dirt existed; only unrelated `.pi/git/` remains excluded. Exact selected-runtime and actual-session placement checks pass.

Implemented CR-S1-01 by replacing the moved “It” subject with `authorizedEntry` and recording the exact source-derived antecedent repair. Implemented CR-S1-02 by replacing an unrelated copied witness with two minimal derived scenarios covering privacy/architecture and healthy zero-retrieval promises. Every original MODIFIED scenario remains byte-identical. The other added destination using the questioned witness covers its unknown/partial no-replay restriction and remains unchanged. Normative-pronoun screening and local subject checks establish no additional defect; the screening is not a universal semantic proof.

Changed planning surfaces: `specs/agent-action-runtime/spec.md`; `planning-support/behavior-map.json`, `behavior-rehearsal.json`, `realization-progress.md`; `design.md`; six dependent marks in `tasks.md`. `purpose-body-patches.json` was checked but its guard hashes are unchanged. Proposal/outcome/evidence labels and all 23 owners, 330 MODIFIED/1,260 ADDED counts remain unchanged. Map scenario counts reconcile to 1,887 copied witnesses and 104 derived scenarios. No accepted spec, runtime, generated integration, other change or roadmap write occurred. Source approvals, migration-first order and both historical exact waivers remain preserved.

Whole-payload rehearsal was invalidated by the native edit and repeated once in a fresh owned copy `/tmp/osgk-c1-c7-rehearsal-6v_54x_g`: 1.8.0 archive synchronized 330 MODIFIED and 1,260 ADDED operations, matched targets frozen before invocation, and both exact Purpose bodies matched the combined target. Both exact runtimes validate 23/23 copied owners without issues; all 55 untouched requirements and complete original scenario sets survive. Candidate and selected native change strict validation pass. Old rehearsal/reporting failure facts remain historical, not silently relabeled. Rehearsal parsed inventory, run base, payload hashes and provenance were refreshed; permanent proof apparatus was not added.

Six dependent delivery tasks 1.1, 3.1, 8.1–8.4 reopen until Execute requalifies the reviewed correction. Other owner/runtime/early-feasibility proof remains applicable. AE4/Human Acceptance remain pending. Plan Review receives this bounded change first; no Update-owned stability verdict. Selected action: one `update:` successor of relied-on `9fefbe24`, exact changed paths above plus this evidence packet, message `update: repair migration subject and scenario witnesses`. All predecessors remain reachable; no amend or push.

Same-context rewrite compared the subject repair with its source and retained the precise identifier. Scenario text was simplified to two direct WHEN/THEN outcomes without adding source conditions or permissions. Correction/result/readiness prose leads with exact realized work and proof limits. Scenario names, identifiers, map classes, authority and recovery boundaries remain precise. No unresolved protected wording remains. The independent reviewer still owns fidelity assessment.

## Corrected Execute delivery — complete

Resume base `ae35d15d`, stable corrected plan `8fdd6236`. Owner-approved sequence supplies exact execution authority. Fresh preflight and actual-session placement pass. All 23 source/delta/result hashes, all 1,590 mapped descriptions and all 330 original MODIFIED scenario sets were rechecked without mismatch. Source scenarios retain internal bytes; description comparison normalizes whitespace only. Both exact runtimes again validate the native change without issues and the fresh rehearsal projection 23/23 without issues. The one changed owner matches its reviewed repaired subject and derived witnesses. The two unchanged Purpose guards remain applicable. Early proof, all other owner checks, source/runtime and migration-first order remain unchanged.

Tasks 1.1, 3.1 and 8.1–8.4 are complete after renewed inputs, owner, inventory, whole validation, rehearsal identity and evidence checks. All 33 delivery tasks are again complete. AE1–3 support the corrected frozen copied result within the previously recorded structural/semantic limits. AE4 and Human Acceptance 1 remain pending. No accepted tree, runtime, generated integration, other change or roadmap was changed.

Frozen delivery scope: only `tasks.md` completion marks and this evidence addition; plan correction lives at immutable `8fdd6236` with stable review at `ae35d15d`. Invalidated whole-payload identity proof is replaced by the fresh archive-once rehearsal; original source-scenario retention and unaffected semantic conclusions are preserved. Return automatically to originating Change Review for bounded verification of CR-S1-01–02 and dependent proof, not a fresh whole-delivery isolated dispatch.

Checkpoint action: one local `execute:` successor of relied-on `ae35d15d`, message `execute: reverify corrected migration delivery`; no amend or push. Same-context rewrite simplified the factual result and handoff while retaining exact task/evidence labels, limits and pending gates. Recovery stays the reviewed archive-once and guarded Purpose sequence; no actual completion authority is inferred.

## Originating Change Review — stable, Human Acceptance pending

Review target `5ed8ee99036ed9b7b6caf9a4090567cba6b7e583` is immutable. Automatic bounded return from authorized Execute; Focused challenge, context-integrated Stage 1. Exact-runtime preflight is ready; actual-session verification passes at the canonical change checkpoint; CLI reports 33/33 complete. Only unrelated `.pi/git/` remains excluded. Changed and preserved claims, two repair destinations, nearby checks, source meaning, renewed shared projection proof and Completion boundaries were independently reconciled as documented in findings. No second isolated dispatch or model choice was needed for this bounded return.

Verdict: stable corrected verify-only delivery, eligible for Human Acceptance 1. Automated Evidence 1–3 are supported within frozen-input and copied-result conditions: exact source/runtime/overlap, reusable representative/native feasibility, complete mapped scenario/reference preservation and known-target whole archive-plus-Purpose equality. Validators and matching hashes do not alone prove meaning; semantic conclusions rely on applicable independent predecessor review plus bounded direct inspection. Automated Evidence 4 is not passed: actual accepted specs are untouched and require separately authorized Completion. The delivery achieves the planned preparation outcome, not runtime adoption or canonical incorporation.

Human Acceptance 1 requests the owner's explicit satisfaction decision that the complete meaning-preserving conversion and exact two-Purpose repair inputs are ready for incorporation through the reviewed route. Evidence: corrected native realization/map, both-runtime zero-issue copied results, source/scenario preservation, resolved review findings and exact guarded partial-failure recovery. The owner may accept, reject, or identify a concrete concern for review; acceptance is not automatic and does not itself authorize actual archive or publication. Migration-first sequencing remains settled. AE4 will validate the actual result only after acceptance and separate completion authority.

Checkpoint: automatic bounded Change Review inside Execute run, source prefix `execute:`. Substantively reviewed `5ed8ee99` cannot be amended. Select one terminal record successor containing only `findings.md` and `evidence.md`, message `execute: record stable corrected migration review`; preserve all predecessors, no push. Same-context rewrite simplified the final result and acceptance question to the prepared outcome, evidence, limitations and next decision. Required labels, identities, conditions, recovery and excluded authority remain intact; no unresolved protected meaning was guessed.

## Human Acceptance 1 — approved

The owner replied “approve.” to the explicit Human Acceptance 1 question following stable corrected Change Review at `000c318b88090732b5d41a036467dc6ac40f9aad` (reviewed delivery `5ed8ee99036ed9b7b6caf9a4090567cba6b7e583`). This records acceptance of the prepared complete meaning-preserving migration and exact two-Purpose repair inputs, with the documented evidence and limitations. It does not claim the accepted specification tree has changed.

Change Review is stable; all 33 delivery tasks are complete and both findings are resolved. Automated Evidence 1–3 retain their supported frozen/copied-result scope. Automated Evidence 4 remains pending actual authorized Completion. The owner has not authorized actual archive, Purpose writes, integration or publication in this acceptance response. The eligible next entry is separately authorized Change Complete under the reviewed archive-once, guarded Purpose repair and actual-result verification procedure. Migration-first sequencing and retained operational 1.8.0 remain unchanged.

Fresh exact-runtime preflight and actual-session placement pass at `000c318b`; only unrelated `.pi/git/` remains excluded. Checkpoint choice: preserve relied-on `000c318b`; one local acceptance-record successor containing only `evidence.md`, prefix `execute:`, message `execute: record migration human acceptance`. No amendment, push, archive or accepted-spec mutation.

Writing reconciliation: the acceptance record and owner handoff were rewritten in this context for the owner and receiving completion agent. The result leads with approved acceptance and separates it from pending actual-result proof and missing completion authority. Exact labels, checkpoints, source quote and authority boundaries remain for reconstruction; no unresolved meaning was inferred.

## Completion and Automated Evidence 4 — actual result passed

Owner authorized Change Complete, then explicitly approved checkpoint-preserving merge/publication to main while retaining published main's roadmap and the Paseo workspace. Accepted checkpoint A is `752447688b855533f6a1088042152570e3f7598c`; reviewed delivery and all predecessors remain immutable. Qualified published target T is `f8cb1762983ce90747d71782f972a0201fffd486`; fresh GitHub policy reports direct-eligible and merge-commit-compatible. Primary checkout's unrelated `.pi/settings.json` edit and change workspace's `.pi/git/` are preserved, unstaged.

The exact 1.8.0 archive ran once and succeeded without structured warnings: archivedAs `2026-10-13-prepare-osgk-specs-for-openspec-upgrade`, 330 MODIFIED and 1,260 ADDED, no removal/rename. Active change is absent; archive is present here. Both accepted pre-Purpose file hashes matched the reviewed guards before either write. Only the two exact reviewed Purpose regions were replaced. All 23 actual accepted files now match the reviewed combined projected hashes byte-for-byte. Existing exact 1.8.0 and 1.14.1 `validate --specs --strict --json` both pass 23/23 without issues. AE4 is supported for the actual accepted tree: operational runtime/configuration/generated integration are unchanged, and no original scenario or accepted meaning is intentionally removed. Human Acceptance 1 remains approved.

Precomputed outbound archive-depth links in baseline.md/design.md were repaired, retaining fragments and link text. Other links remain valid except the already disclosed historical `planning-support/whole-rehearsal.md` link to absent `initial-clause-map.json`; it is not a current evidence dependency and remains a documented historical limitation, not fabricated proof. No incoming executable dependency on the retiring active path was identified.

Default `git diff --check` flags only trailing blank lines in the 23 upstream-generated accepted files. Those bytes are explicitly part of the reviewed frozen archive target, so they are retained rather than silently normalizing accepted results. `git -c core.whitespace=-blank-at-eof diff --check` passes; no other whitespace defect is suppressed. This is a disclosed format diagnostic, not a failed validator relabeled passed.

Completion checkpoint C will contain only accepted specs, the active-to-archive transaction, precomputed links and this evidence. Integration M will have parents T then C, preserve T's exact roadmap content, and otherwise retain the completion result. No roadmap status or strategy mutation is authorized or included in M. Separate strategy reconciliation is no-op: stale ordinary Item 2 status is not a material priority/sequence/dependency/boundary change. No successor or runtime adoption starts.

Publication authority is explicit. Recheck T/policy immediately before constructing and publishing M; stop on drift/conflict/ambiguity. Preserve local completion C and all ancestors. Primary checkout remains unchanged because it has unrelated dirt; do not reset or overwrite it. Retain the Paseo workspace/worktree and local governed branch. Remote topic state will be independently reconciled after publishing main; no force or retry. The verified published refs are the final integration result, not a reason for another post-merge evidence commit.

Same-context rewrite simplified completion evidence into actual transaction, validation, link/format limits and integration boundaries, preserving exact labels, hashes and recovery authority. No unresolved meaning was guessed. Failure after publication retains published state and exact recovery containers; no rollback or second archive is authorized.
