## 1. Helper

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs` `startProblems`, skip the missing-`--approval` problem when `!work && !nonChange && setting === 'ask-on-escalation'` (design D1). Keep `launch-confirmation-required` for `always-ask`. For the remaining `approval-missing` cases, use the fix text from design D3 verbatim. Leave `selectPair` and escalation untouched.
- [ ] 1.2 Change `approvalText` to `approvalText(approval, setting)`, which returns `automatic under <setting>` plus ` (<note>)` when `ownerWords` is absent (design D2). Pass the loaded setting into `composeLifecyclePacket` for both the launch and the planner-return forms. In `startLifecycle`, the setting is already loaded when approval is absent; recompose the packet after loading so the header carries it. Work and non-change composers are unchanged, because those starts always carry words.
- [ ] 1.3 In `.openspec-kit/bin/session-handoff.mjs`, set `fields.approval = { note }` when `--note` is given without `--approval`, so the covering act reaches the header. The CLI pre-check already passes `setting` into `startProblems`; confirm it needs no other change.

## 2. Standard

- [ ] 2.1 In `.openspec-kit/standards/harness-workspaces.md` "Confirm the launch", replace "Every launch passes the owner's words once as `--approval`…" with this rule:
  - under `ask-on-escalation`, a lifecycle start may omit `--approval`, and the header records automatic provenance (use `--note` to name the covering act);
  - non-change and work starts, and every start under `always-ask`, pass the owner's words;
  - `approval-missing` means "pass the existing request or recorded approval words" and is never a reason to ask the owner.
- [ ] 2.2 In the step-4 lifecycle synopsis, show `[--approval "<owner words>"]` as optional. Keep the non-change and `--work` synopses with required `--approval`. Make no other edits (Documentation Plan).

## 3. Tests (`tests/session-handoff.test.mjs`)

- [ ] 3.1 Update the test "missing approval is approval-missing…" (~2110): with the fixture's `ask-on-escalation`, `start --entry osgk-change-initiate` without `--approval` now launches. Assert that the header starts with `Launch approval: automatic under ask-on-escalation`. With `--note "plan stable"`, assert that the header includes `(plan stable)`. Keep its `always-ask` assertions as they are.
- [ ] 3.2 Keep the `approval-missing` assertions for non-change starts (~1825) and work starts (~498/509). Add an assertion that the fix text says not to ask the owner.
- [ ] 3.3 Add a dagster-etl-form test: under `ask-on-escalation`, `start --work --task-file <f> --model m --thinking low --workspace <cwd> --approval "<job approval>" --work-id job-1` launches. Base it on the existing `--workspace` work tests (~2233).
- [ ] 3.4 Confirm that the existing escalation tests (`escalation-approval-required`) and the `always-external` tests pass unchanged.

## 4. Verify

- [ ] 4.1 `node --test tests/session-handoff.test.mjs` passes, and so does the full `node --test tests/`.
- [ ] 4.2 `openspec validate honor-ask-on-escalation-launches --strict` passes.
- [ ] 4.3 Run `grep -n "Every launch passes" .openspec-kit/standards/harness-workspaces.md` and expect no match. Read the standard's "Confirm the launch" section side by side with the spec delta and confirm that they agree. Record the results in the delivery handoff.
