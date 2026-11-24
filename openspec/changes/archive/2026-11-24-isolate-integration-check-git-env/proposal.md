# Proposal: isolate-integration-check-git-env

## Why

When Change Complete runs the practice archive with
`openspec-archive-rehearsal.mjs --run-integration-check`, the project's
declared pre-integration command runs with `GIT_OBJECT_DIRECTORY` and
`GIT_ALTERNATE_OBJECT_DIRECTORIES` set to the rehearsal's temporary object
store. Every test the command starts inherits them. A test that builds its own
Git repository and runs `git clone` or `git clone --depth 1` then reads or
writes the wrong object store and fails.

The same tests pass in the project's own checks, in the step 11 check
(`./osgk integration-check run --ref`) and in CI. They fail only in the practice
archive, after delivery has been reviewed and accepted. In `dagster-etl`
(change `package-suites-and-catalogue-checks`, 2026-11-24) this cost three
fix-and-rerun rounds, one of them misdiagnosed. The project's workaround, a
pytest fixture that deletes inherited `GIT_*` variables, covers one package
only.

Outcome: in the practice archive, the declared command sees the caller's
environment with no Kit-set object-store variables, so a project's tests
behave the same there as anywhere else, while Git calls on the checked tree
still find its objects.

## Origin and roadmap trace

- Origin brief: owner-supplied improvement draft "The pre-integration check
  leaks the rehearsal's Git object-store variables into the project's tests"
  (bug, Governance Kit), not captured as a Kit packet. Owner direction
  (2026-11-24, dagster-etl owner): "initiate this as a kit change
  immediately".
- Roadmap relationship: standalone owner objective. Informed disclosure given
  and accepted by the owner ("standalone and approve.", 2026-11-24): no active
  roadmap item covers it; nearest is `test-suite-standards`, which concerns
  Kit tests; no dependencies; no roadmap writes. Flag for Plan Review: the
  `action-framework-conversion` workspace inventory rows K141 and T297 describe
  the current environment contract and will go stale.
- Packet scan: `improvements/` has no active packet on the integration-check
  environment; none used, none changed.
- Related history: archived change `2026-11-16-fix-archive-integration-tests`
  (same rehearsal path).
- Publication policy: `balanced`, recorded in root `AGENTS.md`.

## Confirmed planning meaning

The owner confirmed this meaning on 2026-11-24 ("standalone and approve."):

- Code: in `.openspec-kit/lib/integration-check.mjs` `runCheck`, when a
  temporary store (`storeEnv`) is supplied, run the check in a private
  temporary repository instead of a linked worktree, and give the declared
  command the caller's environment with no store entries. Without a store
  (plain `--ref`, or in place) behaviour is unchanged. Keep the `storeEnv`
  validation (object-directory keys only). Always remove the private
  repository.
- Spec: modify the `project-integration-check` requirement "The helper can
  check a tree that exists only in a temporary object store". Reconcile the
  `change-completion` practice-archive scenarios (expected
  unchanged-compatible).
- Docs: rewrite "The Git environment the check runs in" in
  `.openspec-kit/docs/pre-integration-check.md`.
- Tests: extend the temporary-store test in `tests/integration-check.test.mjs`
  and add one archive-rehearsal `--run-integration-check` case whose declared
  command makes a nested shallow clone.

Baselines and removed work:

- Smallest outcome baseline: document the variables (option 3 of the brief).
  Rejected: it is today's failing state and still finds problems late.
- Smallest plan baseline: change only the command's environment. Ruled out by
  experiment: with the alternates variable alone, a nested shallow clone still
  fails ("not our ref").
- Removed: a temporary real commit (writes the real repository); a private
  repository for every `--ref` run (no current need); removing
  `tests/support/git-isolation.mjs` scrubs or the dagster-etl fixture (other
  owners).
- Retained complexity: the private repository, because Git must reach the
  temporary objects through the repository's own alternates rather than the
  environment.

Plan Review round 1 refined the realization within this meaning (PR1-2 to
PR1-5, `plan-review.md`): symbolic refs are mirrored, refs are written through
Git, only `remote.*`/`url.*` settings and `lfs.storage` are carried over
instead of including the whole config, and the stale reproduction paragraph,
rehearsal comment and `change-completion` wording are updated.

## What Changes

- `runCheck` with `storeEnv` builds a private temporary repository whose
  `objects/info/alternates` lists the temporary store, then the real object
  directory; whose refs, including symbolic refs such as `origin/HEAD`, mirror
  the real repository's; and which copies the real repository's `remote.*` and
  `url.*` settings and points `lfs.storage` at the real LFS store. It has no
  hooks. `HEAD` is detached at `ref` and the
  index and files hold `tree`. The declared command runs there with the
  caller's `env`, unchanged.
- The requirement gains: the command's environment carries no object-store
  variables, and a repository the command creates behaves normally.
- The project documentation section no longer tells projects to keep or clear
  the two variables.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `project-integration-check`: requirement "The helper can check a tree that
  exists only in a temporary object store".
- `change-completion`: requirement "The declared check runs on the
  prospective merged tree before the real archive", wording only.

## Impact

- `.openspec-kit/lib/integration-check.mjs` (`runCheck` and its worktree
  helper).
- `.openspec-kit/docs/pre-integration-check.md`.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs`: comment only.
- `tests/integration-check.test.mjs`, `tests/openspec-archive-rehearsal.test.mjs`.
- Consuming projects: workarounds that scrub `GIT_*` keep working; they are no
  longer needed for this cause.

## Out of scope

- The plain `--ref` and in-place paths.
- `openspec-archive-rehearsal.mjs` behaviour; it keeps passing `storeEnv`
  (only its comment changes).
- Kit test isolation helpers and consuming-project workarounds.
- Roadmap or inventory updates.
