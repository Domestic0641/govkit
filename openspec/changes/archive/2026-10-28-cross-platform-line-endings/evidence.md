# Evidence

## E1 Shared helper (tasks 1.1, 1.2)

- Claim: `toLf`, `splitLines`, `stripFinalNewline` and `lineEndingKind` behave as designed for LF, CR LF, mixed, empty and lone-CR input.
- Command: `node --test tests/line-endings.test.mjs` → 4 tests pass. `./osgk-test` → 122 pass, 0 fail (new test registered in the fast tier).

## E2 Migrated readers (tasks 2.1–2.4)

### 2.1 Runtime modules

- Claim: `routes`, `targets`, `yaml`, `template` and `facts` give the LF result for CR LF input.
- Observation: `tests/agent-action-runtime.test.mjs` gained three cases. YAML/template and route resolution use CR LF copies of real sources. The Git-derived case puts a `git` shim first on `PATH` that appends CR to every output line and keeps Git's exit status. It passes `-z` calls through unchanged, because NUL-separated output is not line text. `facts` and `targetCatalog` return identical results with and without the shim.
- Command: `node --test tests/agent-action-runtime.test.mjs` → 127 pass, 0 fail.
- Method note: the first shim lost Git's exit status through a pipeline, and the second converted `-z` output. Both were test-apparatus defects, fixed in the shim only.
- Environment: this worktree had no `node_modules`, so the Pi SDK tests could not load. A local symlink to the main checkout's gitignored `node_modules` fixed that. It is untracked and not part of the delivery.

### 2.2 Catalog generator and updater

- Claim: the catalog `--check` comparisons and the updater's remote, URL and archive-listing splits use the shared helper with unchanged LF results.
- Commands: `node --test tests/osgk-updater.test.mjs` → 34 pass. `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → passes after regeneration.
- Finding: editing the runtime modules in 2.1 changes the generated `sourceIdentity` hash, so `--check` reported drift in `.openspec-kit/docs/generated/governance-actions.html` (four hash lines only). The unmodified base passes `--check`. The file is derived output of the in-scope edits, so it is regenerated with the generator, not hand-edited. It is regenerated again after the last source edit (task 6.1) so the final checkpoint passes `--check`.

### 2.3 Bundled entry

- Claim: `inspectBundledSource` accepts a CR LF `.pi/extensions/osgk.ts` entry whose recorded digest is its own CR LF bytes.
- Observation: `tests/pi-extension.test.mjs` gained that case in the consumer-integrity test. `tests/osgk-release-bundle.test.mjs` now copies `.openspec-kit/lib/line-endings.mjs` into its fixture, since `pi-bundled-source.mjs` imports it.
- Command: `node --test tests/pi-extension.test.mjs tests/osgk-release-bundle.test.mjs` → 41 pass, 0 fail.

### 2.4 Guards

- Claim: the CR/LF rejection guards are unchanged apart from a one-line comment on each (`openspec-preflight.mjs` `serializeWindowsCommand`, `governed-workspace.mjs` `quoteWindows`).
- Command: `node --test tests/openspec-preflight.test.mjs tests/governed-workspace.test.mjs` → 60 pass, 0 fail (61 tests, one skipped by the suite itself).

## E3 W2 reproduction and recognition (tasks 3.1, 3.2)

- Claim: filesystem recognition accepts ending-only differences, still reports other drift, and committed-base recognition compares exact bytes.
- W2 command, on the unmodified base checkpoint (`git archive HEAD` copy): `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=true node --test --test-name-pattern='preparation commits ignored managed entries' tests/osgk-updater.test.mjs` → fails (`# fail 2`; the named `install` subtest `not ok`), reproducing W2.
- Same command with the change → 3 pass, 0 fail. Without `core.autocrlf` it also passes.
- New cases in `tests/osgk-updater.test.mjs`: a CR LF working tree (LF-recorded file, CR LF-recorded `osgk.cmd` delivered as LF, CR LF `AGENTS.md`) is `recognized`; the same tree with a content edit gives `managed-drift` naming the file; an edited CR LF `AGENTS.md` block gives `managed-block-content`; a committed CR LF blob whose LF form matches the recorded digest still makes `prepareUpgrade` fail with `managed-drift`.
- Method note: my first committed-base fixture recorded a digest the fallback could not match either way, so the case passed even with the marker removed. I changed the fixture to record the LF form. I confirmed the final test passes with `exactBytes: true` and fails when that marker is removed (restored afterwards).
- Command: `node --test tests/osgk-updater.test.mjs` → 36 pass, 0 fail.

## E4 Mixed-ending check (tasks 4.1, 4.2)

- Claim: both practice-archive paths (`rehearse` and `rehearseFromRef`) report mixed endings. A mixed change artifact gives `archive-blocked` before the practice archive. A mixed synchronized spec gives `specs-invalid` before spec validation. Each result carries the sorted repository-relative paths and `{ reason: 'mixed-line-endings', fix }`.
- Command: `node --test tests/openspec-archive-rehearsal.test.mjs` → 45 pass, 0 fail. Five new cases: consistent LF and CR LF artifacts pass; a mixed `design.md` gives `archive-blocked` with that path and leaves the repository snapshot unchanged; a CR LF delta into an LF accepted spec passes (below); a mixed accepted spec gives `specs-invalid` with its path; the source-ref path gives both results.
- **Finding, the recorded incident shape does not reach a mixed result with this runtime.** OpenSpec 1.14.1 writes the synchronized spec with one ending throughout. A CR LF delta into an LF accepted spec produced an all-LF spec, a CR LF delta into a CR LF spec stayed all CR LF, and a CR LF `MODIFIED` delta into an LF spec produced all LF. I observed the bytes by exporting the synchronized spec through `rehearseFromRef`. Per task 4.2 the delta-merge case therefore asserts `passed` and an all-LF merged spec. This does not contradict the spec scenario, whose condition is that "the result mixes both endings". The `specs-invalid` branch is tested through a real mixed accepted spec that the change does not touch. That branch is the only way a mixed synchronized spec reaches the scan with this runtime. The recorded `streamline-governance-intake` incident remains unreproduced here, and the owner or Change Review may want to know that.

## E5 Renormalization (task 5.1)

- Claim: the one CR LF file in the repository is now LF, with no other byte change.
- Before: `git ls-files --eol` listed `i/crlf w/crlf` for `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md` (405 CR LF pairs, 0 lone CR).
- After conversion and `git add` of that file: `git ls-files --eol` has no `i/crlf` or `i/mixed` entry. `git diff --cached --ignore-cr-at-eol` on the file is empty, so only the line endings changed. The only `w/crlf` entries are `osgk.cmd` and `osgk-release.cmd`, whose `.gitattributes` rule requires CRLF (index is LF).

## E7 Full suite (task 6.1)

- `./osgk-test` → 122 pass, 0 fail.
- `./osgk-test --integration` → 349 tests: 347 pass, 0 fail, 2 skipped by the suites.
- `openspec validate cross-platform-line-endings --strict` → valid.
- `git diff --check` and `git diff --cached --check` → no output.
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → passes with the regenerated `governance-actions.html` (see 2.2).

## E6 Windows run on `rdp` (task 6.2)

- Staged `git archive --format=zip a3eb21d1e20a2dabde12d08ae563387cac2aca80` (sha256 `4f3ddc7b…d694a`), extracted it in the session directory, and ran one command: `node --test tests/line-endings.test.mjs tests/osgk-updater.test.mjs`. Host `BIAPRDAPP1`; `node v24.13.0`; `git version 2.52.0.windows.1`. Cleanup ran; the session directory was removed. Nothing was installed and no rerun was needed.
- Result: 40 tests, 35 pass, 5 fail, 0 skipped. Log: `~/.cache/paseo-windows/rdp/out/cple-e6/e6.log` (sha256 `feeb1619…c35b7`).
- Passing on Windows, including the line-ending work: the 4 `line-endings` tests; "filesystem recognition ignores ending-only conversion but reports real drift"; "committed-base recognition still compares exact bytes for CR LF blobs"; "upgrade recognition survives checkout conversion and still rejects committed drift"; "preparation commits ignored managed entries without adopting unrelated ignored files" (the W2 case).
- Five failures, all `spawnSync … ENOENT` for a Unix tool the fixtures call, not line-ending assertions: three fail on `tar` ("legacy incoming version mismatch stops before a blank target is created", "acquisition freezes one immutable release…", "reviewed local candidate requires the complete tuple…"), two on `which` ("upgrade recognition and transformation use verified default rather than topic managed bytes" at `tests/osgk-updater.test.mjs:628`, "real updater entry approves once before install and integrates with cleanup" at line 595). The `tar`/`which` calls are in the existing fixtures (`createArchive`, `execFileSync('which', ['git'])`), which this change did not touch. I did not run the base on Windows (not in the approved action), so "pre-existing" is an inference from the stack traces, not an observation.
- Limitation: Linux-only coverage remains for these five and for anything needing `tar`/`which`. Returned to Change Review/owner: whether these five need planning cover.

## Change Review round 1

- **Entry:** automatic return from Change Execute to the planner session.
  Delivery checkpoint `c5f3da81e8eee510b430d3e6ec337284d57f659c`, review
  baseline `05e2b69c2d46073b2700617e92ef1088c199358f`. Coverage `new`,
  isolated Stage 1.
- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `8999e7d5-76c1-4448-964d-424b8dc9fae2`, observed `claude-bridge/claude-opus-5-5`
  with low thinking. Post-check completed; validation found no problems. A
  first dispatch was refused before launch because the baseline argument had a
  typo. No reviewer ran for it.
- **Presiding checks at `c5f3da81`:**
  - `./osgk-test`: 122 pass, 0 fail.
  - `./osgk-test --integration`: 347 pass, 0 fail.
  - `openspec validate cross-platform-line-endings --strict`: valid.
  - Archive rehearsal against `main`: `passed`.
  - `git diff --check 05e2b69c c5f3da81`: clean.
  - `git ls-files --eol`: no `i/crlf` or `i/mixed` entries.
  - Apply progress: 13 of 13 tasks complete.
  - `git diff a3eb21d1 c5f3da81` touches only `evidence.md` and `tasks.md`, so
    the Windows run's code basis matches the delivered checkpoint.
- **Stage 2 dispositions:**
  - **RF1 (the incident is not reproduced; the merge scenario is proven only
    through a pre-mixed spec):** nonblocking and accepted as a recorded
    limitation. OpenSpec 1.14.1's merge writes one ending throughout, so the
    scenario's condition does not arise with this runtime. The scan catches
    any mixed specification that does reach it. Task 4.2 allowed this result.
    The incident's actual cause remains unknown and is disclosed to the owner.
  - **RF2 (five Windows fixture failures):** nonblocking for this change. All
    five are `ENOENT` errors for `tar` or `which` in existing fixtures that this
    change did not modify. They are not failures of the line-ending behaviour,
    so task 6.2's return-to-planning rule does not apply. Every line-ending
    test, including W2, passed on Windows. Recommended as a separate
    improvement (Windows test-fixture portability).
  - **RF3 (an unrelated mixed spec can block a rehearsal):** accepted trade-off
    that matches design D4. The result names the file and the fix, and the
    repository has no mixed files now.
  - **RF4 (D1 says "three exports" but lists four):** a nonblocking wording
    slip in the plan text. Review does not edit the plan.
- **Outcome:** Kit readers in scope behave the same for LF and CR LF. W2 is
  fixed and real drift is still reported. Mixed endings are reported by the
  rehearsal before archive and completion. Delivery meets the confirmed
  outcome within the recorded limits.
- **Human Acceptance:** the plan defines no Human Acceptance labels. Completion
  awaits the owner's explicit approval.
- **Result:** stable; ready for acceptance.

## Change Completion

- **Authority:** the owner's "Yes" completion approval at Change Review round 1, stable at `343b03ac942ec5ba76726771da9d120229b1c11d` (accepted checkpoint **A**). Repository publication policy: `balanced`.
- **Roadmap origin:** none (standalone change), so the origin-item Done Status edit is a no-op. No roadmap file is written.
- **Target T:** `origin/main` at `37cc77d215955ad99fc45e66e7f1e4fdf3f9b558`. It moved from the planning base `55ff76c3` by the `guide-review-dispatch-refusals` completion. Its diff touches no path this change owns, no roadmap and no improvement packet.
- **Practice archive** against T: `passed`, with whitespace checks `synchronized-specs` and `prospective-integration` both status 0 and no findings. The synchronized `line-ending-tolerance` spec digest is `c36601d3a4cbf1b9bbb74055ed8fc9ef1dec0641055ecb466b680b8aadd610a2`.
- **Real archive:** `node .openspec-kit/bin/openspec-native.mjs archive cross-platform-line-endings --json --yes` ran once and archived as `2026-10-28-cross-platform-line-endings`. It added 3 requirements to the new accepted capability `line-ending-tolerance` and reported no warnings.
- **Post-archive comparison:** `--compare-synced` against the saved practice-archive JSON returned `passed` with no divergent paths. The active change directory no longer exists.
- **Links:** two repository-relative links in `proposal.md` (the action framework roadmap and the improvement packet) gained one `../` for the deeper archive path, and both targets resolve. The other links are in-document. No file outside the archive links to the retired active path.
- **Packet effects:** the confirmed packet effects (reconciliation of `improvements/features/cross-platform-line-endings/improvement.md` and the renormalized archived support brief) are unchanged since T. T changed no improvement or roadmap path after the planning base.
- **Limitations carried from Change Review:** RF1 (the recorded incident shape is not reproduced), RF2 (five Windows fixture failures from `tar` and `which` in untouched fixtures) and RF4 (design wording) stand as recorded.
