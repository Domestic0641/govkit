# Tasks

## 1. The Kit standard holds the rule

- [x] 1.1 In `.openspec-kit/standards/testing-and-evidence.md`, insert the
  subsection in design.md "Draft section text" after the last bullet of
  "Declare a test-suite contract", before
  `### Run the project's declared pre-integration check`.
  - Change nothing else in the file. Editorial edits only; return to
    planning before adding, dropping or weakening a rule.
  - Proof: Automated Evidence 3 and 4.

## 2. OSGK follows the rule

- [x] 2.1 In `scripts/test-rules.mjs`, add `hostLock = true` to `runTests`
  as in design D2: `false` skips `acquireHostTestLock`; an object is passed
  to it as options; `true` means `{}`. Update the comment above `runTests`.
- [x] 2.2 Add `tierOptions(integration)` to `scripts/test-rules.mjs` and use
  it in `osgk-test` as in design D2 (fast tier `hostLock: false`,
  `--integration` `hostLock: true`). Leave
  `scripts/pre-integration-check.mjs` unchanged. Update `docs/testing.md`
  "One test run at a time per host" as in design.md "Documentation Plan".
- [x] 2.3 Add the test in design D3 to `tests/host-test-lock.test.mjs`, under
  `flockSkip`. Keep the existing tests unchanged. Raise no limit in
  `scripts/test-inventory.mjs`; if the test needs one, return to planning.
  - Proof: Automated Evidence 1 and 2.

## 3. Delivery checks pass

- [x] 3.1 Record in `evidence.md`: `openspec validate host-test-lock-contract
  --strict`; `./osgk-test`; `node --test tests/host-test-lock.test.mjs`;
  `git diff --name-only $(git merge-base HEAD main)`; the read of the three
  `runTests` callers (Automated Evidence 1-4).
- [x] 3.2 Run the declared pre-integration check on the staged delivery and
  record the result in `evidence.md` (Automated Evidence 3).
- [x] 3.3 Record the live agent-behaviour check as "waived" by the owner
  (2026-11-16) in `evidence.md`. Do not run it.
