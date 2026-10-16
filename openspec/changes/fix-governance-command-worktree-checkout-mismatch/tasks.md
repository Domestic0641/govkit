# Tasks

## 1. Diagnose the mismatch

- [ ] 1.1 In `.openspec-kit/lib/agent-action-runtime/session.mjs`, move the `realpath` comparison out of the combined condition and return the checkout-mismatch reason and `checkoutMismatch: {sessionCwd, root}` exactly as in design Decision 1. Leave other reasons unchanged. Proof: 1.3.
- [ ] 1.2 In `.openspec-kit/lib/agent-action-runtime/interfaces.mjs` `beginConfirmationAttempt`, attach `code` and, for a checkout mismatch, `fix: native.reason` to the existing `osgk-confirmation-transport-unqualified` error (Decision 2). Proof: 1.3.
- [ ] 1.3 In `tests/agent-action-runtime.test.mjs`, extend the `cwd:'/another'` assertion, assert the rendered "History recorded: false." reason once, and add the `beginConfirmationAttempt` case from Decision 4. Run `node --test tests/agent-action-runtime.test.mjs` and record the result in `evidence.md`.

## 2. State the rule

- [ ] 2.1 Revise line 6 of `.openspec-kit/templates/agents-block.md` per Decision 3. Do not hand-edit the root `AGENTS.md` managed block.
- [ ] 2.2 Add the one sentence to `.openspec-kit/standards/workflow-rules.md` per Decision 3.
- [ ] 2.3 Append the exception clause in `.agents/skills/osgk-roadmap-develop/SKILL.md` and `.openspec-kit/standards/harness-workspaces.md` per Decision 3.
- [ ] 2.4 Run `node .openspec-kit/bin/generate-agent-action-catalog.mjs` once to regenerate the root `AGENTS.md` block and catalog pages; commit its output unedited.
- [ ] 2.5 Run the same-context rewrite over the revised sentences, changing wording only.

## 3. Validation and evidence

- [ ] 3.1 Run `openspec validate fix-governance-command-worktree-checkout-mismatch --strict`, `git diff --check`, `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` and the full `./osgk-test`. Record the results in `evidence.md`, citing the 1.3 mismatch case as the regression for the 2026-10-16 roadmap setup failure.
