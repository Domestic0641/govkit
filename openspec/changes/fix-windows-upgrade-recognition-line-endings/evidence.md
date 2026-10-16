# Execution evidence

## Task 1.1 — shared recognition readers

Added the committed-tree reader and optional injected readers; filesystem defaults,
drift computation, platform mode rule and managed-block hashing are preserved.
`node --test tests/osgk-updater.test.mjs`: 31 passed, 0 failed (existing tests unchanged).
The reader checks parent types and blob size before reading raw bytes. This small
adapter is required by design Decisions 1–2; no cache or new abstraction is needed.

Independent review and Human Acceptance 1 remain pending.

## Task 1.2 — committed-base preparation

Replaced only the recognition worktree with object reads; later checks retain
their order. `node --test --test-name-pattern='platform journey' tests/osgk-updater.test.mjs`:
1 passed. The fixture asserts two registered worktrees (target and prepared
upgrade), with no `osgk-recognition-` path. No replacement worktree machinery
is necessary.

## Automated Evidence 1 / Task 2.1 — checkout conversion

The new test uses repository-local `* text eol=crlf` attributes after the base
commit. With the reviewed-base updater temporarily restored,
`node --test --test-name-pattern='upgrade recognition survives' tests/osgk-updater.test.mjs`
failed: expected `active-managed-overlap`, received `managed-drift`. The fixed
updater passed the same test, including clean preparation, two-worktree inventory,
and rejection of a committed managed-file edit. The fixed source was restored
immediately after the baseline run.

Logs: [unfixed](evidence/osgk-regression-unfixed.log) and
[fixed](evidence/osgk-regression-fixed.log). This supports the claim on the Linux
attribute-driven fixture; Windows confirmation remains pending. The test reuses
existing fixture helpers and adds no new apparatus.

## Automated Evidence 2 / Task 2.2 — Linux checks

- `./osgk-test`: 75 passed, 0 failed.
- `./osgk-test --integration`: 172 passed, 1 failed, 2 skipped. The failure is
  `tests/agent-action-runtime.test.mjs`, which cannot resolve the worktree-local
  dependency `@earendil-works/pi-coding-agent`. The unchanged file has the same
  SHA-256 as the reviewed base. Running that file alone reproduces the missing
  dependency before its tests start. This is an unrelated prerequisite failure,
  not a passing integration suite; the plan permits focused-file evidence here.
- `node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs tests/default-branch-integration.test.mjs tests/branch-cleanup.test.mjs`:
  53 passed, 0 failed.
- `openspec validate fix-windows-upgrade-recognition-line-endings --strict`:
  passed; `skip_specs` remains appropriate because accepted behavior is restored.
- `git diff --check`: passed.

Logs: [fast](evidence/linux-fast.log), [integration](evidence/linux-integration.log),
and [focused](evidence/linux-focused.log). The command buffer accommodates the
existing 4 MiB managed-file limit so raw object reads do not impose a smaller
limit. Focused and fast checks were rerun after that adjustment.

## Placement, scope and writing reconciliation

The actual session and registered non-primary worktree match the canonical
branch at reviewed checkpoint `b34ddb634536c63a80c412c5f123209599f026db`.
The worktree was initially clean. Other registered branches do not supply this
change's implementation or evidence. Only the updater, its existing test group,
and this change's tasks/evidence are delivery surfaces. No roadmap, generated
workflow, accepted specification, installation state or release is changed.

Same-context rewrite covered this evidence record's task results, limitations,
and scope explanation for the owner and reviewer. The rewrite shortened the
results into commands and outcomes and kept precise error codes, counts and
paths. Captured logs and the reviewed task wording were retained verbatim.
No reusable documentation changes or testing-guide changes are needed.
