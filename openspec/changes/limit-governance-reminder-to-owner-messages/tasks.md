# Tasks

## 1. Runtime

- [ ] 1.1 In `.openspec-kit/pi/package/extensions/index.ts`, remove the reminder from both context-hook returns (the `!currentDelivery` return and the projected-delivery return), keep every check before them, and remove `withinTurnReminder` if it is now unused. Keep `reminderSnapshot` (design D5). Verify: `node --test tests/pi-extension.test.mjs` compiles and runs.

## 2. Tests

- [ ] 2.1 Update `tests/agent-action-runtime.test.mjs` reminder assertions: within-turn follow-ups expect 0 reminders (around lines 700, 786, 1241, 1268, 1331); the "source changed" compaction variant expects no failure and no reminder; the candidate-source tests (around 1645 and 1687) expect no delivered notice and keep their source-binding checks. Add one assertion that follow-up outgoing messages equal the native messages. Keep the `renderWithinTurnReminder` renderer tests (1664 onward). Verify: `node --test tests/agent-action-runtime.test.mjs` passes.
- [ ] 2.2 Update `tests/pi-extension.test.mjs` (around lines 280 to 310 and 447 to 453): rules divergence is asserted on the owner-message delivery instead of a follow-up reminder. Verify: `node --test tests/pi-extension.test.mjs` passes, and the full `npm test` passes.

## 3. Documentation and rules

- [ ] 3.1 Update `.openspec-kit/docs/governance-confirmation.md`: line 404 paragraph (no follow-up reminder; checks continue; failures still notify), line 140 (warning on each delivery only), line 502 (no candidate notice mid-turn; the next owner message adopts current source) and line 406 (D4 wording). Verify: no remaining claim that follow-ups receive a reminder (`grep -n reminder`).
- [ ] 3.2 Replace the tool follow-up sentence in `.openspec-kit/templates/agents-block.md` and in the managed block of root `AGENTS.md` with the D4 wording, identically in both. Verify: the kit's managed-block consistency check in `npm test` passes and `diff` of the two blocks is empty.

## 4. Evidence

- [ ] 4.1 Run `openspec validate limit-governance-reminder-to-owner-messages --strict` and the pre-integration check; record results in `evidence.md`.
- [ ] 4.2 Live check on this Linux host (no Windows host): start a fresh Pi session on `claude-bridge` in this worktree, give one owner message that needs at least three tool calls. Change claims: no reminder after tool results; no synthetic "No response requested."; the turn completes in one go. Preserve claim: the agent does not run `confirm-frame` after each tool call and still declares state before mutation. Record the session id and the observations in `evidence.md`.
