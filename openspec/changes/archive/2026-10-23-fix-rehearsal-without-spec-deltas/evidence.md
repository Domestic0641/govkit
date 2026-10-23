# Evidence

## Task 1.1: guard the `touched` call site

`git diff` on `.openspec-kit/bin/openspec-archive-rehearsal.mjs`: the
`node:fs` import gains `existsSync`, and the `touched` assignment is guarded
by `existsSync(changeSpecs)`. `files()` and `compareSynced` are unchanged.

## Task 2.1: regression test (Automated Evidence 1)

New case `skip_specs change without a specs folder rehearses to passed` in
`tests/openspec-archive-rehearsal.test.mjs`. The fixture needed no extra
artifacts beyond removing `specs/` and writing `skip_specs: true`.

- Without the fix (tool restored from `HEAD`): `node --test
  --test-name-pattern='skip_specs change without'` fails with
  `setup-failed`, `ENOENT … canary-change/specs`.
- With the fix: the case passes. It asserts status `passed`, empty
  `specCombination.comparisons`, and an unchanged repository snapshot.

## Task 3.1: no regressions and real no-spec change (Automated Evidence 2 and 3)

- `node --test tests/openspec-archive-rehearsal.test.mjs`: 40 pass, 0 fail.
- Full inventory (`ALL_TEST_FILES` from `scripts/test-inventory.mjs`, one
  `node --test` run): 308 tests, 305 pass, 2 skipped, 1 fail. The one failure
  is the file-level load of `tests/agent-action-runtime.test.mjs`:
  `ERR_MODULE_NOT_FOUND: Cannot find package '@earendil-works/pi-coding-agent'`.
  The worktree has no `node_modules`, so the devDependency is not installed.
  It is independent of this change (that test does not use the rehearsal
  tool; rerunning it alone fails identically). **Limitation:** that file is
  unexercised here. Installing packages is outside the approved envelope, so
  it was not installed.
- `openspec validate fix-rehearsal-without-spec-deltas --strict`: valid.
  `git diff --check`: clean.
- Real no-spec change, run at `940d8dc8`:
  `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change fix-rehearsal-without-spec-deltas --target-ref main --json`
  → `status: passed`. At Plan Review round 1 the same command returned
  `setup-failed` (`ENOENT … specs`).

## Review round 1 (Change Review)

- Delivery checkpoint reviewed: `036bae8a`; result recorded in `findings.md`.
- Commit clarifications (RF-2): the failing-test run in task 2.1 used the tool
  restored from `HEAD` = `b69660b8`, which is byte-identical to base
  `e09c164b` for the tool and test (`git diff e09c164b b69660b8 --` on both is
  empty). `git diff --stat 940d8dc8 036bae8a` shows only `evidence.md`
  changed, so Automated Evidence 3 (`passed` at `940d8dc8`) holds for the
  reviewed head.
- Limitation (RF-1): `tests/agent-action-runtime.test.mjs` also fails
  identically on an extracted copy of base `e09c164b` (missing
  `@earendil-works/pi-coding-agent`), so it is independent of this change.
- Automated Evidence 1 and 3: supported within tested conditions. Automated
  Evidence 2: supported except for that one unloadable file (RF-1).
- Human Acceptance 1: pending. It is not inferred.

## Task 3.1 rerun with dependencies installed (closes RF-1)

After owner-approved `npm install`, the full inventory (`ALL_TEST_FILES`, one
`node --test` run) at `229e742a`: 421 tests, 419 pass, 0 fail, 2 skipped.
`tests/agent-action-runtime.test.mjs` now loads and passes. Automated
Evidence 2 is therefore met without limitation. The two skips are existing
conditional skips in the suite.

## Human Acceptance 1

`passed`. Source: owner reply "ha pass and complete." after Change Review
round 1 was stable at `b2a2139a`. The owner also approved Change Complete.
Limitation: acceptance rests on the recorded evidence above; the owner did not
separately report rerunning the rehearsal command.

## Change Complete

- **Qualification:** A = `8de8f734`; planning base B = `e09c164b`; target T =
  `37bb6004` (published `origin/main`, fetched; local `main` `482dea2e` holds an
  unpublished local merge of the model-roles config and is not T). Policy
  `balanced`; GitHub policy report `direct-eligible`. Roadmap relationship:
  standalone, so the origin-item Status edit is a no-op. The change has no
  Markdown links and no incoming references to its active path.
- **Rehearsal (before archive):** `openspec-archive-rehearsal.mjs --change
  fix-rehearsal-without-spec-deltas --target-ref 37bb6004 --json` returned
  `passed`; whitespace checks clean; `specCombination` `passed` with no
  comparisons (no accepted spec touched).
- **Archive:** `openspec-native.mjs archive ... --json --yes` archived as
  `2026-10-23-fix-rehearsal-without-spec-deltas`; `specsUpdated: false`
  (`skip_specs: true`). The active change no longer has a working copy.
- **Comparison after archive:** `--compare-synced` against the saved rehearsal
  returned `passed`; no divergence.
- **Paseo workspace** `wks_47a38550fbec1e21`: retained.
