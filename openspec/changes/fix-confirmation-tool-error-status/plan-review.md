# Plan Review

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate.
- **Placement:** `change/fix-confirmation-tool-error-status` in workspace
  `wks_d9561aa2dfa4e699`. Base `e09c164b`, merged with `origin/main` at
  `a16deeb5` (`47227dd0`). Plan checkpoints: `ca132bf3`, then `d896c1f2`, which
  adds Live Check 1 under the newly merged live-behaviour-check rule.
- **Readiness:** strict validation passes; status reports planning complete;
  `skip_specs: true` with rationale in the proposal.
- **Archive rehearsal** (`--target-ref origin/main`): `passed`. An earlier
  attempt at `ca132bf3` returned `setup-failed` (missing change `specs/`). That
  defect was fixed and archived by `fix-rehearsal-without-spec-deltas` and merged
  here.
- **Coverage:** new (no prior review baseline).
- **Rigor:** Focused. The fix is narrow and reversible, but D2 interacts with
  state binding and history projection, which is a bounded risk to challenge.
- **Stage 1 mode:** isolated (automatic, new, Focused).

### Stage 1 result

Isolated reviewer: Paseo agent `7e4dd0b` (`pi-reviewer`,
`claude-bridge/claude-opus-5-5`, medium), contained, archived after
collection. The session-handoff helper call timed out at the 120-second tool
limit while waiting. The reviewer had already started, so it was not
restarted; its result was collected from `paseo logs` and the session was
archived. Target `c8a5dc70`. Four findings (RF1–RF4) and a Limitations
section were returned.

### Stage 2

All four findings were verified against the code and accepted. Each stays
within the confirmed outcome (a truthful native failure; state not
confirmed), so the corrections go through Change Update with no new owner
approval.

- **RF1, accepted.** Pi 0.84.4 throws and Pi 1.x returns `isError`. The
  harness pins 0.84.4. Correction: an exported `nativeFailureOf` helper with
  unit cases, plus a test-only `createBashTool` override, so every chained
  case runs on both branches (design § Evidence design; Automated Evidence
  1).
- **RF2, accepted.** D1 is narrowed to calls with a confirmation attempt
  (`knownAttempts`). Ordinary returned failures are unchanged and get a test
  (case 4).
- **RF3, accepted.** Verified: `projectHistory` ignores `isError`, so an
  appended record would otherwise be reused. Decision: on native failure,
  adopt no state and retire `retainedBinding`/`currentDelivery`. Combined with
  the existing `markProjectionFailure`, the next confirmation selects
  `establish-frame` with no state, matching the accepted interrupted-attempt
  test precedent. `skip_specs` was re-checked and still holds (design D2).
  Prior-frame case added (case 3).
- **RF4, accepted.** The `invocation === null` branch now follows D2/D3
  (design D4).

Live Check 1 and the Documentation Plan are unchanged.
