# Evidence

## 1.1 Regex change
- Claim: only the refused character class changed.
- Observation: `git diff` of `.openspec-kit/lib/integrate.mjs` is one line; `/[\x00-\x1f*?\[\]]/u` became `/[\x00-\x1f*?]/u`, rest of line unchanged.

## 2.1 Unit test
- Claim: `parseIntegrationArgs` accepts `a/Table[Column].json` and refuses `x?y` and `x\ny`.
- Observation: assertions added to the existing test in `tests/default-branch-integration.test.mjs`; results under 2.3 and 3.1.

## 2.2 Fixture test
- Claim: `integrate-paths` reports `jobs/Table[Column].json` as `ok` for a bracket-named lineage file.
- Observation: new test "completion path report: bracket file names are reported as literal paths" (bare remote + clone, base B on `main`, change branch commit C). Passes after 1.1; fail-before under 2.3.

## 2.3 Fail-before / pass-after
- Command: `node --test --test-name-pattern='accepts exact facts|bracket file names' tests/default-branch-integration.test.mjs`
- With the original `integrate.mjs` (from `HEAD`): 0 pass, 2 fail, both with `unsafe integration path`.
- With the fix restored: 2 pass, 0 fail. The fix was restored byte-for-byte; the diff is still the single line.

## 3.1 Test runs
- `node --test tests/default-branch-integration.test.mjs`: 10 tests, 10 pass, 0 fail.
- `./osgk-test` (fast tier): 153 tests, 153 pass, 0 fail.
- `./osgk-test --integration`: 229 tests, 226 pass, 1 fail, 2 skipped. The one failure is `tests/agent-action-runtime.test.mjs`, which stops at import with `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`. This checkout has no `node_modules`, so the failure is environmental and independent of the one-line change. Limitation: that file was not exercised here. The declared pre-integration check (see the integration-check record) installs the locked dependencies itself and runs the full suite.
- The repo has no `npm test` script; `./osgk-test` is its suite entry point.

## 3.2 Strict validation
- `openspec validate allow-bracket-paths-in-integrate --strict`: "Change 'allow-bracket-paths-in-integrate' is valid".

## Pre-integration check
```
pre-integration check: pass
tree: b81e6cb772a9bc1744d23b9593ec7e09593aeb6c
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 187825ms
mode=full base=75ca3492bbbee332d4df5c6a578e306ad6f2a468
```
- The recorded tree is the staged delivery before this record was added. The full suite ran with dependencies installed (528 tests, 526 pass, 0 fail, 2 skipped), which closes the 3.1 limitation: `tests/agent-action-runtime.test.mjs` ran and passed there.

## Change Review round 1

- **Provenance / coverage:** automatic return from Change Execute; `new`;
  delivery checkpoint `fc1ab313`, baseline `75ca3492`.
- **Stage 1:** isolated read-only reviewer (session-handoff `start --kind
  change --coverage new --round 1`), result `review-collected`. No material
  findings. One minor note: the `integrate --path` part of the bracket scenario
  is proved at argument parsing only. Accepted, because both commands share the
  validator and compare paths only as strings.
- **Stage 2 closure of Stage 1 limitations:**
  - Reran `node --test tests/default-branch-integration.test.mjs`: 10 pass,
    0 fail. `openspec validate allow-bracket-paths-in-integrate --strict`:
    valid. Archive rehearsal against `main`: `passed`, no paths.
  - Kit-wide search: `integrate-paths` / `integrationPaths` appear only in
    `.openspec-kit/bin/osgk.mjs`, `.openspec-kit/bin/integrate.mjs`,
    `.openspec-kit/lib/integrate.mjs`, the operations standard and the
    Change Complete skill. In `integrate.mjs`, `options.paths` is used only by
    `verifyTopicHistory` and `verifyScope` (string comparisons). No path
    reaches Git as a pathspec.
- **Outcome:** `integrate-paths` and `integrate --path` accept bracket paths
  while still refusing `*`, `?`, backslash and control characters. That
  removes the stop that blocked dagster-etl `add-unified-change-controller`,
  which takes effect once the kit is released and installed there (separate
  owner approval).
- **Human Acceptance:** not applicable. The plan has no Human Acceptance
  obligation.
- **Result:** stable; ready for completion approval.

## Change Complete: archive rehearsal

- **Roadmap origin:** standalone; Done Status edit is a no-op, no roadmap file written.
- **Practice archive:** `openspec-archive-rehearsal.mjs --run-integration-check` against T = `main` at `75ca3492`: `passed`, no paths, `specCombination` passed (`openspec/specs/default-branch-integration/spec.md`, digest `c94050518f7e3f8a58a1304f2f17398eaaccaeed8713aa2d594088b00ab9663c`).
- **integrationCheck:** `pass`, tree `b16e05ff886d533a74a04f0ed01cb501c3ec6b29`, T commit `75ca3492bbbee332d4df5c6a578e306ad6f2a468`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`; 528 tests, 526 pass, 0 fail, 2 skipped.
- **Links:** the change contains no repository-relative Markdown links needing rewrite.

## Change Complete: archive result

- **Archive:** `openspec-native.mjs archive --json --yes` archived as `openspec/changes/archive/2026-11-05-allow-bracket-paths-in-integrate`; `specsUpdated: true`, added 1 requirement, modified/removed/renamed 0. No warnings.
- **Synced spec:** `openspec/specs/default-branch-integration/spec.md` gained "Integration compares paths literally and accepts brackets".
- **Compare-synced:** `--compare-synced` against the saved pre-archive rehearsal: `passed`, no paths.
- **Strict specs validation:** `openspec validate --specs --strict`: 27 passed, 0 failed.
- **Links:** none to rewrite. Active change path no longer exists.
- **Paseo workspace:** retained (`wks_5a3da6f452811c26`).

## Change Complete: pre-integration check on integrated tree

- **Result:** `pre-integration check: pass` on throwaway two-parent commit `705b9bec4e05e5b5a94769563bebbcd32b6ce780` (parents T `75ca3492bbbee332d4df5c6a578e306ad6f2a468`, C `202325b237b035a90dcf136e63382bee0ef819d8`); T is an ancestor of C, so the integrated tree equals C's tree `7526d46426cbbfb2dd806f1dedd8c97620f55945`. Declaration from T; 528 tests, 526 pass, 0 fail, 2 skipped.
- **Limitation:** the tree checked is the archive checkpoint before this evidence record; this record is the only later change.
