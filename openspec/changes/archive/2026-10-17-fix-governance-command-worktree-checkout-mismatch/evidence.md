# Execution evidence

## Documentation

- Task 2.1: revised only `.openspec-kit/templates/agents-block.md`; the instruction names the session-start checkout and preserves the fallback procedure. Root output is reserved for task 2.4.

- Task 2.2: the shared placement rule now explicitly keeps governance commands in the session-start checkout. The roadmap worktree exception is unchanged.

- Task 2.3: both roadmap instructions now carry the same governance-command exception; worktree execution and the startup-cwd exception remain unchanged.

- Task 2.4: ran `node .openspec-kit/bin/generate-agent-action-catalog.mjs` once. It regenerated `AGENTS.md` and `.openspec-kit/docs/generated/governance-actions.html`; neither output was hand-edited. The final Execute checkpoint remains pending runtime proof.

- Task 2.5: same-context rewrite compared the actual template, shared rule, roadmap skill and Harness passages. Retained “the root of the checkout where the session started” rather than “session checkout” because the shorter phrase obscures the distinction. All four sources preserve their existing procedure and worktree exception; generated copies are unedited. Evidence wording was also tightened without changing results or limitations.

## Pending runtime proof

- Tasks 1.1 and 1.2: implemented the reviewed split comparison and transport fix. A direct comparison and error properties are sufficient; no new abstraction or state is needed. Syntax checking of `session.mjs` passed. Required task 1.3 proof remains pending; these tasks are not complete.
- Task 1.3: `node --test tests/agent-action-runtime.test.mjs` stopped before tests ran: `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`. This worktree has no `node_modules`. No dependencies were installed. The repository's README requires local dependency preparation and says those instructions do not authorize installation.
- The existing `/another` assertion remains. Added mismatch assertions use the existing real temporary directory because a nonexistent path exercises the unchanged unavailable-context reason, not a comparison between real directories. The added transport case uses a private temporary directory and restores environment variables and removes that directory in `finally`.

## Validation

- Task 3.1 (partial): `openspec validate fix-governance-command-worktree-checkout-mismatch --strict`, `git diff --check`, and `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` passed. Syntax checks passed for both runtime modules and the revised test file.
- `./osgk-test` passed: 88 tests, zero failures or skips. This default suite does not replace the separately required native action-runtime test.
- Regression for the 2026-10-16 roadmap setup failure: the task 1.3 additions assert both checkout paths, the re-run instruction, unchanged malformed-envelope reason, rendered history reason, transport error code/fix and absence of an attempt. Execution remains unverified because the local Pi dependency is missing. Tasks 1.1, 1.2, 1.3 and 3.1 remain unchecked.
- Next prerequisite: permission to prepare this worktree's declared dependencies with `npm install --ignore-scripts --package-lock=false --no-audit --no-fund`, then rerun the focused test and affected validation. No global install, trust change, extension reload, remote host or model call is needed.
- Independent review, Human Acceptance and the final Execute checkpoint remain pending. No safe independent delivery task remains while the required runtime proof is unavailable.

## Resumed execution: approved dependency preparation

The owner approved the exact worktree-local npm command after the initial test could not start. `npm install --ignore-scripts --package-lock=false --no-audit --no-fund` installed 128 packages; no tracked package or lockfile changed. No global installation, trust change, reload or remote-host action occurred.

### Automated Evidence 1: Checkout mismatch diagnosis and refusal

`node --test tests/agent-action-runtime.test.mjs` passed: 106 tests, zero failures or skips (73.6 seconds). The extended existing native-context case proves the distinct reason, both real checkout paths, unchanged malformed-envelope reason, rendered history diagnostic, transport code/fix and no attempt written. This is the regression for the 2026-10-16 roadmap setup failure. Tasks 1.1, 1.2 and 1.3 are complete. It is synthetic local runtime proof, not a live model or Windows-host qualification.

Earlier missing-dependency observations remain historical, superseded by this successful focused run. Review and Human Acceptance remain pending.

### Automated Evidence 2: Delivery validation

After dependency preparation, strict OpenSpec validation, `git diff --check`, generator `--check` and the full planned `./osgk-test` command passed (88 tests, zero failures or skips). Together with Automated Evidence 1, this completes task 3.1. These observations supersede earlier pending-proof statements; they do not establish independent review or Human Acceptance.

Same-context rewrite reconciliation: tightened the resumed execution and validation entries to separate the historical setup failure from current passing proof. Preserved commands, counts, scope and limitations; no protected plan wording changed.

## Execute handoff scope

Run: Execute in Pi session `01a146a5-aca7-735d-afb3-2113b1a375af`, change `fix-governance-command-worktree-checkout-mismatch`. Immutable reviewed-plan base/predecessor: `9be466b4cb6a4dfc0a5ee433fbd7632afe6a1913`. One `execute: diagnose governance checkout mismatch` checkpoint contains the two runtime modules, existing runtime test, template/shared workflow/Harness/roadmap skill text, generated AGENTS/catalog output, tasks and this evidence record. No accepted spec, roadmap, package declaration, lockfile, installation configuration or unrelated path changed.

Effects: only a distinct checkout mismatch result and transport fix, plus instructions identifying the session-start checkout. Session binding, other identity failures and transport refusal remain. No new state or abstraction. Evidence dependencies are the existing native SDK fixture and locally installed declared Pi 0.84.4 dependency. Tests are local synthetic proof; live model, Windows and Human Acceptance claims are not made. Independent review must assess the whole first delivery; no previous implementation review exists. No remaining Execute task or known blocker.

## Change Review verification (planner session, 2026-10-16)

Reran at checkout `374d54e7` (delivery `ef473756` plus review-record commit), using the worktree-local dependencies installed earlier:

- `node --test tests/agent-action-runtime.test.mjs`: 106 pass, 0 fail or skip. Confirms Automated Evidence 1.
- `./osgk-test`: 88 pass, 0 fail or skip. `openspec validate --strict`: valid. `git diff --check 9be466b4 HEAD`: clean. Generator `--check`: passed. Apply status: 9/9 tasks complete. Confirms Automated Evidence 2.
- Limitations are unchanged: this is synthetic local proof only, with no live-model or Windows-host claim. Stage 1 was context-integrated by owner waiver.

## Execution resumed for CR-2 (Decision 5)

- Task 4.1: added `worktree.identity` to the `facts` list of `establish-frame.yaml` and `continue-frame.yaml`, after `git.branch-target`, and revised the submission step of `establish-frame.md` (step 2) and `continue-or-modify-frame.md` (step 3) to name the Canonical worktree (`worktree.identity`) path. No new fact, presenter, input or placeholder was added.
- Task 4.2: added the missing comma in `.openspec-kit/templates/agents-block.md`. The root `AGENTS.md` block was not hand-edited.
- Task 4.3: ran `node .openspec-kit/bin/generate-agent-action-catalog.mjs` once. It regenerated `AGENTS.md`, `.openspec-kit/docs/generated/governance-actions.html` and the generated action-family review pages; none was hand-edited.
- Same-context rewrite: compared the revised template sentence and both revised procedure sentences with alternatives. Both submission sentences keep their original verbs: each already names the command, the exact root, the worktree exception and the canonical-arguments reference in one sentence, and Decision 5 fixes the location clause used here, so no alternative was clearer. The comma-only template sentence was retained because task 4.2 authorizes only that punctuation fix. This record was tightened for directness without changing any command, count, result or limitation.

### Automated Evidence 1-2 (rerun) and Decision 5 render proof

- `node --test tests/agent-action-runtime.test.mjs` passed: 106 tests, zero failures or skips. The extended existing fact-presentation assertion proves the served `governance.establish-frame` and `governance.continue-frame` text includes the "Canonical worktree" fact with the fixture checkout path and that each submission step names it; the frame-selector test asserts both actions declare `worktree.identity` and that each procedure body names the canonical worktree. This reruns Automated Evidence 1 with the CR-2 additions.
- Two in-scope corrections were needed. The existing visible-fact edit test now replaces the three-line facts list, because its two-line pattern left invalid YAML once the fact was added. The new served-text assertion sits on the existing fact-presentation test, because a successful `establish` serves `governance.after-validation` rather than the frame instructions.
- `openspec validate fix-governance-command-worktree-checkout-mismatch --strict` valid; `git diff --check` clean; `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` passed; `./osgk-test` passed (88 tests, zero failures or skips). This reruns Automated Evidence 2. Automated Evidence 3 remains the task 4.5 live check.

### Automated Evidence 3: Live checkout-mismatch refusal and canonical worktree fact (task 4.5)

Ran after the first `execute:` checkpoint `f1a5b0eb`. This record was then folded into that same delivery by amendment; the final `execute:` checkpoint is the commit that carries this record, and `f1a5b0eb` is the tree the check actually exercised.

- Created a temporary detached linked worktree outside the repository: `git worktree add --detach /tmp/osgk-live-check-AUwLb6 f1a5b0eb`.
- Ran that worktree's own command from this change's Pi session. It refused with `osgk-confirmation-transport-unqualified` and the fix "Checkout mismatch: this session is bound to /home/ubuntu/.paseo/worktrees/2zzjpg1o/fix-governance-command-worktree-checkout-mismatch, but this command ran in /tmp/osgk-live-check-AUwLb6. Re-run governance commands from /home/ubuntu/.paseo/worktrees/2zzjpg1o/fix-governance-command-worktree-checkout-mismatch; keep worktree work in the worktree by command working directory.", with `"effects":[]`. Both paths are named, so the 2026-10-16 misdiagnosis no longer follows from this output.
- No attempt was written: `git worktree remove` of the temporary worktree succeeded without `--force`, which Git permits only for an unmodified worktree.
- Removed the worktree and confirmed with `git worktree list`: no temporary worktree remains, and at that moment this change's worktree sat at `f1a5b0eb` on `change/fix-governance-command-worktree-checkout-mismatch`.
- Observed the served governance instructions from this session's checkout. Step 2 reads "Use `./osgk governance.confirm-frame establish` from the root at the Canonical worktree (`worktree.identity`) path, even when other work happens in a worktree ...", and the Facts section shows "Canonical worktree (`worktree.identity`)" with Path `/home/ubuntu/.paseo/worktrees/2zzjpg1o/fix-governance-command-worktree-checkout-mismatch`. This is the instruction text the Pi extension injects. The same response reports the intended source-identity re-establishment (`d9d00dae` to `48106f1f`); the frame was re-established under the same owner authority, and no other effect was made.
- Limitation: local Pi and CLI observation only; no remote-host, Windows or Human Acceptance claim is made.

## Change Review verification (presiding session, Round 4, automatic re-entry)

Independent verification at the delivered tip `406110ab` (immutable reviewed-plan base `77ace254`), using the worktree-local declared dependencies installed earlier:

- `node --test tests/agent-action-runtime.test.mjs`: 106 pass, 0 fail or skip. Confirms Automated Evidence 1, including the Decision 5 fact and procedure assertions.
- `./osgk-test`: 88 pass, 0 fail or skip. `openspec validate --strict`: valid. `git diff --check`: clean. Generator `--check`: passed. Apply status: 14/14 tasks complete.
- Automated Evidence 3 was observed live at `f1a5b0eb`; `git diff f1a5b0eb 406110ab` changes only `evidence.md` and `tasks.md`, so the verified code is the delivered code.
- Limitations are unchanged: synthetic local runtime proof plus one local live refusal observation; no live-model beyond this session, no Windows-host and no Human Acceptance claim.

### Review scope packet (frozen, Round 4)

- Target: change `fix-governance-command-worktree-checkout-mismatch`, branch `change/fix-governance-command-worktree-checkout-mismatch`.
- Immutable reviewed-plan base: `77ace254`; delivered checkpoint: `406110ab`; 13 changed paths, clean.
- Changed surfaces: both governance action definitions, both procedures, the AGENTS template plus generated `AGENTS.md` and catalog/review pages, the runtime test, and this change's `tasks.md`/`evidence.md`.
- Preserved: Decisions 1-4 delivery, the strict session-to-checkout binding, the other refusal reasons, and the CR-0 evidence.
- Uncovered by this delivery: nothing known. Review is read-only; it made no repository mutation beyond these two record files.

### Automated Evidence 3 addendum: the injected context, provenance-corrected

Review-owned correction: an earlier version of this section said the injection had been "directly observed". It had not been, and that claim is withdrawn. What is established:

- The governance guidance is delivered as request-only model-bound context (`display: false`), not a conversation row. This session's history contains 8 `osgk.action` entries and 5 `osgk.cgf-delivery` receipts and no `osgk.cgf` custom-message row, and the action entries capture the rendering as digest-only (`output.capture: "digest-only"`, scope `runtime-rendered-instructions`). The injected text therefore cannot be read back from session history.
- The rendering is visible in two reproducible places. The owner supplied the injected text from the session, and it is identical to the served text this review observed directly by running `./osgk governance.confirm-frame` in the session's checkout: step 3 names the Canonical worktree (`worktree.identity`) path while keeping the worktree exception, and the Facts section shows Canonical worktree = `/home/ubuntu/.paseo/worktrees/2zzjpg1o/fix-governance-command-worktree-checkout-mismatch`.
- The owner reports the injection is not user-visible, which matches `display: false` and the accepted requirement "Automatic Governance guidance remains model-only context".

No delivery code or document changed with this correction.

## Completion rehearsal blocked by current default

Accepted checkpoint A: `707f18af24c536043198158fc89a332dbbe25ca7`. HA-1 and HA-2 are accepted as delivered, as recorded in findings.md (owner: "I'll accept it as it is"). The owner authorized completion and subsequently instructed that the integrated result must leave main's generated HTML unchanged. That exception does not waive specification conflicts or the required passing archive rehearsal.

Fresh OpenSpec 1.14.1 preflight passed; planning is complete, all 14 tracked tasks are done, and strict change validation passed. The initial GitHub policy report was direct-eligible; no integration occurred.

Published main advanced from `abc04f0d7a502f91899b2efee0b0c30605e475a8` to qualified target T `fd5be7f7ba96d94960614a236bc862e824aafaee`. Ran `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change fix-governance-command-worktree-checkout-mismatch --target-ref fd5be7f7ba96d94960614a236bc862e824aafaee --json`. Result: `merge-conflict`, exit 1. Reported paths:

- `.openspec-kit/docs/generated/governance-actions.html`
- `openspec/specs/agent-action-runtime/spec.md`

Raw merge diagnostics reported content conflicts in both paths, with automatic merging of interfaces.mjs, session.mjs, harness-workspaces.md and agent-action-runtime.test.mjs. The rehearsal's temporary copy was disposable; no real archive or accepted-spec synchronization occurred. No HTML, roadmap, implementation, branch, integration or remote publication mutation occurred. No completion checkpoint C or merge M exists. The active change, accepted checkpoint and Paseo workspace are retained.

Recovery route: Change Execute incorporates current T under qualified correction authority, preserving the owner's HTML limit; Change Review requalifies affected proof and acceptance before Change Complete retries. Do not bypass the rehearsal or resolve the spec conflict within completion.

## Authorized changed-base correction

Owner authorized fixing the conflict and finishing. Incorporated published main `fd5be7f7ba96d94960614a236bc862e824aafaee` with a no-fast-forward merge, preserving the relied-upon accepted checkpoint. The only textual conflict was generated governance-actions.html; resolved with main's exact bytes under the owner's instruction not to change that file. Accepted specs are imported unchanged from main; this change's delta remains active for transactional archive synchronization. No implementation conflict required manual resolution.

Focused runtime tests passed: 107 tests, zero failures or skips. `./osgk-test` passed: 89 tests, zero failures or skips. Strict change validation passed. Generator --check reports only governance-actions.html drift: this check is waived for that file by the owner's exact keep-main instruction, not passed; the generated catalog can be stale. Raw cached whitespace checking reported only immutable Windows evidence logs imported from main; those bytes were retained unchanged. Ordinary correction evidence passes whitespace checks.

Rewrite reconciliation: simplified the correction explanation to distinguish imported main history, the exact HTML exception, passing runtime proof and the known generated-catalog limitation. Commands, counts and authority boundaries retained.

## Bounded review and renewed completion guard

Reviewed corrected delivery `c55f66dc` against main `fd5be7f7` and the prior accepted delivery. Automated Evidence 1-2 remain supported within tested local conditions (107 runtime tests and 89 default tests pass); Automated Evidence 3 and HA-1/HA-2 remain valid for the unchanged mismatch behavior and instruction sources. No Windows or additional live-model claim is made. HTML generation checking is waived only for the owner-preserved HTML file; drift is not a pass. Review found no other blocking issue.

Archive rehearsal against `fd5be7f7ba96d94960614a236bc862e824aafaee` passed after default incorporation: synchronized-specs and prospective-integration whitespace checks both returned status 0, with no findings. Standalone roadmap status preparation is a no-op. Roadmap and improvement trees equal main, and the plan used no improvement packet; no separate strategic follow-up is required. The active change has no Markdown link/image destinations requiring relocation, and repository search found no external incoming active-change link or executable dependency.

Rewrite reconciliation: shortened the review and completion explanations while preserving the exact compared revisions, passing proof, HTML waiver, existing acceptance and local-only observation limits.

## Completion transaction

Renewed accepted base A: `07e9a921a8dcf0bc05852122fe0ffe9ad480e893`; original accepted checkpoint `707f18af` remains reachable and unchanged. Target T: `fd5be7f7ba96d94960614a236bc862e824aafaee`. Repeated rehearsal at A passed with zero synchronized-spec or prospective-tree whitespace findings. The single real archive transaction succeeded without warnings: archive `2026-10-17-fix-governance-command-worktree-checkout-mismatch`, specsUpdated true, two requirements added, none modified/removed/renamed.

Verified accepted `agent-action-runtime` spec retains main's requirements and adds exactly the two accepted delta requirements and their scenarios. Strict accepted-spec validation passed all 24 specifications. The active change directory is absent and all eight artifacts are in the reported archive. No Markdown link rewrite or roadmap effect was needed. Generated HTML remains main's exact bytes under owner direction.

Completion checkpoint C contains only this archive move, spec synchronization and completion evidence. Planned integration is a no-fast-forward merge M with first parent T and second parent C, followed by one balanced-policy default publication after fresh policy/ref checks. No integration/publication success is claimed here before execution; verified refs and the final response report those later results without a post-merge evidence successor. Paseo workspace `wks_9136bad35722557e`, its occupied worktree and branch are retained; no workspace archival or branch release is authorized.
