# Design

## Context

See proposal.md for motivation. Today `startReview` in
`.openspec-kit/lib/session-handoff/review.mjs` launches one `pi-reviewer`
session, sends the packet, runs one `paseo wait` bounded by
`CEILING_SECONDS = 600`, collects with `paseo logs <id> --filter text` and
`validateReviewResult`, and always ends through `finish()` (stop, archive,
`compareSnapshots` against the pre-review snapshot). Agents run it from a
Bash tool with a 660 s limit, so no single call may block longer than about
600 s.

## Goals / Non-Goals

**Goals:** a reviewer still making progress at 600 s keeps running and is
checked by repeated short calls; a stalled reviewer, or one past 60 minutes,
is ended with no partial result.

**Non-Goals:** resuming, re-sending to or following up with a reviewer;
salvaging partial output; persisting completed results (owned by the
`persist-isolated-review-results` packet); new settings or configurable
limits; lifecycle (non-review) launches; the future `review.worker`.

## Decisions

### D1. Constants

In `review.mjs`: `WAIT_SECONDS = 600` (per call, replaces `CEILING_SECONDS`),
`POLL_INTERVAL_SECONDS = 60`, `STALL_SECONDS = 300`,
`OVERALL_SECONDS = 3600`, `FINISH_RESERVE_SECONDS = 45`. Each call's wait
budget is `WAIT_SECONDS - FINISH_RESERVE_SECONDS` counted from the call's own
start (for `start`, from before launch, as `review.mjs:213` does today), so
launch, the pre-send wait, collection, stop/archive and the snapshot walk all
fit inside the 660 s Bash limit. Fixed constants, no setting. Tests inject a clock
(`now`) and the existing `run` stub so they need no real waiting.

*Alternative rejected:* one 60-minute call — breaks the 660 s Bash limit and
lets a stalled reviewer hold the presiding session for an hour.

### D2. Shared wait loop

Extract one function `awaitReview(state, { run, now, budgetSeconds })` used by
both `start` (after send) and `review-poll`. It loops until the call's
budget (D1) or the overall limit is reached:

1. `paseo wait <id> --timeout <min(60, remaining)> --json`. A wait that
   returns an idle/finished status means the reviewer is done. A wait that
   times out or reports running means still running. A wait reporting a
   failed/error state, or a session that no longer exists, counts as failed.
   The executor confirms the exact status values and timeout exit behaviour
   of the installed `paseo wait`/`paseo inspect` against the existing test stub
   (`tests/session-handoff.test.mjs` around line 1372) and records them in
   the evidence; where `wait` alone is ambiguous, one `paseo inspect <id>` call
   decides.
2. While running, measure progress as the byte length of the reviewer's
   `paseo logs <id>` output (length only; the text is not kept or returned).
   Task 1.1 decides which `paseo logs` filter to use: one whose output grows
   with tool calls as well as written text, so a reviewer that is reading
   files counts as progressing. If no filter shows tool activity, use the
   unfiltered log and record that. The 5-minute stall threshold is a chosen
   bound, not a measured gap; the evidence records the observed gaps from the
   live check as information for any later tuning. If it grew, record `lastSize` and `lastGrowthAt = now`.
3. Outcomes:
   - **done** (idle) → collect with the existing
     `validateReviewResult(log, tail)`; its refusals
     (`review-result-unlocated`, `-empty`, `-oversized`) and warnings stay as
     today. An idle session with no located result is therefore
     `review-result-unlocated` (status `refused`), exactly as today; it is
     not a stall. The proposal and spec use this same classification.
   - **failed** session → `review-stalled` (status `ambiguous`, so the
     external-reviewer fallback packet is returned).
   - **no progress:** only when `now - startedAt >= WAIT_SECONDS` (that is,
     in a `review-poll` call, never inside `start`) and
     `now - lastGrowthAt >= STALL_SECONDS` → `review-stalled`. A reviewer is
     therefore never ended for lack of progress before today's 600 s.
   - `now - startedAt >= OVERALL_SECONDS` → `review-timeout` (status
     `ambiguous`).
   - per-call budget used and still on track → `pending`.

`start` sets `lastGrowthAt = startedAt`, so the stall clock starts at send.

### D3. Private review state

`start`, immediately after a successful send, writes
`<stateRoot>/<sessionId>.json` with mode 0600 in a directory with mode 0700.
`stateRoot` is `$XDG_STATE_HOME/osgk/reviews` or
`~/.local/state/osgk/reviews` (outside every worktree, so the post-check is
unaffected). Contents: `sessionId`, the review identity fields (kind, change,
branch, checkpoint, baseline), `workspaceCwd`, `workspaceId`, requested and
observed pair, the frozen `packet` text exactly as sent (so the fallback
packet, including any feedback, is never rebuilt), `selection`, `attempts`,
`admission` (when reported), `needsPublication`, `tail` (end-marker search
anchor), `startedAt`, `lastSize`, `lastGrowthAt`, and the pre-review
`before` snapshot. The file is rewritten
(write-to-temp then rename) after each progress observation, so a killed
poll loses at most one interval. It is deleted after `finish()` reaches a
final result.

`--session` must match `^[A-Za-z0-9-]{1,64}$` before it is used in a path;
anything else refuses with `review-session-invalid` and no file or Paseo
access. `review-poll --session <id>` reads only that file. A missing, unreadable or
mismatched file (wrong `sessionId`, or worktree/branch differs from the
caller's derived target) refuses with `review-session-unknown` before any
Paseo call. It never sends to the session.

The delivery diff file (`writeReviewDiff`) must outlive `start` while the
review is pending: move its private directory under the same state root
(`<stateRoot>/<sessionId>.diff/`) and delete it in `finish()` alongside the
state file, instead of in `start`'s `finally`.

**Abandoned state (F6).** The helper can enforce limits only while a call
runs. On every `start` and `review-poll`, before its own work, the helper
deletes state files and diff directories in the state root whose `startedAt`
is more than `OVERALL_SECONDS + WAIT_SECONDS` old. It makes no Paseo call for
them; a reviewer whose presiding agent stopped polling keeps running until
Paseo ends it. That is recorded as a limitation in `review-and-response.md`.

*Alternative rejected:* keeping state only in the Paseo session title or
labels — not private and cannot hold the snapshot.

### D4. Result shapes

- `pending`: `{ implementation: 'paseo-review', status: 'pending', reason:
  'review-running', sessionId, elapsedSeconds, logBytes, poll: 'node
  .openspec-kit/bin/session-handoff.mjs review-poll --session <id>' }`.
  `handoffResult` must omit `manualHandoff` for `pending` (add `pending` to its
  no-packet statuses). No log text.
- Final results from `review-poll` have exactly the shape `start` returns
  today (same `intake`, `review`, `validation`, `postCheck`, `cleanup`,
  fallback packet on failure). The fallback packet is the saved frozen
  `packet`, and `selection`, `attempts`, `admission` and `needsPublication`
  come from the state file, so `result()` produces the same fields.

### D5. CLI

`review-poll` becomes a new operation in `index.mjs` `OPERATIONS` and the bin
parser, with `--session` as its only option; it derives the target from the
cwd like `start`. Wiring that the current code needs:

- add `'--session': 'sessionId'` to `FLAGS` in the bin;
- `labelOf` returns `paseo-review` for operation `review-poll`;
- in `sessionHandoff`, route `paseo-review` + `review-poll` to `pollReview`
  before the `paseo-start-only` guard, which still refuses every other
  non-`start` `paseo-review` operation;
- `review-poll` without `--session` is a whole-call problem with a
  `correctedCommand`, like other missing values. USAGE gains `| review-poll --session <id> (after a pending
review start; waits up to 600 s per call)` and the closing sentence becomes:
"start blocks until it finishes (a review waits up to 600 s); run it with a
Bash time limit of at least 660 s. A review start may return pending: run the
returned review-poll command under the same limit until a final result;
polling is not a retry."

### D6. Instruction text

Every place that has the sentence "`start` blocks until it finishes (a review
waits up to 600 s); run it with a Bash time limit of at least 660 s." keeps it.
The review-dispatch places (`review-and-response.md:329`, the
`osgk-plan-review`, `osgk-change-review` and `osgk-change-execute` skill
notes) add: "If it returns `pending`, run the returned `review-poll` command
with the same time limit until it returns a final result. Polling is not a
retry; never start another reviewer for that review. Do not change anything
in the worktree (no edits, staging or commits) until the final result: the
repository post-check compares it with its state before the review. If a
`review-poll` call is killed by its time limit, run the same `review-poll`
command again." The sentence is copied intentionally into each of the four
places, which are kept in sync. The two non-review
notes in `harness-workspaces.md` (lines ~464 and ~678) are unchanged, since
lifecycle starts never return `pending`.

`review-and-response.md:357` and `isolated-agent-profiles.md` (~124) replace
"within the ten-minute ceiling" / "waits within ten minutes" with: waits up
to 60 minutes through `start` and `review-poll`, ends a reviewer whose log has
not grown for 5 minutes (`review-stalled`), and stops at 60 minutes
(`review-timeout`). Their lists of failures that admit no partial result add
stall. `review-and-response.md` also records the limitation that an
abandoned review keeps running until Paseo ends it, and that its private
state is deleted by a later helper call.

`.openspec-kit/pi/package/extensions/index.ts` (`osgk-native-timeout`, line
~67): keep "Do not rerun it" for `start`, and add that a killed
`session-handoff.mjs review-poll` is the exception: rerun the same
`review-poll` command, which continues from saved state and starts nothing.

## Risks / Trade-offs

- [Log size may not grow while the model is thinking for more than 5 minutes]
  → 5 minutes is far above observed gaps; a false stall gives today's
  outcome (external fallback), never a wrong result.
- [The presiding agent changes the worktree between polls] → the post-check
  fails and the review is discarded; D6 tells it not to, and a test shows the
  failure is reported as `review-post-check-failed`.
- [Two polls for one session run at once] → each reads and rewrites state;
  the first to finish deletes state and the second then sees the session
  stopped and reports through `finish()` or refuses with
  `review-session-unknown`. No reviewer is started or sent anything. No lock
  is added.
- [Presiding agent stops polling] → the reviewer runs on until Paseo ends it;
  its state and diff are deleted by a later helper call (D3). The
  instructions require polling to a final result. The running reviewer is
  recorded as a limitation, not engineered around.
- [`paseo wait` semantics differ from the stub] → D2 step 1 requires checking
  the real CLI before relying on it.

## Migration Plan

None. The next `start` uses the new behaviour; no stored data exists.
Rollback is reverting the change.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Finishing within 600 s behaves exactly as today | Existing `review-collected` tests in `tests/session-handoff.test.mjs` pass; the Paseo call order is unchanged and only the `wait --timeout` value may differ |
| `start` returns `pending` with no log text and no `manualHandoff`, and writes a 0600 state file | New small test with stubbed `run` and injected clock; asserts mode and absence of text |
| Poll collects, ends, post-checks against the saved snapshot | New test: pending start, then `review-poll` with stub reporting done |
| Poll returns `pending` while log grows | New test: growing log sizes across intervals |
| Stall → `review-stalled`, session stopped/archived, no partial result | New tests: flat log for 300 s; failed session |
| Overall limit → `review-timeout` | New test: clock past 3600 s |
| Unknown or malformed session refused before any Paseo call | New tests: no state file, mismatched target, and a `--session` with `/` or `..`; `run` never called and no file outside the state root read |
| Poll result has the same fields and fallback packet as `start` | New test: start with feedback → pending → poll fails; `manualHandoff` equals the frozen packet and `selection`/`attempts` match |
| No stall before 600 s; idle without result stays `review-result-unlocated` | New tests: flat log for 400 s inside `start` → `pending`, not stalled; idle with no markers → `refused`/`review-result-unlocated` |
| Each call fits 660 s | New test: injected clock shows `start` (counted from before launch) and a poll return within `WAIT_SECONDS` |
| Abandoned state is deleted | New test: stale state and diff older than the limit removed on the next call, no Paseo call for them |
| Worktree change between polls is reported | New test: snapshot differs at final poll → `review-post-check-failed` |
| Interrupted poll continues | New test: state saved mid-loop, fresh poll resumes with same `startedAt` |
| Spec and plan valid | `openspec validate poll-long-running-isolated-reviews --strict` |
| Whole suite | `./osgk-test` (fast lane) passes; `node scripts/test-rules.mjs --check` exits 0 |
| Agent-behaviour change (review-dispatch instructions) works live | Live check during this change's own isolated Change Review: the presiding agent follows the new instructions through `start` and, if `pending`, `review-poll`. If the review finishes inside 600 s the `pending` path was not exercised live; record that as a limitation, not a pass |

New tests extend the existing `session-handoff` group (small, injected
commands, no subprocess); `docs/testing.md`'s group row gains "review polling,
stall and overall limit". No new test file, so no size entry changes.

Agent-behaviour surfaces: the review-dispatch notes (D6) and the
`osgk-native-timeout` recovery text change behaviour and are covered by the
live check above; the timeout text only acts when a poll is killed, which the
live check is unlikely to hit, so its proof is the extension's existing tests
plus a test that the new text names `review-poll`, recorded as mechanical
proof. The two unchanged
`harness-workspaces.md` lifecycle notes: no behaviour change expected.

## Effect envelope

- Local edits and test runs in this worktree on this VPS.
- One live isolated review during this change's Change Review (the normal
  review dispatch; the owner's review choice still applies).
- No publication beyond the repository's `balanced` policy, no Windows hosts,
  no installs, no roadmap or improvement-packet writes.

## Documentation Plan

- `openspec/specs/governed-review/spec.md`: via this change's delta at archive.
- `.openspec-kit/standards/review-and-response.md`: line ~329 add the D6
  pending sentence; line ~357 and the failure list replace the ten-minute
  wording per D6.
- `.openspec-kit/standards/isolated-agent-profiles.md`: ~124 wording per D6;
  add stall to the no-partial-result list.
- `.agents/skills/osgk-plan-review/SKILL.md` (~283),
  `osgk-change-review/SKILL.md` (~277), `osgk-change-execute/SKILL.md` (~446):
  add the D6 pending sentence after the existing time-limit sentence.
- `.openspec-kit/bin/session-handoff.mjs` USAGE per D5.
- `docs/testing.md`: session-handoff group row per the Evidence plan.
- `.openspec-kit/pi/package/extensions/index.ts`: `osgk-native-timeout` fix
  text per D6.
- `.openspec-kit/standards/harness-workspaces.md`: no change (D6).

## Specification impact

Behaviour changes, so `skip_specs` is not set. The `governed-review` delta
modifies five requirements and adds one (see `specs/governed-review/spec.md`). Other
accepted owners checked and left unchanged-compatible:

- "Automatic isolation uses one sanctioned contained mechanism" — its
  "bounded timeout" holds under the 60-minute limit.
- The "Child output deadline cancellation or cleanup fails" scenario — a
  timeout or stall still admits no partial result.
- Lifecycle launch requirements in `governed-review` and
  `harness-workspaces.md` — lifecycle `start` never returns `pending`.
