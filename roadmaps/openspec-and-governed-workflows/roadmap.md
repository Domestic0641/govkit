# OpenSpec foundation and effective governed work

## Outcome and audience

Enable OSGK owners and agents to adopt a qualified newer OpenSpec without disrupting older consumers, then define smaller useful changes and deliver them through concrete, rapidly verifiable work with fewer unnecessary interruptions.

The accepted runtime remains **1.8.0**. **1.14.1** is the compared candidate at upstream checkpoint `87c3595ace6a2e22957f39ebe5b74c2f2316e0cb`, verified by prior research on 2026-10-10; Item 3 must deliberately qualify its adoption. A later release requires a qualified decision, not silent substitution.

## Sequence

### 1. Project-selected shared OpenSpec runtimes

- **Identity:** `select-project-openspec-runtime`
- **Status:** Done; reviewed and accepted change archived at `openspec/changes/archive/2026-10-11-select-project-openspec-runtime/`; task 8.5 is owner-waived, not passed.
- **Next action:** `change-initiate prepare-osgk-specs-for-openspec-upgrade` for Ready Item 2; no successor work started.
- **Outcome:** Supported invocations use one qualified user-scoped installation per exact version/dependency generation outside checkouts, selected from the project's existing compatibility contract and reused across worktrees. Missing or inconsistent runtimes refuse without global fallback or invocation-time download.
- **Why first:** Establish independent version selection while actual OSGK and older consumers retain 1.8.0. This is useful before candidate activation.
- **Dependencies:** Current accepted host/action integration; resolve overlap and exact supported invocation routes during initiation. No new broad feasibility round.
- **Boundaries:** One resolver and explicit bounded setup/recovery; deliberate changes to current global-only/private-launcher prohibitions. No real-project 1.14.1 activation, specification-wide migration, daemon or universal version manager. Preserve global 1.8.0 and old-kit operation.
- **Primary proof:** Actual production-intended fresh agent selection on claimed Linux/Windows routes, correct refusal, fresh/reused worktrees, complete identity-bearing preflight, an actual safe installer transaction and faithful old-consumer compatibility.
- **Realization:** [Shared-runtime support](references/initial-advisory/support/01-shared-runtime-realization.md).

### 2. Meaning-preserving OSGK specification migration

- **Identity:** `prepare-osgk-specs-for-openspec-upgrade`
- **Status:** Active; first preparation plan checkpointed under the owner-authorized initial delta-readiness deferral; predecessor Item 1 is accepted and archived.
- **Next action:** `change-execute prepare-osgk-specs-for-openspec-upgrade`; requires stable Plan Review and separate execution authorization.
- **Outcome:** The accepted OSGK specification set satisfies the candidate's strict rules while preserving every obligation, condition, exception, responsibility and scenario; purposes accurately describe their owners.
- **Why separate:** This necessary upgrade support has a different semantic-loss risk, review and recovery boundary from runtime selection or activation. It remains tied to this objective, not a separate general cleanup programme.
- **Dependencies:** Strategically follows Item 1 to avoid overlapping runtime-spec edits and preserve its newly accepted meaning. Analysis does not technically require the selector; refresh the actual migration baseline later.
- **Boundaries:** Bounded splitting/clarification with original-to-result traceability and complete scenario retention. No strict waiver, unrelated cleanup, Dagster migration or historical evidence rewrite.
- **Primary proof:** Reviewed meaning mapping, strict projected-spec checks, delta applicability and a safe temporary-copy archive exercise; distinguish those checks from validation of the ultimately accepted result.
- **Realization:** [Migration support](references/initial-advisory/support/02-specification-migration.md).

### 3. Adopt the qualified newer OpenSpec for OSGK

- **Identity:** `adopt-qualified-openspec-upgrade`
- **Status:** Proposed.
- **Outcome:** Version-qualified contracts, upstream-generated workflows, preflight, installer and actual supported agent operation work together on the qualified newer version.
- **Why here:** Activate only after selection and accepted-spec readiness; protect independently versioned older consumers.
- **Dependencies:** Accepted and completed Items 1 and 2; exact candidate and host qualification.
- **Boundaries:** Supported upstream regeneration, preserved project-owned configuration and explicit recovery. Older consumers keep their accepted runtime until separately ready. No Dagster mutation or global default switch.
- **Primary proof:** Complete safe installation/upgrade and fresh-session planning/Apply/validation with proper review routing, plus preserved old-consumer operation. Package installation or a version string alone is insufficient.
- **Realization:** [Upgrade support](references/initial-advisory/support/03-openspec-upgrade-transition.md).

### 4. Plan the smallest useful change with executable increments

- **Identity:** `plan-small-verifiable-changes`
- **Status:** Proposed.
- **Outcome:** Planning clarifies underlying purpose, smallest useful complete outcome and observable completion. Multi-step plans use coherent numbered groups, small independently executable checkboxes, appropriate hierarchy, task-specific verification, fast feedback and anticipated effects.
- **Why after upgrade:** Preserve V5 intent while using the qualified native OpenSpec authoring mechanics rather than duplicating them.
- **Dependencies:** Item 3 supplies the intended authoring/integration baseline. Verbatim owner supplemental preferences apply now under current rules; this does not claim Item 4 is implemented.
- **Boundaries:** Minimal canonical instruction changes and thin consumers. No new planning gate, task parser, custom schema, mandatory interview, delegation system or consumer config synchronization. Historical V5 patches are not automatically applicable.
- **Primary proof:** Actual telemetry-like and Dagster-like representative plans yield useful bounded outcomes, executable tasks, faithful short feedback loops and clear effect limits; a routine simple change stays simple. Prompt presence alone is not proof.
- **Realization:** [V5 preservation/alignment](references/initial-advisory/support/04-planning-preservation-and-alignment.md) and [post-upgrade candidate wording](references/initial-advisory/drafts/item-4-instruction-replacements.md).

### 5. Govern Apply for sustained incremental execution

- **Identity:** `make-governed-execution-incremental`
- **Status:** Proposed.
- **Outcome:** OSGK supervises native Apply, keeps ordinary authorized implementation/test/fixture/debugging recovery within adequate approved meaning, retains valid evidence, reassesses stalled methods and escalates genuine scope, safety and authority boundaries.
- **Why last:** Improved plans and a settled upstream version give execution a concrete basis.
- **Dependencies:** Accepted and completed Items 3 and 4.
- **Boundaries:** One native task loop and ledger; no executor, scheduler, permission registry or automatic agent dispatch. Reconcile Apply's pause wording and current all-plan-edit route explicitly. New support is advisory, not an approved execution redline; mechanical ledger-edit allowances remain unresolved planning choices. Preserve independent Change Review after completed delivery.
- **Primary proof:** A composed execution fixes an ordinary failing check and continues, preserves unaffected proof, reassesses a failed method and stops before an unauthorized effect or material plan change. Do not claim this guarantees every future agent's behaviour.
- **Realization:** [New execution brief](references/initial-advisory/support/05-execution-improvement-brief.md) and [candidate sections](references/initial-advisory/drafts/item-5-candidate-execute-sections.md).

## Dependencies and smaller alternative

Recommended delivery order is **1 → 2 → 3 → 4 → 5**. Item 3 technically requires accepted Items 1 and 2 for this chosen transition; 2-after-1 is strategic write sequencing, not a restriction on read-only analysis. Items 4–5 intentionally consume the upgraded native basis. The roadmap is not a repository-wide concurrency lock: resolve relevant write/evidence overlap before parallel work.

A credible four-item alternative combines migration and upgrade, requiring completed meaning review and strict projected checks before activation. It reduces lifecycle overhead but couples substantial semantic preservation with executable activation, proof and rollback. Separate Items 2 and 3 keep those risks and recoverable stopping points clear. One global executable is mechanically simpler but does not meet independent consumer-version selection; per-checkout installs still need reliable invocation and repeat extraction across worktrees. Five items retain the smallest complete results and necessary proof for the chosen strategy; a material future resequencing returns to Roadmap Develop.

## Evidence, retention and boundaries

The [intact adopted runtime improvement](../../improvements/archive/2026-10-10-project-local-openspec-runtime/improvement.md) owns canonical evidence. Its [disposition](../../improvements/archive/2026-10-10-project-local-openspec-runtime/disposition.md) records actual adoption. Do not copy its raw evidence into roadmap support.

[Cross-host reconciliation](references/initial-advisory/support/06-evidence-comparison-and-remaining-proof.md) preserves the different report numbering and source limits. Linux fresh-session selection is untested; Windows's seven-call fresh native Pi result used a prototype extension, not production OSGK/Paseo. Neither proves an actual complete installer transaction. These are Item 1 delivery obligations. Historical strict inventories (OSGK 21 specs, 249 long descriptions and two purposes; Dagster 64 specs, 115 descriptions and three purposes affecting 27 specs) are dated observations, not permanent counts or application-runtime failures. Preserve deleted-log gaps and re-inventory the actual migration baseline.

The [retention map](references/initial-advisory/support/07-documentation-ownership-and-fidelity.md), [source register](references/initial-advisory/sources/source-register.md) and [decision ledger](references/initial-advisory/owner/decisions-and-reasoning-ledger.md) preserve prior reasoning and source identities. E01–E12 now resolve locally under the intact archive above; immutable historical URLs still resolve their original checkpoint. The retained [original V5 ZIP](references/initial-advisory/originals/OSGK-Task-Hierarchy-Full-Review-Pack-v5.original.zip) has SHA-256 `6f8b7957e3544015b8db46a53c06d9d19fdaa3523575180de47d2da688d3aa03`; all 24 expanded members and new candidates are retained. Historical instructions, old test/publication grants and draft wording are inactive.

No runtime installation, source-spec rewrite, change scaffold, implementation, live host test, model/agent dispatch, paid call, publication, roadmap-canonicality reform or Dagster mutation is authorized here. Adjacent generation/root/path/continuation packets remain active and unchanged; later changes consume only the findings necessary to their own approved outcome. The separate CLI-agent-actions roadmap and concurrent telemetry/Pi-extension changes remain with their owners.

## Review and next action

[Current review](review.md) owns confirmation, source disposition and review progress. Strategy is review-stable; the current review record preserves the reviewed baseline and limitations. Item 1 is Done with its reviewed and accepted change at `openspec/changes/archive/2026-10-11-select-project-openspec-runtime/`; task 8.5 is owner-waived, not passed. Item 2 is Active with next action `change-execute prepare-osgk-specs-for-openspec-upgrade`, subject to stable Plan Review and separate execution authorization; successor work has not started. The attached second handoff does not start it. OpenSpec changes will own detailed plans/tasks/evidence after initiation; this roadmap owns strategy, sequence, item identity/status and inter-item boundaries only.
