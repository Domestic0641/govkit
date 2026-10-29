# Recoverable session-handoff interruption

## Why

On 2026-10-28, in dagster-etl on branch `change/guided-release-journey`, an
agent ran `session-handoff.mjs start --kind plan --coverage new --round 1`
with a 120-second Bash time limit. A review `start` blocks until the
reviewer's result is collected, which can take up to the helper's 600-second
ceiling. The Bash tool killed the helper. The Pi extension then reported
`osgk-native-interruption`, which says the command was "possibly interrupted
by the owner", although its own diagnostic had recorded a `timeout`.

There were two causes:
- nothing tells agents that `start` blocks or what time limit it needs;
- the extension gives a timeout and an owner abort the same misleading
  message.

## What Changes

- **Documented time limit.** The places that tell agents to run
  `session-handoff.mjs start` will each get one sentence: `start` blocks (a
  review waits up to 600 s); run it with a Bash time limit of at least
  660 s. Those places are:
  - the helper usage text;
  - the dispatch section of `review-and-response.md`;
  - the launch commands in `harness-workspaces.md`;
  - the Plan Review, Change Review and Change Execute skills.
- **Separate timeout message.** A Bash `timeout` with no confirmation attempt
  gets a new code, `osgk-native-timeout`, in the existing `owner-action`
  class. Its fix says three things:
  - the command hit its time limit and nobody interrupted it;
  - don't rerun it, because a session it started may still be running;
  - tell the owner, and use a longer time limit next time.

  An abort keeps `osgk-native-interruption` and its current text. Neither
  message repeats the command.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: a native timeout is reported separately from an
  abort.
- `governed-review`: review dispatch instructions state the time limit.

## Impact

- Code: `.openspec-kit/pi/package/extensions/index.ts` and the
  `.openspec-kit/bin/session-handoff.mjs` usage text.
- Tests: `tests/pi-extension.test.mjs`.
- Documentation:
  - `.openspec-kit/standards/review-and-response.md`;
  - `.openspec-kit/standards/harness-workspaces.md`;
  - `.agents/skills/osgk-plan-review/SKILL.md`;
  - `.agents/skills/osgk-change-review/SKILL.md`;
  - `.agents/skills/osgk-change-execute/SKILL.md`.

## Origin and roadmap trace

- **Origin:** the defect report from a dagster-etl session. There the owner
  said "Go right to change initiate in osgk" and approved the launch ("Yes").
- **First confirmation:** the planning meaning was first confirmed in Pi
  session `01a184e6-c7ed-7120-b1d5-7d7ad4986bee` ("Agree w all .proceed").
- **Reduction:** after Plan Review, the owner judged the plan too complex for
  the problem. On 2026-10-29 they approved this reduced scope ("Agree"). See
  `plan-review.md`.
- **Roadmap relationship: standalone**, approved by the owner. No roadmap
  writes.
- **Improvement packet scan:** no active packet concerns this; none is used.

## Smallest sufficient change

- **Removed with owner agreement:**
  - a read-only `reconcile` command;
  - the fixed review marker it needed;
  - a new recovery class;
  - echoing the command;
  - a live agent-behaviour check;
  - a quick-return `start`.
- **Trade-off:** after a timeout the agent asks the owner rather than finding
  out for itself whether a reviewer started. The documented limit should make
  that rare.

## Non-goals

- No change to the helper's behaviour or to the 600 s ceiling.
- No change to the abort message.
- No fix for the fixture git identity in the shared repository config. It is
  reported to the owner separately.

## Evidence and Acceptance Plan

See `design.md`.
