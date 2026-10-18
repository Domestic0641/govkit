## 1. Reproduce

- [x] 1.1 Add the Automated Evidence 1 fixture (template edit after
  qualified delivery, then the next owner message) to
  `tests/pi-extension.test.mjs`. Reuse the native-fixture setup from "authorized
  source edits retain Governance context...". Run it against the unchanged
  code and record the delivered code in `evidence.md`. If no failure
  reproduces, stop and return to planning. Verify: output recorded.

## 2. Diverged rules

- [x] 2.1 Do design D0: match, diverge or absent in `qualifiedKernel`;
  `rulesDiverged` on the binding; the marker-only retained check; and the
  warning on every delivery and reminder for that binding, including manual
  recovery. Keep the absent path fail-closed with cause
  `system-prompt-missing`. Verify: all Automated Evidence 1 cases pass.

## 3. Classify and render

- [x] 3.1 Do design D1: give every binding throw site its cause from the
  Context table, splitting combined conditions and the 4096 bound. Carry
  `osgkCause` through both catches and `markProjectionFailure`, and render
  `prepareDelivery` failures under their own code. Change no other check's
  logic. Verify: the per-site cause assertions from Automated Evidence 2
  pass.
- [x] 3.2 Do design D2: add `FAILURE_RECOVERY` with exactly the design's rows
  and the `stop` fallback, and add `recovery` to `confirmationFailureDetails`.
  Fix wording may be edited for clarity; class and meaning may not, except by
  the D2 restoration rule. Verify: every code in the
  `markProjectionFailure` allowlist, and every code the design table names,
  has an explicit row (not the fallback).
- [x] 3.3 Do design D3 and D4: render the real failure, re-deliver the
  original preparation failure instead of a new follow-on, and do D4: capture the
  previous `lastFailure` before marking, clear it at the four listed sites,
  and confirm the re-establish result reaches `:554` (if not, return to
  planning); and add the
  optional bounded `cause` field on `osgk.cgf-failed`. Replace
  `osgk-context-projection-unavailable` assertions under the Automated
  Evidence 4 rule. Verify: Automated Evidence 3 passes.
- [x] 3.4 Do design D5 for the three Bash tool errors. Verify: existing prefix
  assertions pass.

## 3b. Runtime reload

- [x] 3.5 Do design D6. First prove nested-module reload with the Automated
  Evidence 5 fixture. If no bounded mechanism works, drop D6 per the design
  and record why in `evidence.md`. Verify: Automated Evidence 5 passes, or
  the drop is recorded.

## 4. Evidence tests

- [x] 4.1 Add the Automated Evidence 2 restoration fixtures and class cases.
  Apply the D2 rule to any failing `re-establish` row: update the table, the
  spec scenario and the docs, and record the outcome in `evidence.md`. Assert only code, cause, class and that a fix is present.
  Verify: the focused tests pass.

## 5. Documentation and verification

- [x] 5.1 Update `.openspec-kit/docs/governance-confirmation.md` per the
  Documentation Plan. If a generated view is affected, regenerate it with
  `.openspec-kit/bin/generate-agent-action-catalog.mjs`, then verify with
  `--check`. Verify: links and structure check pass, and the walkthrough
  against D0–D2 is recorded in `evidence.md`.
- [x] 5.2 Run the full `node --test tests/`, then
  `openspec validate classify-governance-failure-recovery --strict`, local
  links and `git diff --check`. Record Automated Evidence 1–5 in
  `evidence.md` and leave Human Acceptance 1 pending. Verify: all pass.
- [x] 5.3 After the round 6 spec deltas, re-run strict validation, the archive
  rehearsal and the full test files, and check the docs against the newly
  modified requirements and the cut-off case. Record the result and the RF3-3
  wording in `evidence.md`. Verify: all pass, except the disclosed
  pre-existing catalog failure.
