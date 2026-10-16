# Tasks

This plan grants no execution authority; Change Execute requires separate
authorization. All work runs on Linux; no Windows host action is included.
Each edit follows [design.md](design.md#decisions); return to planning if an
edit would change that meaning.

## 1. Cleanup accepts `direct/*`

- [ ] 1.1 In `.openspec-kit/lib/branch-cleanup.mjs`, change `eligibleBranch` and the `CLEANUP_HELP` `Eligible:` line per design Decision 3; verify no other guard changes.
- [ ] 1.2 In `tests/branch-cleanup.test.mjs`, add `direct/a` to the accepted list and `direct` and `directx/a` to the rejected list, and add `direct/a` to the merged-branch removal fixture loop; run `node --test tests/branch-cleanup.test.mjs` (Automated Evidence 1).

## 2. Route rule and consumers

- [ ] 2.1 Add `## Isolate DIRECT side work during a governed change` to `.openspec-kit/standards/workflow-rules.md` with the five points of Decision 1; verify DIRECT with no active change is stated as unchanged.
- [ ] 2.2 Update `.openspec-kit/standards/operations-and-handoffs.md` per Decision 2 (family list in `### Assess and clean integrated residue` step 3; caller sentence in `### Integrate approved work directly`); verify both link to the workflow-rules section without restating it.
- [ ] 2.2a Add the placement sentence to `.openspec-kit/standards/harness-workspaces.md` *Classify target placement* per Decision 2; verify it links to the workflow-rules section and that `agent-action-runtime`'s *Non-frame direct work* scenario needs no change.
- [ ] 2.3 Add the DIRECT guidance sentence to `.openspec-kit/templates/agents-block.md` per Decision 2, run `node .openspec-kit/bin/generate-agent-action-catalog.mjs`, and verify root `AGENTS.md` matches with `--check`.
- [ ] 2.4 Apply the same-context rewrite to every edited prose target; verify meaning is unchanged.

## 3. Evidence

- [ ] 3.1 Run Manual Check 1 (scratch-repository rehearsal) in a temporary directory and record commands, tips, results, the cleanup release transport, operation ID and Paseo-membership source in `evidence.md`, including any limitation.
- [ ] 3.2 Run Automated Evidence 2 (`openspec validate isolate-direct-side-work --strict`, generator `--check`, `node --test tests/governance-fact-catalog.test.mjs tests/agent-action-runtime.test.mjs tests/branch-cleanup.test.mjs`, `git diff --check`) and record results in `evidence.md`.

## Workflow follow-up

- Human Acceptance 1 is presented after Change Review.
- After completion, observe the next real DIRECT side fix during a change.
