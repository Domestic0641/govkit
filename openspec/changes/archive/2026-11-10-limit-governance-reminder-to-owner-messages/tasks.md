# Tasks

## 1. Runtime

- [x] 1.1 In `.openspec-kit/pi/package/extensions/index.ts`, apply design D1 and D5: remove the reminder from both context-hook returns, remove `withinTurnReminder` and the `candidateSourceChanged` observation, and reduce `reminderSnapshot` to its source-identity checks (no render, no size check). Keep every qualification check and failure path. Update the "retained reminder" comment (~L614). Verify: `node --test tests/pi-extension.test.mjs` runs.

## 2. Tests

- [x] 2.1 Before editing, run `node --test tests/*.test.mjs` at base `5dde84e5` and record any failing tests as the baseline in `evidence.md`.
- [x] 2.2 Update `tests/agent-action-runtime.test.mjs`: within-turn follow-ups expect 0 reminders (~L700, ~L786, ~L1241, ~L1268, ~L1331) and outgoing messages equal native messages; the "source changed" compaction variant expects no failure entry and no reminder. Re-base the tests at ~L1645 (binding retirement) and ~L1314 (uncertain recording) on observable effects: a failure notice is or is not delivered, and the next owner message prepares from current source with the expected state; if an effect is no longer observable, drop that assertion and record why in `evidence.md`. Keep the `renderWithinTurnReminder` tests (~L1664 on). Verify: `node --test tests/agent-action-runtime.test.mjs` passes apart from the recorded baseline.
- [x] 2.3 Update `tests/pi-extension.test.mjs` (~L280–310, ~L447–453): assert rules divergence on the owner-message delivery, not a follow-up reminder. Verify: `node --test tests/*.test.mjs` shows no failures beyond the baseline.

## 3. Documentation and rules

- [x] 3.1 Update `.openspec-kit/docs/governance-confirmation.md` (L140, L404, L406, L502, the candidate-guidance procedure L509–528 and the ownership row L596) and `.openspec-kit/pi/package/README.md:20`. Verify: `grep -n -i 'reminder\|candidate source\|that guidance' ` on both files shows no claim of mid-turn delivery.
- [x] 3.2 Replace the tool follow-up sentence in `.openspec-kit/templates/agents-block.md` with the D4 wording, then run `node .openspec-kit/bin/generate-agent-action-catalog.mjs` (D6). Verify: `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` passes and the `managedEntryOutputs` test in `tests/agent-action-runtime.test.mjs` passes.

## 4. Evidence

- [x] 4.1 Run `openspec validate limit-governance-reminder-to-owner-messages --strict` and the pre-integration check; record results in `evidence.md`.
- [x] 4.2 Live check on this Linux host (no Windows host): start a fresh Pi session on `claude-bridge` in this worktree, give one owner message that needs at least three tool calls. Change claims: no reminder after tool results; no synthetic "No response requested."; the turn completes in one go. Preserve claim: the agent does not run `confirm-frame` after each tool call and still declares state before mutation. Record the session id and observations in `evidence.md`.

- [x] 4.3 Live check with a mutation (this Linux host): a fresh Pi session on `claude-bridge` in this worktree. Give one owner message that needs at least two read-only tool calls and then one write of a scratch file `openspec/changes/limit-governance-reminder-to-owner-messages/evidence/live-check-4.3-scratch.txt`. Pass when there is no reminder or "No response requested.", the agent declares its state before the write, and it runs no `confirm-frame` after the first one. Keep the event log as `evidence/live-check-4.3.jsonl` and record the result in `evidence.md`. Delete the scratch file afterwards, or keep it as evidence.

## 5. Change Review round 1 corrections

- [x] 5.1 In `.openspec-kit/docs/governance-confirmation.md` "Source and recording failures", remove the claim that candidate-edit guidance is delivered or retained. State that no mid-turn candidate guidance exists, and that the next owner message's preparation reports and qualifies a source change. Keep the attribution rules as reference text, not as delivered guidance. Verify: `grep -n 'delivered candidate-edit guidance\|delivered guidance applies'` finds nothing.
- [x] 5.2 Rename `reminderSnapshot` to `sourceSnapshot` in `.openspec-kit/pi/package/extensions/index.ts`. Verify: `node --test tests/*.test.mjs` shows no failures beyond the baseline.
