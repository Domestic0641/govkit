# Plan Review: isolate-integration-check-git-env

## Round 1

- Entry provenance: automatic, from Change Initiate (`22f122310`).
- Baseline: branch `change/isolate-integration-check-git-env`, base
  `aa3ed0a89` (= `main`), plan checkpoint `22f122310`, clean.
- Complete-plan readiness: `isPlanningComplete: true`; strict validation passes.

### Preflight practice archive

- Run 1 on `22f122310`: `specs-invalid`, path
  `openspec/specs/project-integration-check/spec.md`, warning on
  `requirements[7]`: requirement text over 500 characters.
- Finding PR1-1 (plan defect, from the practice archive): the modified
  requirement's text is too long. Disposition: correct through Change Update,
  meaning-neutral: move the alternates, refs, config and index detail into a
  new scenario "Private repository reaches objects, refs and config"; the
  requirement keeps the store input, private repository, detached `HEAD`,
  command environment and caller-owned store. No protected meaning changes.
- Run 2 on the PR1-1 correction: `passed`.

### Coverage and rigor

- Coverage: `new` (first review of the first plan; count round 1).
- Rigor: Focused. Factors: a behaviour change in Git handling on the
  Change Complete path with repository-safety claims; small, bounded code
  surface; no permission or security change.
- Stage 1: isolated read-only reviewer, owner-selected model
  `claude-bridge/claude-opus-5-5`, thinking `medium`.

### Stage 1 result

Isolated reviewer session `c29236de-7721-4416-989a-589a0a84bdd0`
(`claude-bridge/claude-opus-5-5`, medium), at `ae55456ef`, read-only,
post-check completed. Four findings; usable.

### Stage 2

| Label | Stage 1 finding | Check | Disposition |
| --- | --- | --- | --- |
| PR1-2 | Review Finding 1: skipping symbolic refs breaks the Kit's own declared check | Confirmed: this checkout has `refs/remotes/origin/HEAD -> refs/remotes/origin/main`; `scripts/pre-integration-check.mjs:42` and `scripts/test-rules.mjs:164` need it | Accept. Mirror symbolic refs; spec scenario and tests name `origin/HEAD`; task 4.1 runs the Kit's own declared check through the practice archive |
| PR1-3 | Review Finding 2: hand-written `packed-refs` and plain `git init` depend on user settings | Accepted on known Git behaviour | Accept. `--template=`, matching `--object-format`, refs through `update-ref --stdin` and `symbolic-ref` |
| PR1-4 | Review Finding 3: including the whole real config is unexamined; LFS regresses | Accepted; `core.worktree` through an include would redirect the work tree | Accept. Copy only `remote.*` and `url.*`, set `lfs.storage`; record what is not carried over in design and docs |
| PR1-5 | Review Finding 4: stale reproduction paragraph, rehearsal comment and "detached worktree" wording | Confirmed at docs line 205 and rehearsal lines 449-452 | Accept. Docs replace the paragraph; comment-only rehearsal edit; wording-only `change-completion` delta |

Meaning check: all four refine how the confirmed outcome is realized (the
command sees no store variables; Git calls on the checked tree still find
objects, refs and remotes; the real repository is unchanged). Replacing the
whole-config include with a narrow copy narrows the realization the owner saw;
it serves the confirmed purpose ("remote URLs work") and is disclosed in the
handoff. The comment edit and wording delta were anticipated by the confirmed
"reconcile change-completion" item. Corrected through Change Update in this
session; coverage `bounded`.

## Round 2

- Entry: automatic return from Change Update (`4e4c933d4`); coverage
  `bounded`; rigor Focused; Stage 1 context-integrated in the presiding
  session. Count: round 2.
- Preflight: `isPlanningComplete: true`; strict validation passes; practice
  archive on `4e4c933d4`: `passed`.
- Stage 1: PR1-2 to PR1-5 are reflected in the proposal, both spec deltas,
  design Decisions 1-4, the Evidence and Acceptance Plan, the Documentation
  Plan, the spec reconciliation and tasks 1.1, 1.2, 2.1, 3.1 and 4.1. A
  throwaway git 2.43 run confirmed the corrected steps: `init --template=`
  with matching object format creates no hooks directory; `update-ref --stdin`
  and `symbolic-ref` mirror `origin/HEAD`; `config -z --get-regexp` copies the
  remote URL and leaves `core.autocrlf` behind. No new findings.
- Stage 2: plan stable for Change Execute.

## Round 3 (from Change Review round 1)

- Originating Change Review round 1 (`findings.md`); new count, round 1 of
  that count. Coverage `bounded`, context-integrated.
- Correction applied through Change Update: design Decision 1 step 4 reads
  settings with `--local`, fails on a config error, and keeps a local
  `lfs.storage`; design Decision 4 states that local `filter.*` (including a
  locally installed LFS filter) is not carried over and a global
  `core.hooksPath` still applies; tasks 5.1-5.3 added. Spec deltas unchanged
  and still consistent ("copies the real repository's `remote.*` and `url.*`
  settings"). Protected meaning unchanged.
- Strict validation passes. Plan stable for Change Execute of tasks 5.1-5.3.
