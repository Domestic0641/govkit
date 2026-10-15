## 1. Reproduce

- [x] 1.1 In `tests/pi-extension.test.mjs`, add a fixture test that delivers Governance under source A, changes the source to B within the turn, performs a validated re-establish and makes later context requests. Run it against unchanged code and record in `evidence.md` that it shows repeated `osgk-context-binding-changed` failures (or the actual observed behavior). If it does not reproduce, stop and return to planning. Verify: test output recorded.

## 2. Report the reset between owner messages

- [x] 2.1 Add optional nullable `sourceChangeReset` `{from, to}` to `.openspec-kit/config/agent-actions/schemas/action-history-context.schema.json` and to `working-confirmation-result.schema.json` per design D1–D2. Verify: existing schema tests pass.
- [x] 2.2 In `.openspec-kit/lib/agent-action-runtime/working-session.mjs` `projectHistory`, set and clear `sourceChangeReset` per design D1; `empty(...)` returns `null`. Verify: tests in 2.4.
- [x] 2.3 In `.openspec-kit/config/agent-actions/governance/command.mjs`, carry the field into the recorded result and render the reset line after `not established` per design D2, with eight-character display identities and no route change. Verify: tests in 2.4.
- [x] 2.4 In `tests/agent-action-runtime.test.mjs`, add: A→B reset projects `{from: A, to: B}` and renders the reason with "grants no permission"; no source change shows no field or reason; a later determination under B clears it. Verify: focused tests pass.

## 3. Historical first delivery — stop once (superseded by group 6)

- [x] 3.1 In `.openspec-kit/pi/package/extensions/index.ts`, split the source-identity comparisons at the prepared-delivery, current-delivery and retained-binding checks so a mismatch throws `osgk-context-source-changed`; add it to the `markProjectionFailure` allow-list; preserve that classification through the context catch into `failureDelivery`, with the distinct text in design D3 and no confirm-frame retry advice. Verify: test 3.3.
- [x] 3.2 Add the turn-scoped hold and next-occurrence preparation per design D3: hold through same-turn manual re-establishment; return the same failure without another failure entry. At a correlated new owner occurrence, retire obsolete delivery and binding before fresh preparation, for ordinary and steering/follow-up input without `before_agent_start`; replace stale ordinary preparation if source changed again. Preserve session/worktree and ordered occurrence correlation, receipt/kernel and new-delivery source checks. Verify: test 3.3.
- [x] 3.3 Convert the 1.1 test to assert exactly one `osgk-context-source-changed` failure entry per stopped turn, no generic binding failure, and complete first/later outgoing messages with the distinct reason, stop and no retry advice, including after validated re-establishment. Cover fresh instructions at both ordinary and steering/follow-up next occurrences, including source C arriving after the A→B stop and before recovery. Check preserved session/worktree and occurrence safeguards using existing fixture cases; preserve unrelated failure behavior. Verify: focused test passes.

## 4. Documentation and generated view

- [x] 4.1 Update the canonical operator guide `.openspec-kit/docs/governance-confirmation.md` per D4 and the Documentation Plan: both recovery timings/input paths, reset contracts, no permission gain and extension reload limitation. Inspect the family README and runtime overview for contradictory summaries; retain their delegation when consistent. Verify: factual walkthrough against D1–D3 and fixture results recorded in `evidence.md`, plus links/structure check.
- [x] 4.2 Regenerate `.openspec-kit/docs/action-families/governance.confirm-frame/command.review.md` with `.openspec-kit/bin/generate-agent-action-catalog.mjs`. Verify: its `--check` mode passes.

## 5. Verification

- [x] 5.1 Run the full `tests/agent-action-runtime.test.mjs` and `tests/pi-extension.test.mjs` suites, `openspec validate report-governance-reset-on-kit-source-change --strict`, and `git diff --check`; record results in `evidence.md`. Verify: all pass.

## 6. Authorized self-edits continue under delivered instructions

Completed groups 1–5 record the original delivery; they do not establish the
corrected outcome. The current realization is design D1–D4, approved Change
Review Feedback Item 1 and proposal Automated Evidence 1–3.

Tasks 6.1–6.2 must place the mandatory Candidate source edits guidance in
`.openspec-kit/config/agent-actions/governance/procedures/within-turn-reminder.md`
and render it through `governance-family.mjs` into the qualified retained
snapshot. Verify that editing the candidate notice cannot replace the original
source-owned guidance; `index.ts` must contain timing/qualification, not a
duplicate procedure. Task 6.4 covers every preserved automatic-projection
scenario and the revised post-retirement/candidate-edit scenarios in the delta.

- [ ] 6.1 In `.openspec-kit/pi/package/extensions/index.ts`, retain a bounded rendered reminder alongside the qualified binding per D3, with source checks around initial snapshot preparation. Use that snapshot during later same-frame requests instead of rereading candidate reminder/procedure bytes. Verify in the existing runtime fixture that candidate reminder edits cannot change the governing reminder, and qualified new state replaces it through existing rules.
- [ ] 6.2 Replace the continuing-binding `sourceChangeStop` path with D3's complete conditional notice and preserve the original source identity/frame. In the existing Pi fixture, perform a governed source edit through the registered native tool, retain its result, perform further work and make repeated context requests without re-establishment or another owner message. Verify no drift-only failure/uncertainty/mandatory stop or retry; inspect the full notice and original reminder/frame.
- [ ] 6.3 Cover a further candidate edit and temporarily unparsable candidate instruction source under D3. Continuing context must use the existing snapshot without importing/parsing candidate policy; disclose unavailable candidate identity safely and require agent qualification from existing evidence/scope. Verify native work/context can continue, without unsafe file reads, fabricated identity or automatic authorship claims.
- [ ] 6.4 Preserve ordinary/steering adoption, stale-preparation replacement, strict new-delivery and semantic-submission checks, session/worktree/occurrence ordering, receipts/kernel/state-result and unrelated failures per D3. Update affected source-drift expectations and add the unexpected/unattributed-edit guidance control in the existing two suites. Verify focused safeguard cases pass; retain D1–D2 and historical-null reset regressions.
- [ ] 6.5 Replace the canonical operator guide's obsolete blanket stop with D3–D4 guidance and perform the revised operator walkthrough. Inspect family/runtime summaries, update `docs/testing.md` for changed proof meaning, and regenerate command/HTML views. Verify documented continuation, self-edit evidence limits, adoption and reload behavior against fixture results; local links/structure and generator `--check` pass. Record same-context rewrite reconciliation.
- [ ] 6.6 Run focused then full `tests/agent-action-runtime.test.mjs` and `tests/pi-extension.test.mjs`, exact-version strict OpenSpec validation and `git diff --check`. Record results separately for Automated Evidence 1–3, invalidated/reused proof and fixture limitations. Verify the native edit→continued work sequence meets the corrected outcome before returning automatically to originating Change Review; leave Human Acceptance 1 pending.
