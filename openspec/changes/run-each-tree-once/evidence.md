# Evidence: run-each-tree-once

## Helper (tasks 1.1-1.3, 4.1)

- 1.1 `reuse-practice-pass` key: `parseDeclaration` accepts boolean, default
  `reusePracticePass: true`, refuses non-boolean with `bad-reuse-practice-pass`.
  Proof: `node --import ./tests/support/git-isolation.mjs --test tests/integration-check.test.mjs` passes (19 tests, longest 1.3 s, file 5.3 s).
- 1.2 `decideReuse` and `runCheck({practice})`: conditions in the designed order. `git update-index` needs `-z` before `--index-info` (found while testing; fixed). Tests cover reuse, identical tree, and each fallback (`practice-unreadable` x2, `practice-unverified`, `practice-not-passed`, `target-changed`, `declaration-changed`, `opted-out`, `tree-differs:<path>` x2), no command run on reuse (marker absent), run on fallback (marker present).
- 1.3 CLI `--practice` (requires `--ref`), usage string, `reused from <id>` text never `pass`; `reuse: not applied (<reason>)` line on fallback. Tested via `runIntegrationCheckCli` output capture (`reused from`, no `pass`) and `parseRunArgs`; the `reuse: not applied` text line is not asserted (the record field is).

## Rehearsal listing (2.1, 4.2)

- `openspec-archive-rehearsal.mjs` adds `change` and `checkedTree` to `integrationCheck` (read through the temporary store before removal) and documents them in `--help`.
- `tests/openspec-archive-rehearsal-reuse.test.mjs` (1 test, 2.1 s, medium, no `TEST_LIMITS` entry): a real rehearsal with `--run-integration-check`; the real archive on the same inputs produces exactly the reported `treeId`, and `checkedTree` equals its `git ls-tree -r` rows. Evidence-only edits give `reused` (`only-evidence-differs`); an extra edit to the archived `proposal.md` gives `tree-differs:<path>`; no worktree left behind.
- Registered in `scripts/test-inventory.mjs` (`INTEGRATION_TEST_FILES`, `TEST_SIZES` medium); `docs/testing.md` rehearsal row (thirteen files, new test purpose) and `integration-check` row updated. `node scripts/test-rules.mjs --check`: `static check passed`.

## Live check (5.1)

Two fresh-agent runs on the revised step 11; both acceptance points met. Details, transcripts and limitations (no project extension in a scratch copy; hand-prepared helper outputs; one run per scenario): `evidence/live-check.md`.

## Why this repository's check stays correct with reuse on (5.2)

`scripts/pre-integration-check.mjs` `selectSuite` chooses the suite from `git merge-base HEAD refs/heads/<default>` and `git diff base <index tree>`; it skips tests only when every changed path is under `roadmaps/`, `improvements/`, `openspec/changes/` or `openspec-kit2/`. Observed once in each run context (local default branch `main` = `203b2f084`, the real T here):

- Practice context (detached worktree, `HEAD` = T): `merge-base HEAD refs/heads/main` = `203b2f084`.
- Final context (detached worktree at a throwaway commit with parents T and C = `4d54a1b87`): `merge-base HEAD refs/heads/main` = `203b2f084`.

The base is T in both, so the diff base is the same. The two trees differ only under `openspec/changes/archive/<date>-<name>/evidence*`, a skip prefix, so a path that forces `full` appears in both runs or in neither, and the suite selection is the same. The ratchet in `scripts/test-rules.mjs` uses the same merge-base. Reuse stays on for this repository. Limitation: this holds while the local default branch is the freshly qualified T, which Change Complete requires before the gate; a moved T falls back as `target-changed`.

## Final gates (5.3)

Run with the delivery staged (the check reads the index):

- `openspec validate run-each-tree-once --strict`: `Change 'run-each-tree-once' is valid`.
- `node scripts/test-rules.mjs --check`: `static check passed`.
- `node scripts/pre-integration-check.mjs`: exit 0, `mode=full base=203b2f084c9d5b82d9d3162b6d3b8a110e4193d0 (.agents/skills/osgk-change-complete/SKILL.md is outside the untested paths)`; lane 47.0 s of 300 s budget; new rehearsal test file 2.6 s of 60 s. (An earlier run with nothing staged chose `skip` because the index was unchanged; it is not counted.)

## Documentation reconciliation

New or revised durable text (the testing standard's pre-integration bullet and **Rerun**, Change Complete steps 5 and 11, the pre-integration reference page, `docs/testing.md` rows, rehearsal `--help`) was authored from the design in this session and reread for plain wording; meaning is unchanged from the reviewed design Decisions 5-6. The Documentation Plan's live check covered the agent-facing surfaces.

## Pre-integration check (step 11)

`./osgk integration-check run` on the staged delivery (tree `1b4c102488750f2adc442dbcd075077c79225949`, before this record): `status: pass`, exit 0, 48654 ms, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, command `node scripts/pre-integration-check.mjs` (`mode=full`, base `203b2f084`).

## Change Review round 1 (automatic, coverage new)

- Delivery checkpoint `7bed57ebc`, baseline `4d54a1b87`. Isolated Stage 1
  (pi-reviewer, claude-bridge/claude-opus-5-5): no behaviour defect; three
  record/proof findings.
- Stage 2 re-ran: the two test files (20 pass, 0 fail), `test-rules --check`
  (pass), strict validation (valid); all tasks complete.
- Pre-integration record: `matchesCheckpoint(1b4c1024…, 7bed57ebc,
  {change})` = true; `.osgk/integration-check.yaml` unchanged since base.
- Finding 1 (accepted, record clarification): in task 5.2's "Final context"
  line, `4d54a1b87` is **C** (the change tip used for the observation), not
  the throwaway commit id; the throwaway's parents were **T** `203b2f084`
  and **C** `4d54a1b87`. The observed base `203b2f084` stands.
- Finding 2 (accepted, record clarification): the section headed
  "Pre-integration check (step 11)" is Execute's gate run on its staged
  delivery, not Change Complete step 11. Complete must not treat it as step
  11's result.
- Finding 3 (proof gap closed by observation): `./osgk integration-check run
  --ref HEAD --practice <missing file>` printed `reuse: not applied
  (practice-unreadable)` then ran the check (`pass`). No test asserts the line;
  accepted as low risk (single branch).
- Carried to Change Complete: report the action-framework-conversion roadmap
  effect (design Risks) as roadmap input; write no roadmap.
- Result: acceptance ready. Human Acceptance: none planned beyond the owner's
  completion approval.
