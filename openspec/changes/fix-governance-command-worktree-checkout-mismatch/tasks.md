# Tasks

## 1. Diagnose the mismatch

- [x] 1.1 In `.openspec-kit/lib/agent-action-runtime/session.mjs`, move the `realpath` comparison out of the combined condition and return the checkout-mismatch reason and `checkoutMismatch: {sessionCwd, root}` exactly as in design Decision 1. Leave other reasons unchanged. Proof: 1.3.
- [x] 1.2 In `.openspec-kit/lib/agent-action-runtime/interfaces.mjs` `beginConfirmationAttempt`, attach `code` and, for a checkout mismatch, `fix: native.reason` to the existing `osgk-confirmation-transport-unqualified` error (Decision 2). Proof: 1.3.
- [x] 1.3 In `tests/agent-action-runtime.test.mjs`, extend the `cwd:'/another'` assertion, assert the rendered "History recorded: false." reason once, and add the `beginConfirmationAttempt` case from Decision 4. Run `node --test tests/agent-action-runtime.test.mjs` and record the result in `evidence.md`.

## 2. State the rule

- [x] 2.1 Revise line 6 of `.openspec-kit/templates/agents-block.md` per Decision 3. Do not hand-edit the root `AGENTS.md` managed block.
- [x] 2.2 Add the one sentence to `.openspec-kit/standards/workflow-rules.md` per Decision 3.
- [x] 2.3 Append the exception clause in `.agents/skills/osgk-roadmap-develop/SKILL.md` and `.openspec-kit/standards/harness-workspaces.md` per Decision 3.
- [x] 2.4 Run `node .openspec-kit/bin/generate-agent-action-catalog.mjs` once to regenerate the root `AGENTS.md` block and catalog pages; commit its output unedited.
- [x] 2.5 Run the same-context rewrite over the revised sentences, changing wording only.

## 3. Validation and evidence

- [x] 3.1 Run `openspec validate fix-governance-command-worktree-checkout-mismatch --strict`, `git diff --check`, `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` and the full `./osgk-test`. Record the results in `evidence.md`, citing the 1.3 mismatch case as the regression for the 2026-10-16 roadmap setup failure.

## 4. Session checkout in governance instructions (CR-2)

- [ ] 4.1 Apply design Decision 5: add `worktree.identity` to `governance/establish-frame.yaml` and `governance/continue-frame.yaml`, and revise the submission step of `procedures/establish-frame.md` and `procedures/continue-or-modify-frame.md` to name it. Proof: 4.4.
- [ ] 4.2 Add the missing comma in `.openspec-kit/templates/agents-block.md` ("...even when work happens in a worktree, and follow its returned procedure"). Do not hand-edit root `AGENTS.md`.
- [ ] 4.3 Run `node .openspec-kit/bin/generate-agent-action-catalog.mjs` once and commit its output unedited.
- [ ] 4.4 In `tests/agent-action-runtime.test.mjs`, assert per Decision 5 that the served establish and continue text includes the Canonical worktree fact with the fixture path and that the submission step names it. Run `node --test tests/agent-action-runtime.test.mjs`, strict validation, `git diff --check`, generator `--check` and `./osgk-test`, and record the results in `evidence.md`.
- [ ] 4.5 Live check (Decision 5) in this change's Pi session, after the 4.1–4.4 checkpoint:
  - Create a temporary detached linked worktree of that commit outside the repository.
  - Run its `osgk governance.confirm-frame`, and observe the checkout-mismatch refusal naming both paths and that no attempt was written.
  - Remove the worktree and confirm with `git worktree list`.
  - Observe the next injected context showing this worktree's Canonical worktree path.
  - Record it as Automated Evidence 3. Make no other effect.
