# Change Review findings: host-test-lock-contract

## Round 1 (2026-11-17)

- **Entry:** automatic return from Change Execute (delivery `690969522`,
  baseline `f18144b48`). Count: round 1. Coverage: new. Rigor: Focused.
- **Stage 1:** isolated, `pi-reviewer` `claude-bridge/claude-fable-5-2` low
  (requested and observed match); review collected, read-only.
- **Confirmed:** all planned actions delivered; standard text matches the
  draft; pre-integration check keeps the lock; scope and waiver as planned.

### Stage 2 dispositions

- **RF1 — "bounded by its 240 s lane timeout" is inaccurate (accepted,
  implementation correction).** The lane timeout fails a run after it ends;
  it does not stop it. Correction in `docs/testing.md` "One test run at a
  time per host": keep "each OSGK heavy run is one test group (one
  `runTests` call)", and state the real limits: the 240 s lane timeout fails
  the run but does not stop it; each `node --test` process is stopped by its
  per-file timeout; the pre-integration check is also stopped by its 900 s
  check timeout. No code change; the group definition is unchanged. Route:
  new Change Execute.
- **RF2 — fixed 1 s sleep in the positive control (accepted, implementation
  correction).** In `tests/host-test-lock.test.mjs`, wait for the waiting
  line by polling the captured stderr (for example every 50 ms, upper limit
  10 s) instead of a fixed sleep, and make sure the pending heavy call is
  released and awaited in `finally` even when an assertion fails. Same proof
  obligation (Automated Evidence 1). Route: new Change Execute.
- **RF3 — D3 wording (accepted, plan wording, bounded).** design.md D3 step
  2 now says `resolveBase` returns the current `TEST_LIMITS`, matching the
  delivered test and the reason in `evidence.md`. Done by the planner in this
  round's record commit; meaning unchanged.

### Route

New Change Execute for RF1 and RF2; its delivery returns here for round 2
(bounded, context-integrated). Rerun the new test file and the declared
pre-integration check and update `evidence.md`.

## Round 2 (2026-11-17)

- **Entry:** automatic return from Change Execute (delivery `3fe03c402`,
  baseline `fad48b504`). Coverage: bounded; context-integrated Stage 1.
- **RF1:** resolved. `docs/testing.md` keeps "one `runTests` call" as one
  group and states the real limits (lane timeout fails but does not stop;
  per-file timeouts and the 900 s check timeout stop).
- **RF2:** resolved. The positive control polls stderr every 50 ms up to
  10 s; the heavy call is released and awaited in `finally` before the
  marker is restored. Planner rerun: `node --test
  tests/host-test-lock.test.mjs` passes; `openspec validate --strict` valid.
  Executor's pre-integration check passed (131.7 s; over the 120 s budget,
  reported, not failed).
- **RF3:** resolved in round 1 record.
- **Acceptance preview:** Automated Evidence 1–4 pass as recorded in
  `evidence.md`; live check waived by the owner; Human Acceptance 1 pending
  the owner's read of the subsection.
- **Result:** delivery verified; awaiting Human Acceptance 1.

### Human Acceptance (2026-11-17)

- **Human Acceptance 1:** accepted. Owner: "Accept and complete", after
  reading the presented subsection and the disclosed limit that OSGK's 240 s
  lane timeout fails but does not stop a run.
- **Result:** accepted; route to Change Complete.
