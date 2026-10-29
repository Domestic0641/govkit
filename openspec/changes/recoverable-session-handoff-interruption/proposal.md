# Recoverable session-handoff interruption

## Why

On 2026-10-28, in dagster-etl on branch `change/guided-release-journey`, an
agent ran `session-handoff.mjs start --kind plan --coverage new --round 1`
with a 120-second Bash time limit. A review `start` blocks until the
reviewer's result is collected, which can take up to the helper's 600-second
ceiling. The Bash tool killed the helper. The Pi extension then reported
`osgk-native-interruption`. That code says the command was "possibly
interrupted by the owner" and tells the agent to ask the owner. The diagnostic
had already recorded that the kill was a `timeout`. The agent had no way to
find out whether a reviewer had started.

Three gaps caused this:

1. **One code for two causes.** `.openspec-kit/pi/package/extensions/index.ts`
   maps every interrupted Bash command (`abort` or `timeout`) with no
   confirmation attempt to `osgk-native-interruption` and its owner-action
   advice.
2. **No recovery after a kill from outside.** `launchSession` in
   `.openspec-kit/lib/session-handoff/launch.mjs` can find a session by its
   title marker and adopt it, but only inside the same process. The marker is
   random (`buildTitle`) and nothing saves it, so a later process can't
   rebuild it.
3. **Undocumented blocking.** Neither the helper usage text nor the skills say
   that `start` blocks, or what time limit it needs.

## What Changes

- **Fixed review marker.** For `--kind plan|change` starts, the title marker
  is the first 8 hex digits of a sha256 over the review kind, change, round,
  checkpoint (which the helper derives from the worktree), coverage, owner
  decision and owner request. Lifecycle and
  `--work` starts keep the random marker.
- **New read-only `reconcile` operation.** `session-handoff.mjs reconcile
  --kind plan|change --coverage … --round <n> [--model … --thinking …]` takes
  the same identity options as a review `start`. It rebuilds the marker and
  resolves the reviewer pair the same way `start` does. It then makes only
  Paseo listing and `inspect` calls, and reports one of four results:
  - `launched`, with the session ID and the state `running`, `idle` or
    `archived`;
  - `not-launched`;
  - `duplicate`;
  - `ambiguous`.

  Each result carries recovery text.
- **New `osgk-native-timeout` code.** A Bash `timeout` with no confirmation
  attempt now gets this code and a new recovery class, `reconcile`. It doesn't
  suggest that the owner interrupted the command. It never echoes the command or its arguments, under the accepted
  failure-metadata privacy requirement. For the recognised form
  `session-handoff.mjs start --kind`, the fix names that form as fixed text
  and points to `reconcile`. For any other command it says to check the
  command's effects before running it again. An `abort` keeps
  `osgk-native-interruption` and its current advice. For the recognised
  form it also names the form.
- **Documented time limit.** The helper usage text, the dispatch section of
  `review-and-response.md`, `harness-workspaces.md` and the handoff steps of
  Plan Review, Change Review and Change Execute will say three things:
  - `start` blocks;
  - Bash calls that run it need a time limit of at least 660 seconds;
  - after a timed-out review start, the agent runs `reconcile`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: the Paseo helper exposes `reconcile`, and review starts use
  a fixed marker that a later process can rebuild.
- `agent-action-runtime`: a native timeout is classified separately from an
  abort, and the recovery class set gains `reconcile`.
- `governed-review`: an isolated Stage 1 dispatch states its blocking time
  limit and its timeout recovery.

## Impact

- Code:
  - `.openspec-kit/lib/session-handoff/launch.mjs` (marker and archived
    tolerance in the identity check);
  - `review.mjs` (fixed marker, `reconcileReview`);
  - `index.mjs` (operation routing);
  - `.openspec-kit/bin/session-handoff.mjs` (usage and routing);
  - `.openspec-kit/pi/package/extensions/index.ts` (code split and fix
    text).
- Tests: `tests/session-handoff.test.mjs`, `tests/pi-extension.test.mjs`.
- Documentation:
  - `.openspec-kit/standards/review-and-response.md`;
  - `.openspec-kit/standards/harness-workspaces.md`;
  - `.openspec-kit/docs/governance-confirmation.md` (recovery class table);
  - `.agents/skills/osgk-plan-review/SKILL.md`;
  - `.agents/skills/osgk-change-review/SKILL.md`;
  - `.agents/skills/osgk-change-execute/SKILL.md`.
- No new dependency, store, registry or background process.

## Origin and roadmap trace

- **Origin:** the defect report from a dagster-etl session. There the owner
  said "Go right to change initiate in osgk" and approved the launch ("Yes").
  The planning meaning was confirmed in Pi session
  `01a184e6-c7ed-7120-b1d5-7d7ad4986bee` with "Agree w all .proceed".
- **Roadmap relationship: standalone.** No active roadmap item covers this.
  The closest is *Owner-configured models toward automated lifecycle
  handoffs*. Its item 8 is about tuning isolated review, not recovering from an
  interrupted start. That roadmap already records accepted standalone defect
  fixes such as `enforce-review-isolation-and-round-limit`. The owner approved
  the standalone route with the disclosure above. This change makes no roadmap
  writes.
- **Improvement packet scan:** active packets under `improvements/features/`
  were scanned. None concerns session-handoff recovery or native-interruption
  classification. `cross-platform-line-endings`, `domain-packs` and
  `add-bounded-cheap-classifier` mention timeouts only in passing and are
  unrelated. No packet is used, so there are no dispositions.

## Smallest sufficient change

- **Outcome baseline:** the agent is told that a timeout is not an owner
  interruption, and it has one read-only way to learn what happened. That
  baseline needs exactly three parts: the split code, a reconcile command and
  the documented limit.
- **Plan baseline:** the same three parts, plus the fixed marker. The marker
  is the one added piece of complexity. Without it, a separate process can't
  identify the session it's looking for.
- **Removed or routed:** these were left out with owner agreement:
  - a quick-return mode for `start` (it needs a separate collect-and-clean-up
    step, which would be a follow-up change);
  - reconcile for `--entry` and `--work` starts;
  - any cleanup by `reconcile`.

## Non-goals

- No quick-return or asynchronous `start`.
- No reconcile for lifecycle (`--entry`) or `--work` starts. Their timeout fix
  text uses the generic "check the effects before rerunning" advice.
- `reconcile` never stops, archives, sends to or collects from a session.
- No change to the 600-second review ceiling.
- No correction of the existing gap between the title format in the spec and
  in the code (`<Kind> #<n> [<marker>]`), beyond what the marker requires.

## Evidence and Acceptance Plan

See `design.md` § Evidence and Acceptance Plan.
