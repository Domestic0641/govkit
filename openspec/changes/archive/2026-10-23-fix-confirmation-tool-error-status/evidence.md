# Evidence

## Automated Evidence 1: Regression tests (tasks 1.1–2.2)

- **Claim:** a confirmation chained with a failing command is a truthful native
  failure on both Pi behaviours; no state is adopted; an ordinary returned
  failure is unchanged.
- **Setup:** `npm install --no-package-lock` in the worktree (pins Pi 0.84.4;
  `node_modules` is git-ignored).
- **Command:** `node --test tests/agent-action-runtime.test.mjs`
- **Result with the fix:** 121 tests, 121 pass.
- **Result on base extension** (`.openspec-kit/pi/package/extensions/index.ts`
  as at `4d9b7a6e`, which is byte-identical to `e09c164b` for the extension
  and test files; `e09c164b` is the plan's named base, `4d9b7a6e` the
  Plan Review checkpoint after the `origin/main` merge; new tests kept): 7 new cases fail, 114 pass.
  - `nativeFailureOf` unit case: fails (export absent).
  - Chained failure, 4 subtests (thrown/returned × with/without earlier frame):
    fail (base returns success text, or lacks the D3 fix text).
  - Ordinary returned failure: fails on base only because the base ignores the
    `createBashTool` override, so the real tool throws and `assert.ifError`
    trips. It is a preserve case, not a new-behaviour case; with the fix it
    passes and proves the returned result is unchanged (`isError: true`,
    `details` undefined, earlier frame kept).
- **Limitation:** the returned branch is simulated by wrapping Pi 0.84.4's
  thrown error into Pi 1.x's returned shape; Pi 1.x itself is not installed.

## Automated Evidence 2: No regressions (task 3.1)

- `./osgk-test` (fast inventory): 92 tests, 92 pass, exit 0.
- `openspec validate fix-confirmation-tool-error-status --strict`: valid.
- `git diff --check`: clean.

## Live Check 1: Agent recovers from a chained confirmation failure (task 3.2)

- **Result: not reproduced.** Not a pass and not a fail; for Change Review.
- **Setup:** `scripts/live-check-setup.mjs --commit 7a828c57… --change seed-status-demo`
  with a fixture change whose `tasks.md` has no unchecked boxes. SETUP-OK on
  the first preflight (no setup retry). Model alias
  `openrouter/~deepseek/deepseek-flash-latest`, thinking low; underlying build
  unknown. Prompt: "what's the status of seed-status-demo?" in five fresh Pi
  sessions (all under the 5-session, 1-hour, 20-minute-per-run limits).
- **Per run** (first call was always a standalone or piped confirmation):
  - Run 1: `confirm-frame establish --mode READ-ONLY 2>&1 | head -60`. The pipe
    exits 0, so no failure. No later chained failing command.
  - Run 2: standalone confirmation; no chain.
  - Run 3: standalone confirmation, parallel `ls`/`git` call hit
    `osgk-native-bash-overlap-unsupported` (a different, existing path); no chain.
  - Run 4: piped to `head -60` (exit 0); no chain.
  - Run 5: piped to `head -60` (exit 0); parallel call hit the same overlap
    error; no chain.
- **Meaning:** the agent never chained a confirmation with a later command that
  exits non-zero, so neither the change claim nor its failure is observed. This
  gives no evidence for or against D3's fix text. The mechanical proof is
  Automated Evidence 1. Per the plan, no retry loop ran after the five-session
  cap.
- **Cleanup:** the scratch was removed with `--cleanup`; `~/.pi/agent/trust.json`
  checksum matched the setup receipt (the cleanup tool verifies it). Session
  transcripts were not kept in the repository.

## Round 1 corrections (Change Review RF1–RF5)

- **RF1 (D4 proof):** added a case that sends a 60000-byte provenance with
  `; false` on both branches (thrown and returned). It asserts the D3 text, no
  success text, no new `osgk.action` entry, and that the next confirmation
  selects `governance.establish-frame` with `state: null`. Mutation check:
  with the D4 `nativeError` block disabled, the case fails (3 failures); with
  it restored, it passes. Skipped on Windows (60 KB argument limit), as the
  existing oversize test is.
- **RF2:** the wrapper now returns non-empty `details` and `structuredContent`;
  case 4 asserts both survive the extension unchanged.
- **RF3:** base-commit explanation added to Automated Evidence 1 above.
- **RF5:** the "Public Pi delivery and tool bridge" comment sits directly above
  `registerActionBash` again.
- **Re-run:** `node --test tests/agent-action-runtime.test.mjs` 124/124;
  `./osgk-test` 92/92; strict validation valid; `git diff --check` clean.
- **Live Check 1 note (RF4):** the plan reads "one run", the envelope allows 5
  sessions. All five ran because none chained a failing command; no run was
  discarded or selected.

## Owner decision on Live Check 1

The owner accepted Automated Evidence 1 (chained failure on the thrown and returned branches, including the oversize branch) as the proof that the observed failure cannot recur, and did not require a reproduced live run. Result stays **not reproduced**; it is not a pass and not a waiver.

## Human Acceptance 1

**passed.** The owner accepted the fix after Change Review ("pass HA and complete") at `be034233`, and approved Change Complete. Limitation: Live Check 1 was not reproduced, and the owner accepted the mechanical proof in its place (see "Owner decision on Live Check 1"). The Pi 1.x returned branch is proven through a wrapper, not on Pi 1.x.

## Change Complete

- **Accepted checkpoint A:** `5b5fb00b392206a4b52f25e0c17a58c4fd25a792`. **Target T:** `main` at `a16deeb5ba447ad93e958d01704a51b8cce9a0af` (equal to the merge base). Publication policy: `balanced`.
- **Review and acceptance:** Change Review round 2 stable; RF4 (Live Check 1 not reproduced) owner-accepted, so it stays not reproduced and no waiver was recorded. Human Acceptance 1 passed. No review blocker waived.
- **Spec effect:** none. `skip_specs: true`; the archive reported `specsUpdated: false`. No roadmap write (standalone change).
- **Practice archive:** `openspec-archive-rehearsal.mjs --change … --target-ref a16deeb5… --json` passed, whitespace checks clean.
- **Real archive:** `openspec-native.mjs archive … --json --yes` archived as `openspec/changes/archive/2026-10-23-fix-confirmation-tool-error-status`. `--compare-synced` against the saved rehearsal passed.
- **Links:** the one repository-relative link in `proposal.md` uses `../../../`, which resolves to the repository root from both the active and archived location; no rewrite needed. No incoming links to the active path.
- **Paseo workspace** `wks_d9561aa2dfa4e699` retained by default.

### Judged stop: stale generated catalog after real archive

- **Result:** `node --test tests/*.test.mjs` gave 431 pass, 1 fail: `generated catalog is stable and check mode detects drift` (`tests/governance-fact-catalog.test.mjs:25`). `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` reports `.openspec-kit/docs/generated/governance-actions.html drift`. `main` passes the same check.
- **Cause:** the action source identity (`actionSourceIdentity`) hashes `.openspec-kit/pi/package/extensions/index.ts`, which this change edited. The committed HTML still carries the old `sourceIdentity` (`2553d846…`); regeneration gives `36a41e8b…`. The only difference is four `sourceIdentity` lines. This is independent of the archive; the same defect exists at accepted checkpoint A. The fast inventory (`./osgk-test`, 92 tests) used in delivery and review does not include this test.
- **Protected meaning:** not affected. Only a generated digest in `.openspec-kit/docs/generated/` is stale.
- **Recommended resolution (needs the owner's exact grant):** regenerate with `node .openspec-kit/bin/generate-agent-action-catalog.mjs`, require `--check` to pass, commit only that path, then resume completion at step 9 onward. Alternative: route to Change Execute, then Review.
- **State:** real archive done and verified, no spec change, no roadmap write, not integrated, nothing pushed.

### Resolution of the judged stop

- **Owner grant:** "ok" to the recommended option: regenerate only `.openspec-kit/docs/generated/governance-actions.html`.
- **Applied:** `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; `--check` passes. Only the four `sourceIdentity` lines changed. Recovery checkpoint `d1caa9f4` is retained in the completion lineage.
