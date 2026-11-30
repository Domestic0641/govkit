# Proposal

## Why

A finished change cannot leave execution by `tasks done` when its parent idea used a research worker with a unit: the guard refuses `unit-file-missing (stop)` for a unit the change never had. The session lookup returns the sessions of the whole lineage (change and idea) by design, and five execution guards take every worker in it as the change's own. One of them, execution-stop, would also close a live research worker of the parent idea. This blocks change `change-measurement-report` from delivering (idea `unit-guard-scope`; follow-up `2026-11-30-unit-guard-counts-idea-workers`).

## What Changes

- One shared filter in `.openspec-kit/bin/lib/execute.mjs` keeps only the change's own workers: a worker whose stored label target is another target is skipped; a worker whose label cannot be read is kept, so unknown cases stay as strict as today.
- The five guards use it: the `tasks done` unit-file-missing check, the units-already-taken check, the run block's worker list and record checks, the `--done` unit-handed-apart check, and execution-stop's closes and its unit check.
- `framework.md` says "a worker session of this change" where these guards are described.
- The `change.execute` card's size limit in `docs/card-weight.md` rises from 75,000 to 76,000 bytes, because that wording takes the card 8 bytes over the old limit; the trace table that mirrors the sentence is updated with it.
- The route-commit lookup in `.openspec-kit/bin/lib/git-changes.mjs` (`routeCommits`) keeps only commits whose `Osgk-Target` trailer names this change, so review.delivery, reviewer dispatch, change.complete and the plan-commit lookups no longer pick another change's commits from history merged in from main (today review.delivery refuses `baseline-unreadable` on every change branched after the last merge).
- Check fixtures prove an idea research worker is ignored, a change worker's missing unit file still refuses, and execution-stop leaves an idea worker open.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

`.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/action.mjs`, `.openspec-kit/bin/lib/execution-stop.mjs`, `.openspec-kit/bin/lib/git-changes.mjs`, `.openspec-kit/bin/check-execute.mjs` and related check files, `.openspec-kit/framework.md`, `.openspec-kit/docs/card-weight.md`, `.openspec-kit/trace/table/actions.md` and the files the kit regenerates from it. The session lookup (`session.mjs`) is unchanged. Unblocks `change-measurement-report`.
