# Plan: loop-wait-timeout

Items: loop-wait-timeout
Risk: low: Fixes the 60 s wait limit in the loop's worker wait without widening the global launcher limit; reverting undoes it cleanly and tests verify both normal completion and real timeouts.
Openness: low: One clear fix: loop across bounded wait calls for the full wait budget and treat per-call timeout on a running worker as still running.
Reach: low: Touches only the loop wait handling (`launch.mjs`, `loop.mjs`), its doc note (`govkit/docs/hand-over.md`), and its tests.

## Parts affected
- `govkit/bin/lib/launch.mjs`: repeat bounded `paseo wait` calls in `waitWorker` across the full wait budget (each call under `LIMIT_MS`), treating per-call `status: "timeout"` while budget remains as still running · used by: `govkit/bin/lib/loop.mjs`
- `govkit/bin/lib/loop.mjs`: ensure `executionHost.result` passes the wait budget to `waitWorker` and preserves real `timeout` and `launch-unknown` blocker mapping · used by: `govkit loop run`
- `govkit/docs/hand-over.md`: document the bounded per-call repeat in `waitWorker` · used by: kit documentation
- `tests/govkit/launch.test.mjs`: test `waitWorker` repeating across bounded `timeout` replies until `idle`, and returning `timeout` when the full budget expires · used by: `npm test`
- `tests/govkit/loop.test.mjs`: test `executionHost.result` / loop waiting across bounded wait calls without declaring `launch-unknown` · used by: `npm test`
- `tests/govkit/launch-contract.test.mjs`: update the `waitWorker` contract expectation for bounded 55 s per-call wait slices · used by: `npm test`
- Evidence read: research report 221 (`records:research.md`).

## Actions that need a yes
- none: all edits stay on `change/loop-wait-timeout` and no action on the always-ask list is needed.

## Kit text proof
not applicable: no kit text changes (`govkit/docs/hand-over.md` is project documentation, not kit text).

## Tasks

### 1. Repeat bounded waitWorker calls across the full wait budget
Realizes: loop-wait-timeout
Write: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/docs/hand-over.md`, `tests/govkit/launch.test.mjs`, `tests/govkit/loop.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/launch.mjs`: update `waitWorker` to repeat `paseo wait` in bounded slices strictly under `LIMIT_MS` (with an injectable/optional slice limit and clock for fast tests) until the worker reaches a non-timeout status or the full `timeout` budget expires, returning `timeout` only when the full budget is exhausted and keeping `LIMIT_MS` unchanged for all other launcher calls.
- 1.2 `govkit/bin/lib/loop.mjs`: verify `executionHost.result` passes the configured wait budget to `waitWorker` and preserves `timeout` and `launch-unknown` blocker handling.
- 1.3 `govkit/docs/hand-over.md`: add one sentence in the `paseo wait` section noting that `waitWorker` repeats bounded wait calls under the 60 s process limit across the full wait budget.
- 1.4 `tests/govkit/launch.test.mjs`: add tests proving `waitWorker` repeats on per-call `status: "timeout"` until the worker finishes, and returns `timeout` when the full budget expires, without sleeping on the real clock.
- 1.5 `tests/govkit/loop.test.mjs`: add a test proving the loop waits across bounded wait calls for a worker that outlives one slice without declaring `launch-unknown`, while preserving real timeout and launch-unknown blockers.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` passes with all tests green.
Where: a worker
Profile: cheap-executor: bounded mechanical fix, doc note, and unit tests with direct command proof

### 2. Update launcher contract test for bounded waitWorker slices
Realizes: loop-wait-timeout
Write: `tests/govkit/launch-contract.test.mjs`
Read: `govkit/bin/lib/launch.mjs`
Mechanical: eligible
Actions: none
- 2.1 `tests/govkit/launch-contract.test.mjs`: update the `waitWorker` contract assertion to expect the bounded per-call `--timeout` slice (55 s) instead of the whole 540 s budget in a single call.
Proof: `node --test tests/govkit/launch-contract.test.mjs` passes with all tests green.
Where: a worker
Profile: cheap-executor: single contract test update with direct command proof
