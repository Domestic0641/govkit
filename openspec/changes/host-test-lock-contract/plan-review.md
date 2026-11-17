# Plan Review: host-test-lock-contract

## Round 1 (2026-11-17)

### Preflight

- **Entry:** automatic, from Change Initiate commit `f0929be60` (owner
  confirmation and launch approval recorded in proposal.md "Origin").
- **Placement:** `change/host-test-lock-contract`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/host-test-lock-contract`, base
  `736067143`, tip `f0929be60`, clean.
- **Complete-plan readiness:** `isPlanningComplete: true`; proposal, design,
  two deltas (`repository-test-limits` MODIFIED, `test-suite-contract`
  ADDED), tasks; `openspec validate --strict` passes. No `skip_specs`.
- **Practice archive:** `passed` (no paths, no whitespace findings).
- **Count:** round 1 of the current count. **Coverage:** new.
  **Rigor:** Focused (Kit standard text plus a runner option).
- **Stage 1:** isolated, `pi-reviewer` `claude-bridge/claude-fable-5-2` low
  (change overlay, layer `change`); requested and observed match; session
  `76d54e54-d120-415d-ad5e-d859866d327d`; post-check completed; validation
  clean.

### Stage 2 dispositions

- **RF1 — proof does not exercise the claim (accepted, bounded).** Correct
  D3 with a positive control: the same held temporary lock makes
  `runTests({hostLock: {lockPath}})` print the waiting line and block, while
  `hostLock: false` finishes at once with no waiting line. This gives the
  object form its use. Within protected meaning (test method for the same
  obligation). Route: Change Update.
- **RF2 — "test group" undefined (owner decision).** Defining a group in
  the standard adds to a rule, so it is protected meaning. Recommendation:
  define a test group in the subsection as one runner invocation bounded by
  its own declared timeout, and add one sentence to `docs/testing.md` that
  each OSGK heavy run (240 s lane timeout) is one such group, matching
  confirmed meaning item 2. Pending owner answer.
- **RF3 — shared details and scope wording (accepted, bounded).** Editorial:
  state the shared facts positively (path, JSON note with `checkout`,
  `branch`, `startedAt`, a holder process test children do not inherit, the
  marker meaning) and name `scripts/host-test-lock.mjs` in the Kit source
  repository as a design reference, not payload (as Item 4a does); move the
  no-`flock` rule inside the scope sentence. No rule added or weakened.
  Route: Change Update.
- **RF4 — pre-integration skip mode stays locked (accepted as risk).** The
  confirmed meaning keeps the lock on the pre-integration check. Record the
  two-file skip mode as a known, accepted case in design Risks; no code.
  Route: Change Update.
- **RF5 — test side effects, entry-point seam, risk (accepted, bounded).**
  D3 passes `resolveBase` to avoid git, and notes the stdout and log-folder
  effects as acceptable. Replace the source-text assertion: `osgk-test`
  gets its tier options from a new exported function in
  `scripts/test-rules.mjs` (`tierOptions(integration)` returning `files`,
  `laneBudget`, `hostLock`), and the test asserts its values. Add to Risks
  that an unlocked fast tier under a heavy run counts contention against its
  own 30 s timeout. Route: Change Update.

### Expected correction coverage

`bounded` (all corrections keep the result and framing).

### Result

Not stable. Waiting for the owner's answer on RF2; then one Change Update in
this session applies RF1, RF3, RF4, RF5 and the RF2 decision, and returns to
Plan Review round 2.
