# Proposal

## Why

This host (23 GiB RAM, 4 CPUs, no swap) has repeatedly run out of memory and
needed a restart. In the boot before the 13:54 restart on 2026-10-23, the
kernel's out-of-memory killer ran 39 times. By the end it was killing
processes of under 1 MB, so the host was thrashing rather than recovering.
Pi/Paseo sessions hold most of the memory. Each Pi session costs roughly
1–1.5 GiB, and escalations kept starting fresh planner sessions. The Kit's
launch helper starts sessions without checking whether the host can afford
them, and sessions that have handed off stay open and keep their memory.
When this plan was written, 20 Paseo agents were open on the host, 17 of them
idle.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`,
  item **A. Memory-aware session admission**. This is the next item. Roadmap
  Review records it as stable after an isolated review (`d50c6b75`), and it
  was published to `origin/main` at `37bb6004`.
- **Planning base:** local `main` `482dea2e`. It merges `origin/main`
  `37bb6004` with the local commit `e09c164b` (default worker model role). The
  owner chose "1. keep the commit".
- **Confirmation source:** Pi session `01a1694d-f15b-76da-81db-1a59916e9351`
  (Paseo agent `bcd874d9`). The owner said "please publish roadmap and then
  initiate change for item a", then "1. keep the commit", then approved the
  six-point plan restated below with "i approve.". That approval also confirms
  Change Execute after Plan Review returns the plan stable.
- **Improvement packet scan:** active packets under `improvements/features/`
  were checked. `windows-paseo-workspaces-and-session-handoffs` concerns
  Windows launches; this change skips the check off Linux and leaves that
  packet unchanged. `optimize-harness-context-compaction` and
  `documentation-family-authoring-in-planning` are unrelated. No packet is
  used or dispositioned.

## What Changes

**Outcome:** the Kit's launch helper does not start a session that would push
the host past its memory budget. A session that has handed off is closed and
gives its memory back.

1. **Admission check** in `.openspec-kit/lib/session-handoff/`. It runs before
   both Paseo launch paths, lifecycle and work sessions (`startLifecycle`) and
   isolated reviewers (`startReview`), and before any session starts. It
   refuses when either of these is true:
   - `MemAvailable` minus the expected cost of one session is below the
     reserve;
   - memory pressure is high: the `some avg10` value in
     `/proc/pressure/memory` is above the limit.

   Admission depends on memory capacity only. There is no cap on the number
   of sessions (owner decision during Execute: "approve removing the cap").

   A refusal returns status `refused`, reason `host-memory-insufficient`, the
   measured values, the thresholds and the existing manual handoff. There is
   no queue. The owner or agent retries later. The check runs on Linux only.
   On any other platform it is skipped and the result says so.
2. **Configuration.** Kit defaults live in
   `.openspec-kit/config/session-admission.yaml`: session cost 1.5 GiB,
   reserve 3 GiB, pressure limit 20 %. Host environment variables
   (`OSGK_SESSION_*`) override them, because memory belongs to the host, not
   the repository.
3. **Closing handed-off sessions.** A source session can't safely archive
   itself while it is still running. Instead, the destination session runs a
   new `session-handoff.mjs close-source` step after its existing placement
   check. That step stops and archives the source agent named in its launch
   packet. The packet names a source only when the source is this change's
   **executor**: a session the helper launched for Change Execute. An
   executor's work ends when it hands off, which is item 2c's "no remaining
   work" rule. The change's planner stays open until the change completes, as
   the roadmap's persona principle requires. A planner, an Initiate source or
   a hand-started session is never closed. `close-source` re-checks the
   executor title and the workspace itself, so a mistyped or stale ID can't
   close the wrong session.
4. **Verify the open assumption first.** Check that `paseo stop` plus
   `paseo archive` actually ends the Pi process and frees its memory. If it
   doesn't, close sessions by whatever means does.
5. **Documentation.** Update the harness-workspaces standard ("Owner-approved
   session launch", plus a new configuration subsection) and the config file's
   own header.
6. **Evidence.** Unit tests with injected `/proc` readings and agent lists,
   plus a real-use proof on this host.

## Credible alternatives (from confirmation)

- **Admission check only, no closing.** Smaller, but idle sessions keep about
  1 GB each and soon exhaust the memory reserve. Rejected.
- **A session-count cap as a third trigger.** Considered and first planned.
  Removed during Execute: a fixed count refused every launch on this host
  even though memory was available, and memory is the actual constraint.
  Rejected by the owner.
- **Hard-coded thresholds.** No configuration work, but this host and the
  owner's laptops differ. Rejected.

## Non-goals

- Gating launches made by Paseo itself, or a check inside the Paseo daemon.
  That is a separate upstream matter.
- A scheduler, queue or retry service.
- Host operating-system settings (swap, out-of-memory killer, service memory
  limits). These are host administration.
- Returning planning work to an existing planner (roadmap item B), and
  Pi-native sessions (item 2).
- Archiving Paseo workspaces. Only agents are closed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Kit launches pass a host memory admission check; a
  receiving session closes a handed-off executor session; the helper,
  Paseo-implementation and launch-packet requirements are amended to allow
  the close-source step and its packet section.

## Impact

- Code: `.openspec-kit/lib/session-handoff/` (new `admission.mjs`, edits to
  `paseo.mjs`, `review.mjs` and `index.mjs`), `.openspec-kit/bin/session-handoff.mjs`.
- Config: new `.openspec-kit/config/session-admission.yaml`. It ships with the
  Kit because `distribution.txt` includes `.openspec-kit/`.
- Docs: `.openspec-kit/standards/harness-workspaces.md`.
- Tests: `tests/session-handoff.test.mjs`.
- Rollout: no rollout step. Launches are refused only when memory is short.

## Evidence and Acceptance Plan

### Automated evidence

1. Unit tests in `tests/session-handoff.test.mjs` with injected readings and
   agent lists. Each refusal case makes no `run` call that starts a session.
   - Refusal for each trigger: memory reserve, pressure. Admission when both
     pass, whatever the number of open agents. No `ls` call is made for
     admission. Skip on a non-Linux platform, with the skip reported.
   - A `session-cap` key or `OSGK_SESSION_CAP` variable is not read; the
     shipped config has no such key.
   - Environment overrides beat the config file. A malformed value is refused
     with a clear reason; it is never silently ignored.
   - The check runs before session start on both the `startLifecycle` and
     `startReview` paths.
   - `close-source`: it closes an idle executor of this change. It refuses
     a target that isn't an executor (a planner or foreign title, or another
     working directory: `close-source-not-executor`), the current agent, an
     archived or unknown agent, and a source that doesn't go idle within the
     bounded wait. It never calls `send` or `delete`.
   - The lifecycle packet carries the close section only when the source is
     an executor of this change. Planner, Initiate, work and review packets do
     not, and neither does a launch whose source can't be inspected.
   - The updated existing test "Paseo exposes only start …" accepts
     `close-source`.
2. Strict `openspec validate`, the full `node --test tests/` inventory,
   `git diff --check`, and a diff-stat path check against design § Effect
   envelope.

### Real-use proof (this host)

1. **Assumption check (task 1):** record the Pi process and `MemAvailable`,
   run `paseo stop` and `paseo archive` on a scratch agent, then confirm the
   process has ended and memory has come back.
2. A launch with the reserve forced high
   (`OSGK_SESSION_RESERVE_MIB` above `MemAvailable`) is refused with
   `host-memory-insufficient` and the measured values shown. A normal launch
   proceeds.
3. `close-source` closes a real scratch agent that has this change's executor
   title (design § Evidence design). Its process has ended, and
   `MemAvailable` before and after is recorded. `close-source` refuses a
   planner-titled agent and leaves it running.

### Human acceptance

1. The owner reviews the real-use proof and accepts it.

## Documentation Plan

- `.openspec-kit/standards/harness-workspaces.md`:
  - a new `### Host memory admission` subsection under "Owner-approved session
    launch", which is the configuration reference for the three settings and
    their environment overrides;
  - an added step in the numbered launch procedure for the admission refusal;
  - a receiver step describing `close-source`;
  - the step 4 packet description;
  - both helper-operations sentences.

  The exact content is in design D5.
- `.openspec-kit/config/session-admission.yaml`: a header comment linking to
  that subsection.
- No README or getting-started change. The behavior is internal to the
  helper.
