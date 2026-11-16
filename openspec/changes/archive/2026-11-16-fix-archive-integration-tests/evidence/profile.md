# Profile (task 0.1)

Run date 2026-11-16, base `6056ba675`, branch `change/fix-archive-integration-tests`.
Each file ran once with `node --import ./tests/support/git-isolation.mjs --test
--test-reporter=spec <file>`. The four files ran at the same time on a 4-core host with
a load average of about 5 from other sessions, so the absolute times are inflated
(rehearsal 159 s against 83 s in the pause record). Read the proportions, not the totals.
All 4 + 11 + 49 + 4 tests passed.

## Per-test times

### `tests/branch-cleanup.test.mjs` (file 147 s)

| Test | Time |
| --- | --- |
| cleanup bounds selectors, families and local-only mode | 0.01 s |
| root cleanup help and refusal use the command contract | 0.26 s |
| production cleanup inventory retains missing release and removes exactly released manual merges | 109.9 s |
| published cleanup advances only a safe local default and never blocks on retention | 37.0 s |

### `tests/default-branch-integration.test.mjs` (file 154 s)

| Test | Time |
| --- | --- |
| integration accepts exact facts and rejects unsafe inputs before effects | 0.01 s |
| root dispatcher supplies help and versioned refusal, not updater fallback | 0.51 s |
| real root command integrates a scoped tip without disturbing caller checkout | 100.0 s |
| integrate cleans a declared branch family only when --eligible-prefix names it | 18.8 s |
| command-local verifier refuses a different advertised old tip | 0.43 s |
| integration advances a clean primary default without changing the separate caller | 11.0 s |
| completion lineage: correct paths | 17.6 s |
| completion lineage: net paths only | 2.1 s |
| completion lineage: conflict stop | 2.6 s |
| completion path report: ambiguous ancestry is read-only | 0.23 s |
| completion path report: bracket file names are reported as literal paths | 0.22 s |

### `tests/openspec-archive-transaction.test.mjs` (file 39.5 s)

| Test | Time |
| --- | --- |
| OpenSpec archive transaction covers success, warnings, blocking, and retirement | 4.4 s |
| noninteractive diagnostics preserve flags and collision leaves no partial state | 3.3 s |
| qualified runtime contains snapshot rollback and partial-state recovery paths | 30.4 s |
| injected cross-device move failure restores specs and active change | 1.1 s |

### `tests/openspec-archive-rehearsal.test.mjs` (file 159 s, 49 tests)

| Test | Time (s) |
| --- | --- |
| clean practice archive passes without changing specs, active change, refs, index or objects | 2.41 |
| consistent LF or CR LF change artifacts pass the mixed-ending check | 4.48 |
| a mixed change artifact returns archive-blocked with its path and the fix before the practice archive | 0.62 |
| a CR LF delta merged into an LF accepted spec leaves a consistent result that passes | 3.15 |
| a mixed synchronized spec returns specs-invalid with its path and the fix | 0.73 |
| the source-ref rehearsal reports mixed artifacts and mixed synchronized specs the same way | 0.96 |
| skip_specs change without a specs folder rehearses to passed | 2.30 |
| synced spec conflict with T stops without changing the real repository | 2.18 |
| tree whitespace check reports the spec path and Git line diagnostic | 0.27 |
| over-length MODIFIED requirement passes change validation but reports specs-invalid | 2.46 |
| scenario loss reports archive-blocked and leaves the real repository unchanged | 1.22 |
| changed Purpose reports archive-warning and leaves the real repository unchanged | 1.30 |
| selected uncommitted roadmap conflict participates in function and CLI rehearsal, but no-option keeps HEAD behavior | 6.73 |
| selected roadmap passes while unrelated conflicting working-tree and index edits stay excluded | 3.46 |
| roadmap input rejects missing, untracked, outside, duplicate and symlink selections without real effects | 1.05 |
| roadmap tracked only at T reaches add/add merge evaluation without touching the real repository | 8.36 |
| nonregular HEAD source cannot fall through to regular T, and nonregular T is rejected | 0.67 |
| real CLI detects inherited archived JSON and non-spec branch whitespace before archive | 2.59 |
| explicit captured evidence preserves bytes and exposes raw failure in JSON and ordinary CLI | 5.41 |
| invalid evidence claims fail closed even without raw whitespace findings | 9.28 |
| optional EOF correction changes only disposable eligible terminal bytes | 2.57 |
| EOF retry re-prepares the same roadmap overlay and restores entry state after failure | 10.13 |
| EOF correction refuses ambiguous Markdown: "hard break  " | 4.00 |
| EOF correction refuses ambiguous Markdown: "    indented code" | 3.25 |
| EOF correction refuses ambiguous Markdown: "```\ncode\n```" | 3.69 |
| EOF correction refuses ambiguous Markdown: "~~~\ncode" | 3.45 |
| standalone final checker preserves quarantine and rechecks trusted evidence after later edits | 0.83 |
| archive destination attributes cannot silently transform preserved evidence | 2.26 |
| forced archive divergence is detected and restored from the accepted commit without repository effects | 4.40 |
| syncedSpecs digests retain bytes before optional EOF normalization | 2.71 |
| conflict classification: Markdown trailing tab, without repository writes | 2.08 |
| conflict classification: generated output, without repository writes | 2.21 |
| conflict classification: accepted spec meaning, without repository writes | 0.74 |
| conflict classification: Markdown indentation, without repository writes | 2.80 |
| conflict classification: YAML indentation, without repository writes | 2.60 |
| conflict classification: Markdown hard break, without repository writes | 2.68 |
| conflict classification: captured evidence, without repository writes | 2.40 |
| recovery walkthrough preserves A and C across divergence, whitespace and generated integration | 5.83 |
| judgment conflict leaves recovery lineage unmerged | 0.73 |
| post-merge divergence restoration preserves target spec truth against saved rehearsal | 11.05 |
| spec combination: different requirements | 3.92 |
| spec combination: same requirement | 2.23 |
| spec combination: clean merge wrong result | 2.56 |
| spec combination: comparison archive failure identifies its phase | 2.22 |
| blocking whitespace hints distinguish captured evidence, correctable specs and delivery defects | 4.40 |
| surplus terminal blank lines in change Markdown are correctable; evidence, trailing spaces, fences and hard breaks are not | 3.57 |
| opt-in pre-archive check reports the merged tree, T and digests, and a failure leaves the change unarchived | 6.96 |
| the checked tree is the merged tree when T is ahead and the real repository gains nothing | 1.65 |
| AE-7 a declared check that clones the checked worktree passes the practice gate | 1.66 |

## Where the time goes

How the set-up share was obtained: measured, with throwaway scripts outside the
repository (`/tmp/prof/shim.mjs`, `/tmp/prof/shim2.mjs`, nothing committed) that time the
same set-up steps and the same command calls the tests make, plus a temporary
instrumented copy of `branch-cleanup.test.mjs` (deleted) that timed every
`osgk branch-cleanup` call.

- **Git set-up is not the cost.** Building the bare remote, clone, base commit, push and
  one linked worktree takes about 85-95 ms. `branch-cleanup` builds it twice and
  `default-branch-integration` five times, so set-up is well under 1% of either file
  (about 0.2 s and 0.5 s of 147 s and 154 s).
- **`branch-cleanup`: calls under test through a Node `git` shim.** The slow test makes
  about 45 `osgk branch-cleanup` calls at 1.0-1.7 s each (one sweep 14.7 s). The fixture
  puts a Node script named `git` on `PATH` that answers `get-url` and otherwise spawns
  the real Git; the command makes dozens of Git calls, so each pays a Node start. The
  same `--sweep --dry-run` took 0.90 s and 1.04 s with the Node shim and 0.30 s and
  0.22 s with a `#!/bin/sh` shim doing the same job (about 4 times faster). The `gh` and
  `paseo` stand-ins are Node scripts too.
- **`default-branch-integration`: the same shim.** One `osgk integrate` call took 8.0 s
  and 5.0 s with the Node shim and 1.7 s and 1.6 s with a `#!/bin/sh` shim (3-5 times
  faster). The 100 s test makes about 12 such calls plus 8 cleanup calls; the 18.8 s,
  11.0 s and 17.6 s tests are one to five calls each. The path-report and verifier tests
  (0.2-0.5 s) are already cheap.
- **Rehearsal: one `rehearse()` is about 3 `openspec` spawns and 46 Git spawns.**
  `strace -f` of one clean `rehearse()` counted the `openspec archive` (twice) and
  `openspec validate` runs, 46 `git` runs and one `tar` (3.6 s under strace, 2.4 s in the
  test). Fixture set-up is one `git init` plus one commit, so the 49 tests at 0.3-11 s
  are almost all `rehearse()`/CLI calls, with the long ones making 3 to 5 of them. The
  four `EOF correction refuses ambiguous Markdown` cases and the seven `conflict
  classification` cases each pay a full `rehearse()` for one input difference.
- **Transaction: one test is a `find`, not an archive.** `qualified runtime contains
  snapshot rollback...` (30.4 s of 39.5 s) never runs `openspec archive`: it runs `find`
  over `~/.local` (the parent of the parent of `~/.local/bin/openspec`; 5.8 s alone on a
  quiet host, 30 s under load) to locate `dist/core/archive.js`. The other three tests
  make 1 to 7 `openspec archive` calls at about 0.5-0.9 s each.

## Baseline compared (Decision 1)

The template saves about 90 ms per test that builds a remote, so the measured set-up
share (under 1%) does not justify the template by itself. Decision 1 keeps it because the
roadmap names it for these two files and Item 3b reuses it; the main time cut for the
Git files comes from Decision 2's cheaper stand-in, not from the template.

## Levers chosen per file

- `branch-cleanup`: replace the Node `git`, `gh` and `paseo` stand-ins with `#!/bin/sh`
  scripts; call `cleanupBranches` in-process for refusal and parsing cases where its
  inputs allow; use the template for the remote and base commit; split the 110 s test
  into several tests that each start from a fresh copy, keeping every former check as a
  named assertion.
- `default-branch-integration`: same shim change; template; split the 100 s test (scoped
  integrate, ordering and refusal, family cleanup, released-branch journeys, ambiguous
  push, imported/hidden/active-source/startup cases) into tests on their own copies.
- `openspec-archive-rehearsal`: no template. Merge the EOF-refusal and
  conflict-classification cases into tests that share one `rehearse()` result or call the
  inner classifier directly (Decision 3); delete AE-7 per Decision 4; split what stays
  over 10 s.
- `openspec-archive-transaction`: locate `dist/core/archive.js` directly from the
  executable's package folder instead of `find` over the whole package root (Decision 5);
  leave the other three tests unchanged.

## Lane baseline (before any file is unpaused)

`./osgk-test --integration` on the base: 84 tests, 82 passed, 2 skipped, 0 failed;
`test-rules: lane: 12.7 s of 300 s budget, 600 s timeout`. The four files are paused and
not in it. Full output: `evidence/lane-baseline.log`.
