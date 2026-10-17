## 1. Reproduce

- [ ] 1.1 Add the Automated Evidence 1 fixture (template edit after
  qualified delivery, then the next owner message) to
  `tests/pi-extension.test.mjs`. Reuse the native-fixture setup from "authorized
  source edits retain Governance context...". Run it against the unchanged
  code and record the delivered code in `evidence.md`. If no failure
  reproduces, stop and return to planning. Verify: output recorded.

## 2. Older loaded rules

- [ ] 2.1 Do design D0 in `qualifiedKernel` and the delivery notice. Keep the
  missing/ambiguous path fail-closed with cause `system-prompt-missing`.
  Verify: all three Automated Evidence 1 cases pass.

## 3. Classify and render

- [ ] 3.1 Do design D1: give every binding throw site its cause from the
  Context table, splitting combined conditions and the 4096 bound. Carry
  `osgkCause` through both catches and `markProjectionFailure`, and render
  `prepareDelivery` failures under their own code. Change no other check's
  logic. Verify: the per-site cause assertions from Automated Evidence 2
  pass.
- [ ] 3.2 Do design D2: add `FAILURE_RECOVERY` with exactly the design's rows
  and the `stop` fallback, and add `recovery` to `confirmationFailureDetails`.
  Fix wording may be edited for clarity; class and meaning may not, except by
  the D2 restoration rule. Verify: every code in the
  `markProjectionFailure` allowlist resolves to a class.
- [ ] 3.3 Do design D3 and D4: render the real failure, re-deliver the
  original preparation failure instead of a new follow-on, keep `lastFailure`
  attribution, clear it at every `historyUncertain = false` site, and add the
  optional bounded `cause` field on `osgk.cgf-failed`. Replace
  `osgk-context-projection-unavailable` assertions under the Automated
  Evidence 4 rule. Verify: Automated Evidence 3 passes.
- [ ] 3.4 Do design D5 for the two Bash tool errors. Verify: existing prefix
  assertions pass.

## 4. Evidence tests

- [ ] 4.1 Add the Automated Evidence 2 restoration fixtures and class cases.
  Apply the D2 rule to any failing `re-establish` row and record the outcome
  in `evidence.md`. Assert only code, cause, class and that a fix is present.
  Verify: the focused tests pass.

## 5. Documentation and verification

- [ ] 5.1 Update `.openspec-kit/docs/governance-confirmation.md` per the
  Documentation Plan. If a generated view is affected, regenerate it with
  `.openspec-kit/bin/generate-agent-action-catalog.mjs`, then verify with
  `--check`. Verify: links and structure check pass, and the walkthrough
  against D0–D2 is recorded in `evidence.md`.
- [ ] 5.2 Run the full `node --test tests/`, then
  `openspec validate classify-governance-failure-recovery --strict`, local
  links and `git diff --check`. Record Automated Evidence 1–4 in
  `evidence.md` and leave Human Acceptance 1 pending. Verify: all pass.
