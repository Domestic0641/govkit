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
