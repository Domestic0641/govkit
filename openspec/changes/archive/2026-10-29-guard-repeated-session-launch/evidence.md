# Evidence and Acceptance Plan

- **Acceptance:** the spec scenario is proven by the spawn test (task 3.1); the full suite and strict validation pass (3.2).
- **Agent-behaviour surfaces:** the two standards gain one no-rerun sentence. That sentence is a procedural safeguard; the helper fix is proven mechanically. No live agent run is planned; the owner may ask for one.
- **Testing guidance:** one cheap test in the existing file; no new guide.

# Documentation Plan

- `.openspec-kit/standards/review-and-response.md` (`start --kind` block) and `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch — task 2.1.

# Plan readiness

Complete: proposal, design, one governed-work delta (one added requirement), tasks (4). Accepted-owner reconciliation: governed-work launch requirements (6227–6655) and governed-review 2285–2420 unchanged-compatible; the change alters only stderr handling. `skip_specs` not set. Strict validation passes.

# Plan Review record

- Round 1 (isolated, new coverage): `plan-review-r1.md`. Findings 1, 2, 4 and 5 applied only to the dropped launch-key guard and are moot. Finding 3 (four runners, spawn proof, narrow scenario) is adopted. Finding 6 (proportionality) led to the owner's narrowing.
- Round 2 (bounded, presiding context, after owner-approved narrowing): stable. Every surface was checked against the code. The four runners exist at the cited lines. `PASEO_CLI` (`governed-workspace.mjs` `resolvePaseoLauncher`) lets a stub run, so task 3.1 now names it. The one spawn test covers `profiles.mjs`; the other runners are checked by inspection. No open findings.

# Execution evidence

- **1.1** Four Paseo runners now pass `stdio: ['ignore', 'pipe', 'pipe']`: `paseo.mjs` (startLifecycle, `operation()`), `review.mjs` (startReview), `profiles.mjs` (profile). Checked by `git diff`; the git runner in `review.mjs:60` is untouched. Proof of behaviour is task 3.1.
- **2.1** The design-2 sentence (verbatim, one line each) added after the `start` command block in `review-and-response.md` and after the `start` bullet in § Owner-approved session launch of `harness-workspaces.md`. No other wording changed (`git diff`). Rewrite reconciliation: the single sentence is the plan-reviewed text and was not reworded, so no meaning change.
- **3.1** Test `Paseo stderr stays out of the helper output when a caller merges the streams` (`tests/session-handoff.test.mjs`) runs `session-handoff.mjs profile --kind plan 2>&1` with `PASEO_CLI` set to a stub that writes `Using workspace stub` to stderr and `[]` to stdout. It asserts the output parses as one JSON result with status `completed` and lacks the stub text. Reverting the three library files (`git apply -R`) makes it fail; reapplied, it passes. Limitation: only `profiles.mjs` is exercised; the other three runners are covered by inspection (1.1).
- **3.2** `node --test tests/session-handoff.test.mjs`: 68 pass, 0 fail. `npm test` does not exist in this repository (no `test` script); the full suite is `./osgk-test`: 126 pass, 0 fail. `openspec validate guard-repeated-session-launch --strict`: valid. The `--integration` tier was not run; the change touches no integration-tier surface.

# Change Review

- Round 1 (context-integrated Stage 1 + presiding Stage 2, at cc03de2a vs 1ec94d7b): no findings. Diff matches tasks 1.1, 2.1, 3.1 exactly; the three runners not covered by the test carry the same one-line `stdio` change (inspected). Reran `node --test tests/session-handoff.test.mjs` 68/68 and strict validation. Live check: real Paseo `profile --kind plan 2>&1` parsed as JSON (`completed`). Ready for acceptance.

# Completion

- Owner acceptance: "Approve and complete" (2026-10-29), accepted at ddc49a0f.
- Rehearsal against origin/main 40454808: passed. Archive: specsUpdated, 1 added requirement in governed-work. Compare-synced: passed. `openspec validate --specs --strict`: 26/26. Standalone change: no roadmap Status write; no strategic follow-up.
