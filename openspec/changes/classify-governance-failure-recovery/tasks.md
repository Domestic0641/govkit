## 1. Reproduce

- [ ] 1.1 Add the Automated Evidence 1 fixture to `tests/pi-extension.test.mjs`:
  qualified delivery, then edit the fixture `agents-block.md` working-mode
  guidance, then send the next owner message. Reuse the native-fixture setup
  from the existing test "authorized source edits retain Governance
  context...". Run it against the unchanged code and record the delivered code
  in `evidence.md` (expected: `osgk-context-projection-unavailable`). If the
  failure doesn't reproduce, stop and return to planning. Verify: output
  recorded.

## 2. Classify and render

- [ ] 2.1 Do design D1 in `.openspec-kit/pi/package/extensions/index.ts`. Give
  every `osgk-context-binding-changed` throw site its cause from the design's
  Context table, and split combined retained-binding conditions so each check
  throws its own cause. Change no check's logic. Verify: the existing
  `pi-extension` tests pass.
- [ ] 2.2 Do design D2: add `FAILURE_RECOVERY` with exactly the design's rows
  and the `stop` fallback, and add `recovery` to `confirmationFailureDetails`.
  Keep its existing fix texts. Final fix wording may be edited for clarity,
  but each fix must keep its class and meaning. Verify: unit assertions show
  every code in `markProjectionFailure`'s allowlist resolves to a class.
- [ ] 2.3 Do design D3 and D4: catch-path rendering, the `lastFailure`
  attribution, and the optional bounded `cause` field on `osgk.cgf-failed`.
  Remove emission of `osgk-context-projection-unavailable` and update every
  reference to it found by `rg` in `tests/` and `.openspec-kit/`. Verify: test
  1.1 now shows the code, cause, `new-session` class and fix, and reuse
  remains suppressed.
- [ ] 2.4 Do design D5 for the two Bash tool errors. Verify: the existing
  error-prefix assertions still pass.

## 3. Evidence tests

- [ ] 3.1 Add one case for each of Automated Evidence 2 and 3, plus the
  privacy assertion from Automated Evidence 4. Assert only the code, cause,
  class and the fact that a fix is present; don't assert the fix's prose.
  Verify: the focused tests pass.

## 4. Documentation and verification

- [ ] 4.1 Update `.openspec-kit/docs/governance-confirmation.md` per the
  Documentation Plan. Regenerate any generated view that changes, using
  `.openspec-kit/bin/generate-agent-action-catalog.mjs --check`. Verify: links
  and structure check pass, and the walkthrough against D2 is recorded in
  `evidence.md`.
- [ ] 4.2 Run the full `tests/pi-extension.test.mjs` and
  `tests/agent-action-runtime.test.mjs`, then the full suite with `node --test tests/`. Also run
  `openspec validate classify-governance-failure-recovery --strict`, local
  links and `git diff --check`. Record Automated Evidence 1–4 in `evidence.md`
  and leave Human Acceptance 1 pending. Verify: all pass.
