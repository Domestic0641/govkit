# Tasks

This plan grants no execution authority; Change Execute requires separate
authorization. All work runs on Linux; no Windows host action is included.
Each edit follows [design.md](design.md#decisions).

## 1. Restore and add the rule

- [x] 1.1 Restore the Decision 2 paths to `4bf8cfcc` (`git restore --source=4bf8cfcc -- <paths>`), preserving the merged model-role updates; verify `git diff 4bf8cfcc -- <paths>` is empty.
- [x] 1.2 Add the Decision 1 sentence to `.openspec-kit/templates/agents-block.md`, run the generator, and verify `--check`.
- [x] 1.3 Apply the same-context rewrite to the sentence; verify meaning is unchanged.

## 2. Evidence

- [x] 2.1 Run Automated Evidence 2 and record results in `evidence.md`.
- [x] 2.2 Run Manual Check 2 and record prompts, transcripts, verdicts and the scratch worktree state in `evidence.md`.

## Workflow follow-up

- Human Acceptance 1 is presented after Change Review.
