# Evidence: audit-tests

## Task 1.1 external-advisory-publication

- Replaced `git clone` of the divergent peer with `git init` + `remote add` + `fetch` (`tests/external-advisory-publication.test.mjs`); removed its `TEST_LIMITS` entry.
- Before: 2 tests, 2 pass, 817 ms. After: 2 tests, 2 pass, 839 ms. Assertions unchanged.
- Broken-input check (temporary, reverted, not committed): making a failed push report `handoff: true` fails test 2 ("not ok 2"); restored file passes 2/2.

## Task 1.2 governed-workspace

- Replaced the receiver `git clone --no-checkout` with `git init` + `remote add origin`; the existing fetches populate it. Removed its `TEST_LIMITS` entry.
- Before: 28 tests, 27 pass, 1 skipped, 3768 ms. After: 28 tests, 27 pass, 1 skipped, 3776 ms. Assertions unchanged.
- Broken-input check (temporary, reverted): reversing the `merge-base --is-ancestor` arguments in the handoff test fails test 22; restored file passes.

## Task 1.3 osgk-release-bundle

- Line 17 candidate: `git init` + `objects/info/alternates` pointing at the source's `git-common-dir/objects` + `fetch --no-tags <source> HEAD refs/tags/*:refs/tags/*` + `checkout --detach FETCH_HEAD` (design D2). Line 224 bare remote: `git init --bare --initial-branch=main` + `git push HEAD:refs/heads/main refs/tags/v1.0.0`. Removed its `TEST_LIMITS` entry.
- Before: 18 tests, 18 pass, 6631 ms. After: 18 tests, 18 pass, 6794 ms. Assertions unchanged.
- Source untouched: `git worktree list` identical (3 entries) and `git for-each-ref` hash identical before and after the run.
- Broken-input checks (temporary, reverted): omitting the tag refspec fetch fails 5 tests; omitting the tag push to the bare remote fails 1 test.

## Task 1.4 check

- `node scripts/test-rules.mjs --check`: "static check passed" with only the `integration-check` entry in `TEST_LIMITS`.
- `./osgk-test --integration`: exit 0; 68 tests, 66 pass, 2 skipped, lane 10.6 s.

## Task 2.1 rules (Automated Evidence 1 and 2)

- `scripts/test-rules.mjs`: `exempt-no-reason` problem for a non-empty `exempt` without a non-empty string `reason`; `evaluateTimings` fails over 600 s and prints the three D4 lane forms; comments updated there and in `osgk-test`. `integration-check` entry gained its reason (D3). The ratchet is unchanged and ignores `reason`.
- `tests/test-rules.test.mjs`: exemption fixtures gained a reason; lane assertions use the new forms; new cases cover AE-1 (no/empty/blank/non-string reason fails; reason added to a base exemption passes the ratchet) and AE-2 (10 s, 320 s, 600 s, 601 s: `failed` only at 601 s, with the three line forms).
- `node --test tests/test-rules.test.mjs`: 24 tests, 24 pass. `node scripts/test-rules.mjs --check`: passed.

## Task 3.1 audit (design D1; Automated Evidence 4)

Checked at commit `bd0303c5c` (the audited test files are unchanged since; RF5), at the working tree before that `execute:` commit. Times are from `evidence/runs/audit-lane*.txt` (this VPS), each far under its 60 s budget; no test is near its timeout. "PI" = the pre-integration full run (`scripts/pre-integration-check.mjs` runs every unpaused file; skip-mode runs only the two named). Every file passes the static check; only `integration-check` relies on an exemption.

| File | Size | Entry points | Time (s) | Result | Reason |
| --- | --- | --- | --- | --- | --- |
| `tests/agent-action-runtime-platform.test.mjs` | medium | fast; PI | 0.2 | compliant | Temp folders and Git/process fixtures for platform parsing; medium fits. No clone, no nested runner. |
| `tests/confirm-frame-eval.test.mjs` | small | fast; PI | 0.0 | compliant | In-memory known-answer JSONL/gzip; no temp folder or process. |
| `tests/distribution-boundary.test.mjs` | small | fast; PI | 0.0 | compliant | Reads manifests and repository files only; no process. |
| `tests/documentation-target-review.test.mjs` | small | fast; PI | 0.1 | compliant | Link, anchor and JSON parsing of repository files; no process. |
| `tests/external-advisory-publication.test.mjs` | medium | fast; PI | 0.9 | fixed | Peer `git clone` replaced by `git init` + `fetch` (task 1.1); exemption removed. |
| `tests/frame-cli-mode.test.mjs` | small | fast; PI | 0.0 | fixed | Pure frame parsing on inline inputs; no temp folder or process. Had no docs group row; row added (RF2). |
| `tests/git-isolation.test.mjs` | medium | fast; PI | 0.1 | compliant | Spawns Git in temp folders to check the isolation helper; medium fits. Covered by docs "Git fixtures". |
| `tests/governance-fact-catalog.test.mjs` | medium | integration; PI | 1.1 | fixed | Reads the catalog, spawns the generator check and builds one temp folder; medium fits. Had no docs group row; row added (RF2). |
| `tests/governed-publication-policy.test.mjs` | small | fast; PI | 0.0 | compliant | Pure policy functions; "git" appears only as policy text. No process. |
| `tests/governed-workspace.test.mjs` | medium | integration; PI | 4.2 | fixed | Receiver `git clone` replaced by `git init` + `remote add` (task 1.2); exemption removed. |
| `tests/guidance-evaluation-harness.test.mjs` | medium | integration; PI | 0.2 | compliant | Temp projections and subprocess adapters; medium fits. |
| `tests/improvement-organization.test.mjs` | small | fast; PI; skip-mode | 0.1 | compliant | Filesystem and link inspection of repository files; no process. |
| `tests/integration-check.test.mjs` | medium | integration (added); PI | 4.0 | fixed | Was in neither `./osgk-test` tier; added to the integration tier (D1). Keeps its `clone` exemption: AE-3 clones the checked tree, which is the behaviour under test; reason now recorded. |
| `tests/line-endings.test.mjs` | small | fast; PI | 0.0 | fixed | Pure functions on inline strings; no file or process. Had no docs group row; row added (RF2). |
| `tests/local-residue.test.mjs` | small | fast; PI | 0.0 | fixed | Pure functions on inline records; no file or process. Had no docs group row; row added (RF2). |
| `tests/openspec-feature-policy.test.mjs` | medium | integration; PI | 4.9 | compliant | Isolated OpenSpec repositories via the real runtime; medium fits. |
| `tests/openspec-runtime.test.mjs` | medium | integration; PI | 0.3 | compliant | Temp metadata fixtures and process runner checks; medium fits. |
| `tests/osgk-release-bundle.test.mjs` | medium | integration; PI | 5.4 | fixed | Candidate `git clone` replaced by init + alternates + fetch, bare-remote `clone --bare` by `init --bare` + push (task 1.3); exemption removed. |
| `tests/pi-trust.test.mjs` | small | fast (added); PI | 0.0 | fixed | Was in neither `./osgk-test` tier; added to the fast tier (D1). In-process; uses only a temp folder, no process, Git or network, so `small` holds. |
| `tests/pre-integration-selection.test.mjs` | medium | fast; PI | 1.0 | compliant | Temp Git repositories for selection cases; medium fits. |
| `tests/roadmap-organization.test.mjs` | small | fast; PI; skip-mode | 0.1 | compliant | Filesystem inspection of roadmaps; no process. |
| `tests/target-creation-check.test.mjs` | medium | fast; PI | 1.1 | compliant | Temp Git/OpenSpec fixtures; medium fits. |
| `tests/test-rules.test.mjs` | small | fast; PI | 0.0 | compliant | Pure functions; forbidden patterns assembled so the file does not match them. |

Totals: 23 rows, 14 compliant, 9 fixed. The 9 paused files are Item 3's and have no row.

Limitation: `git-isolation` has no group row of its own; it is covered by the docs "Git fixtures" section, so it stays compliant. The other four files without a row were given one after Change Review round 1 (RF2).

## Task 4.1 documentation

- `docs/testing.md` updated per the Documentation Plan: lane budget and timeout (Sizes, Budget and timeout), reason requirement and the single remaining entry (Entry rule), `exempt-no-reason` (Static check), a `### Audit, 2026-11` summary with counts only, clone wording in the `external-advisory-publication`, `governed-workspace` and `osgk-release-bundle` rows, and new `pi-trust` and `integration-check` group rows. Round 1 corrections (below) added four more group rows.
- Same-context rewrite (execution-owned reconciliation): targets were the lane/timeout paragraphs, the entry-rule paragraph, the audit summary and the two new rows. Each was drafted and compared with its source; the lane/timeout and entry-rule text was shortened and re-wrapped (materially simplified), keeping the figures, the `(over budget)`/`(over timeout)` tokens and rule names exactly (substantially retained, because they are identifiers). The audit summary and new rows were already plain and no clearer faithful form existed. No meaning change; nothing unresolved.
- `node --test tests/documentation-target-review.test.mjs`: 2 pass, 0 fail.

## Task 4.2 closure runs (Automated Evidence 1-5)

Outputs are in `evidence/runs/`: `osgk-test.txt`, `osgk-test-integration.txt`, `pre-integration.txt`, `validate.txt` (and the earlier `audit-lane*.txt` that supplied the audit times).

- **AE-1, AE-2:** `node --test tests/test-rules.test.mjs`: 24 pass; they also ran inside `./osgk-test` and the pre-integration run below.
- **AE-3:** `node scripts/test-rules.mjs --check` passes with only the `integration-check` entry; counts and times per file are in tasks 1.1-1.3 above (same test counts before and after; source worktrees and refs unchanged).
- **AE-4:** the 23-row audit table above; `pi-trust` runs in the `./osgk-test` fast tier and `integration-check` in the integration tier (both appear in the saved lane output).
- **AE-5:** `./osgk-test` (exit 0, lane 2.2 s), `./osgk-test --integration` (exit 0, lane 10.7 s) and `node scripts/pre-integration-check.mjs` (exit 0, mode=full, lane 13.3 s) each print `lane: N s of 300 s budget, 600 s timeout`. Paused files did not run: 1 skipped by the fast tier, 8 by the integration tier, 9 by the pre-integration run. Each output file in `evidence/runs/` ends with its `exit=` status. Rerun after Change Review round 1 (RF1); the first record's fast-tier figure (11.7 s) and skip counts (8 and 1, swapped) were wrong.
- `openspec validate audit-tests --strict`: "Change 'audit-tests' is valid" (exit 0, `validate.txt`).
- Limitation: the run proves the lane timeout only through unit cases (601 s); no real run came near 600 s.

## Pre-integration check (step 11)

Run on the staged delivery before this record was added (`./osgk integration-check run`).

```text
pre-integration check: pass
tree: f13f424f57f68d42a70045bb88c450d566b36bb6
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 14287ms
output tail:
✔ exact active/archive/canonical-branch collisions stop creation and preserve attribution (3.194738ms)
✔ truncation, inaccessible fork heads, malformed coverage and page limits never clear absence (4.765147ms)
✔ a changed branch or PR membership/head invalidates retained creation evidence (2.301333ms)
✔ normal gh authentication is used only for bounded GET calls and safe errors (2.202293ms)
✔ cached equal-head classification still obeys time and retained-evidence bounds (85.82336ms)
✔ root creation front door returns clear/collision/incomplete without credential or Git effects (938.814212ms)
ℹ tests 115
ℹ suites 0
ℹ pass 113
ℹ fail 0
ℹ cancelled 0
ℹ skipped 2
ℹ todo 0
ℹ duration_ms 13321.102686
test-rules: tests/agent-action-runtime-platform.test.mjs: 0.2 s of 60 s
test-rules: tests/confirm-frame-eval.test.mjs: 0.0 s of 60 s
test-rules: tests/distribution-boundary.test.mjs: 0.0 s of 60 s
test-rules: tests/documentation-target-review.test.mjs: 0.1 s of 60 s
test-rules: tests/external-advisory-publication.test.mjs: 0.9 s of 60 s
test-rules: tests/frame-cli-mode.test.mjs: 0.0 s of 60 s
test-rules: tests/git-isolation.test.mjs: 0.1 s of 60 s
test-rules: tests/governance-fact-catalog.test.mjs: 1.4 s of 60 s
test-rules: tests/governed-publication-policy.test.mjs: 0.0 s of 60 s
test-rules: tests/governed-workspace.test.mjs: 5.2 s of 60 s
test-rules: tests/guidance-evaluation-harness.test.mjs: 0.3 s of 60 s
test-rules: tests/improvement-organization.test.mjs: 0.2 s of 60 s
test-rules: tests/integration-check.test.mjs: 4.9 s of 60 s
test-rules: tests/line-endings.test.mjs: 0.0 s of 60 s
test-rules: tests/local-residue.test.mjs: 0.0 s of 60 s
test-rules: tests/openspec-feature-policy.test.mjs: 6.1 s of 60 s
test-rules: tests/openspec-runtime.test.mjs: 0.5 s of 60 s
test-rules: tests/osgk-release-bundle.test.mjs: 5.2 s of 60 s
test-rules: tests/pi-trust.test.mjs: 0.0 s of 60 s
test-rules: tests/pre-integration-selection.test.mjs: 1.2 s of 60 s
test-rules: tests/roadmap-organization.test.mjs: 0.1 s of 60 s
test-rules: tests/target-creation-check.test.mjs: 1.1 s of 60 s
test-rules: tests/test-rules.test.mjs: 0.0 s of 60 s
test-rules: lane: 14.0 s of 300 s budget, 600 s timeout
pre-integration check: mode=full base=8cca3da007d32c5688bbe3d33152e2d2ad035562 (docs/testing.md is outside the untested paths)

```

## Change Review round 1 corrections (execute round 2)

Source: `findings.md` Stage 2 dispositions. All are implementation or evidence corrections inside the confirmed plan.

- **RF1:** AE-5 text corrected and the three entry points rerun with exit status saved (see Task 4.2 above). Both `osgk-test` outputs and `pre-integration.txt` end with `exit=0`.
- **RF2:** `docs/testing.md` gained group rows for `frame-cli-mode`, `governance-fact-catalog`, `line-endings` and `local-residue`; the audit table marks them `fixed` (totals now 14 compliant, 9 fixed); `git-isolation` stays compliant, covered by "Git fixtures". The earlier table text said `line-endings` and `local-residue` read repository files; they are pure functions on inline input, and the rows now say so.
- **RF3:** the `osgk-release-bundle` row now describes the candidate snapshot and the separate bare-remote fixture in separate clauses.
- **RF4:** the `integration-check` row has no size label and "clone exemption" no longer says "one"; the Entry rule paragraph points to `TEST_LIMITS` instead of naming today's entry.
- **RF5:** the audit is tied to commit `bd0303c5c` in `docs/testing.md` and in the audit section here; the audited test files are unchanged since.
- Checks after the corrections: `node --test tests/documentation-target-review.test.mjs` passes; `node scripts/test-rules.mjs --check` passes; `openspec validate audit-tests --strict` valid.
- Same-context rewrite: targets were the four new rows, the revised `osgk-release-bundle` and `integration-check` text, the Entry rule sentence and the audit summary. Each was compared with its source facts; no meaning change; nothing unresolved.

### Pre-integration check, execute round 2 (step 11)

Run on the staged round 2 correction before this record was added (`./osgk integration-check run`).

```text
pre-integration check: pass
tree: 4d094a4a18612b0a7e1619b013ac514b22421632
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 13074ms
output tail:
pre-integration check: mode=full base=8cca3da007d32c5688bbe3d33152e2d2ad035562 (docs/testing.md is outside the untested paths)
```

## Completion rehearsal (Change Complete step 5)

- **A:** `e41f7cb124ccf28138ee574cd0991847cbcf445e`. **T:** `8cca3da007d32c5688bbe3d33152e2d2ad035562` (`main` equals `origin/main`; also the merge-base).
- **Roadmap origin:** `roadmaps/test-suite-standards/roadmap.md` Item 2 `audit-tests`. Entry state: file identical to T. Edit unit: the one-line `- **Status:** Proposed.` list item. Replaced by `- **Status:** Done; [audit-tests](../../openspec/changes/archive/2026-11-15-audit-tests/).`
- **Practice archive:** `passed`; `specCombination` passed for `openspec/specs/repository-test-limits/spec.md` (digest `9135969694c9904b132e7a15de8123714188937274c5d0c74607ef186b87cf52`); whitespace checks status 0 with no findings.
- **integrationCheck:** `pass`, tree `9dfa3d013d018b47caa185e750ddf42df3991482`, target commit `8cca3da007d32c5688bbe3d33152e2d2ad035562`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, lane 13.2 s of 300 s budget.

## Completion archive (Change Complete steps 6-9)

- **Archive:** `node .openspec-kit/bin/openspec-native.mjs archive audit-tests --json --yes` ran once. It archived the change as `openspec/changes/archive/2026-11-15-audit-tests/` and updated specs (added 2, modified 2, removed 1, renamed 0), with no warnings. The accepted-spec capability is `repository-test-limits`.
- **Comparison with the rehearsal:** `--compare-synced` against the saved passing rehearsal returned `passed` with no paths.
- **Validation:** `openspec validate --specs --strict` passed (28 of 28). `git diff --check` was clean. The archived change has no broken repository-relative Markdown links; the one false positive was a code span in the rehearsal record above, which is not a link. No incoming links to the retired active path exist outside the archive.
- **Roadmap effect:** only the Item 2 Status entry in `roadmaps/test-suite-standards/roadmap.md` is now `Done` with a link to this archive. Material strategy follow-up: the proposal records that the roadmap text for Item 2 (Git template moved to Item 3, in-process helper calls dropped, audit scope limited to the 23 unpaused files) is to be corrected by a separate roadmap correction. This is material Roadmap Develop input and is not written in this completion.
- **Paseo workspace:** retained.
- **Pre-integration check:** the rehearsal's `pass` on tree `9dfa3d013d018b47caa185e750ddf42df3991482` is recorded above. The step 11 check on the integrated tree is run before integration.

## Pre-integration check (step 11, integrated tree)

- **X** (step 5 checked tree): `9dfa3d013d018b47caa185e750ddf42df3991482`. **I** (tree of completion tip `f1d726a49`; T `8cca3da00` is its ancestor): `7e34cd7499d7b5401bc196f86cdbc475111fa085`. **T:** `8cca3da007d32c5688bbe3d33152e2d2ad035562` (equal to `origin/main` when rechecked).
- Run through `./osgk integration-check run --ref <throwaway two-parent commit>`: `pre-integration check: pass`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, lane 12.8 s of 300 s budget. Only T declares the check and C's declaration is identical.
- Limitation: this record was added after the run, in the only file changed since I (this evidence file).
