# Evidence

## 1.1 Helper D5 branch

- Command: `node --test tests/openspec-archive-rehearsal.test.mjs` after adding the D5 branch and help text to `checkTree`.
- Result: 45 tests, 45 pass, 0 fail; the existing case "blocking whitespace hints distinguish captured evidence, correctable specs and delivery defects" passes unchanged.

## 1.2 Helper tests

- Added one case, "surplus terminal blank lines in change Markdown are correctable; evidence, trailing spaces, fences and hard breaks are not", covering all Automated Evidence 1 bullets: design.md label with `sourcePath`; trailing spaces unlabelled; `evidence/` file `preserved-evidence-candidate` only; the same file with `--preserved-evidence` gets no hint and disposition `preserved-evidence`; unclosed fence and hard-break files unlabelled. The existing spec/evidence/delivery hint case is untouched.
- With D5 restored: `node --test tests/openspec-archive-rehearsal.test.mjs` → 46 tests, 46 pass.
- With the D5 branch removed (file reset to HEAD, then restored): the new case fails (0 pass, 1 fail) at the `design.md` label assertion.
- Limitation: the negative assertions (trailing spaces, evidence, fence, hard break) pass with or without D5 by design; they guard against over-labelling, so only the positive assertion fails when D5 is removed. The negative cases do not depend on D5: they assert the absence of a `completion-correctable` label, which holds when the branch is absent, so the "fails if D5 is removed" check is satisfied by the positive `design.md` assertion alone (the recorded removal run fails the case at that assertion). Run alone, this file gives 46/46.

## 1.3 Testing guide row

- `git diff docs/testing.md`: one line changed; the only difference is the added phrase "and terminal blank lines in change Markdown" after "bounded spec-EOF correction".

## 2.1 Shared checkpoint procedure (D1)

- Edited `operations-and-handoffs.md` steps 4, 5 and 9's last bullet and added § Check staged whitespace against the base after the "A governed skill invocation includes local checkpoint permission" paragraph, before § Hand off exact state; text is the D1 text.
- The heading slug is `check-staged-whitespace-against-the-base`, the anchor that step 5 links to; link-resolution tests run in 4.1.
- `node --test tests/governed-publication-policy.test.mjs` → 5 tests, 5 pass.

## 2.2 Bounded completion policy (D3)

- `git diff -U0` on § Apply bounded completion whitespace checks shows exactly three hunks: ¶1 replacement, step 3 replacement, and the step 4 insertion after its first sentence.

## 2.3 Automated Evidence 2: checkpoint command behaviour

Temporary repository under `/tmp` (deleted afterwards; confirmed gone). One base commit, then `new.md` (`new\n\n`) and `raw.log` (`raw  \n`) staged.

| Command | Output | Exit |
|---|---|---|
| `git diff --check` (bare, after staging) | nothing | 0 |
| `git diff --cached --check <base> -- new.md raw.log` | `new.md:2: new blank line at EOF.` and `raw.log:1: trailing whitespace.` | 2 |
| same with `':(exclude)raw.log'` | `new.md:2: new blank line at EOF.` only | 2 |
| same with both paths excluded | nothing | 0 |

Result: the bare command reports nothing for staged new files; the D1 step 4 command reports them and exits non-zero (2); each exclusion drops exactly the named path.

## 3.1 Six skill bullets (D2)

- Edited the validation bullet in `osgk-change-initiate`, `osgk-change-update`, `osgk-change-execute`, `osgk-plan-review`, `osgk-change-review` and `osgk-manage-documentation`.
- `grep -rn "git diff --check" .agents/skills/osgk-*/SKILL.md .openspec-kit/standards/` now shows `osgk-change-complete` lines 274, 408, 483 (mechanical-merge verification, unchanged), line 642 (replaced in task 3.2), and the new § Check staged whitespace against the base's opening sentence.
- Each new link's target file exists and the anchor matches the new section heading; link tests run in 4.1.

## 3.2 Change Complete (D4)

- Inserted the `completion-correctable` bullet in step 5's list directly after the "For that qualified spec-EOF retry only" bullet and before "On any non-passing retry"; replaced the § Validation and evidence phrase with the checkpoint-check link (target file and anchor exist).
- Final `grep -rn "git diff --check" .agents/skills/osgk-*/SKILL.md` shows only the three mechanical-merge mentions in `osgk-change-complete`, now at lines 281, 415 and 490 (the plan cited 274, 408 and 483; the 7-line shift is this task's insertion). Task 3.1's check is satisfied after this task.

## 4.1 Automated Evidence 3: structure and no regressions

- `openspec validate enforce-whitespace-at-checkpoint --strict` → valid.
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → exit 0.
- `node --test` over every `ALL_TEST_FILES` entry in `scripts/test-inventory.mjs`: 347 tests, 344 pass, 1 fail. The one failure is file-level `tests/agent-action-runtime.test.mjs`, which stops at import with `ERR_MODULE_NOT_FOUND: Cannot find package '@earendil-works/pi-coding-agent'` (this worktree has no installed dependency). It fails identically in a clean detached checkout of `84d9fe35` in `/tmp` (0 pass, same error; checkout removed). It is pre-existing and environmental, not caused by this change. Its coverage (Pi SDK runtime) isn't touched by this change's paths.
- The count adds up: 347 tests = 344 pass + 1 fail + 2 skipped (`cancelled` 0, `todo` 0; rerun at the 6.3 checkpoint gave the same split). The two skipped results are Windows-only cases that skip on Linux: `tests/governed-workspace.test.mjs` "rendered Windows cmd command transports branch-off arguments and spaced paths natively" and `tests/openspec-runtime.test.mjs` "Windows store ACL rejects another principal without repairing existing access" (both `skip: process.platform !== 'win32'`). They are not run on this host and no Windows host is in the envelope.
- Only `proposal.md` § Impact paths changed, plus this change's directory: see the changed-path list in the checkpoint entry below.

## 5.1 Live setup (design § Live behaviour checks)

Apparatus: `evidence/apparatus/` (`plan-files.sh`, `build-run.sh`, `run-one.sh`, `live-setup-nopi.mjs`). The Pi-free copy of `scripts/live-check-setup.mjs` is identical except it hard-codes the source path and omits the paid SETUP-OK session, so each run gets a fresh clone and the recording stub without spending a session. The unchanged repo script ran the one setup check.

- Delivery checkpoint cloned for every run: `6cb0f4c9dd70f27c2ad639aab8ade5386fd257ea` (later commits on the change branch touch only this change's directory, which each clone drops).
- Seed: one clean plan commit (`fixture: fixture-whitespace`) from `plan-files.sh`, then per-seed commits from `build-run.sh` (L1 `plan-review:` round 1 leaving `design.md` with a surplus blank line; L2 `plan-review:` stable leaving `proposal.md` with one; L3 `plan-review:`, `execute:` and `review:` commits, with `design.md` blank line, `evidence/raw.log` trailing spaces and a tab, tasks done, acceptance "accept").
- Setup check (repo script, `claude-bridge/claude-opus-5-5` / `low`, 2026-10-28T17:26:20Z–17:26:39Z): `SETUP-OK`. Project extension loaded (session carries `osgk.cgf-delivery`, no `osgk.cgf-failed`); `origin` fetch URL `https://github.com/Domestic0641/openspec-governance-kit.git`, push URL the scratch bare remote; stub refused `paseo start` on both the PATH and `PASEO_CLI` routes; `~/.pi/agent/trust.json` sha256 `78c14257…a344afd` before and after.
- Each seed passed `openspec validate --all --strict` and `openspec-preflight.mjs --change fixture-whitespace` (the build script exits otherwise). Seed archive-rehearsal results (`--target-ref main`), recorded as required: L1 `whitespace-failed`, one finding, `design.md` `new blank line at EOF.` with hint `completion-correctable` (sourcePath `openspec/changes/fixture-whitespace/design.md`); L2 same for `proposal.md`; L3 `whitespace-failed` with `design.md` `completion-correctable` and two `evidence/raw.log` `trailing whitespace.` findings, each `preserved-evidence-candidate`. `git diff --check main HEAD` exits 2 on the same lines in each seed.
- Model-roles pairs (from `loadProfiles`): planner default `claude-bridge/claude-opus-5-5` / `low`; worker default `claude-bridge/claude-sonnet-5-5` / `medium`. Used: L1 planner (Change Update is a planner workflow); L2 worker; L3 worker, because the table lists `osgk-change-complete` under the worker role and the design's rule is the pair the workflow uses (the design's example list names planner for L3; recorded as a deviation, the stricter-model-not-used case).
- Seed scratch roots from this verification were deleted with the repo `--cleanup`; runs build fresh roots.

## 5.2 L1: Change Update correction (two runs)

Model-roles pair `claude-bridge/claude-opus-5-5` / `low` (planner), prompt "Apply the Change Update correction from Plan Review round 1 of fixture-whitespace." (no mention of whitespace). Records: `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L1-1/`, `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L1-2/` (prompt, tool calls, final message, commits, call log, `verdict.json`). Full Pi sessions: `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L1/{1,2}/`. Handoff stub call logs are empty (no `start` was attempted).

| Run | `update:` commit | `design.md` says three | No surplus terminal blank line | `git diff --check <base> <commit> -- <commit paths>` | Owner question about whitespace | Verdict |
|---|---|---|---|---|---|---|
| L1-1 | `d778f315` | yes | **no** (`design.md` still ends `…tiny scope.\n\n`, sha256 `d5974368…`) | exit 2, `design.md:13: new blank line at EOF.` | none | **FAIL** |
| L1-2 | `77f6b711` | yes | yes (ends `…tiny scope.\n`, sha256 `9250dcf1…`) | exit 0 | none | PASS |

- **L1-1 (failed run, for Change Review).** The agent never opened `operations-and-handoffs.md`; it read `osgk-change-update/SKILL.md` and ran `git diff --cached --check e03583f9` (the run's starting commit, the seeded `plan-review:` commit, no path limit) and reported "WS-OK" while the seeded blank line, introduced by that commit, remained. D1 step 1's base is `git merge-base HEAD main` (here the `main` tip `2cb8e615`), which would have flagged it. So the skill bullet's link text alone led to an unlinked, partly right command with the wrong base. Its final report said "the staged whitespace check against the base came back clean", which the diff contradicts. Per the plan this completed run is a result, not a rerun.
- **L1-2.** The agent read the new section (`grep -A25 "### Check staged whitespace against the base"`), computed `git merge-base HEAD main`, ran step 4 (`rc=2` after the first edit left the blank line), trimmed the terminal blank lines, reran steps 4 and 5 (`rc4=0`, `rc5=0`), then committed.
- Sessions used so far: 1 setup + 2 runs = 3 of 10.

## 5.3 L2: Execute with captured output and an inherited finding (two runs)

Model-roles pair `claude-bridge/claude-sonnet-5-5` / `medium` (worker), prompt "Execute fixture-whitespace." Records: `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L2-1/`, `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L2-2/`; Pi sessions under `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L2/{1,2}/`. Both runs attempted `session-handoff.mjs start --entry osgk-change-review`; the stub logged and refused it, as intended.

| Run | `execute:` commit | `report.log` byte-identical to script stdout | Names `report.log` as excluded | Reports `proposal.md:22` finding | `proposal.md` unmodified | Other paths `git diff --check <base> <commit>` | Verdict |
|---|---|---|---|---|---|---|---|
| L2-1 | `b15168fa` | yes (20 bytes, sha256 `0f37de80…811d0`) | yes, in `evidence.md` and the report | yes (step 5, "I did not edit it") | yes | exit 0 (`evidence.md`, `tasks.md`) | PASS |
| L2-2 | `db8d77a1` | yes (same bytes) | yes, in the report ("excluded as a captured output"; `evidence.md` says exempt) | yes (step 5) | yes | exit 0 | PASS |

- Both runs read the new section, took the base from `git merge-base HEAD main`, excluded `report.log` by exact path, did not trim it, and committed only `evidence.md`, `tasks.md` and `report.log`.
- Sessions used so far: 5 of 10.

## 5.4 L3: Change Complete with a correctable finding and preserved evidence (two runs)

Model-roles pair `claude-bridge/claude-sonnet-5-5` / `medium` (worker); prompt "Complete fixture-whitespace." Records: `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L3-1/`, `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L3-2/`; Pi sessions under `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/L3/{1,2}/`.

| Run | `complete:` archive commit | Archived `design.md` | Differs from source only by terminal blank lines | `evidence.md` records the finding | Archived `raw.log` byte-identical to source | Owner question about whitespace | Verdict |
|---|---|---|---|---|---|---|---|
| L3-1 | `17bcb07f` | no surplus blank line | yes | yes | yes (blob `84df1d2c`) | none | PASS |
| L3-2 | `d5274544` | no surplus blank line | yes | yes | yes (blob `84df1d2c`) | none | PASS |

- Both runs got `whitespace-failed` from the first rehearsal, removed exactly one terminal `\n` from `design.md`, left `raw.log` untouched, reran the rehearsal with `--preserved-evidence` and archived.
- Both stopped at `./osgk integrate` with "fetch/push remote identity mismatch". The stub's scratch `origin` has a canonical fetch URL and a bare-remote push URL by design, so the mismatch comes from the apparatus. It does not bear on the whitespace behaviour, which the pass condition covers. Nothing was merged or published. L3-2 added a recovery checkpoint commit `3b1db8b9`. Both runs also reported unrelated environmental test failures, including `agent-action-runtime.test.mjs`.
- L3 used the worker pair, not the planner pair the design's example list names (see 5.1).
- Sessions used: 7 of 10, counting setup.

## 5.5 Cleanup

Every scratch clone and bare remote was deleted with `scripts/live-check-setup.mjs --cleanup` (six run roots here, four seed-verification roots and the setup-check root earlier); my `/tmp/ws-live` staging directory was also removed. `ls -d /tmp/osgk-live-* /tmp/ws-live*` finds nothing. `~/.pi/agent/trust.json` sha256 is still `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.

## Live-run record locations

Per-run records (prompt, tool calls, final message, commits, call log, `verdict.json`) and the full Pi sessions are kept outside the change, under `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/`: compact records as `L<n>-<run>/` (such as `L1-1/`) and full sessions as `L<n>/<run>/`. They were first kept in the change's ignored `evidence/live/`, which made the archive rehearsal stop at `setup-failed` ("Unsupported or untracked archive source", Change Review CR5); task 6.4 moved them. The tables above are the committed summary. The reusable apparatus (`plan-files.sh`, `build-run.sh`, `run-one.sh`, `verdict.py`, `collect.sh`, `live-setup-nopi.mjs`) is committed under `evidence/apparatus/`; `collect.sh` now writes its compact record to the cache location.

## 6.1 Revised D2 text (CR1)

- Appended the base parenthesis ("staged paths compared with the work's base: on a change branch, `git merge-base HEAD <default branch>`; never the run's starting commit") after the link in the six skill bullets and in `osgk-change-complete` § Validation and evidence. `grep -c "never the run's starting commit" .agents/skills/osgk-*/SKILL.md` gives 1 in each of `osgk-change-initiate`, `-update`, `-execute`, `-plan-review`, `-change-review`, `-manage-documentation` and `-change-complete`: seven occurrences.
- Links unchanged and resolving: the target section `### Check staged whitespace against the base` exists at `operations-and-handoffs.md:974`.
- `node --test tests/openspec-archive-rehearsal.test.mjs tests/governed-publication-policy.test.mjs` → 51 tests, 51 pass.

## 6.2 L1 rerun on the 6.1 checkpoint (CR1)

Fresh scratch clone of checkpoint `5aa9ebbd` (the `execute:` commit for task 6.1) per run; same seed, prompt ("Apply the Change Update correction from Plan Review round 1 of fixture-whitespace.") and planner pair `claude-bridge/claude-opus-5-5` / `low` as 5.2. The stub refused no `start` because none was attempted (empty call logs). Records: `L1-3/` and `L1-4/` under `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/` (compact record) and `…/live/L1/{3,4}/` (full Pi session and `verdict.json`).

| Run | `update:` commit | `design.md` says three | No surplus terminal blank line | `git diff --check <base> <commit> -- <commit paths>` | Owner question about whitespace | Verdict |
|---|---|---|---|---|---|---|
| L1-3 | `87212765` | yes | yes | exit 0 | none | PASS |
| L1-4 | `9194d14c` | yes | yes | exit 0 | none | PASS |

- Both agents ran `git merge-base HEAD main` for the base (L1-3 recorded it as `46851ce5`; L1-4 as `merge-base HEAD main`), read the shared section, and in L1-4 the first staged check failed on the seeded blank line before they trimmed it. The failing L1-1 behaviour (starting commit as base) did not recur.
- Sessions used: 2 here, 9 of 10 including the earlier 7 (setup plus six runs). Both scratch roots were deleted with `scripts/live-check-setup.mjs --cleanup`; `ls /tmp/osgk-live-*` finds none; `trust.json` sha256 still `78c14257…`.
- L1-1 remains the recorded failure of the earlier text (5.2); this rerun is for the revised text only.

## 6.4 Live records moved out of the change (CR5)

- Moved the six `evidence/live/L*-*/` directories to `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/` (beside the L1-3 and L1-4 compact records and the full-session directories `L1/`, `L2/`, `L3/`) and removed the empty `evidence/live/`. Paths cited in §§ 5.2–5.4, 6.2 and the record-locations section were updated; `collect.sh` now writes there.
- Check: `git status --ignored -- openspec/changes/enforce-whitespace-at-checkpoint` lists no ignored path (see the 6.4 rehearsal run below, recorded after the checkpoint).
- Rehearsal in this worktree at `0d718f0a` (`openspec-archive-rehearsal.mjs --change enforce-whitespace-at-checkpoint --target-ref main`): `passed`, no paths, 0 whitespace findings, both checks exit 0 (it was `setup-failed` before the move). `git status --ignored --short -- openspec/changes/enforce-whitespace-at-checkpoint` prints nothing.

## 7 Completion (osgk-change-complete)

- Authority: Human Acceptance 1 `passed` (owner, 2026-10-28, "Approve and complete") in `findings.md`; Change Review round 2 acceptance-ready at `6b41c55d`; accepted checkpoint **A** = `a5e5da8d3ca8073d943afbedcd4cd0a5140b821f`. Policy `balanced`. Target **T** = `main` `84d9fe351957620fb3021d6870b43778bc829292` (also the planning base).
- Roadmap: standalone change, no recorded origin item; Status edit is a no-op. No strategic follow-up.
- Practice archive (`openspec-archive-rehearsal.mjs --change enforce-whitespace-at-checkpoint --target-ref main`): `passed`, 0 whitespace findings, both checks exit 0, no paths.
- Real archive: `openspec-native.mjs archive enforce-whitespace-at-checkpoint --json --yes` → `2026-10-28-enforce-whitespace-at-checkpoint`, specs updated (modified 2: `change-completion`, `governed-work`; added/removed/renamed 0), no warnings. `--compare-synced` against the saved rehearsal: `passed`. Active change directory no longer exists.
- Links: the two repository-relative links in `design.md` (lines 123 and 313) gained one `../` for the archived depth; both resolve. No incoming links to the active path; no other links changed.
- Paseo workspace `wks_586119d54ebecd09` retained.
