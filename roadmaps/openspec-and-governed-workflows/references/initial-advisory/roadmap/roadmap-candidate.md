# OpenSpec foundation and effective governed work — candidate roadmap

**Advisory strategy draft.** Proposed collection: `roadmaps/openspec-and-governed-workflows/`. The receiving workflow must check current identity, overlap and exact approval. No roadmap or item is created, Ready, Active or Done by this document. The five items below are Proposed until the owning workflow establishes their actual status. They have no implementation task ledgers here.

## Objective and audience

Enable the owner and agents using OSGK to adopt a newer compatible OpenSpec without disrupting existing consumer projects, then plan and deliver smaller, clearly verifiable changes with less unnecessary supervision and testing overhead.

The first usable advance is reliable per-project runtime selection without a host-wide version switch. The final outcome adds better scope conversations, concrete task hierarchy and fast, appropriately autonomous execution. “Upgraded tooling” is not success if it makes Dagster unusable or simply automates the same inefficient workflow.

## Current basis

OSGK context checkpoint: `917d9bff1b6d41b64475a080bb8d38a6d34ed7db`. The merged improvement at `improvements/features/project-local-openspec-runtime/` holds the source/host assessments. The accepted runtime remains 1.8.0. OpenSpec 1.14.1 is the compared candidate, not an approved live replacement. The supplied V5 planning package is developed drafting input on a historical baseline, not applied code or current requirements. There is no prior execution draft. See the [decision ledger](../owner/decisions-and-reasoning-ledger.md), [source register](../sources/source-register.md) and [evidence comparison](../support/06-evidence-comparison-and-remaining-proof.md).

## Five change-sized outcomes

### 1. Project-selected shared OpenSpec runtimes

**Proposed change name:** `select-project-openspec-runtime`.

**Outcome:** Each supported OSGK invocation selects the project’s required OpenSpec from qualified, user-scoped versioned installations outside checkouts. Worktrees reuse the appropriate installation. A missing or inconsistent runtime produces a clear refusal, not a global fallback or an automatic download.

**Why first:** It enables OSGK and an older consumer to evolve independently. It also separates executable-selection failures from the much larger specification migration. Real OSGK and Dagster pins remain 1.8.0 at this stage; candidate-version coexistence can be proved in authorized disposable projects.

**Boundaries:** One resolver used by preflight, updater, direct OpenSpec subprocess consumers and supported command tools; actual package identity; minimal explicit provisioning/recovery; host-level extension backward compatibility; no daemon, universal version manager, per-worktree dependency copies or change to application dependencies. Revise the accepted global-only/private-launcher prohibition through the governed change. Do not upgrade real-project OpenSpec versions or migrate all specifications.

**Primary real-use proof:** From a supported newly started agent route and a fresh/reused worktree, OpenSpec uses the declared version; an independently configured fixture selects another exact version; the older real consumer arrangement remains unaffected. The actual installer transaction uses the same selected package and leaves recoverable state on failure.

**Dependencies:** Existing accepted OSGK action/host integration and exact host setup, qualified at initiation. No new prerequisite for Items 4 or 5. Detail: [Item 1 realization](../support/01-shared-runtime-realization.md).

### 2. Meaning-preserving OSGK specification migration

**Proposed change name:** `prepare-osgk-specs-for-openspec-upgrade`.

**Outcome:** The relevant accepted OSGK specification set satisfies the candidate’s strict rules while retaining every obligation, condition, exception, responsibility and scenario. Existing placeholder purposes are meaningfully corrected through their proper owner.

**Why separate:** The work is a protected-meaning preservation problem with its own review and safe stopping boundary. A completed migration is useful before changing the live runtime. Its historical size is not evidence that the upgrade should be abandoned.

**Boundaries:** Refresh the actual inventory after Item 1; historical counts are reference, not the task list. Use the documented MODIFIED-plus-ADDED split only for this explicitly authorized purpose. Preserve complete existing scenario sets and original-to-revised traceability. No unrelated style cleanup, changed product behaviour, strict-validation waiver, automatic consumer migration or revision of historical evidence. New semantics introduced by Item 1 are already settled inputs, not content to revert during “preservation.”

**Primary real-use proof:** Reviewed before/after mapping demonstrates unchanged meaning; scoped and integrated candidate strict checks pass; delta applicability and a safe temporary-copy merge/archive exercise establish the resulting accepted form. A command returning zero without a complete report is not proof.

**Dependencies:** Strategically follows Item 1 to avoid overlapping changes to runtime specifications. Some analysis is independent; parallel writing is not assumed. Detail: [migration approach](../support/02-specification-migration.md).

### 3. Adopt the qualified newer OpenSpec for OSGK

**Proposed change name:** `adopt-qualified-openspec-upgrade`.

**Outcome:** OSGK’s runtime contract, generated workflows, preflight, installer and normal supported agent workflow operate coherently on the qualified candidate. An older Dagster kit can keep using its accepted 1.8.0 arrangement.

**Why here:** Do not activate a new strict validator before the accepted source is ready, or change a global runtime that old projects still require. This item proves the complete transition, not only installation or a version string.

**Boundaries:** Reconfirm the exact candidate rather than using a floating latest tag. Preserve project-owned OpenSpec configuration and upstream-generated ownership. Regenerate only through supported upstream mechanisms. Include a supported consumer admission/recovery explanation; do not silently write Dagster specs, application code, credentials or global tooling. A newer upstream release or changed host contract reopens only the dependent choice.

**Primary real-use proof:** An actual OSGK installation/upgrade in a safe analogue and a supported fresh session complete planning/Apply/validation/proper review routing with the new candidate. The older-consumer case continues to select the old runtime. Record setup, rollback and remaining limitations honestly.

**Dependencies:** Accepted Items 1 and 2, plus the version-specific migration/host evidence. Detail: [upgrade transition](../support/03-openspec-upgrade-transition.md).

### 4. Plan the smallest useful change, with executable increments

**Proposed change name:** `plan-small-verifiable-changes`.

**Outcome:** Planning clarifies the need behind an ambition, a first useful complete result, observable success and definition of done. Plans use coherent numbered groups, small independently executable checkboxes, task-specific verification, rapid feedback and anticipated permissions.

**Why after the upgrade:** Retain the established V5 intent while relying on the newer native OpenSpec authoring mechanics. Avoid shipping temporary duplicate instructions merely to remove them soon afterward.

**Boundaries:** Preserve the full original V5 drafting record. Reconcile the smallest set of canonical instruction owners and thin consumers. No new minimum-sufficiency gate, task parser, custom schema, config-synchronization system, interview form or lifecycle. Do not replace the existing independent Plan Review check with this supplemental guidance.

**Primary real-use proof:** A telemetry-like ambition yields a genuinely useful smaller first outcome, explicit deferrals and concrete completion evidence. A Dagster-like implementation plan yields manageable hierarchical work, short faithful feedback loops, colocated tests/docs and a clear effect envelope. Check the generated tasks, not merely the presence of prompt text.

**Dependencies:** Item 3 is the intended drafting/integration baseline. The owner’s temporary instructions apply now without claiming Item 4 is implemented. Detail: [preservation and alignment](../support/04-planning-preservation-and-alignment.md); [candidate instruction text](../drafts/item-4-instruction-replacements.md).

### 5. Govern OpenSpec Apply for sustained incremental execution

**Proposed change name:** `make-governed-execution-incremental`.

**Outcome:** Change Execute supervises upstream Apply and keeps authorized work moving. Ordinary implementation, test, fixture and debugging corrections stay within execution when they preserve approved obligations and authority. Failed methods are reassessed rather than endlessly repeated. Genuine scope, safety and permission boundaries still stop affected work.

**Why last:** The improved planning output and settled OpenSpec version provide a clear basis for execution. This is not simply a faster CLI command: the behavioural composition and current plan-edit boundaries need deliberate reconciliation and observation.

**Boundaries:** One upstream task loop and ledger; no execution engine, scheduler, delegation manager, universal approval store or Change Review intervention in unfinished work. Do not silently overrule Apply’s explicit pause wording through additive config. Preserve independent review and truthful proof. Candidate wording is newly authored advice, not a previously approved execution packet.

**Primary real-use proof:** The same composed agent fixes a routine failing test, preserves valid earlier evidence and continues without an unnecessary owner decision; it stops on a real unauthorized effect or material scope change. A stalled method triggers one reasoned reassessment and a bounded next route, not repeated ineffective attempts. Observe one coherent increment and a genuine boundary with the existing tools.

**Dependencies:** Accepted Item 4 and the qualified upstream/host baseline from Item 3. Detail: [execution support](../support/05-execution-improvement-brief.md) and [candidate sections](../drafts/item-5-candidate-execute-sections.md).

## Sequence, alternatives and reconsideration

Recommended delivery order is 1 → 2 → 3 → 4 → 5. This is an intentional strategy, not a claim that all preparatory investigation has those technical dependencies. Resolve write overlap and source identity before concurrent work. Each item remains one coherent independently reviewed delivery; internal task groups do not become formal milestone acceptance gates.

A single change would reduce lifecycle overhead but combine executable selection, extensive semantic migration and behaviour redesign. That makes the first useful result wait for all downstream work and expands rollback and review complexity. Retaining a single global executable would be mechanically simpler but force coordinated consumer readiness. Per-checkout installs still need reliable command selection and repeat package extraction across worktrees. The three-plus-two sequence is the current smallest credible strategy for the owner’s chosen goals. Do not insist on five items if a specific future finding demonstrates a smaller safe sequence, but route that material change through Roadmap Develop rather than silently merging scope.

## Scope exclusions and final success

Dagster specification migration, ETL/PBI changes, telemetry implementation, future execution delegation, CLI conversion of all workflows, general shell hardening and roadmap-canonicality reform are not roadmap items here. Adjacent improvements are inputs only where necessary for a promised outcome.

Completion means a compatible new OpenSpec foundation and demonstrably improved planning/execution, with Dagster’s independent operation protected. It does not mean that every consumer upgraded, every possible harness is supported or all historical tests were rerun.

The roadmap owns objective, sequence, item identity and dependencies. Detailed requirements, tasks, evidence and acceptance become the individual changes’ canonical meaning. Existing improvement evidence stays with its owning packet or intact archive. The receiving workflow must record exact adoption/disposition and link it, not create competing copies or claim a merged advisory packet is already approved strategy.
