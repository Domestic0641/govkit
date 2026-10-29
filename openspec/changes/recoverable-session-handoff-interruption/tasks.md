# Tasks

Settled realization is in `design.md` D1–D4. If a task can't be done as
written there, stop and return to planning instead of choosing a different
design.

## 1. Fixed review marker

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/review.mjs`, add an exported
  `reviewMarker({ reviewKind, change, round, checkpoint, coverage, ownerDecision, ownerRequest })`
  exactly as specified in design D1. Pass it as `marker` to `launchSession` in `startReview`. Leave
  lifecycle and `--work` starts unchanged.
- [ ] 1.2 In `.openspec-kit/lib/session-handoff/launch.mjs`:
  - extract the marker + cwd candidate filter used after a failed start into
    an exported `findMarkerCandidates(run, marker, cwd)`, with unchanged
    behaviour, and use it in `launchSession`;
  - add `{ allowArchived = false }` as an optional third argument to
    `identityMatches`.
- [ ] 1.3 Tests E1 and E5 in `tests/session-handoff.test.mjs` (design §
  Evidence).

## 2. `reconcile` operation

- [ ] 2.1 Add `reconcileReview(options)` to `review.mjs` per design D2. It
  makes the same identity checks and `selectPair` call as `startReview`. Its
  only Paseo calls are `project ls`, `workspace ls`, `ls --all --json` and
  `inspect`. It returns `launched` (with `sessionId`, `state`), `not-launched`,
  `duplicate` or `ambiguous` (including `unmatched-reviewer-present`), each with `marker`, `operation: 'reconcile'`,
  the checkpoint used and the D2 recovery text.
- [ ] 2.2 In `.openspec-kit/lib/session-handoff/index.mjs`:
  - add `reconcile` to `OPERATIONS`;
  - route `paseo-review` reconcile to `reconcileReview`;
  - refuse any other implementation with `reconcile-review-only`, before the
    manual fallback (design D2, refusal placement);
  - keep the refusal of separate `wait`/`collect`/`end`/`detach` calls.
- [ ] 2.3 In `.openspec-kit/bin/session-handoff.mjs`:
  - parse `reconcile` and apply `coverageRefusal` as for `start`;
  - refuse `reconcile` without `--kind` with `reconcile-review-only`,
    before the `packet-file-required` check;
  - add the reconcile usage form and the blocking / 660 s note to `USAGE`
    (design D4).
- [ ] 2.4 Tests E2, E3 and E4.

## 3. Native timeout code

- [ ] 3.1 In `.openspec-kit/pi/package/extensions/index.ts`, make these
  changes per design D3:
  - add cause `native-timeout`;
  - map `timeout` to it at both native-interruption sites (~652, ~668);
  - give `confirmationFailureDetails` the `osgk-native-timeout` code for
    that cause before an attempt;
  - add the `FAILURE_RECOVERY` row with class `reconcile`;
  - classify `params.command` at the ~668 site only, never echoing it,
    and use the fixed form name and the reconcile pointer for
    `session-handoff.mjs start … --kind` (design D3).
- [ ] 3.2 Keep the `abort` path and its existing text unchanged apart from the
  appended command line.
- [ ] 3.3 Tests E6–E9 (E9 with a new timeout fixture) in `tests/pi-extension.test.mjs`. Add `reconcile` to
  the recovery-class allowlist.
- [ ] 3.4 Add the `reconcile` row to the class table in
  `.openspec-kit/docs/governance-confirmation.md` (design D3 wording).

## 4. Documentation

- [ ] 4.1 `.openspec-kit/standards/review-and-response.md`: add one paragraph
  after the `start --kind` command block. It covers:
  - `start` blocks until the result is collected (up to 600 s);
  - a Bash time limit of at least 660 s;
  - after a timeout, run `reconcile` with the same options first;
  - the four results and their recovery (D2 table).
- [ ] 4.2 `.openspec-kit/standards/harness-workspaces.md`: next to the
  `start --entry` and `start --work` commands, add one sentence each on
  blocking and the 660 s limit. On a timeout, follow the extension's fix
  text.
- [ ] 4.3 Add one sentence giving the 660 s limit, with a link to the
  4.1 paragraph, to each of these handoff/dispatch steps:
  - `.agents/skills/osgk-plan-review/SKILL.md`;
  - `.agents/skills/osgk-change-review/SKILL.md`;
  - `.agents/skills/osgk-change-execute/SKILL.md`.
- [ ] 4.4 Run the E10 grep check.

## 5. Verification

- [ ] 5.1 Run `node --test tests/session-handoff.test.mjs tests/pi-extension.test.mjs`,
  then the full repository test suite. Record the results in `evidence.md`.
- [ ] 5.2 Run the L1 SETUP-OK preflight, then live check L1 per design § Live check L1, and record a per-run
  record in `evidence.md`. If L1 cannot run, ask the owner for a waiver and
  record it as **waived**.
- [ ] 5.3 Run `openspec validate recoverable-session-handoff-interruption --strict`.
