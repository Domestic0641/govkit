## 1. Reproduce

- [ ] 1.1 In `tests/pi-extension.test.mjs`, add a fixture test that delivers Governance under source A, changes the source to B within the turn, performs a validated re-establish and makes later context requests. Run it against unchanged code and record in `evidence.md` that it shows repeated `osgk-context-binding-changed` failures (or the actual observed behavior). If it does not reproduce, stop and return to planning. Verify: test output recorded.

## 2. Report the reset between owner messages

- [ ] 2.1 Add optional nullable `sourceChangeReset` `{from, to}` to `.openspec-kit/config/agent-actions/schemas/action-history-context.schema.json` and to `working-confirmation-result.schema.json` per design D1–D2. Verify: existing schema tests pass.
- [ ] 2.2 In `.openspec-kit/lib/agent-action-runtime/working-session.mjs` `projectHistory`, set and clear `sourceChangeReset` per design D1; `empty(...)` returns `null`. Verify: tests in 2.4.
- [ ] 2.3 In `.openspec-kit/config/agent-actions/governance/command.mjs`, carry the field into the recorded result and render the reset line after `not established` per design D2, with eight-character display identities and no route change. Verify: tests in 2.4.
- [ ] 2.4 In `tests/agent-action-runtime.test.mjs`, add: A→B reset projects `{from: A, to: B}` and renders the reason with "grants no permission"; no source change shows no field or reason; a later determination under B clears it. Verify: focused tests pass.

## 3. Stop once within a turn

- [ ] 3.1 In `.openspec-kit/pi/package/extensions/index.ts`, split the source-identity comparisons at the prepared-delivery, current-delivery and retained-binding checks so a mismatch throws `osgk-context-source-changed`; add it to the `markProjectionFailure` allow-list; preserve that classification through the context catch into `failureDelivery`, with the distinct text in design D3 and no confirm-frame retry advice. Verify: test 3.3.
- [ ] 3.2 Add the turn-scoped hold and next-occurrence preparation per design D3: hold through same-turn manual re-establishment; return the same failure without another failure entry. At a correlated new owner occurrence, retire obsolete delivery and binding before fresh preparation, for ordinary and steering/follow-up input without `before_agent_start`; replace stale ordinary preparation if source changed again. Preserve session/worktree and ordered occurrence correlation, receipt/kernel and new-delivery source checks. Verify: test 3.3.
- [ ] 3.3 Convert the 1.1 test to assert exactly one `osgk-context-source-changed` failure entry per stopped turn, no generic binding failure, and complete first/later outgoing messages with the distinct reason, stop and no retry advice, including after validated re-establishment. Cover fresh instructions at both ordinary and steering/follow-up next occurrences, including source C arriving after the A→B stop and before recovery. Check preserved session/worktree and occurrence safeguards using existing fixture cases; preserve unrelated failure behavior. Verify: focused test passes.

## 4. Documentation and generated view

- [ ] 4.1 Update the canonical operator guide `.openspec-kit/docs/governance-confirmation.md` per D4 and the Documentation Plan: both recovery timings/input paths, reset contracts, no permission gain and extension reload limitation. Inspect the family README and runtime overview for contradictory summaries; retain their delegation when consistent. Verify: factual walkthrough against D1–D3 and fixture results recorded in `evidence.md`, plus links/structure check.
- [ ] 4.2 Regenerate `.openspec-kit/docs/action-families/governance.confirm-frame/command.review.md` with `.openspec-kit/bin/generate-agent-action-catalog.mjs`. Verify: its `--check` mode passes.

## 5. Verification

- [ ] 5.1 Run the full `tests/agent-action-runtime.test.mjs` and `tests/pi-extension.test.mjs` suites, `openspec validate report-governance-reset-on-kit-source-change --strict`, and `git diff --check`; record results in `evidence.md`. Verify: all pass.
