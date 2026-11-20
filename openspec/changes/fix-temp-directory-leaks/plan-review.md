# Plan Review: fix-temp-directory-leaks

## Round 1 (2026-11-20)

- **Entry:** automatic, from Change Initiate (`8272563c9`).
- **Preflight:** clean worktree on `change/fix-temp-directory-leaks` at
  `8272563c9`; `isPlanningComplete: true`; strict validation passed; practice
  archive `passed` (no paths, no detail).
- **Coverage / rigor:** `new` / Focused. Stage 1 was isolated
  (`pi-reviewer`, `claude-bridge/claude-opus-5-5`, medium), session
  `8ccf3f04-35b0-4339-bc50-55024c2ae8c2`, result `review-collected`, format
  validation clean, no flags. An earlier start (session `86cd238c`) was
  interrupted before its task was sent; its log showed only the launch
  message. The owner approved this new start and archiving that session.
- **Reviewer limitations (recorded):** no test runs, no Node 22 hook-timing
  check, no overlap or consumer checks.

### Stage 2 dispositions

All six findings are accepted as corrections within the confirmed protected
meaning. Correction class: plan correction, bounded, routed to Change Update in
this session.

| Finding | Disposition | Correction |
| --- | --- | --- |
| 1. The D5 runner test breaks the small-size and nested-runner rules and would trip its own guard | Accepted | The guard's decision becomes a pure exported function, tested in-process in the small file with a deliberately leaked entry list. The end-to-end proof is the E3 one-off deliberate-leak run recorded in `evidence.md`. The `sizes` seam is dropped. The owner's "prove with a deliberate-leak test" is still met: both use a deliberate leak. |
| 2. The runner keeps `osgk-test-logs` by design | Accepted | The Outcome, Goals and E1 name `osgk-test-logs` as the one retained entry. The approved scope already said logs stay outside the per-run folder. The guard result, not the outer count, proves D1 and D2. |
| 3. The migration was measured in one file; `native-fixture.mjs:35` has other duties | Accepted | The baseline measures leaks per file, including with the D4 folder off. Every listed file still moves to `t.after` cleanup, as the owner approved. `native-fixture.mjs:35` keeps its environment-restore and capture duties. |
| 4. An `osgk-*`-only guard proves less than D7 claims | Accepted, narrowed | The guard stays `osgk-*` as the owner approved. D7 and the surface table claim proof only for `osgk-*` entries. Other prefixes are removed by the per-run folder. |
| 5. Recursive removal in `integrate.mjs` conflicts with its convention | Accepted | Best-effort `rmdirSync`, ignoring its own error, then rethrow the original error. |
| 6. Count wording; release notes name consumers | Accepted | "Five test files and two support fixtures". The release notes are a draft; the owner confirms before any use. |

Minimum sufficiency: the correction removes an end-to-end runner test and a
seam and changes no outcome. No protected meaning changes. Expected coverage of
the return: `bounded`.

## Round 2 (2026-11-20)

- **Entry:** automatic, the Change Update return at `ebd11877b`.
- **Coverage / rigor:** `bounded` / Verification. Stage 1 ran in this session.
- **Preflight:** clean worktree; strict validation passed; practice archive
  `passed`.
- **Stage 1:** each round 1 correction is present and matches its
  disposition. No `sizes` seam or nested runner call remains. D4 keeps logs
  outside the per-run folder, so the outer guard sees no `osgk-test-logs`.
  D3 keeps the file's no-recursive-cleanup rule. Native-fixture duties are
  kept. The count is fixed. No new defect.
- **Stage 2:** no item needs disposition. Protected meaning is unchanged.
- **Acceptance preview:** E1–E5 as in the design; no Human Acceptance label.
- **Result:** stable. The owner's confirmation of the protected meaning covers
  Change Execute.

## Round 3 (2026-11-20): Change Review round 1, Finding 1

- **Entry:** Change Review round 1 (`findings.md`), delivered tip `203b6fcab`.
  This is a new count.
- **Finding:** during E1, `tests/host-test-lock.test.mjs` ran the runner in
  process, so it made `osgk-test-logs` inside the outer run folder. Execution
  exempted that name in `leftoverTempEntries`. D5 did not provide for this.
- **Disposition:** accepted as a correction within protected meaning. The
  owner's approved scope already names `osgk-test-logs` as the runner's
  retained log folder. The other option, isolating `TMPDIR` in
  `host-test-lock.test.mjs`, touches a file outside the listed paths for the
  same result. The risk is low: a test that leaked a folder with exactly this
  name would go unnoticed.
- **Correction:** D5 records the exemption. New task 7.1: state it in the
  `docs/testing.md` guard bullet. Class: bounded plan correction plus an
  implementation correction.
- **Result after Change Update:** stable; Change Execute (task 7.1) returns
  to Change Review round 2.
