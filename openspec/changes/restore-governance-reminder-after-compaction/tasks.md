# Tasks

All code edits are in `.openspec-kit/pi/package/extensions/index.ts`, and all test edits are in `tests/agent-action-runtime.test.mjs`, using the existing `harness()`, `beforeTurn()`, `semantic()` and `h.manager.appendCompaction(summary, firstKeptEntryId, tokensBefore)` fixtures. Do not add a harness, an event subscription, a store or a summary hook. If a task needs any of those, or needs the history validator, the Continue/Establish selection or the reminder source changed, stop and return to planning.

## 1. Qualify a compacted-away current state from its native record

- [ ] 1.1 In the `context` hook's retained-binding block, keep the existing branch for exactly one outgoing result unchanged. Add one local helper beside `matches` implementing [design § Qualify a compacted-away result from its native record](design.md#qualify-a-compacted-away-result-from-its-native-record), conditions 1–3 exactly. Use the newest `compaction` entry and its `firstKeptEntryId` index (falling back to the compaction's own index), exactly one non-error branch `toolResult` before that index, and exactly one `osgk.action` entry for `stateToolCallId` whose `data.result.state` `JSON.stringify`-equals `retainedBinding.state`. Accept zero outgoing copies only when the helper passes; every other case throws `osgk-context-binding-changed`. Leave the preceding session, worktree, `entryId`, kernel and source checks untouched. **Verify:** `git diff` touches only this block and the new helper.
- [ ] 1.2 Turn the test "native compaction omitting current state blocks rather than trusting the policy alone" into the positive case (Evidence 1), and rename it to describe the restored reminder. After `appendCompaction`, assert all of the following. The outgoing messages lack the state result. Two successive `context` calls each return exactly one message containing "Governance context for this response" with `Working mode:** GOVERNED`. Neither returns an `osgk.cgf` message. The branch counts of `osgk.action`, `osgk.cgf-delivery` and `osgk.cgf-failed` are unchanged. **Verify:** `node --test --test-name-pattern "compaction" tests/agent-action-runtime.test.mjs` passes.
- [ ] 1.3 Add one table-driven negative test (Evidence 2). Each variant runs confirm → `beforeTurn` → `appendCompaction`, then asserts the `osgk-context-projection-unavailable` notice and a last `osgk.cgf-failed` diagnostic of `osgk-context-binding-changed`. The variants:
  - (a) the state confirmation's `osgk.action` append is refused (`harness({appendFailure})`), so no record exists;
  - (b) a record with a different state, injected by an extra `appendCustomEntry('osgk.action', …)` that copies the record with an altered `result.state`, which also covers "not exactly one";
  - (c) the branch result is errored, made by appending the state result with `isError: true` through a fixture call variant or a direct `appendMessage`;
  - (d) `firstKeptEntryId` is set to an entry at or before the state result, so the result lies in the kept range, and the outgoing messages are filtered to drop it;
  - (e) the system prompt is empty, so the kernel is missing;
  - (f) the source identity changes, reusing the existing source-drift fixture pattern;
  - (g) the session id differs.
  Where a variant's setup cannot be expressed with the existing fixture, record why in the test comment and cover the same predicate through the nearest expressible case; do not build new apparatus. **Verify:** the new test passes; the existing tests "continuation cannot silently lose its current validated state result", "current-state binding rejects modified, duplicated or errored outgoing results" and "new validated mode, including uncertain recording, must remain visible rather than old state" pass unchanged.
- [ ] 1.4 Add the next-message test (Evidence 3): confirm → `beforeTurn` → `appendCompaction` → `beforeTurn(h, 'Next owner message')`. Assert that the projected `osgk.cgf` content selects Continue for the GOVERNED state, not "Establish Working State". Then assert that one further `context` call returns exactly one reminder and no failure. **Verify:** the test passes.
- [ ] 1.5 Update `.openspec-kit/docs/governance-confirmation.md` § "Current-result availability and uncertainty" and `docs/testing.md` (the continuation rationale near "compacted-away") exactly as [design § Documentation Plan](design.md#documentation-plan) states. Keep the other sentences in those paragraphs. **Verify:** `grep -rn "compacted-away" .openspec-kit/docs docs` shows no remaining claim that compaction always blocks; links still resolve.

## 2. Integration checks

- [ ] 2.1 Run the whole `node --test tests/agent-action-runtime.test.mjs`, `node --test tests/pi-extension.test.mjs` and `node --test tests/documentation-target-review.test.mjs`. **Verify:** all pass, or each failure is shown to exist at base `a6f5cda0` and is recorded in evidence with its output.
- [ ] 2.2 Run `openspec validate restore-governance-reminder-after-compaction --strict` and `git diff --check`, then record the commands and results in `evidence.md` under this change. **Verify:** both clean; `evidence.md` lists Evidence 1–3 with the test names.

## Workflow follow-up

- Integration depends on `offer-paseo-session-handoffs` landing first (or a rebase onto it). Change Complete reconciles that.
