# Design: Recoverable session-handoff interruption

## Context

In `.openspec-kit/pi/package/extensions/index.ts`, the native Bash wrapper
records `nativeInterruption: "abort" | "timeout" | …` (~line 504). At ~668
(and ~652 on the confirmation path), both `abort` and `timeout` become
`cause: "native-interruption"`. `confirmationFailureDetails` maps that cause,
before any attempt, to `osgk-native-interruption` (`owner-action`, "possibly
by the owner").

## Decisions

### D1. Timeout code

- Add cause `native-timeout` to the finite `causes` list. At ~652 and ~668,
  map `timeout` to `native-timeout` and `abort` to `native-interruption`.
- In `confirmationFailureDetails`, `native-timeout` with no attempt and no
  completion gives code `osgk-native-timeout`. After an attempt, the existing
  `osgk-confirmation-attempt-unresolved` applies unchanged.
- Add the row
  `FAILURE_RECOVERY["osgk-native-timeout"] = { recovery: "owner-action", fix }`
  with this fix text: "No confirmation attempt was discovered; the command
  reached its Bash time limit and was not interrupted by the owner. Do not
  rerun it: anything it started, such as a review or handoff session, may
  still be running. Report it to the owner, and use a longer time limit
  (at least 660 s for `session-handoff.mjs start`) if they ask you to
  continue. This does not certify any unrelated command effects."
- The abort row is unchanged. The command is never echoed.

### D2. Documentation

Add one sentence at each place an agent is told to run `start`:

- the `.openspec-kit/bin/session-handoff.mjs` `USAGE` string;
- `review-and-response.md`, after the `start --kind` block;
- `harness-workspaces.md`, next to the `start --entry` and `start --work`
  blocks;
- the dispatch/handoff step of each of the three skills.

Text: "`start` blocks until it finishes (a review waits up to 600 s); run it
with a Bash time limit of at least 660 s." The skills link to the
review-and-response sentence rather than restating it, when they already link
there.

## Effect envelope

Edits only to the files named in the proposal. No Windows host actions and no
live sessions.

## Evidence and Acceptance Plan

- **E1:** in `tests/pi-extension.test.mjs`:
  - `confirmationFailureDetails({cause:'native-timeout', attemptPresent:false, completionPresent:false})`
    gives `osgk-native-timeout` and `owner-action`, with a fix that doesn't
    contain "possibly by the owner";
  - `native-interruption` still gives `osgk-native-interruption`;
  - the recovery-row test lists `osgk-native-timeout`.
- **E2:** a grep check that the usage text, the two standards and the three
  skills contain "660".
- **E3:** the full test suite and
  `openspec validate recoverable-session-handoff-interruption --strict` pass.

**Agent-behaviour claims:**
- **Change claim:** agents use a time limit of at least 660 s, and after a
  timeout they don't rerun the command.
- **Proof:** mechanical. The sentence is present (E2) and the runtime
  message text is tested (E1).

  This is a one-sentence instruction and a fixed message, so a live check
  would add little. The owner chose to drop it when approving the reduced
  scope.
- **Preserve claim:** abort advice is unchanged (E1).

## Risks / Trade-offs

After a timeout, the agent asks the owner instead of checking for itself. The
owner accepted this.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `session-handoff.mjs` USAGE | time-limit sentence | 2.1 |
| `review-and-response.md` dispatch section | time-limit sentence | 2.2 |
| `harness-workspaces.md` launch commands | time-limit sentence | 2.2 |
| the three skills' dispatch/handoff steps | time-limit sentence or link | 2.3 |
