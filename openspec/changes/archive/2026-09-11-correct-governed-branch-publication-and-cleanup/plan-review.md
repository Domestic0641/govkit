## Plan Review Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Target:** Complete spec-driven plan for `correct-governed-branch-publication-and-cleanup`.
- **Roadmap relationship:** Standalone, change-driven. The active deterministic-governance-action-packets roadmap has completed its governed-Git item and expressly excludes the broader publication and cleanup topology; this review creates no roadmap effect.
- **Immutable run base:** `b6d560a97e952a6b3f5dc2e0cb704a217d9190ad`.
- **Working plan checkpoint:** `8152cc7fa474c55536899b36e55b580bef449efe` with tree `2c4ed2955f2313e0bbf9b583e244ba9bbe4a016b`.
- **Prior plan-review baseline:** None. This is the first review of the new plan.
- **Bound branch and workspace:** `change/correct-governed-branch-publication-and-cleanup` in `/home/ubuntu/Dev/openspec-governance-kit` at the working checkpoint; clean at entry.
- **Changed paths:** `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`, and full-path deltas for `governed-work`, `change-initiation`, `change-execution`, and `change-completion`, all under the change root.
- **Direct effects:** Plan a breaking publication-policy migration to `manual | balanced | always`; recommend `balanced`; separate pull-request collaboration; add remote comparison-base truthfulness; add completion default-branch publication and verified remote topic cleanup under `balanced` and `always`; retain per-action authority under `manual`; and define non-force historical-container reconciliation.
- **Preserved claims:** One governed lineage, immutable relied-upon checkpoints, exact non-force ref updates, independent verification, no-fast-forward integration, local clean-state predicates, ambiguity and divergence stops, retained recovery, no hidden registry, and no forced cleanup remain unchanged.
- **Invalidated claims:** The legacy policy enumeration and the assumption that successful local completion may leave the published default base stale without affecting later remote-aware change presentation are replaced. Pull-request use no longer serves as a publication cadence.
- **Evidence dependencies:** Accepted requirements in the four delta owners; the two named archived predecessor changes; current Operations, harness, governed-Git guidance, documentation and testing standards; OpenSpec 1.8.0 structured status, show, and strict validation; and the observed local-main versus published-main ancestry mechanism. The claimed correction to a later Paseo-style diff remains planned evidence until the disposable two-change fixture runs.
- **Overlap:** Planning writes are isolated in the new change root. Later implementation will touch shared lifecycle skills, standards, documentation, and Git fixtures and must recheck active changes before execution; no present overlap invalidates this plan checkpoint.
- **Limitations and uncertainty:** No live Paseo API behavior is claimed beyond the observed Git comparison-base result. No live remote was mutated, no current branch or worktree was cleaned, and this repository's legacy live policy was not migrated. The exact existing fixture owner is intentionally selected during implementation after current-source inspection, without changing the planned proof claim or apparatus boundary.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec 1.8.0 reports every schema-required artifact complete in the repository-local action context. The Documentation Plan appears once in `design.md`; the Evidence and Acceptance Plan appears once in `proposal.md` with sequential stable labels. All CLI-tracked checkboxes are coherent delivery-only units and exclude review, Human Acceptance, completion, archive, roadmap transition, live migration, push, and current-container deletion.

Five parsed `MODIFIED` requirements were directly compared with their accepted owners and complete scenario inventories. Every accepted scenario title remains present, the intended archive replacements are explicit, and strict validation passes. `git diff --check` passes. The proposal records the confirmed owner outcome, required prerequisites, boundaries, evidence, acceptance, and exact planning authority.

## Coverage and Rigor

- **Coverage: New.** No prior independently reviewed plan checkpoint exists.
- **Scope:** Consequential but bounded to one coherent policy correction and its direct lifecycle, documentation, migration, and proof consumers.
- **Risk:** Material remote and destructive effects are governed by the planned policy; incorrect wording could over-authorize pushes or deletion. Exact safety predicates make the behavior locally reviewable, but the authority consequences require independent challenge.
- **Complexity:** Four accepted capability owners and several lifecycle consumers interact through one canonical Operations policy. No new service, registry, or framework is proposed.
- **Uncertainty:** The Git ancestry cause is directly observed; the correction's sequential remote-view result remains to be exercised. The plan distinguishes that inference from established evidence.
- **Reversibility:** Planning is reversible. Later published checkpoints and deleted remote refs are not fully reversible, which justifies stronger review before execution.
- **Invalidated claims:** Legacy policy semantics and remote-base sufficiency change materially; earlier lineage, safety, and recovery claims are preserved.
- **Credible alternatives:** Retain `publish-on-reliance` and add only completion push; use `on-demand` or `default` as the middle name; keep pull requests as a policy; or build generalized branch management. The plan explains why each is less clear, incomplete, or oversized.
- **Direct provability:** A bounded disposable bare remote can prove the relevant ref, ancestry, comparison-range, and cleanup transitions without live credentials or a persistent harness.
- **Rigor: Deep challenge.** Standing external authority, completion ordering, migration, cleanup, and four interacting capability contracts require more than narrow verification, while exact safeguards and a bounded Git model make adversarial premise review unnecessary.
- **Stage 1 mode:** Isolated, read-only, because automatic Plan Review combines `new` coverage with Deep rigor.

## Isolated Stage 1 Configuration

The controlling plan contains no `Isolated Stage 1 reviewer` choice, and the owner direction selected no supported model/reasoning pair. Dispatch is stopped before packet freeze until the owner selects one of `gpt-5.6-luna`, `gpt-5.6-terra`, `gpt-5.6-sol`, or `gpt-6-astra` with `low`, `medium`, `high`, or `xhigh` reasoning. No default or producer configuration may be inferred.

## Frozen Review Inputs Pending Configuration

After a valid selection, the isolated reviewer packet will contain only root `AGENTS.md`; the Plan Review skill and required review, planning, research, architecture, boundary, documentation, evidence, operations, and profile standards; the exact plan artifacts at checkpoint `8152cc7fa474c55536899b36e55b580bef449efe`; the four current accepted requirement owners; the two predecessor proposal/design/evidence records needed to assess the correction; the roadmap exclusion; this Preflight claim map; and current OpenSpec status, parsed-delta inventory, and strict-validation result. It will exclude the authoring conversation, unrelated roadmaps and changes, improvement packets not adopted by this plan, credentials, and repeated deterministic output.

## Isolated Stage 1 Result

- **Owner selection source:** Current Direction, “astra low.”
- **Selected configuration:** `gpt-6-astra`, reasoning `low`; supported by the controlling isolated-agent profile.
- **Requested configuration:** `gpt-6-astra`, reasoning `low`.
- **Actual runtime configuration:** Independently unavailable; selected and requested values do not establish actual runtime identity.
- **Reviewed checkpoint:** `8df6cdcedf12fd45bc1971e8f3fbead33d395abe`; the reviewer reported matching `HEAD` and a clean worktree.
- **Coverage and limitations:** New-plan Deep challenge covered the complete artifact set, all five modified requirements against accepted owners, relevant predecessor evidence, and the roadmap boundary. It performed no implementation, fixture execution, live remote observation, or Paseo runtime verification.

### Review Finding 1: Remote completion results have no defined durable recording path

- **Source and evidence:** Isolated Stage 1. The governed-work delta makes the merge the terminal Git boundary, permits merge-message finalization only before publication, and prohibits a later change-specific lifecycle commit. The same requirement and design place verified default publication and remote topic deletion after local integration and cleanup and require their results to be recorded durably.
- **Assessment:** Accepted. The result of the push and deletion, especially a successful default push followed by failed topic deletion, becomes known only after the merge is immutable. The current plan cannot both preserve those facts durably and obey its terminal-boundary rule.
- **Disposition and route:** Material protected-plan correction through Change Update after owner confirmation. Define one explicit post-merge completion-record commit only when remote completion effects occur. It records the verified push and deletion or retained-ref result, changes no integrated product tree except the completion evidence record, and is pushed and verified as the final default-branch tip. Keep the merge as the integration boundary while making the completion-record successor the terminal governed checkpoint. Do not add tags, notes, a side branch, registry, or hidden state.
- **Status:** Resolved by the owner-approved Change Update. The corrected proposal, design, governed-work and change-completion deltas, tasks, evidence plan, and risks define exactly one evidence-only completion-record successor after attempted remote completion, followed by final default-tip publication and verification.

### Review Finding 2: Manual comparison behavior conflates authority with stale-base evidence

- **Source and evidence:** Isolated Stage 1. The governed-work delta permits separately authorized remote actions under `manual`, but one normative sentence can be read to require no remote action and a stale report merely because `manual` is selected. The Execute wording similarly risks assigning the limitation to the policy instead of the observed ancestry relationship.
- **Assessment:** Accepted. `Manual` determines whether standing remote authority exists; it does not determine whether the remote comparison base is current.
- **Disposition and route:** Within the same Change Update, condition the stale or unbounded report on an actually insufficient or unknown base relationship and absent successful authorized correction. Preserve exact separately authorized publication under `manual`. Add focused current-base and explicitly authorized-manual cases without enlarging the disposable fixture family.
- **Status:** Resolved by the owner-approved Change Update. Corrected governed-work and change-execution language treats comparison reliability as observed ancestry, preserves separately authorized `manual` publication, and adds focused current-base and authorized-manual cases.

### Review Finding 3: Policy selection omits automatic remote topic deletion

- **Source and evidence:** Isolated Stage 1. The Change Initiate delta requires explanation of checkpoint and completion publication for `balanced` and `always`, but not their standing deletion of an eligible remote topic branch. Other deltas treat that deletion as a newly authorized consequence.
- **Assessment:** Accepted. The owner must hear the deletion effect when selecting or migrating the policy, not discover it later in implementation guidance.
- **Disposition and route:** Within the same Change Update, require the selection and migration explanation to disclose verified deletion of an eligible integrated remote topic branch under `balanced` and `always`. Add that consequence to Human Acceptance 1.
- **Status:** Resolved by the owner-approved Change Update. Corrected initiation requirements, proposal acceptance, tasks, and guidance plan disclose automatic eligible remote-topic deletion under `balanced` and `always` at selection and migration time.

## Stage 2 Correction Briefing

The confirmed outcome remains one understandable `manual | balanced | always` policy model that fixes stale remote comparison bases and safely closes completed lineages. The current plan is incomplete because it cannot durably record remote completion results, can misstate `manual` comparison reliability, and can obtain policy selection without disclosing remote deletion.

The smallest complete corrected plan keeps all existing scope and safeguards, adds one narrowly permitted completion-record successor after remote completion effects, separates observed base reliability from `manual` authority, and discloses automatic eligible-topic deletion at policy selection. That successor is necessary because neither the pre-publication merge nor a deleted topic ref can record facts learned afterward. A tag, Git note, side branch, registry, or unrecorded conversational result would add another state surface or fail the durable-evidence obligation. A generalized branch manager remains excluded.

If approved, Change Update will revise only `proposal.md`, `design.md`, `tasks.md`, the affected `governed-work`, `change-initiation`, `change-execution`, and `change-completion` deltas, and this review record; rerun complete-plan readiness, direct archive applicability, strict validation, and `git diff --check`; amend this unpublished dependency-free working commit if its safety checks still pass; and return automatically to Plan Review Preflight. The correction authorizes no implementation, live push, branch deletion, repository migration, acceptance, completion, or roadmap effect.

## Change Update Return

- **Confirmation source:** Owner “Agree” to the combined Stage 2 correction for Review Findings 1–3.
- **Implemented findings:** Review Findings 1, 2, and 3.
- **Changed paths:** Existing `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, `specs/change-initiation/spec.md`, `specs/change-execution/spec.md`, `specs/change-completion/spec.md`, and this review record.
- **Protected meaning changed:** Completion now permits exactly one evidence-only successor after attempted remote completion and publishes it as the final default tip. `Manual` now controls standing authority without determining observed base freshness. Policy selection and migration now disclose automatic eligible remote-topic deletion under `balanced` and `always`.
- **Protected meaning preserved:** The standalone outcome, policy names, `balanced` recommendation, explicit legacy migration, independent pull-request choice, no-fast-forward integration boundary, exact non-force operations, remote verification, recovery retention, bounded historical cleanup, archived predecessors, no roadmap effect, and all non-goals remain unchanged.
- **Specification classification:** Remains behavior-changing with four schema-reported delta capability paths; `skip_specs` remains absent.
- **Archive applicability:** OpenSpec 1.8.0 parses five `MODIFIED` requirements. Direct comparison retains every accepted scenario title and adds only scenarios required by the approved correction; strict validation passes.
- **Evidence and acceptance effects:** Automated Evidence 2 now proves the completion-record successor and final default-tip verification. Automated Evidence 3 and the task ledger now cover current-base and separately authorized publication under `manual`. Human Acceptance 1 now requires the owner to identify automatic eligible remote-topic deletion.
- **Limitations:** The Git and Paseo outcomes remain planned proof. No live policy was migrated, no remote was changed, and no current worktree or branch was cleaned.
- **Return route:** Automatic Plan Review Preflight against the safely amended plan-run checkpoint.

## Bounded Plan Review Recheck

- **Entry provenance:** Automatic return from the owner-approved Change Update.
- **Review checkpoint:** `c1a7ceaba167375ba898cd1db818b98e2dee6625` before this record-only finalization; immutable run base remains `b6d560a97e952a6b3f5dc2e0cb704a217d9190ad`.
- **Coverage:** Bounded. The update changes only the three accepted findings, every changed path and direct effect is known, and the first isolated Stage 1 remains the review baseline for unaffected plan meaning.
- **Rigor and mode:** Focused context-integrated recheck. No second isolated reviewer is dispatched because the correction is bounded and one governed plan run permits at most one isolated Stage 1 for this target and baseline.
- **Readiness:** OpenSpec 1.8.0 reports all schema artifacts complete. The Documentation Plan and Evidence and Acceptance Plan remain in their one canonical artifacts with stable sequential labels. All tracked tasks remain delivery-only and now include the corrected successor, `manual`, disclosure, and proof work without review or acceptance execution.
- **Archive applicability:** OpenSpec parses five `MODIFIED` requirements: one each for change completion, execution, and initiation and two for governed work. Direct comparison retains every accepted scenario title, adds only approved correction scenarios, and preserves the intended full replacement text. Strict validation passes.
- **Review Finding 1 recheck:** Resolved. Proposal, design, both completion-owning deltas, tasks, evidence, risks, and failure behavior consistently define one evidence-only successor after attempted remote completion, final default-tip publication and verification, and no second successor, side state, automatic retry, force, or rollback of a safe publication.
- **Review Finding 2 recheck:** Resolved. Governed-work and execution requirements distinguish policy authority from observed comparison ancestry. A verified current base remains current under `manual`; absent standing authority does not block an exactly authorized update; only an insufficient or unknown uncorrected relationship limits the bounded-diff claim.
- **Review Finding 3 recheck:** Resolved. Change Initiate, the proposal, task ledger, owner guide plan, migration wording, and Human Acceptance 1 all disclose that `balanced` and `always` automatically delete an eligible integrated remote topic branch after the default integration is published and verified.
- **Minimum sufficiency:** The completion-record successor is the smallest durable in-repository result for facts learned after publication. Keeping only conversational output would violate durable evidence; amending the published merge would rewrite relied history; tags, notes, side branches, or a registry add a parallel state surface. The plan retains no broader branch manager or mandatory pull-request system.
- **Documentation:** Canonical mechanics remain assigned to Operations; lifecycle and harness consumers stay thin; the owner guide carries the practical choice and consequence; installation and upgrade surfaces carry migration; predecessor archives remain immutable.
- **Evidence proportionality:** One bounded disposable bare-remote fixture protects the repository-topology behavior. Current-base and authorized-`manual` cases share that apparatus. The plan updates testing guidance only if the existing family's durable rationale changes and adds no persistent harness.
- **Roadmap and outcome:** The correction remains a sufficient standalone result outside the completed roadmap item and creates no Item 8 dependency or lifecycle effect. It preserves the owner-confirmed policy outcome and includes every prerequisite needed for truthful completion and later Paseo comparison.
- **Remaining limitations:** Git and Paseo results remain planned rather than observed delivery evidence. The exact existing fixture owner is selected during implementation after source inspection. No live policy migration, push, deletion, or current-container cleanup occurred.

## Stage 2 Result

All three findings are resolved within the owner-approved correction. No new material finding, unresolved consequential choice, roadmap effect, or execution authority remains. The corrected plan is stable and Apply-ready. Automated Evidence 1–3 and Human Acceptance 1 remain required exactly as revised; no acceptance is inferred.

## Change Review correction — GitHub settings composition

Owner feedback after delivered Change Review exposed a later plan defect: the plan separated pull requests from cadence but did not define effective GitHub rule discovery or a completion route compatible with protected default branches, and it did not account for GitHub deleting a PR head during merge. The owner directed the correction by saying `continue` after receiving the concrete assessment and recommended route.

The corrected protected meaning keeps `manual | balanced | always` as publication cadence and keeps pull requests as a separate integration requirement. It adds a bounded read-only GitHub-policy resolver; requires active branch rules and applicable classic protection to constrain the route; treats unresolved rule evidence as a stop for direct integration; and treats `delete_branch_on_merge` as optional observable automation rather than authority or proof. Recovery dependency checks move before an authorized PR merge. After merge, OSGK verifies actual refs, avoids duplicate deletion, and applies its guarded cleanup only to a remaining eligible ref.

The prior evidence-only successor remains part of the direct-integration route. A required-PR route performs no bypassing direct successor push and creates no second change-specific PR; GitHub's durable PR/merge record and independently verified refs carry facts that arise only after the merge. Repository settings grant no credentials, Human Acceptance, publication, PR, merge, bypass, deletion, or setting-change authority.

This correction remains within the same outcome: truthful remote comparisons and safe governed-lineage closure across repository-supported integration routes. It adds no branch manager, hidden preference, settings mutation, force operation, live GitHub mutation during delivery, or roadmap effect. Tasks 6.1–6.6 identify the invalidated implementation and evidence work. The route is Change Update -> Plan Review -> Change Execute remediation -> originating Change Review.

The materially revised proposal, design, three affected delta requirements, task ledger, finding, and evidence status were rewritten around the owner-visible route and consequence. Exact policy names, GitHub API field `delete_branch_on_merge`, checkpoint symbols, authority boundaries, and failure stops remain because removing them would weaken the contract. No unresolved wording ambiguity remains for Plan Review.

## Consolidated simplification Change Update return

- **Confirmation source:** Owner `Approve` in response to the consolidated Change Review result and exact request to authorize Change Update.
- **Source review checkpoint:** `cd70a642e333fdee4cfc91d4c6930101cabb0022`; immutable original run base remains `b6d560a97e952a6b3f5dc2e0cb704a217d9190ad`.
- **Implemented findings:** Consolidated findings 1, 4, 6, and 7 change protected plan meaning; findings 2, 3, and 5 remain implementation corrections now represented by reopened tasks; findings 8 and 9 preserve safeguards and policy names.
- **Changed paths:** Existing `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, `specs/change-initiation/spec.md`, `specs/change-completion/spec.md`, this review record, `findings.md`, and `evidence.md`. The execution delta remains unchanged because it already delegates destination selection and preserves the required cadence and remote-base behavior.
- **Changed protected meaning:** Direct completion ends after one verified default publication and qualified current-topic reconciliation, with no evidence-only successor or second publication. Operations owns one canonical destination resolver. GitHub route discovery has only four outcomes and treats unresolved classic-protection evidence as unresolved. Historical cleanup is explicit maintenance rather than an ordinary-completion stage or proof obligation.
- **Preserved protected meaning:** The standalone outcome; `manual | balanced | always`; one governed lineage; immutable relied-upon checkpoints and correction successors; same-named branches; repository identity; exact non-force refs; predecessor and resulting-tip verification; ambiguity/divergence stops; retained recovery state; safe current-change local and remote cleanup; truthful published default; cadence/PR separation; GitHub deletion as external observable behavior; no settings change or bypass; and no roadmap effect.
- **Evidence effects:** Existing cadence, exact-ref, divergence, remote-base, current-topic cleanup, pagination, identity, PR-route, and merge-method evidence remains reusable where independent of the successor and 404 inference. Successor/final-second-tip claims, ordinary-prose assertions, 404-plus-rules safety, acceptance readiness, and ordinary-completion reliance on historical cleanup are invalidated. Reopened tasks require only affected proof to be revised or repeated.
- **Specification classification:** Remains behavior-changing with four delta capability paths; `skip_specs` remains absent. The governed-work delta adds one explicit 404 ambiguity scenario and preserves the accepted scenario inventory.
- **Authority and route:** This update authorizes no implementation or external effect. Return automatically to bounded Plan Review; if stable, recommend Change Execute, which remains separately gated and must return to the originating Change Review.

## Unsupported-rule and proof-scope Plan Review result

- **Entry and coverage:** Automatic bounded return from Change Update based on
  owner-approved review checkpoint `b9a1605008781ba4dfa06999ec821c837207a52c`.
  Context-integrated Focused review covered the five revised plan/evidence
  paths, the known unsupported-rule safety gap, historical-maintenance proof
  scope, documentation permission guidance, qualitative prose assertions, and
  the originating Change Review return.
- **Complete-plan readiness:** OpenSpec 1.8.0 reports every schema artifact
  complete and Apply reports 33 tasks with 28 complete and five coherent
  remediation tasks outstanding. Strict validation passes.
- **Minimum sufficiency:** Stable. The plan adds no merge-queue capability,
  policy engine, parser, or expanded fixture matrix. It makes the existing
  four-result resolver conservative for known bypass-only or unsupported
  routes and reduces historical-maintenance proof to representative executable
  boundaries plus direct semantic review.
- **Coherence:** Proposal, design, governed-work delta, and tasks agree on
  `update` and `merge_queue` fail-closed behavior, the Administration-read
  guidance correction, current evidence reconciliation, and deletion of the
  two residual qualitative prose assertions. Existing publication, completion,
  cleanup, recovery, and authority meaning remains unchanged.
- **Archive applicability:** The change retains five `MODIFIED` requirements
  across the same four accepted capability paths. The governed-work delta
  preserves the full previously reviewed requirement and scenarios and adds
  one unsupported-route scenario. `skip_specs` remains absent and correct.
- **Evidence and acceptance:** Resolver safety and the overstated historical
  proof remain invalidated pending delivery. All unaffected topology,
  publication, cleanup, 404, and understood-route evidence remains reusable
  within its recorded conditions. Human Acceptance remains closed.
- **Disposition:** No new finding, roadmap effect, or consequential choice.
  The corrected plan is stable and Apply-ready. The owner-approved sequence
  permits Change Execute to implement tasks 8.1–8.5 and return automatically
  to the originating Change Review; it grants no acceptance, completion, or
  live external effect.
