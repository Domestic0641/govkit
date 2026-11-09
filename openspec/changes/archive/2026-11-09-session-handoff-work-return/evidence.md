# Evidence

## 1.1 Label lookup generalized
- `paseo.mjs`: added `listLabelled(run, labels)` and exported `findLabelledAgents(run, labels)`; `labelledIds` and `findRoleAgents` are thin wrappers over `roleLabels(change, role)`.
- Check: `node --test tests/session-handoff.test.mjs` → 111 pass, 0 fail (no assertion changed).

## 1.2 Shared deliverToPlanner
- `paseo.mjs`: exported `deliverToPlanner({ run, labels, cwd, approval, launchApproval, packet })` holds the former `returnToPlanner` body with the same check order and result codes. The change route calls it with `roleLabels(change, 'planner')` and its existing `compose({ returning: true })` packet.
- Check: `node --test tests/session-handoff.test.mjs` → 111 pass, 0 fail (no assertion changed).

## 1.3 Work-id validation and labels
- `paseo.mjs`: added `WORK_ID`, exported `workLabels(id, role)`; `startProblems` gains `workId` (`option-outside-work` when not a work start, `work-id-invalid` for a bad id); `startLifecycle` passes `workLabels(workId, role ?? 'worker')` as `paseoLabels` for a work launch with `workId`, and no labels otherwise.
- Check: `node --test tests/session-handoff.test.mjs` → 111 pass, 0 fail. The new behaviour is covered by the 4.1 tests.

## 2.1 markPlanner for workId
- `paseo.mjs`: `operation()` guard requires repository plus a valid work id (or a change for the change forms); `markPlanner` with `workId` refuses `mark-planner-role-conflict` for a labelled executor/planner of the current change, otherwise labels and confirms with `workLabels(id, 'planner')`. Plain `mark-planner` path unchanged.
- Check: `node --test tests/session-handoff.test.mjs` → 111 pass, 0 fail. New cases are covered by 4.1.

## 2.2 returnToWorkPlanner
- `paseo.mjs`: added `composeWorkReturnPacket` and exported `returnToWorkPlanner`. It validates the work id and packet text, honours `always-external`, delivers through `deliverToPlanner` with `workLabels(id, 'planner')`, and starts a fresh `planner` work session (with the return packet plus the fresh-planner line, via `rawPacket`) only for `planner-not-found` with `--approval`. Every other reason is a `fallback` with the manual packet.
- Check: `node --check` and `node --test tests/session-handoff.test.mjs` → 111 pass, 0 fail. Behaviour tests are in 4.1.

## 2.3 Route return
- `index.mjs`: `return` added to `OPERATIONS`; Paseo `return` routes to `returnToWorkPlanner`; manual `return` reports `manual-unsupported`. The Paseo packet-text refusal is bypassed for `return` because it is routed before that check.
- Check: 111 pass, 0 fail.

## 2.4 CLI wiring
- `bin/session-handoff.mjs`: `--work-id` flag; `return` uses the `paseo` implementation label; `--work-id` outside `start --work` is `option-outside-work`; `workId` passed to `startProblems` and the request; `return` passes the packet-file text as `packetText` (packet stays empty so no free text is sent as-is); the work-id forms of `mark-planner`/`return` derive the repository without requiring a change branch.
- Check: `node --check`; 111 pass, 0 fail. Behaviour tests are in 4.1.

## 3.1 harness-workspaces.md
- Added "Work sessions" subsection (labels, `mark-planner --work-id`, `return`, fresh-planner rule, consumer contract); changed the two `paseo send` sentences; added `--work-id` and project-roles sentence to Work transitions; added `return` to the operations paragraph. Diff reviewed: no other rule text changed.

## 3.2 USAGE
- `USAGE` gains `start --work ... [--work-id <id>]`, `mark-planner [--work-id <id>]` and the `return` form. `--help` prints them; 111 pass, 0 fail.

## 3.3 docs/testing.md
- The session-handoff row's scope did not cover the new cases; added "work-identity labels and return". No other wording changed.

## 3.4 Managed block return-routes sentence
- Changed the one sentence identically in `.openspec-kit/templates/agents-block.md` and root `AGENTS.md`; no other text changed.

## 4.1 E1 tests
- `tests/session-handoff.test.mjs`: 6 new tests (work labels and refusals; `mark-planner --work-id` incl. role conflict and wrong worktree; `return` returned; all fallback reasons with/without approval, single fresh planner and one-header packet; `always-external`/`always-ask`/failed send/bad input/manual; project-role resolution). No existing assertion edited.
- Check: `node --test tests/session-handoff.test.mjs` → 117 pass, 0 fail.

## 4.2 Full suite and validation (E2, E3)
- `./osgk-test` → 183 pass, 0 fail. `openspec validate session-handoff-work-return --strict` → valid.
- `git diff -U0 tests/session-handoff.test.mjs`: 0 removed lines, so no existing assertion changed (E2).

## 4.3 Documentation check and agent-facing claims (E4)
- Diff review of `harness-workspaces.md`, `agents-block.md`, root `AGENTS.md`, `USAGE` and `docs/testing.md`: each D6 target holds the specified text; the only removed lines are the sentences D6 replaces. The managed-block sentence is identical in template and `AGENTS.md`.
- Preserve claim (passed, mechanical): `paseo send` stays forbidden outside the helper's return routes (D6 sentences); change-route behaviour unchanged (183 pass, 0 existing assertions changed).
- Change claim (an agent told to report to its planner uses `return`): **waived** by the owner (Plan Review round 1 decision 2, "Ok proceed as recommended"). Waived, not passed.

## 4.4 Live check on local Paseo (E5)
Work id `osgk-live-20261109220457`, approval quoted from the owner, role `live-check` (openrouter deepseek-flash low), SETUP-OK passed (roles resolve, suite green, `paseo ls` works). 3 sessions created, all archived.
1. `start --work --work-id osgk-live-20261109220457 --role live-check` → session 6bdf4b12 labelled `osgk-work=osgk-live-20261109220457`/`osgk-role=live-check`. It ran `mark-planner --work-id` (marked). `paseo ls --label osgk-role=planner` listed exactly it; `--label osgk-role=live-check` listed none (RF8 holds: one role label).
2. First `return` → `fallback planner-wrong-worktree`. **Defect (correction 1):** `returnToWorkPlanner` took `inspectGitCheckout().repositoryRoot` (primary checkout) as cwd instead of the current top-level; unit tests injected `inspectCheckout` and hid it. Fix: `cwd = repository`. Suite 117 pass. Rerun → `returned`, packet visible as a new turn in 6bdf4b12 (`paseo logs`).
3. Archived 6bdf4b12; `return` without `--approval` → `fallback planner-not-found` with `manualHandoff`; session count unchanged (28 → 28).
4. `return` with `--approval` → `launched`, `plannerFallback: planner-not-found`, session 46a589b6 (role `planner`, claude-opus-5-5 low), labelled `osgk-work=osgk-live-20261109220457`/`osgk-role=planner`; its first turn is the return packet with the fresh-planner line.
5. Archived 46a589b6; no live session carries the work label.
Limitation: the unit tests do not exercise the real top-level derivation; the live step 2 does.

## Generated catalog regeneration
- Editing the managed-block template (3.4) made `generate-agent-action-catalog.mjs --check` report drift in `.openspec-kit/docs/generated/governance-actions.html` (base commit passes). Ran the generator as the template documents; `--check` now exits 0. Changed: that HTML (4 lines) and nothing else beyond the already-planned `AGENTS.md` sentence.

## Pre-integration check
- `./osgk integration-check run` on the staged delivery (before this record): full suite 562 tests, 560 pass, 0 fail, 2 skipped; generated catalog `--check` clean. Result line: `pre-integration check: mode=full base=3fff00c547f311ac4b8758eb66e5bd5a59ed5709`. An earlier run failed (catalog drift and its test); fixed by regenerating, see above.

## Change Review round 1 corrections (CR1-CR5)
- **CR1:** new test "return delivers from a linked worktree whose path differs from the primary checkout" (`inspectCheckout` reports a different primary root; `return` still delivers to the planner in the current worktree). Guards the E5 cwd fix.
- **CR2:** `return` with an unreadable `--packet-file` now refuses with `return-packet-unreadable` (in `problems`, via the normal refusal) before any Paseo command; test "return CLI refuses an unreadable --packet-file before any Paseo command". Other operations keep their prior behaviour.
- **CR3:** `harness-workspaces.md` sentence qualified: a return never starts a planner while one is found; concurrent approved returns are not serialized, so two that both find none can each start one.
- **CR4:** `governance-actions.html` change is the expected generated consequence of task 3.4 (managed-block sentence), not extra scope. Test totals: `node --test tests/session-handoff.test.mjs` covers one file (now 119 pass, 0 fail); `./osgk-test` is the fast inventory (now 185 pass, 0 fail; was 183); the integration check runs the full suite plus the catalog `--check` (564 tests, 562 pass, 0 fail, 2 skipped). The totals differ by scope.
- **CR5:** `./osgk integration-check run` on the staged corrected delivery (before this record): `pre-integration check: mode=full base=3fff00c547f311ac4b8758eb66e5bd5a59ed5709`; 564 tests, 562 pass, 0 fail, 2 skipped; checked tree id `c9d603fd5734442c4edee8686d7e8f370d91c09a`. This supersedes the earlier pre-integration record.

## Completion: practice archive and pre-integration gate
- Origin: standalone change, no roadmap Status edit (no-op). A = 5c04a8bc, T = 3fff00c5 (ancestor of A).
- `openspec-archive-rehearsal --target-ref main --run-integration-check`: `passed`; specCombination `passed`; whitespace findings none.
- `integrationCheck`: pass, checked tree id `f0d2a43981107d894e410b3553f5037601af96b4`, T commit `3fff00c547f311ac4b8758eb66e5bd5a59ed5709`; full suite 564 tests, 562 pass, 0 fail, 2 skipped.

## Completion: archive results
- Real archive: `openspec-native archive --json --yes` succeeded once; archived as `2026-11-09-session-handoff-work-return`; specs updated (added 3, modified 4, removed 0, renamed 1) in `openspec/specs/governed-work/spec.md`. No warnings.
- `--compare-synced` against the saved practice-archive JSON: `passed`, no divergent paths.
- `openspec validate --specs --strict`: 27 passed, 0 failed.
- Links: no relative Markdown links in the archived files; no incoming references to the old active path. No rewrites needed.
- Roadmap: standalone, no Status edit; no material strategy consequence.
- Paseo workspace and worktree retained (default).
