# Tasks

## 1. Timeout message

- [ ] 1.1 In `.openspec-kit/pi/package/extensions/index.ts`, add cause
  `native-timeout`, the `osgk-native-timeout` code and its `owner-action`
  row with the D1 fix text. Map `timeout` and `abort` separately at ~652 and
  ~668.
- [ ] 1.2 Add test E1 to `tests/pi-extension.test.mjs`.

## 2. Documentation

- [ ] 2.1 Add the D2 sentence to the `USAGE` string in
  `.openspec-kit/bin/session-handoff.mjs`.
- [ ] 2.2 Add the D2 sentence to `.openspec-kit/standards/review-and-response.md`
  and `.openspec-kit/standards/harness-workspaces.md`.
- [ ] 2.3 Add the sentence (or a link to it) in the dispatch/handoff steps of
  the `osgk-plan-review`, `osgk-change-review` and `osgk-change-execute`
  skills.

## 3. Verification

- [ ] 3.1 Run E2 (grep), the full test suite and strict validation. Record the
  results in `evidence.md`.
