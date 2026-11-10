## 1. Helper

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs` `startProblems`, skip the missing-`--approval` problem when `!work && !nonChange && setting === 'ask-on-escalation'` (design D1). Keep `launch-confirmation-required` for `always-ask`. For the remaining `approval-missing` cases, use the fix text from design D3 verbatim. A named Initiate start (`--entry osgk-change-initiate --target`) is a lifecycle start here (design D2). Leave `selectPair` and escalation untouched.
- [ ] 1.2 Change `approvalText` to `approvalText(approval, setting, escalationApproval)`, which renders the design D2 text exactly when `ownerWords` is absent. Pass `setting` and `escalationApproval` through the `compose` closure to every composer: lifecycle launch, planner return and non-change. In `startLifecycle`, the setting is already loaded when approval is absent; recompose the packet after loading so the header carries it. Switch `composeWorkReturnPacket` to the shared helper without changing its text.
- [ ] 1.3 In `.openspec-kit/bin/session-handoff.mjs`, set `fields.approval = { note }` when `--note` is given without `--approval`, so the covering act reaches the header. Update the two lifecycle `USAGE` lines as in design D3. The CLI pre-check already passes `setting` into `startProblems`; confirm it needs no other change.

## 2. Standard

- [ ] 2.1 In `.openspec-kit/standards/harness-workspaces.md` "Confirm the launch", replace "Every launch passes the owner's words once as `--approval`…" with this rule:
  - under `ask-on-escalation`, a lifecycle start may omit `--approval`, and the header records automatic provenance (use `--note` to name the covering act);
  - non-change and work starts, and every start under `always-ask`, pass the owner's words;
  - `approval-missing` means "pass the existing request or recorded approval words". The agent asks the owner only for a session it starts on its own outside governed work or an established procedure (design D3).
- [ ] 2.2 In the step-4 lifecycle synopsis, show `[--approval "<owner words>"]` as optional. Keep the non-change and `--work` synopses with required `--approval`. Make no other edits (Documentation Plan).

## 3. Tests (`tests/session-handoff.test.mjs`)

- [ ] 3.1 Update the test "missing approval is approval-missing…" (~2110): with the fixture's `ask-on-escalation`, `start --entry osgk-change-initiate` without `--approval` now launches. Assert that the header starts with `Launch approval: no launch approval needed under ask-on-escalation`. With `--note "plan stable"`, assert that the header includes `(agent note: plan stable)`. Keep its `always-ask` assertions as they are.
- [ ] 3.2 Keep the `approval-missing` assertions for non-change starts (~1825) and work starts (~498/509). Add an assertion that the fix text names the existing request or recorded approval.
- [ ] 3.3 Add a dagster-etl-form test: under `ask-on-escalation`, `start --work --task-file <f> --model m --thinking low --workspace <cwd> --approval "<job approval>" --work-id job-1` launches. Base it on the existing `--workspace` work tests (~2233).
- [ ] 3.4 Add tests for:
  - a named Initiate start from another checkout without `--approval` under `ask-on-escalation`: it launches, and the header contains no `undefined`;
  - a planner return without `--approval`: the header reads `Return approval: no launch approval needed under ask-on-escalation`;
  - a `--tier first-line` lifecycle start without `--approval`: it launches with `--escalation-approval` and records the words, and without it is refused with `escalation-approval-required`;
  - the `--help` usage: the lifecycle lines show `[--approval`.
- [ ] 3.5 Confirm that the existing escalation tests (`escalation-approval-required`) and the `always-external` tests pass unchanged.

## 4. Verify

- [ ] 4.1 `node --test tests/session-handoff.test.mjs` passes, and so does the full `node --test tests/`.
- [ ] 4.2 `openspec validate honor-ask-on-escalation-launches --strict` passes.
- [ ] 4.3 Run `grep -n "Every launch passes" .openspec-kit/standards/harness-workspaces.md` and expect no match. Check that `USAGE` shows the optional form for lifecycle lines only. Read the standard's "Confirm the launch" section side by side with the spec delta and confirm that they agree. Record the results, and the design's known limitation, in the delivery handoff.
