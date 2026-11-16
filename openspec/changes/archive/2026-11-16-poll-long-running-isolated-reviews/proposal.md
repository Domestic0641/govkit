# Proposal

## Why

A local isolated review that is still working at ten minutes is stopped and
archived, and everything it has written is lost. In dagster-etl, reviewer
`c2f54d69` was stopped at 600 s while writing its Limitations section after 14
findings. The ten-minute ceiling was provisional, and this is the evidence the
archived `qualify-pi-harness-compatibility` change (design §11) asked for
before it is revisited.

## Origin

- **Owner request (dagster-etl session, 2026-11-16):** "Identify why there is a
  time limit for reviews and how it is managed. Currently the reviews are just
  getting shut down and removed. They instead should be polled after ten
  minutes and if they are still working and on track left alone. Osgk fix
  needed." Then "Approve start this change".
- **Planning confirmation:** the owner approved the protected planning meaning
  below with "Approve all - standalone" (Pi session
  `01a1e275-64c2-7335-9987-c83067cdcfc2`). That reply approved:
  - the outcome, boundaries and evidence below;
  - a **standalone owner objective** after disclosure that no roadmap item
    covers it: owner-configured-models Item 8 (isolated-review tuning) changes
    only the review isolation gate, and the action-framework runtime's future
    `review.worker` (C-items, Proposed) will later replace this helper. The
    accepted risk is that this behaviour must be carried into `review.worker`
    at cutover. No roadmap writes or sequencing changes;
  - **not** combining `improvements/bugs/persist-isolated-review-results`;
  - Change Execute once Plan Review finds the plan stable.
- **Cause found:** `.openspec-kit/lib/session-handoff/review.mjs` sets
  `CEILING_SECONDS = 600`, waits once with `paseo wait`, and on expiry
  `finish()` stops and archives the session and reports `review-timeout`. The
  `governed-review` spec requires this ("Overall deadline expires": "ends the
  session … without new polling"; "The local reviewer runs one bounded
  session"; "Session-handoff start instructions state its time limit"), as do
  `review-and-response.md` and `isolated-agent-profiles.md`.

### Improvement packet scan

All active packets under `improvements/` were compared with this outcome.

- `improvements/bugs/persist-isolated-review-results`: related (same helper),
  different problem (a collected result lost from stdout). By owner decision it
  is **not used** and stays unchanged and active. This change's private review
  state directory is a location that change could reuse.
- All other active packets: unrelated to review time limits; unchanged.

## What Changes

- `session-handoff.mjs start` for a local review no longer stops a reviewer
  that is still running when its first 600 s wait ends. It returns
  `status: pending` with the session id, elapsed time and the exact poll
  command. Cleanup and the repository post-check wait until the review ends.
- New `session-handoff.mjs review-poll --session <id>`. Each call waits up to
  600 s (fits the 660 s Bash limit), checking about once a minute:
  - **finished:** collects the result between the end markers exactly as
    `start` does today, then stops/archives and runs the post-check;
  - **on track** (still running, log grew within the last 5 minutes): returns
    `pending` again;
  - **stalled** (after the first 600 s, no log growth for 5 minutes; or the
    session failed): stops/archives and reports `review-stalled`. An idle
    session with no result stays `review-result-unlocated`, as today;
  - **overall limit** (60 minutes since start): stops/archives and reports
    `review-timeout`.
- `pending` replies carry only status, elapsed time and log size, never log
  text or the fallback packet.
- `start` writes a private review state file outside the worktree;
  `review-poll` refuses a session with no state file. Polling again is not a
  retry: nothing is resumed, re-sent or started again. A killed poll call is
  continued by the next poll.
- Spec, standards, skill and CLI-usage text change to describe `pending`,
  polling, stall and the overall limit.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: the local reviewer's time limit becomes a 60-minute
  overall limit reached through `start` plus `review-poll`, with a stall rule;
  the start-instruction time-limit requirement covers `pending` and polling.

## Impact

- Code: `.openspec-kit/lib/session-handoff/review.mjs`, `index.mjs`,
  `.openspec-kit/bin/session-handoff.mjs`.
- Tests: `tests/session-handoff.test.mjs`.
- Docs: `openspec/specs/governed-review/spec.md` (via delta),
  `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/isolated-agent-profiles.md`,
  the `osgk-native-timeout` recovery text in
  `.openspec-kit/pi/package/extensions/index.ts`, the review-dispatch notes in
  `osgk-plan-review`, `osgk-change-review` and `osgk-change-execute` skills, and
  `docs/testing.md` (session-handoff group row).
- No new dependency, setting or service. Lifecycle (non-review) `start` calls
  are unchanged.
