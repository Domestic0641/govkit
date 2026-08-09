## 1. Requalify the accepted baseline

- [ ] 1.1 Run fresh structured OpenSpec preflight for `add-toolkit-upgrade`, record exact runtime/schema/template facts in `evidence.md`, and stop without source mutation if admission is unhealthy.
- [ ] 1.2 Re-read accepted toolkit-installation and OpenSpec-runtime contracts, the current distribution manifest, installation archive evidence, roadmap item 10, and the current Toolkit Sync helper/skill/tests; record the exact retained behavior and every changed contract.
- [ ] 1.3 Recheck Git status and overlap with the complete unexecuted `strengthen-project-exploration` plan; require upgrade to execute first against the current accepted payload and record that exploration must later requalify, without editing that separate change.
- [ ] 1.4 Inventory the current nine custom and ten generated workflows, installation plan/state v1 fixtures, Finance provenance, and test commands so later dynamic-inventory claims do not depend on stale counts or memory.

## 2. Generalize target identity and worktree selection

- [ ] 2.1 Implement a tagged target identity that accepts one safe canonical GitHub remote or no remote, keeps the trusted source identity exact, rejects unsafe/ambiguous target remotes, and never creates or edits remote configuration.
- [ ] 2.2 Version installation execution/public/envelope and installed-state schemas for local-only target identity without persisting or hashing target/worktree roots as public identity; retain read-only v1 interpretation.
- [ ] 2.3 Remove Finance worktree/branch defaults from generic helper and CLI paths; require explicit absolute worktree root and new branch inputs, validate them before planning, and pass Finance's recorded values only in its acceptance route.
- [ ] 2.4 Update install assessment/apply replay to bind target identity class, remote snapshot, explicit worktree/branch, primary root, common Git directory, and unchanged primary state in the private plan.
- [ ] 2.5 Add focused identity and worktree tests covering local-only targets, safe GitHub targets, later remote addition, unsafe/multiple remotes, source/target equality, absent/occupied worktrees, existing branches, and preservation of primary remotes/configuration.
- [ ] 2.6 Add disposable integration cases proving both a newly committed local-only repository and an existing clean repository reach read-only `clean-install` assessment and approved installation without a hosted target.

## 3. Add privacy-gated upgrade discovery and dispositions

- [ ] 3.1 Add content-free upgrade inventory for repository-relative path, entry type, size, mode needed for safety, and tracked/ignored/untracked status while excluding file bytes, text, hashes, Git internals, dependencies, caches, and product data.
- [ ] 3.2 Define and validate an inspection manifest that binds the exact owner-approved search patterns, roots, exclusions, candidate-selection rule, content paths, output handling, and source/target state.
- [ ] 3.3 Update `osgk-toolkit-sync` to present inventory first, request exact read Direction, perform only approved searches and content reads, and record private observations without granting write authority.
- [ ] 3.4 Combine known current/legacy predicates with agent-proposed relationships, and make the helper reject a candidate set that omits an inventoried plausible path without an explicit explanation.
- [ ] 3.5 Implement complete `preserve`, `replace`, `remove`, `merge`, and `unresolved` disposition validation with ownership evidence, successor/retirement, exact effects, order, proof, recovery, and limitations.
- [ ] 3.6 Permit deterministic managed-block composition and exact approved result bytes only; preserve unresolved or project-owned overlaps and add no generic merge engine or compatibility table.
- [ ] 3.7 Add unit and disposable-repository tests for withheld/narrowed read approval, unapproved content protection, unexpected candidates, incomplete/duplicate dispositions, ambiguous ownership, exact merge inputs, ignored content, and callback-neutral inspection. Record Automated Evidence 1.

## 4. Add canonical upgrade planning and approved apply

- [ ] 4.1 Implement identity-linked inventory, inspection, private execution, public plan, and apply-result packet schemas using stable canonical encoding and private/public allowlists.
- [ ] 4.2 Bind immutable incoming source, target and remote state, inspected candidates, complete dispositions, ordered writes, exact worktree, runtime, payload, tools/roots, validation, checkpoint, recovery, and fixed assessment time into upgrade plans.
- [ ] 4.3 Add `upgrade-plan` validation that writes neither repository and refuses an apply-ready result until every candidate and operation has complete proof and one permitted disposition.
- [ ] 4.4 Add `upgrade-apply` replay that recomputes every bound input, refuses any inventory/inspection/plan drift before writes, and performs only exact approved operations in the approved linked worktree.
- [ ] 4.5 Reuse incoming tracked regular payload derivation, canonical managed-block composition, exact OpenSpec preflight, isolated supported update, generated-workflow preservation, and dynamic canonical custom-skill projection.
- [ ] 4.6 Implement exact tracked-object, planned-byte, index-blob, scoped-diff, untracked/ignored-effect, primary-checkout, and worktree preservation proof across current, bounded legacy, and recoverable partial inputs.
- [ ] 4.7 Write successful installation state v2 last with prior public state when valid, truthful legacy/damaged transition limits, incoming provenance, public plan, runtime, inventories, and validation; never fabricate predecessor success.
- [ ] 4.8 Preserve a complete failure ledger and retained worktree, expose only `retain-and-inspect` or later exact approved recovery, and prohibit automatic destructive cleanup, retry, push, or publication.
- [ ] 4.9 Add delayed replay, drift, collision, hostile Git, payload type/link, generated/projection shape, partial failure, installed-state-last, preservation, recovery, and v1-to-v2 integration tests. Record Automated Evidence 2.

## 5. Publish and test the three-path quickstart

- [ ] 5.1 Add `.openspec-kit/docs/getting-started.md` with prerequisites, placeholders, working directories, copyable terminal commands, exact agent prompts, expected results, approval stops, and next steps for local creation/install, existing clean install, and current/legacy/partial upgrade.
- [ ] 5.2 Make the local-project commands initialize a genuine repository, create an initial tracked file and commit, require no GitHub remote, keep the trusted source clone separate, and require explicit worktree/branch choices.
- [ ] 5.3 Make the existing-project and upgrade command paths verify clean Git state, preserve existing remotes without requiring one, select the correct assessment mode, and stop before every unapproved read or write.
- [ ] 5.4 Update `.openspec-kit/docs/toolkit-installation.md` for tagged target identity, explicit worktree selection, the high-level assessment/apply sequence, and the staged upgrade handoff; add a focused upgrade guide if complete upgrade detail would overload the quickstart.
- [ ] 5.5 Update `.openspec-kit/README.md`, root `README.md`, and `docs/README.md` so prospective owners can find the quickstart while source-maintainer and installed-user orientation remain distinct.
- [ ] 5.6 Add a documentation test that extracts every command block marked runnable, substitutes disposable roots, executes it through its safe assessment boundary, and fails on remote creation, source/target nesting, hidden worktree defaults, or mismatched expected state. Record Automated Evidence 3 and the documentation portion of Automated Evidence 5.
- [ ] 5.7 Run one isolated `fresh-reader` check on the actual quickstart, installation/upgrade guide, and entry passages; disposition every comment without changing approved behavior and prepare Human Acceptance 1–2 observations without claiming acceptance.

## 6. Complete and checkpoint source delivery before real targets

- [ ] 6.1 Run focused Toolkit Sync, distribution, quickstart-command, link, strict UTF-8, managed-block, installed-state allowlist, and generated/custom inventory checks; resolve only in-plan source defects.
- [ ] 6.2 Run `node --test tests/*.test.mjs`, strict validation for `add-toolkit-upgrade`, structured delta inspection, exact OpenSpec preflight, repository link checks, and `git diff --check`; record commands, outputs, claims, paths, and limitations as Automated Evidence 5.
- [ ] 6.3 Map every added/modified requirement and proposal evidence label to implementation paths and observed checks, confirm no target access or external effect has occurred, and record any unresolved source limitation.
- [ ] 6.4 Create and verify the immutable source-ready execution checkpoint before any real target assessment depends on it; preserve its commit/tree and stop for the first exact target-access decision.

## 7. Prove normal upgrade in Finance under separate authority

- [ ] 7.1 Present the exact Finance target, immutable source checkpoint, content-free metadata scope, primary checkout/worktree effects, privacy boundary, and stop behavior; obtain separate read-only target access Direction before reading Finance.
- [ ] 7.2 Run fresh content-free Finance inventory and exact runtime admission, present the proposed search/content scope, and stop until the owner gives exact read Direction.
- [ ] 7.3 Perform only approved Finance inspection, create complete candidate dispositions and both upgrade plan identities, present every write/validation/checkpoint/recovery effect, and stop until exact apply Direction.
- [ ] 7.4 Apply the unchanged approved Finance plan in its exact approved upgrade worktree, validate incoming payload/runtime/workflows and preservation of accepted dashboard/Git state, create the explicit-path local checkpoint, and report failure honestly if any step does not pass.
- [ ] 7.5 In a fresh selected-agent session, verify runtime and generated/custom skill discovery; stop until the owner separately authorizes one legitimate governed Finance action, then record only the authorized result and no inferred product authority.
- [ ] 7.6 Link the immutable source, Finance baseline, public plan, upgrade checkpoint, observations, limitations, and recovery state into source evidence without recording private roots or contents. Record the normal-target portion of Automated Evidence 4 and prepare Human Acceptance 2–3 observations.

## 8. Prove the bounded Roadmap Kit 0.2.0 upgrade under separate authority

- [ ] 8.1 Present the exact `finance-tracker` target, immutable source checkpoint, content-free repository-wide metadata inventory, privacy boundary, and stop behavior; obtain separate read-only target access Direction before reading it.
- [ ] 8.2 Run only the approved content-free inventory, present exact broad text-search and candidate-content scope for `.roadmap-kit`, old skills/standards/scripts/templates, instructions, active roadmap/OpenSpec state, code, data, docs, CI, and Git state, and stop until exact read Direction.
- [ ] 8.3 Perform only approved searches and reads, use agent judgment to enumerate every plausible candidate, assign complete preserve/replace/remove/merge/unresolved dispositions, and preserve ambiguous or project-owned state.
- [ ] 8.4 Present the one bounded legacy plan, both identities, every path/effect, proof, worktree, validation, limitation, checkpoint, and recovery choice; stop until exact apply Direction and refuse any material target drift.
- [ ] 8.5 Apply the unchanged approved plan in the exact worktree, prove active objective/change, local guidance, code, data, documentation, CI, remotes, history, and primary checkout are preserved, write truthful v2 installed state last, and checkpoint only approved paths.
- [ ] 8.6 In a fresh selected-agent session, verify runtime and workflow discovery; stop until the owner separately authorizes one legitimate governed action, then record no compatibility promise beyond this observed Roadmap Kit 0.2.0 state.
- [ ] 8.7 Link the immutable source, legacy baseline, public plan, target checkpoint, observations, limitations, and recovery state into source evidence without private paths or contents. Complete Automated Evidence 4 and prepare Human Acceptance 2–3 observations.

## 9. Finalize delivery evidence

- [ ] 9.1 Re-run every source check whose assumptions changed after real-target findings, repeat target proof only where a source correction invalidated it, and never amend an immutable source checkpoint on which a target depends.
- [ ] 9.2 Complete `evidence.md` with terminal results for Automated Evidence 1–5, requirement/task mapping, exact source and target checkpoints, approval provenance, privacy limits, recovery state, and every delegated/not-applicable/waived result without claiming Human Acceptance.
- [ ] 9.3 Confirm all tasks are complete, source and linked target states are reviewable, no unrelated active-change path changed, and no completion, archive, roadmap transition, target cleanup, push, publication, or deployment occurred.
