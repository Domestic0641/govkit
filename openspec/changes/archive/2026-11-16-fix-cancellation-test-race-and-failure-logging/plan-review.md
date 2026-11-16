# Plan Review: fix-cancellation-test-race-and-failure-logging

## Round 1 (first plan, automatic entry, coverage new, Verification, context-integrated Stage 1)

- Reviewed commit: `5a7620d91` (base `04dc4bb60`, `main`); worktree clean.
- Complete-plan readiness: `isPlanningComplete` true; proposal, design,
  delta spec `specs/repository-test-limits/spec.md` and tasks present;
  strict validation passes.
- Practice archive: `passed` against `main` (`04dc4bb60`); no whitespace
  findings.
- Rigor: Verification. The change is a one-test wait fix and a bounded
  runner-output addition in repository-owned scripts, with no kit payload,
  permission or data effect; Stage 1 stays in this session.
- Spec classification: behaviour of the shared runner changes, so a delta is
  required and present; no accepted requirement is modified or removed. The
  existing "Both entry points enforce the rules" requirement is unchanged and
  compatible.

### Stage 1 findings and Stage 2 dispositions

| Item | Verified | Disposition | Correction |
| --- | --- | --- | --- |
| F1 The new requirement says the log location is printed "on every run", but design Decision 3 creates the log only after the static and refusal checks pass, so a run that starts no tests has no log (low) | Yes: `runTests` returns early at `scripts/test-rules.mjs:169` and `:173` | Accept, bounded | Requirement and scenario now say "every run that starts tests"; added scenario "No tests started" |

Checked without findings: the polling fix keeps the claim and still fails a
child that is not killed (2 s deadline against a 30 s sleep); failing
top-level tests, including timeouts, reach the timing reporter as
`test:fail`; the failure lines sit before only two or three
pre-integration lines, inside the 40-line tail; the Evidence and Acceptance
Plan covers every scenario; the effect envelope (stress runs, temporary
uncommitted assertion edit, three full runs, files under the system
temporary directory) matches the confirmed outcome.

Minimum sufficiency: no work added beyond the confirmed outcome.

## Round 2 (Change Update return, coverage bounded, context-integrated Stage 1)

- Reviewed: the F1 correction in the spec delta. It matches its
  disposition, exposes no new defect and leaves protected meaning unchanged.
  Strict validation passes.
- Acceptance preview: Automated Evidence: stress before and after the fix,
  `tests/test-rules.test.mjs` cases, the tail demonstration and pruning
  check, three consecutive full pre-integration runs, static check and strict
  validation. Human Acceptance: the owner confirms the race fix and that a
  failed run now names its test and log.
- Result: **stable**. Hand off to Change Execute under the owner's
  "proceed now" approval.
