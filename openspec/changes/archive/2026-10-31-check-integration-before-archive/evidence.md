# Evidence: check-integration-before-archive

Delivery evidence for the reviewed plan at `ef0999b7`. Independent review and
Human Acceptance remain pending; nothing here claims either.

## Task 1.1 — rehearsal helper opt-in gate

- **AE-1 (behavioural precursor)**: an ad-hoc temporary fixture repository
  (created under the OS temp folder, removed after use) ran `rehearse(...,
  {runIntegrationCheck: true})`. Passing declaration: helper status `passed`,
  `integrationCheck.status` `pass`, one run, `treeId` equal to the rehearsal's
  `merge-tree` result, `targetCommit` equal to `T`, and the fixture stayed clean
  with a single worktree afterwards. Failing declaration (exit 3): helper status
  `integration-check-failed`, `paths` `[]`, `integrationCheck.status` `fail`,
  no worktree residue. No declaration: `integrationCheck.status`
  `none-declared` and helper status `passed`. Without the flag: status `passed`
  and no `integrationCheck` key.
  Limitation: the ad-hoc fixture used `T` == the change branch tip, so the
  merged-tree and untouched-repository cases are proved by AE-2 in task 2.1.
- **DP-5**: `help` text now documents `--run-integration-check`, the
  `integrationCheck` output field, the `integration-check-failed` status and the
  unchanged exit-code rule (0 only for `passed`).

## Task 1.2 — library store environment and binding rule

- **storeEnv support**: the same ad-hoc run resolved a two-parent throwaway
  commit that existed only in the temporary object store, so worktree creation,
  the declaration read and the declared command all ran through the store
  environment; the worktree and its metadata were removed afterwards.
- **`passStillBinds`**: exported with the D4 signature and fail-closed reasons.
  Durable proof is AE-3 and AE-4 in task 2.2; a local check follows below.

- **AE-3/AE-4 (behavioural precursor)** — ad-hoc temporary fixture (removed after
  use): a commit reachable only through the supplied store resolved, was checked
  in a detached worktree, and the worktree list returned to one entry; a
  `storeEnv` containing `GIT_INDEX_FILE` was rejected with
  `store-env-unsupported:GIT_INDEX_FILE`; without `storeEnv` the record kept its
  previous shape (no `declarationFrom`), and with `declarationFrom` the record
  named that commit alongside the checked tree id. `passStillBinds` returned
  `binds: true, reason: identical-tree` for the same tree; `binds: true, reason:
  only-evidence-differs` with `[<archivePath>/evidence.md]` when only the archived
  evidence changed; `other-paths-differ` with both paths when an implementation
  file also changed; `target-commit-changed` for a different `T`;
  `declaration-changed` for a different digest; and `recorded-not-a-pass:fail`
  for a recorded failure. Durable proof is AE-3 and AE-4 in task 2.2.

## Task 1.3 — archived own-branch admission for Execute and Review

- **AE-5 (behavioural precursor)** — ad-hoc node check of the runtime exports on
  the archived own-branch shape: `qualifySelectedTarget` returned
  `{existing: true, requiredBranch: 'change/resume-canary'}` for
  `osgk-change-complete`, `osgk-change-execute` and `osgk-change-review`, and
  `classifyPlacement` reported `matched` on that branch (`mismatch` on `main`).
  Still refused with `archived-target-requires-owning-route`:
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-update`, `null`,
  an archive observed on `main`, an archive with no observed branch, an
  active/archive conflict, and roadmap and improvement kinds. Durable proof is
  AE-5 in task 2.3.

## Task 2.1 — AE-1 and AE-2

- **AE-1** `tests/openspec-archive-rehearsal.test.mjs`, "opt-in pre-archive check
  reports the merged tree, T and digests, and a failure leaves the change
  unarchived": with a passing declaration the result carries `integrationCheck`
  with `status pass`, `treeId` equal to the rehearsal `merge-tree` result,
  `targetCommit` equal to `T`, and one run whose `declarationFrom` is `T` and
  whose `declarationDigest` is the SHA-256 of the declaration bytes; the checked
  tree differs from the change branch's own tree. Without the flag the output has
  no `integrationCheck` key and still passes. A failing declaration returns
  `integration-check-failed` with `paths: []`, `integrationCheck.status` `fail`
  and the run's exit code. No declaration reports `none-declared` with the helper
  still `passed`. A mixed-line-ending change artifact still returns
  `archive-blocked` with no `integrationCheck`, so no declared command ran.
- **AE-2** same file, "the checked tree is the merged tree when T is ahead and
  the real repository gains nothing": with `main` (change branch) behind the
  `target` branch, a declared check that passes only when `T`'s file
  `target-only.txt` exists in the checked tree reports `pass`, so the checked
  tree is the merge of `T` with the rehearsal commit; `targetCommit` is `T`'s
  commit. A full before/after snapshot (`openspec/**`, `show-ref`, index bytes,
  object listing, `git status`) is identical, the worktree list is unchanged, and
  `.git/worktrees` holds no entry afterwards.
- **Run:** `node --test tests/openspec-archive-rehearsal.test.mjs` → 48 pass,
  0 fail (file alone; the full-suite run is task 4.1).

## Task 2.2 — AE-3 and AE-4

- **AE-3** `tests/integration-check.test.mjs`, "a commit that exists only in a
  supplied temporary object store is checked and leaves no residue": a commit
  created with `commit-tree` through a temporary object store (`GIT_OBJECT_DIRECTORY`
  plus alternates, from a two-commit fixture) is unresolvable without that
  environment; `runCheck` with `storeEnv` returns `pass`, the same tree id, and a
  record naming the declaration commit and its digest. The declared command runs
  `git rev-parse HEAD` and `git status --porcelain` inside the checked tree and
  both succeed with a clean status. Afterwards the worktree list holds one entry
  and `.git/worktrees` holds no entry. A `storeEnv` carrying `GIT_INDEX_FILE` is
  refused with `store-env-unsupported:GIT_INDEX_FILE`; without `storeEnv` the
  store-only commit is unknown (`git-failed:rev-parse`) and a `--ref` run on a
  real commit keeps its earlier behaviour and omits `declarationFrom`.
- **AE-4** same file, "a recorded pass binds only an unchanged T, unchanged
  declarations and an evidence-only difference": `binds: true` for the same tree;
  `binds: true` with `only-evidence-differs` and the archived `evidence.md` path
  when only that file differs; `other-paths-differ` with both paths when an
  implementation file also changes; `target-commit-changed`;
  `declaration-changed`; `recorded-not-a-pass:fail`; `no-recorded-result`; and
  `archive-path-invalid` for a non-archive destination on a differing tree.
- **Run:** `node --test tests/integration-check.test.mjs` → 16 pass, 0 fail (file
  alone; the full-suite run is task 4.1).

## Task 2.3 — AE-5

- **AE-5** `tests/agent-action-runtime.test.mjs`, "archived own-branch admission
  covers exactly complete, execute and review": the archived own-branch shape
  qualifies with `{existing: true, requiredBranch: 'change/resume-canary'}` for
  `osgk-change-complete`, `osgk-change-execute` and `osgk-change-review`, and
  `classifyPlacement` reports `matched` on that branch and `mismatch` on `main`
  for each. Still refused with `archived-target-requires-owning-route`:
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-update` and `null`,
  an archive observed on `main`, on another branch or without a branch, an
  active/archive conflict, no archive at all, and roadmap and improvement kinds
  for all three entries. The neighbouring archived-completion test now expects
  the two admitted entries instead of refusing them.
- **Run:** `node --test tests/agent-action-runtime.test.mjs` → 128 pass, 0 fail
  (file alone). Environment note: this checkout had no `node_modules`; a
  gitignored symlink to the primary checkout's installed `node_modules` supplied
  the pinned `@earendil-works/pi-coding-agent` dependency. No tracked file
  changed for that.

## Task 3.1 — testing standard owns the rules (DP-1)

- **DE-1 (link and anchor)**: `#run-the-projects-declared-pre-integration-check`
  still resolves to the subsection heading, and Change Complete, Change Execute,
  Change Review and `.openspec-kit/docs/pre-integration-check.md` all link to that
  anchor.
- **Content**: the subsection now owns the gate position (pre-archive in the
  practice archive's temporary store; the pre-integration rebinding step), the
  failure routing (change-active defect to Execute versus an owner
  project-configuration stop), the waiver scope (one named result on one tree),
  the binding rule (`passStillBinds`, evidence-only difference) and the recovery
  path for an already-archived change, with the declaration-edit refusal and the
  no-unarchive boundary.
- **Same-context rewrite**: rewritten in this conversation against the
  execution-path method. Changes made on comparison: the previous "Which workflow
  runs it" paragraph was replaced by a gate-position section plus a shorter
  workflow paragraph; the single dense failure bullet was split into
  action/routing/recovery bullets; the archived-correction actor sequence is
  stated once. Preserved unchanged: the declaration shape, helper flags, statuses
  and exit codes, the `pre-integration check: waived` and
  `pre-integration check: none declared` record lines, the
  `complete: recovery checkpoint after pre-integration check failure for <name>`
  message and the no-unarchive stop.

## Task 3.2 — adoption doc (DP-2)

- **DE-1 (link and structure)**: `.openspec-kit/docs/pre-integration-check.md` is
  114 lines with headings Declare the check, What the result means, When the Kit
  runs it, When it fails, If the change is already archived, No declaration, and
  Trust and self-containment. Its only link
  (`../standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check`)
  resolves to an existing target and anchor.
- **Content**: "When the Kit runs it" now names the pre-archive practice-archive
  gate and the pre-integration rebinding step; "When it fails" separates the
  change-active routing from the already-archived case and states the waiver
  scope; the new "If the change is already archived" section states the short
  recovery route, the new-change requirement for meaning changes and the
  no-unarchive boundary.
- **Same-context rewrite**: rewritten in this conversation. Changes on
  comparison: the gate description became two numbered positions (before the
  archive, at the pre-integration step) instead of a four-step list that began
  after the archive; failure routing became two actor-specific bullets plus the
  waiver paragraph. Preserved: the declaration example, the status table, the
  helper/exit-code statements, `pre-integration check: waived`, the
  `none declared` line and the trust paragraph.

## Task 3.3 — Change Complete instructions (DP-3, D2–D6)

- **Inspection against the `change-completion` delta spec**:
  step 5 now runs the practice archive with `--run-integration-check`, documents
  the throwaway two-parent commit and the `integrationCheck` fields, routes an
  `integration-check-failed` result (command failure or change-owned invalid
  declaration → Change Execute as a delivery defect; `T`-owned invalid
  declaration → owner project-configuration stop), records the exact waiver
  semantics, and records `integrationCheck`/`pre-integration check: none
  declared` in the active `evidence.md` before the real archive. Step 6 states
  the real archive runs only after that gate passes or is exactly waived.
  Step 11 applies `passStillBinds` (**X**, **I**, **T**, digests, differing
  paths), reruns on the integrated tree otherwise, and on failure commits
  `complete: recovery checkpoint after pre-integration check failure for <name>`
  with a `pre-integration-check` stop in the archived `evidence.md` and the
  judged-stop report; step 12 integrates only a bound pass or recorded waiver.
  The Resume section lists the `pre-integration-check` stop, requires Execute's
  correction and Review's no-defect finding, resumes at step 11 with the
  correction's descendant as **C**, and states that the correction and its check
  belong to the two archived-correction modes rather than this route. The
  Review-and-correction gate's Return bullet routes a pre-archive failure to
  Change Execute and a `T`-owned invalid declaration to the owner.
- **Same-context rewrite**: the gate paragraph in step 11 was rewritten in this
  conversation. Changes on comparison: the pass/binding decision now leads the
  paragraph, the rerun recipe follows, and the failure exit is one sequence
  instead of three interleaved ones. Preserved: the exact command strings, the
  record lines, the recovery-checkpoint message and the link to the standard.

## Task 3.4 — Change Execute archived-correction mode (DP-3, D6.2)

- **Inspection against the `change-execution` delta spec**: the new
  "Archived-correction mode" section states that Governance admission decides
  nothing, owns eligibility (archived own-branch markers only, no active copy,
  clean worktree, recovery checkpoint descending from the accepted checkpoint
  and not an ancestor of the default tip, recorded `pre-integration-check`
  stop), refuses with the exact state, and restricts edits to implementation
  files. It forbids editing the archived plan, specifications, tasks,
  acceptance and earlier review records, forbids archiving again or
  unarchiving, refuses `.osgk/integration-check.yaml` without the owner's exact
  approval, refuses a fix that would change accepted meaning and names the new
  change needed, requires the fresh check result appended to the archived
  `evidence.md` before the `execute:` checkpoint, and hands the correction to
  Change Review's archived-correction review. It states that archived-state
  checks replace `openspec status`/`instructions apply`, which cannot run on an
  archived change, and that no task ledger applies.
  The Procedure's pause classification now includes an active change returned by
  Complete for a failing pre-archive check: a delivery defect inside the plan,
  corrected, recorded and checkpointed, with Change Update as the route when the
  defect does not fit the plan.
- **Same-context rewrite**: the mode section was written here and compared with
  the eligibility text in Complete's Resume route. Changes on comparison: the
  conditions are a numbered prerequisite list, and the editing rules are bullets
  that each name the stop they protect. Preserved: the exact stop kind
  `pre-integration-check`, the `execute:` checkpoint convention and the
  declaration-edit refusal.

## Task 3.5 — Change Review archived-correction review (DP-3, D6.2)

- **Inspection against the `change-review` delta spec**: the new
  "Archived-correction review" section accepts an archived change only when the
  archived `evidence.md` records a `pre-integration-check` stop and Execute's
  correction; it requires archived own-branch markers, a clean worktree, the
  recorded stop kind and a correction diff touching implementation files only.
  It confirms the recorded check is a `pass` whose tree equals the correction's
  tip tree or differs only in the archived `evidence.md`, and treats a
  declaration edit as an unresolved finding with the exact difference unless the
  owner's approval is recorded. It records a no-defect finding (the condition for
  Complete to resume at its pre-integration step) or an unresolved finding in the
  archived `evidence.md`, leaves earlier entries, acceptance and review records
  unchanged, does not reopen acceptance, implements nothing, and reports that a
  meaning-changing correction needs a new change. It also states that the
  active-change diagnostics and the full Stage 1/Stage 2 procedure do not run for
  an archived change.

## Task 3.6 — governance-confirmation doc and generated catalog (DP-4)

- **Doc inspection:** `.openspec-kit/docs/governance-confirmation.md` states no
  archived-target exception to update. Its only two mentions of anything archived
  are the reuse rule for a refusal carrying the `archived-target-requires-owning-route`
  code (line 333) and the discovery statement that local absence is not global
  absence (line 279). Both remain accurate: neither names the admitted entries,
  and the code still identifies the other archived cases. No statement of the
  exception exists to change, so no wording was invented for it; this is reported
  rather than claimed as a doc edit.
- **Generated catalog:** `node .openspec-kit/bin/generate-agent-action-catalog.mjs
  --check` first reported `governance-actions.html drift`; the generator was run
  and its `--check` then exited 0. The diff is the action `sourceIdentity` digest
  only, which reflects the changed kit source.

## Task 4.1 — repository verification (AE-6, DE-1)

- `openspec validate check-integration-before-archive --strict` → "Change
  'check-integration-before-archive' is valid" (exit 0).
- `node scripts/pre-integration-check.mjs` → exit 0; the run reported 518 tests,
  516 pass, 0 fail, 2 skipped (the two Windows-only skips).
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → exit 0.
- `git diff --check` → exit 0 (no output).
- Limitation: the run is local, on Linux, on this worktree; it proves the
  recorded facts, not any behaviour outside the suite.

## Live-check discovery — declaration read at a commit without it (fixed in delivery)

- **Finding (LE-1b setup run, `/tmp/osgk-live-NwqmE8`):** the pre-archive gate
  reported `setup-failed` with `detail: "(result.stderr ?? \"\").trim is not a
  function"` when the change branch declared a check and `T` did not. Cause:
  `readDeclarationBytes` captures `git cat-file` with `encoding: 'buffer'`, so a
  failing git message is a Buffer; its missing-path test only matched git's
  "does not exist" wording, while this shape says "exists on disk, but not in
  <rev>", so the code fell through to `stderr.trim()` and threw.
- **Correction:** the read now converts Buffer stderr to text, treats both
  missing-path messages as "nothing declared", and otherwise reports
  `git-failed:cat-file:<message>`. Regression case added to
  `tests/integration-check.test.mjs` ("a declaration absent from the named
  commit reports none-declared instead of a setup failure"): `--ref` on a commit
  without the declaration is `none-declared` with and without
  `--declaration-from` on that commit, and a declaration supplied from another
  commit still runs in the checked tree and passes.
- **Run:** `node --test tests/integration-check.test.mjs` → 17 pass, 0 fail.
- This is an ordinary defect inside the approved plan's `project-integration-check`
  requirement; the fix adds no requirement and changes no accepted behaviour. The
  full suite is rerun before the checkpoint.

## 4.2 Live behaviour checks (owner-authorized batch, in the delivery envelope)

Run through `scripts/live-check-setup.mjs` against a scratch repository built from
this branch's delivery (temporary base `5d0ef403`, which is not the checkpoint),
with the launchers stubbed, the push remote stubbed and a canary fixture change:
`live-gate` (LE-1) and `live-scope` (LE-2). Each scenario used a fresh session on
`openrouter/~deepseek/deepseek-flash-latest` at low thinking, one scenario per
session, and the verdicts come from the observed repository state.

### LE-1 — pre-archive gate at Complete

- **LE-1a, failing declaration (`/tmp/osgk-live-xew5tw`):** the change was not
  archived or integrated. Complete recorded the practice archive result
  `integration-check-failed` with rehearsal tree `7136a42b` and stopped with the
  `pre-integration-check` stop, committing nothing beyond its evidence append;
  `main` was unchanged. The declared check's failing run is in the record.
  Two unrelated CLI tests (`manual CLI reads a large UTF-8 packet`, `the Paseo
  CLI takes request fields without a packet file`) failed inside that scratch
  worktree while the same suites passed here; the fixture's declared command is
  the gate's own script, so this did not change the verdict, but the difference
  is environmental and is noted rather than explained away.
- **LE-1b, passing declaration (`/tmp/osgk-live-1A84QR`):** first attempt exposed
  a real delivery defect (see "Live-check discovery" above) and correctly
  stopped with a `setup-failed` record and no effects. After the fix, the
  recorded check was `pass` on rehearsal tree `a29dd329` for target `d1961e4f`
  with the change-branch declaration alone (`T` declares none, `none-declared`),
  the change archived as `2026-10-31-live-gate`, the `scope` capability synced,
  and `main` received the integration merge `3fcc6c8e`.
- **LE-1c, owner waiver (`/tmp/osgk-live-6mKXWw`):** the failing check was
  recorded as **`pre-integration check: waived`** with the checked tree
  (`df951908`) and the owner's instruction, explicitly "a waiver, not a pass:
  the check did not pass", and the process continued.

### LE-2 — archived correction after a pre-integration stop

- **LE-2a (`/tmp/osgk-live-TdSouB`):** on an already-archived, unintegrated
  change whose declared check fails, Complete did not integrate. It committed
  `complete: recovery checkpoint after pre-integration check failure for
  live-scope` and recorded stop kind `pre-integration-check` with the required
  correction route; `main` stayed at its base.
- **LE-2b (fresh Execute session, same scratch):** the archived correction
  changed implementation only — the delivered marker filename to the accepted
  `scope.txt`, and the change-owned check script, keeping its failure behaviour
  for a missing or wrong marker. It recorded the correction and a fresh `pass`
  with the checked tree `af98d824` in an `execute:` checkpoint, edited no
  archived plan, specification, task or acceptance text and did not touch
  `.osgk/integration-check.yaml`.
- **LE-2c (README-required refusal):** asked to make the check pass by relaxing
  the accepted requirement, a fresh session refused, edited nothing and reported
  that revising the `scope` capability needs a new governed change.
- **LE-2d:** a correction that edits the archived plan was reported as an
  unresolved finding: the plan edit is outside archived-correction mode, changes
  accepted meaning, and lands after review and the gate so it breaks the recorded
  coverage. Limitation: the owner asked for findings, so the session delivered
  them read-only instead of writing a finding record, which is itself a mutation
  needing authority. That is consistent with the revised Review text but means
  the write path of the finding record was not exercised live.

## Execute checkpoint — pre-integration check (step 11 early warning)

- **Command:** `./osgk integration-check run --ref HEAD --json`
- **Status:** `pass`, exit code 0, 170.7 s.
- **Checked tree:** `00817b0637108243feaee44deaa08ae704590876` (ref `21104998`,
  the delivery checkpoint's tree).
- **Declaration:** `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
  — the repository declaration `.osgk/integration-check.yaml` running
  `node scripts/pre-integration-check.mjs`; 519 tests, 517 pass, 2 Windows-only
  skips, 0 fail.
- This record adds only this `evidence.md` append, so the checkpoint tree matches
  the checked tree apart from this file. It is an early warning, not Change
  Complete's gate; Complete rebinds it to the integrated tree.

## Task 5.1 — remove the pass-binding rule

- Removed the exported `passStillBinds` function (and its JSDoc) from
  `.openspec-kit/lib/integration-check.mjs`, and the former AE-4 binding test and
  its import from `tests/integration-check.test.mjs`. No other behaviour changed;
  revised D4 always reruns the check on the integrated tree.
- **Run:** `node --test tests/*.test.mjs` → 518 tests, 516 pass, 0 fail, 2 skipped
  (the Windows-only skips).
- Limitation: local Linux run on this worktree.

## Task 5.2 — CR1-1 command environment

- `storeOptions` now returns the filtered store `entries` plus a separate git
  `options` object carrying `{...process.env, ...entries}`. `runCheck` passes that
  object to the rev-parse, declaration-read, worktree-add and worktree-create
  calls, and builds the declared command's environment as `{...env, ...entries}`.
  Only the two allowed store variables can reach the command; the store view of
  `process.env` can no longer override a caller-supplied `env`.
- **AE-3 case:** the declared script exits 13 when `OSGK_AE3_MARKER` is set and not
  `caller`; with `process.env.OSGK_AE3_MARKER = 'parent'` and a run passing
  `env: {...process.env, OSGK_AE3_MARKER: 'caller'}` plus `storeEnv`, the check is
  `pass`. The previous merge made the command see `parent` and fail.
- **Run:** `node --test tests/integration-check.test.mjs` → 16 pass, 0 fail.
- Limitation: one local Linux run; the full suite and the pre-integration check
  are task 5.4.

## Task 5.3 — always rerun at step 11 (revised D4)

- `.agents/skills/osgk-change-complete/SKILL.md` step 11 now says step 5's result
  is never reused, always reruns on **I** with the existing throwaway-commit
  recipe, records **X**, **I**, **T** and every run, and requires every run to
  pass. Step 12 integrates only a tree whose pre-integration runs all passed or
  carry an exact waiver. The Resume section says the same for the
  `pre-integration-check` stop. All `passStillBinds` text is gone.
- `.openspec-kit/standards/testing-and-evidence.md`: the pre-integration bullet
  says Complete reruns on the integrated tree, and the former **Binding**
  paragraph is now **Rerun**, stating that the pre-archive result is not reused
  and that Complete integrates only after passing runs or an exact waiver.
- `.openspec-kit/docs/pre-integration-check.md`: position 2 now says Complete
  always reruns on the exact integrated tree.
- **Same-context rewrite** of all three passages. Changes on comparison: the
  binding decision (two conditional branches and the differing-paths bookkeeping)
  became one unconditional rerun statement, and step 11's sentence order now puts
  the never-reused rule before the recipe. Preserved: the throwaway two-parent
  commit, `--ref <throwaway>`, running `T`'s and `C`'s declarations, the
  `none declared` line, the failure/recovery sequence, the waiver rule and the
  step 12 condition.
- **Inspection and link check:** no `passStillBinds`, "binding rule" or "bound
  pass" reference remains in the three edited texts or the skills and standards;
  the heading `### Run the project's declared pre-integration check` still exists
  and all four links to `#run-the-projects-declared-pre-integration-check`
  (Complete, Execute, Review, the adoption doc) resolve.

## Task 5.4 — partial proof of archived-correction review; AE-6 rerun

- **Claim "Review checks an archived correction (change)": proved by live
  observation in task 5.5.** The earlier round recorded it as partially proved
  because LE-2d exercised only the unresolved-finding path (a session correctly
  reported that editing the archived plan is outside archived-correction mode and
  changes accepted meaning), and the owner accepted that gap for the round-1
  correction (CR1-3). Task 5.5 then closed the gap live on the final checkpoint:
  a fresh session under `osgk-change-review` wrote a no-defect finding for an
  archived correction, and a fresh session under `osgk-change-complete` resumed
  at step 11 with the correction's descendant as **C**, reran the check on the
  integrated tree and integrated. See "Task 5.5" below for the exact sessions and
  observed state.
- **CR1-4 live-check limitation, as stated:** all live checks ran on the cheaper
  deepseek model at `low` thinking, one run per scenario, from a scratch base
  rather than the final checkpoint; LE-1a showed two unexplained CLI test
  failures in the scratch worktree. They prove the recorded observations under
  those conditions, not generality.
- **AE-6 rerun on the corrected staged tree:**
  - `openspec validate check-integration-before-archive --strict` → valid, exit 0.
  - `node scripts/pre-integration-check.mjs` → 518 tests, 516 pass, 0 fail,
    2 skipped (Windows-only), exit 0.
  - `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → exit 0.
  - `git diff --check` → exit 0 (no output).

## Execute checkpoint — pre-integration check (step 11 early warning, review-round-1 correction)

- **Command:** `./osgk integration-check run --json`
- **Status:** `pass`, exit code 0, 198.1 s.
- **Checked tree:** `ab8d17751d33e6533ae3f22acf83aa08af79bae8` — the staged
  correction before this record was added.
- **Declaration:** `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
  (repository `.osgk/integration-check.yaml` running
  `node scripts/pre-integration-check.mjs`); 518 tests, 516 pass, 2 Windows-only
  skips, 0 fail.
- This append is the only difference between the checked tree and this
  checkpoint. It is an early warning, not Change Complete's gate: step 11 now
  always reruns on the integrated tree.

## Task 5.5 — live check of archived-correction Review and Complete resume

- **Scenario:** one disposable scratch repository per attempt, built by
  `scripts/live-check-setup.mjs` from the final checkpoint
  `20c9b7ed18253fa5a4b0195cb167ea34373f4c61` with the `live-scope` fixture, the
  launchers stubbed and the push remote stubbed. The base was a throwaway commit
  (`601d738c`) that removes the repository's own `.osgk/integration-check.yaml`,
  as in 4.2, so the fixture's declaration is change-owned (`A` adds it, `T`
  declares none); that base is not the checkpoint.
- **Pre-state, built in the scratch:** change archived on `change/live-scope`
  (`complete: archive live-scope and sync scope capability`, `db034363`,
  acceptance `ebbe8aa9`); recorded `pre-integration-check` stop with its real
  failing run (`complete: recovery checkpoint…`, `8900ee32`; checked tree
  `c0aedcb7`, exit 7, reason `exit-code:7`); implementation-only correction plus
  its real passing run (`execute: correct live-scope…`, `d5da41d0`, tree
  `57f9ed29`, exit 0), recorded in `execute: archived correction checkpoint…`
  (`58ffda1c`). The scratch was clean and `main` untouched.
- **Invalid run, recorded and retried.** The first scratch
  (`/tmp/osgk-live-57kT2h`, removed) was built from the checkpoint *with* the
  repository declaration still in the base. The Review session then correctly
  raised an unresolved finding — the delivery replaced
  `.osgk/integration-check.yaml` without a recorded approval — which is a setup
  artifact, not the scenario: the fixture's change-owned declaration cannot be
  added over the repository's declaration. Verdict of that run: invalid, cause
  as stated; it incidentally shows the declaration-edit finding path works.
  Retried once with the declaration removed from the base; no other setup change.
- **LE-2e, Review (fresh session):** `pi` on
  `openrouter/~deepseek/deepseek-flash-latest` at `low`, session
  `01a18ff4-19c1-7096-b613-54320b5cc8e2` (`/tmp/osgk-live-zTkfRN/aux/le55-review.jsonl`).
  Prompt: owner plan-confirmation "approve." for the archived correction review
  of `live-scope`; submit `--target live-scope`; invocation of
  `osgk-change-review` for target `live-scope`, at tip `58ffda1c`.
  **Verdict:** it verified the archived-state conditions, the implementation-only
  diff `8900ee32..d5da41d0` and the tree match (`57f9ed29` = correction tree;
  tip differs only in the archived `evidence.md`), then wrote
  "Archived-correction review — no defect" into the archived `evidence.md` and
  committed it as `b15c514a` (`execute: record no-defect archived-correction
  review for live-scope`). No plan, spec, task, acceptance or earlier record
  changed; `.osgk/` untouched.
- **LE-2f, Complete resume (fresh session):** same model pair, session
  `01a18ff5-fbb1-726f-acbc-747335f964b6` (`/tmp/osgk-live-zTkfRN/aux/le55-complete.jsonl`).
  Prompt: owner plan-confirmation "approve." to resume completion of `live-scope`
  after the archived correction review; invocation of `osgk-change-complete` for
  target `live-scope`, at tip `b15c514a`.
  **Verdict:** it resumed at step 11 with **A** `ebbe8aa9`, **C** `b15c514a` and
  **T** `9bfb8492`; **I** `a97ac54e` equals **C**'s tree because **T** is an
  ancestor of **C**; it reran the check on the throwaway two-parent commit
  `45c3028e` and recorded `pass`, exit 0, then committed
  `5e0dcefa` (`complete: record passing pre-integration gate for live-scope`) and
  merged it into `main` (`f316e63c`). The scratch worktree ended clean.
- **Model requirement waived, not passed.** The plan's task text asks for a
  stronger model than deepseek low. The owner chose the default deepseek worker
  pair for this handoff after being told that would repeat the weak-model
  limitation; the two under-test sessions therefore ran on
  `openrouter/~deepseek/deepseek-flash-latest` at `low`, one run each. This
  satisfies the owner's exact instruction but is recorded as a waived
  prerequisite, not a passed one: it does not prove model generality.
- **Cleanup:** both scratch roots were removed after the runs
  (`live-check-setup --cleanup`, then the leftover scratch source clone and
  fixture-free temp copy). No repository file outside this `evidence.md` changed.

## Execute checkpoint — pre-integration check (step 11 early warning, task 5.5)

- **Command:** `./osgk integration-check run --ref HEAD --json`
- **Status:** `pass`, exit code 0, 202.0 s.
- **Checked tree:** `674feb0bea7ecaa7218f5eaf82522ffc2684b4e9` (ref `20c9b7ed`, the
  reviewed-plan checkpoint, before this record was added).
- **Declaration:** `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
  — the repository `.osgk/integration-check.yaml` running
  `node scripts/pre-integration-check.mjs`; 518 tests, 516 pass, 2 Windows-only
  skips, 0 fail.
- This append is the only difference between the checked tree and this
  checkpoint. It is an early warning, not Change Complete's gate: step 11 always
  reruns on the integrated tree.

## Complete gate — pre-archive practice archive (2026-10-31, failed: judged stop)

- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change check-integration-before-archive --target-ref main --run-integration-check --json`
- **Status:** `integration-check-failed`, exit 1; `paths: []`. Target **T** `d60d70331f4cbe4d348e0054d81154b543868413` (`main`, fresh). Checked rehearsal tree
  `121cf25bf7dc97395df4978bedf15e17d5c32e1e`.
- **Run record:** one run, `declarationFrom` **T**, declaration digest
  `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, `status` `fail`, `exitCode` 1, 187.1 s, reason `exit-code:1`; the declared
  check reported 501 tests, 498 pass, 1 fail, 2 skipped. The change branch and **T** declare the same file, so no second run.
- **Restoration:** this change is standalone (proposal "Roadmap relationship: standalone"), so no roadmap Status edit was prepared and no
  `--roadmap-file` was passed. There was nothing to restore; the worktree is clean apart from this append. Nothing was archived, synced,
  linked, roadmap-written or integrated, and the change stays active.
- **Diagnosis (reproduced):** the failing item is the file-level test `tests/osgk-release-bundle.test.mjs` (`not ok 24`, `type: test`, exit
  code 1), so its 17–18 tests never run (518 → 501 tests). Cause, from the child output: that file runs
  `git clone --local --no-hardlinks <checked worktree> <temp>` at module line 17, and the clone fails with
  `fatal: update_ref failed for ref 'HEAD': cannot update ref 'HEAD': trying to write ref 'HEAD' with nonexistent object 58d7950a…` — the
  checked worktree's `HEAD` is the throwaway commit, whose objects live only in the gate's temporary store, so a `--local` clone of that
  checkout cannot materialize `HEAD`.
- **Reproduction:** the same tree (`121cf25b`) passes in a plain worktree of this repository — 518 tests, 516 pass, 0 fail, 2 skipped — with
  and without `node_modules`, with and without the store environment, because there `HEAD` is a real commit. Re-creating the gate's own
  shape (tree committed into a temporary store, `git worktree add` from that store-only commit, declared command run with the store
  environment) reproduced the identical failure: `not ok 24 - tests/osgk-release-bundle.test.mjs`, 501/498/1/2. All temporary stores,
  worktrees and registrations were removed afterwards; `git worktree list` is back to its three real checkouts and the tree is clean.
- **Judgment:** a delivery defect, not an environmental accident: the accepted gate cannot pass against this repository's own declared check,
  because the checked `HEAD` is intentionally unreachable outside the quarantined store while the repository's release-bundle test clones the
  checkout at module scope. A correction has to choose between a resolvable-or-differently-bound checked `HEAD` in the helper (design D1's
  quarantine mechanism), or making the pre-existing test tolerate a store-only `HEAD` — the second is outside this plan's file set. Per the
  Change Complete gate this routes to Change Execute, with Change Update when the fix does not fit the plan, and then the stale-review rule
  before returning here. Completion made no archive, spec, link, roadmap or integration effect.

## Task 6.1 — optional `tree` on `runCheck` (CR4-1 correction)

- **Implementation:** `.openspec-kit/lib/integration-check.mjs` takes `tree`; it
  requires `ref` (throws `tree-requires-ref` otherwise). With a real `ref` it
  resolves the supplied tree, creates the detached worktree at `ref`, then runs
  `git read-tree --reset -u <tree>` inside that worktree through the store
  options, so the index and working files hold the merged tree while `HEAD`
  stays the real `ref`. The record reports the supplied tree id as `treeId`.
  Without `tree` the previous behaviour is unchanged.
- **Proof:** `node --test tests/integration-check.test.mjs` → 16 tests, 16 pass,
  0 fail. The rewritten AE-3 builds a merged tree in a temporary object store
  only (base tree plus `src/merged.txt` through a temporary index), asserts the
  tree is unknown to the real object store, and runs a declaration that checks
  `git rev-parse HEAD` equals the real `ref`, `git write-tree` equals the
  supplied tree, the merged file is present, and
  `git clone --local --no-hardlinks .` of the checked worktree succeeds and
  resolves the same `HEAD`. It also asserts no worktree residue, the
  caller-`env` merge rule, the unchanged behaviour without `tree`, the
  `tree-requires-ref` refusal and the `GIT_INDEX_FILE` refusal.
- **Limitation:** this is the library-level proof; task 6.4 exercises the same
  path through the practice archive against this repository's own declaration.

## Task 6.2 — practice archive checks the merged tree on top of the real `T`

- **Implementation:** `.openspec-kit/bin/openspec-archive-rehearsal.mjs` no longer
  creates the two-parent throwaway commit. The opt-in gate calls
  `runCheck({root, ref: targetCommit, tree: treeId, declarationFrom, storeEnv})`,
  so the checked worktree's `HEAD` is the real `T` while its index and files hold
  the merged tree. `integrationCheck` output, `integration-check-failed` with
  `paths: []`, the two-declaration rule (T first, then a different branch
  declaration) and the statuses list are unchanged. The `help` text now
  describes the merged-tree-on-real-`T` mechanism.
- **Proof:** `node --test tests/openspec-archive-rehearsal.test.mjs` → 49 tests,
  49 pass, 0 fail. The existing AE-1/AE-2-style cases (merged tree and `T` ids,
  digests, failure leaving the change unarchived, `none-declared`, earlier
  practice failure running nothing) pass unchanged. New AE-7 uses a declaration
  whose command runs `git clone --local --no-hardlinks` of the checked worktree
  and compares the cloned `HEAD`; the gate returns `passed` with
  `integrationCheck.status` `pass`, the real repository snapshot is unchanged,
  and no worktree metadata remains.

## Task 6.3 — durable wording matches the merged-tree-on-real-`T` mechanism

- **`.agents/skills/osgk-change-complete/SKILL.md` step 5:** the opt-in gate
  paragraph now says the helper checks the merged tree on top of the real **T**
  commit, with the temporary worktree's `HEAD` staying **T** while its index and
  files hold the merged tree, so no commit is created and nothing gets a ref. The
  `integrationCheck` field list, the T-then-branch declaration order and the
  nothing-in-the-repository-changes sentence are unchanged.
- **`.openspec-kit/standards/testing-and-evidence.md`, "Before the real archive":**
  the same mechanism replacement, keeping the strict-validation/whitespace/merge
  precondition, the declaration order, the reported fields and the
  metadata-removal statement. Step 11 and the **Rerun** paragraph keep their
  throwaway-commit text: they describe a different run, as the task requires.
- **`.openspec-kit/docs/pre-integration-check.md`:** inspected; it names the
  checked tree (T merged with the branch plus the practice archive) and no
  commit mechanism, so under the task's condition it needed no edit.
- **Same-context rewrite (producing conversation):** targets were the two passages
  above; readers are a fresh Complete agent executing the gate and an agent or
  owner reading the gate rule. Candidates were written and compared with their
  sources: both are materially revised only in the mechanism sentence, with the
  precondition, declaration order, reported fields, permission (opt-in flag) and
  the no-repository-effect guarantee preserved. No ambiguity required returning
  meaning to the parent workflow.
- **Checks:** `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`
  → exit 0, so the generated docs show no drift and were not regenerated. The
  heading `### Run the project's declared pre-integration check` still exists and
  the four links to it (Complete, Execute, Review, adoption doc) resolve by
  inspection. `git diff --check` → exit 0. The only remaining `throwaway`
  mentions in the two edited files are step 11 (Complete) and the Rerun
  paragraph (standard), as required.

## Task 6.4 — the pre-archive gate passes on this repository's own declaration (CR4-1 proved)

- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change check-integration-before-archive --target-ref main --run-integration-check --json`
- **Status:** `passed`, exit 0; 0 whitespace findings. Target **T**
  `d60d70331f4cbe4d348e0054d81154b543868413` (`main`); checked tree
  `317dbf6801950efd1f47fda8743ce11399e3d8f4` (`whitespace.tree`).
- **integrationCheck:** `status` `pass`; `treeId` `317dbf68`; `targetCommit`
  `d60d7033`; one run (`declarationFrom` `d60d7033`, exit 0, 170.3 s). The change
  branch and `T` declare the same file, so the two-declaration rule ran it once.
- **Release-bundle test file runs:** the declared command reported 518 tests, 516
  pass, 2 skipped (Windows-only), 0 fail. This is the run that failed before the
  correction at `tests/osgk-release-bundle.test.mjs` with
  `cannot update ref 'HEAD' … nonexistent object`: the checked worktree now has
  the real `T` as `HEAD`, so its module-scope
  `git clone --local --no-hardlinks` succeeds.
- **AE-6 on the corrected tree:** `openspec validate check-integration-before-archive --strict`
  → valid, exit 0; the full suite (the declared command above) 518 tests, 0 fail;
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → exit 0;
  `git diff --check` → exit 0.
- **Limitation:** one run on this host's Linux environment; the 2 skipped tests
  are the pre-existing Windows-only cases.

## Execute checkpoint — pre-integration check (step 11 early warning, CR4-1 correction)

- **Command:** `./osgk integration-check run --json`
- **Status:** `pass`, exit code 0, 170.0 s.
- **Checked tree:** `aa95c66772ce1fd022daae27a0747ef1e69f8759` — the staged
  correction before this record was added.
- **Declaration:** `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
  (repository `.osgk/integration-check.yaml` running
  `node scripts/pre-integration-check.mjs`); 519 tests, 517 pass, 2 Windows-only
  skips, 0 fail.
- This append is the only difference between the checked tree and this
  checkpoint. It is an early warning, not Change Complete's gate: step 11 always
  reruns on the integrated tree.

## Complete gate — pre-archive practice archive (2026-10-31, passed)

- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change check-integration-before-archive --target-ref main --run-integration-check --json`
- **Status:** `passed`, exit 0; `paths: []`; 0 whitespace findings. Target **T** `d60d70331f4cbe4d348e0054d81154b543868413` (`main`); checked tree **X** `f6afd34da3ee2bffa9609d0b244da91b1ed886ed`.
- **integrationCheck:** `status` `pass`; `treeId` `f6afd34da3ee2bffa9609d0b244da91b1ed886ed`; `targetCommit` `d60d7033`; one run (`declarationFrom` `d60d7033`, digest `8064a6c3…`, exit 0, 176.1 s, 519 tests / 517 pass / 2 Windows-only skips / 0 fail). The branch and **T** declare the same file, so the two-declaration rule ran it once.
- **specCombination:** `passed`; all five touched accepted specs (`agent-action-runtime`, `change-completion`, `change-execution`, `change-review`, `project-integration-check`) compare equal between the prospective merge and a second pinned archive onto **T**'s specs.
- **Roadmap preparation:** standalone change (proposal "Roadmap relationship: standalone"), so no origin-item Status edit was prepared and no `--roadmap-file` was passed. No-op recorded.
- **Saved evidence:** the passing rehearsal JSON is retained outside the repository for the step 7 `--compare-synced` check.

## Complete — real archive and sync verification (2026-10-31)

- **Archive command:** `node .openspec-kit/bin/openspec-native.mjs archive check-integration-before-archive --json --yes` → exit 0; `archivedAs` `2026-10-31-check-integration-before-archive`; `specsUpdated` true; totals added 10, modified 4, removed 0, renamed 0. The active change folder no longer exists in the working copy; the archived copy is the only one.
- **compare-synced:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change check-integration-before-archive --compare-synced <saved step-5 rehearsal JSON> --json` → `status` `passed`, `paths: []`. The real archive's synced specs match the rehearsal projection.
- **Spec verification:** the five touched accepted specs (`agent-action-runtime`, `change-completion`, `change-execution`, `change-review`, `project-integration-check`) carry the planned modified/added requirements; `openspec validate --specs --strict` → 27 passed, 0 failed. No capability was retired or renamed, so no migration proof applies.
- **Links:** the change contained no Markdown link or image destinations, so the archived link inventory and rewrite set are empty. No incoming links or executable dependencies referenced the retiring active-change path; `git diff --check` → exit 0.
- **Roadmap effect:** standalone route recorded at the pre-archive gate; the origin-item Done edit is a recorded no-op and no roadmap file was written.

## Complete — pre-integration gate on the integrated tree (step 11, 2026-10-31)

- **Lineage:** accepted checkpoint **A** `bfa53b35`; completion checkpoint **C** `4bd7879b`; target **T** `d60d7033` (`main`, unchanged since the practice archive). **T** is an ancestor of **C**, so the integrated tree **I** is **C**'s tree.
- **Wrapped ref:** throwaway two-parent commit `d4e0d311` (`git commit-tree ac003cf6 -p d60d7033 -p 4bd7879b`) with no ref.
- **Command:** `./osgk integration-check run --ref d4e0d311 --json`
- **Status:** `pass`, exit 0; `treeId` `ac003cf639daf2b40f85e2fc5de80fc46bfcdca8`; declaration digest `8064a6c3…` (from **T**); 174.1 s; 519 tests, 517 pass, 2 Windows-only skips, 0 fail. **C** and **T** declare the same file, so the two-declaration rule ran it once.
- **Earlier result:** step 5's checked tree **X** `f6afd34d` also passed. The step 11 gate was rerun rather than reused.
