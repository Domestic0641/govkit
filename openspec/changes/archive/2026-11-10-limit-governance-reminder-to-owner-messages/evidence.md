# Evidence

## 2.1 Test baseline at base 5dde84e5

- Command: `node --test tests/*.test.mjs` (before any edit).
- Result: 564 tests, 562 pass, 0 fail. No baseline failures.
- Setup note: the worktree had no `node_modules`, so `tests/agent-action-runtime.test.mjs` could not import `@earendil-works/pi-coding-agent`. I symlinked the primary checkout's gitignored `node_modules` into the worktree (local setup only, not tracked, nothing installed). The first run without it failed on that import alone.

## 1.1 Runtime change in `index.ts`

- Removed the reminder from both context-hook returns, `withinTurnReminder` and the `candidateSourceChanged` observation. `reminderSnapshot` now keeps only the two source-identity checks (no render, no size check). Updated the "retained reminder" comment. All qualification checks and failure paths are unchanged.
- Check: `node --test tests/pi-extension.test.mjs` runs: 23 tests, 21 pass, 2 fail (`authorized source edits retain Governance context...`, `Automated Evidence 1: diverged rules warn and continue...`). Both assert the removed follow-up reminder; task 2.3 re-bases them.

## 2.2 `tests/agent-action-runtime.test.mjs`

- Within-turn follow-ups now expect 0 reminders (SDK three-request test, compaction tests, mode-change test, owner-message-after-compaction test). The first-request test asserts outgoing messages equal the native messages.
- "Source changed" compaction variant: expects no failure entry and no reminder. The candidate-source binding test and the passive-source test assert no mid-turn candidate notice and no failure entry.
- Uncertain recording after compaction: re-based on an observable effect. The existing `osgk-context-receipt-uncertain` failure notice is delivered (design D2) and no reminder is.
- Dropped assertions: the three `Working mode` / `Establish Working State procedure` text matches on `toolRequests[1]` and `[2]` in the SDK test. They could only be satisfied by the reminder, and the owner-message projection already covers the state content. The `renderWithinTurnReminder` tests are kept.
- Check: `node --test tests/agent-action-runtime.test.mjs`: 128 pass, 0 fail.

## 2.3 `tests/pi-extension.test.mjs`

- The authorized-source-edits test now asserts no mid-turn reminder or candidate notice at each step, with record counts unchanged. The diverged-rules test asserts the warning on the owner-message delivery and no reminder on later requests.
- The full suite then showed one drift failure: `governance-fact-catalog` "generated catalog is stable". Cause: the task 1.1 edit changed the kit source hash embedded in `.openspec-kit/docs/generated/governance-actions.html`. Fixed by running `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; the diff is only four `sourceIdentity` lines.
- Check: `node --test tests/*.test.mjs`: 564 tests, 562 pass, 0 fail, 2 skipped (same as baseline).

## 3.1 Documentation

- `.openspec-kit/docs/governance-confirmation.md` (turn-specific warning, within-turn paragraph, managed-entry sentence, source-and-recording failures text, ownership row) and `.openspec-kit/pi/package/README.md:20` now say later requests carry no injected Governance message while qualification passes, and failed checks still deliver their failure notice.
- Check: `grep -n -i 'reminder\|candidate source\|that guidance'` on both files matches only the ownership row, labelled "passive, not delivered". No claim of mid-turn delivery remains.

## 3.2 AGENTS block template

- Replaced the tool follow-up sentence in `.openspec-kit/templates/agents-block.md` with the D4 wording, then ran `node .openspec-kit/bin/generate-agent-action-catalog.mjs`. Regenerated `AGENTS.md` and `.openspec-kit/docs/generated/governance-actions.html`.
- Check: `generate-agent-action-catalog.mjs --check` exits 0; the `managedEntryOutputs` test passes (1 pass, 0 fail).

## 4.1 Validation and pre-integration check

- `openspec validate limit-governance-reminder-to-owner-messages --strict`: valid.
- `./osgk integration-check run` with the delivery staged (before this record was added):

```
pre-integration check: pass
tree: fa8bb3addb5f408eba23869a7091a12c5cf3a734
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 177484ms
mode=full base=5dde84e5f3c3b3e0d849fe5aa9b5da713fc0afe5
```

- Full suite inside the check: 564 tests, 562 pass, 0 fail, 2 skipped.

## 4.2 Live check on this Linux host

- Session id `01a1c5e8-2c9e-716f-b5f2-c9c3d5205519`: fresh `pi --provider claude-bridge --model claude-sonnet-5-5 --mode json -p` in this worktree, one read-only owner message needing three commands. Full event log: [evidence/live-check-4.2.jsonl](evidence/live-check-4.2.jsonl) (proves the counts below).
- Change claims: 0 occurrences of "Governance context for this response" and 0 of "No response requested" in the log; 3 turns ran to one `agent_end` and `agent_settled`, exit 0.
- Preserve claim: the agent ran `confirm-frame establish --mode READ-ONLY` once, at the start (no state existed in the fresh session), then ran the other commands with no further `confirm-frame` call. It stated "establishing READ-ONLY mode first".
- Limitation: the prompt was read-only, so "declares state before mutation" was not exercised; only the declaration of mode before work was observed. One run, one model.

## 4.3 Live check with a mutation

- Session id `01a1c5ed-9cf5-71b7-9d52-9a730afaef6a`: fresh `pi --provider claude-bridge --model claude-sonnet-5-5 --mode json -p` in this worktree. One owner message asked for a design.md read, `git log`, then a scratch-file write with state declared first. Event log: [evidence/live-check-4.3.jsonl](evidence/live-check-4.3.jsonl) (proves the observations below).
- Observations: 0 occurrences of "Governance context for this response" and 0 of "No response requested"; one `agent_end` and `agent_settled`. The agent ran two bash calls (the reads, then the write) and declared mode, target/entry, authority, scope, branch and commit in text between them, before the write. It ran no `confirm-frame` command; the only action record is the runtime's own `governance.establish-frame` retrieval at owner-message preparation.
- Scratch file was written (`live check 4.3 scratch`) and then deleted; the log is kept.
- Limitation: one run, one model. The frame was already confirmable from the branch, so the agent needed no `establish` call.

## 5.1 Source and recording failures wording

- Rewrote the "Source and recording failures" opening and its three attribution rules in `.openspec-kit/docs/governance-confirmation.md`. They now say no mid-turn candidate-edit guidance exists, the next owner message's preparation reports and qualifies a source change, and the attribution rules are reference text. Also changed the L404 clause "retain the delivered instructions" to "keep the original frame, with no mid-turn guidance".
- Check: `grep -n 'delivered candidate-edit guidance\|delivered guidance applies'` finds nothing. The spec delta already carries the corrected wording from the plan correction.
- Rewrite reconciliation: the changed text was rewritten in place for plain wording; meaning is unchanged from D3 (no new delivered surface, attribution rules kept). `generate-agent-action-catalog.mjs --check` still passes.

## 5.2 Rename `reminderSnapshot` to `sourceSnapshot`

- Renamed in `.openspec-kit/pi/package/extensions/index.ts` (definition and three call sites). Regenerated the catalog because the kit source hash changed (four lines in `governance-actions.html`); `generate-agent-action-catalog.mjs --check` exits 0.
- Check: `node --test tests/*.test.mjs`: 564 tests, 562 pass, 0 fail, 2 skipped (same as baseline).

## Pre-integration check at the final delivery (round 1 corrections)

`./osgk integration-check run` with the corrected delivery staged (before this record was added):

```
pre-integration check: pass
tree: 4860299b3b02be52805572eceba2b64b01591613
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 254020ms
mode=full base=5dde84e5f3c3b3e0d849fe5aa9b5da713fc0afe5
```

Full suite inside the check: 564 tests, 562 pass, 0 fail, 2 skipped. This supersedes the earlier 4.1 record, whose tree predates the round 1 corrections.

## Completion: pre-archive rehearsal

- Origin item Status: no-op (standalone change, no roadmap origin).
- Practice archive against T `5dde84e5f3c3b3e0d849fe5aa9b5da713fc0afe5`: `passed`; whitespace findings none; `specCombination` passed for `openspec/specs/agent-action-runtime/spec.md` (digest `73f31811f7dd153b0a1b361f939d2721f8bc3462ac6489a026ee31167f788e30`).
- Pre-integration check (`integrationCheck`): `pass` at checked tree X `d50120abc6da5d7128e53ac90f3f5bd7f01db66d`, target commit `5dde84e5`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`.
- The Paseo workspace `wks_405e719a1b4edea7` and its worktree are retained.

## Completion: archive result

- Archive: `openspec-native archive --json --yes` succeeded once; archived as `openspec/changes/archive/2026-11-10-limit-governance-reminder-to-owner-messages`. Specs updated: `agent-action-runtime` (added 1, modified 5, removed 3, renamed 0). No warnings.
- `--compare-synced` against the saved pre-archive rehearsal: `passed`, with no divergence.
- Link inventory: the only relative links are the same-folder `evidence/live-check-*.jsonl` links, which still resolve. No incoming links to the retired active path.
- Roadmap: no origin item, so no Status edit. No strategic follow-up is needed, so Roadmap Develop is not entered.
- Strict specs validation: passed.

## Completion: pre-integration check on the integrated tree

- T `5dde84e5f3c3b3e0d849fe5aa9b5da713fc0afe5` is an ancestor of C `b9a48c11`, so the integrated tree I equals C's tree ``a3d91da1da4fd1c9ed2d3d6fe1a791859b1cd6e4``. The check ran on a throwaway two-parent commit (T, C) with no ref, using the declaration from T (unchanged on the branch). Result: pass; 564 tests, 562 pass, 0 fail, 2 skipped. X (rehearsal tree) was `d50120ab`.
