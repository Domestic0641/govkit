## 1. Correct recognized-current ownership validation

- [ ] 1.1 Refactor v1 and v2 predecessor verification in `.openspec-kit/bin/toolkit-sync.mjs` so whole-path drift checks exclude only root `AGENTS.md`, while checkpoint identity verification remains exact.
- [ ] 1.2 Validate the checkpoint and current root instruction files through one exact managed-block boundary routine, require the predecessor block to match its canonical source, and reject missing, duplicate, malformed, ambiguous, or changed blocks before plan creation.
- [ ] 1.3 Keep the complete current `AGENTS.md` bound to the assessment manifest, target commit/tree, plan identities, and apply replay; correct the writer so it replaces only the block and preserves every prefix and suffix byte without adding a final newline or normalizing surrounding whitespace.
- [ ] 1.4 Preserve v1 and v2 installed-state compatibility and clarify checkpoint-identity versus current-managed-surface semantics in code and safe diagnostics without adding a repair or migration path.

## 2. Add focused regression evidence

- [ ] 2.1 Extend `tests/toolkit-sync.test.mjs` with faithful v1 and v2 predecessors whose later commits change project-owned content before and after the block, including noncanonical whitespace and an end marker at EOF without a final newline; prove assessment, byte-exact apply, checkpoint verification, and repeat `already-current` behavior.
- [ ] 2.2 Add refusal cases for modified block bytes, missing, duplicate, reversed, or malformed markers, other managed-file drift, state/public-plan drift, generated or projected drift, dirty state, and assessment-to-apply `AGENTS.md` changes.
- [ ] 2.3 Extend repository-root bootstrap coverage only where needed to prove the ordinary interactive upgrade route exposes the corrected classification and retains exact approval, recovery, and no-remote-effect boundaries.
- [ ] 2.4 Run the focused toolkit-sync/bootstrap tests and inspect each diagnostic and changed-path result against the delta specification.

## 3. Keep contracts and guidance coherent

- [ ] 3.1 Update `docs/getting-started.md` and `docs/toolkit-setup.md` where necessary to state that recognized-current upgrades preserve project-owned root instructions and validate only the marked block as managed; revise `.openspec-kit/docs/getting-started.md` only if its installed-pointer text actually needs correction.
- [ ] 3.2 Update any directly conflicting source-maintainer guidance or structural documentation checks, without copying the complete ownership rule into unrelated documents.
- [ ] 3.3 Apply the documentation standard's in-context writing evaluation to every materially revised guidance passage and correct any first-pass comprehension problem without changing protected meaning.

## 4. Prove the complete upgrade workflow

- [ ] 4.1 Run strict OpenSpec validation, delta archive-applicability comparison, focused documentation/link/structure checks, `git diff --check`, and the complete fast and integration test inventories.
- [ ] 4.2 Create a disposable local clone of Dagster ETL checkpoint `6474bdf`, verify its observed v1.2.0 state and project-only `AGENTS.md` edit, and ensure the original checkout and all remotes remain unchanged.
- [ ] 4.3 Invoke the corrected repository-root installer in the disposable clone through assessment and exact approval, create and verify its one upgrade checkpoint, and prove the project-owned infrastructure rule is byte-identical outside the managed block.
- [ ] 4.4 Repeat the corrected installer against that disposable result and verify `already-current` performs no write, approval prompt, checkpoint, ref, remote, or worktree change.
- [ ] 4.5 Record every Automated Evidence and Human Acceptance obligation, actual command/result, safe source identity, limitation, and the original Dagster checkout non-mutation result in `evidence.md` for Change Review.
