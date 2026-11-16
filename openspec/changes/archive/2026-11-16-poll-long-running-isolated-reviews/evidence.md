# Evidence

## 1.1 Installed Paseo behaviour (read-only observation, 2026-11-16)

Commands were run against existing sessions only (this executor's own session
and one idle session from `paseo ls`); nothing was sent, stopped or changed.

| Observation | Result |
| --- | --- |
| `paseo wait <running-id> --timeout 2 --json` | exit 0, JSON `{agentId, status: "timeout", message}`; a timeout is **not** an error exit |
| `paseo wait <idle-id> --timeout 2 --json` | exit 0, `{agentId, status: "idle", message}` |
| `paseo wait <unknown-id> --timeout 2 --json` | exit 0, `{agentId, status: "error", message: "Agent not found: ..."}` |
| `paseo inspect <id> --json` | object with `Status` (`running` / `idle` seen), `Archived`, `Cwd`, `Provider`, `Model`, `Thinking` |
| `paseo ls -a --json` statuses seen | `running`, `idle` |
| `paseo logs <id>` sizes for one running session | unfiltered 5328 B; `--filter text` 3061 B; `--filter tools` 2203 B; `--filter errors` 24 B |

Consequences for the design (D2):

- `wait` alone is unambiguous: `idle` = done, `timeout` = still running,
  `error` = failed or session gone. Any other status is treated as failed
  (conservative: the reviewer is ended and the external fallback is returned),
  so no `inspect` call is needed.
- No single filter covers both text and tool calls (`text` omits tool lines,
  `tools` omits written text), and the unfiltered log also carries thinking
  items. Progress is therefore the byte length of the **unfiltered**
  `paseo logs <id>` output; result collection keeps `--filter text`.
- The two test stubs returned `{}` or `running` from `wait`; they now return the
  real `idle` / `timeout` statuses.

## 1.2 Shared wait loop (`awaitReview`)

- Claim: `awaitReview` waits in 60 s steps inside one call's 555 s budget,
  measures progress by unfiltered log byte length, and returns done / failed /
  stalled / overall / pending as designed.
- Evidence: `tests/session-handoff.test.mjs` — "awaitReview waits in short
  intervals…" (waits `[60 x9, 15]`, pending while the log grows), "…ends a flat
  log only after the first 600 s, never earlier in a start", "…reports idle as
  done, other statuses as failed, and the overall limit", and "an idle reviewer
  with no located result stays refused". Result: pass (injected clock, no real
  waiting).
- Note: wait arguments are `['wait', id, '--timeout', <s>, '--json']`, so the
  seconds are `args[3]`; the older stubs' `args[2] !== '30'` test is always true
  and was left as it was.

## 1.3 `startReview` uses `awaitReview`; pending shape and state

- Claim: `start` returns `pending` (no log text, no `manualHandoff`) when the
  reviewer is on track at the 555 s call budget, leaving it running with a 0600
  state file in a 0700 directory outside the worktree; it returns inside
  `WAIT_SECONDS`; a finishing review leaves no state and removes its diff.
- Evidence: existing `review-collected` tests pass unchanged (call order
  `…send, wait, logs, stop, archive`); new tests "a start still on track at its
  budget returns pending…", "a start that finishes inside its budget leaves no
  state…", "a start whose reviewer fails or stops growing late ends cleanly".
  `node --test tests/session-handoff.test.mjs`: 130 pass.
- Realization notes: the state file is written when the call returns `pending`
  (the task's wording), not on every send, so a review that finishes in its
  first call touches no state. The delivery diff is created in
  `<stateRoot>/diff-*` from the start, because its path is already inside the
  packet the reviewer reads and so cannot move later; the state records it as
  `diffDirectory` and `finish`/abandoned cleanup remove it.

## 2.1 `pollReview`

- Claim: `review-poll` continues a pending review from private saved state,
  ends it on done / failed / stall / overall limit, and returns the same result
  fields and frozen fallback packet as `start`; it refuses unknown, mismatched
  or malformed ids before any Paseo call; abandoned state is swept.
- Evidence (`tests/session-handoff.test.mjs`, 137 pass): "review-poll returns
  pending while the log grows, then collects and post-checks"; "…refuses
  unknown, mismatched and malformed sessions before any Paseo call" (nine
  cases, `run` never called, state left untouched); "each poll saves its
  progress…" (same `startedAt`, larger `lastSize`, mode 0600); "a poll ends a
  stalled or failed reviewer…" (failed, flat log after 600 s, overall limit;
  `manualHandoff` equals the packet sent); "a poll result has the fields and
  fallback packet a start would have" (whole result deep-equal to `start`'s for
  a warning completion and a refusal, with feedback); "a worktree change
  between polls is reported by the post-check"; "state and diffs of a review
  nobody polled are removed…" (stale state plus its diff, and an orphan diff
  directory by file time; no Paseo call).
- Limitation: a kill of the helper process cannot be simulated in-process; the
  resume test shows state saved after each progress observation and a later
  call reusing it.

## 2.2 CLI wiring

- Claim: `review-poll --session <id>` is a documented operation labelled
  `paseo-review`, routed to `pollReview` before the `paseo-start-only` guard;
  a missing `--session` or any other option is refused whole with a corrected
  command and no Paseo call.
- Evidence: test "review-poll is in the usage text and refuses a missing
  --session whole…" (usage lists `review-poll --session <id>` and the pending
  sentence; `session-required` with `correctedCommand … --session "<id>"`;
  `--round` refused as `unknown-option`). The existing start-only guard tests
  still pass (`wait`, `collect`, `end`, `detach` still refused). 138 pass.

## 3.1 Standards text

- Changed `review-and-response.md` (the D6 pending sentence after the
  time-limit sentence; stall added to the no-partial-result list; the
  ten-minute wording replaced by 60 minutes, the 5-minute stall and 60-minute
  stop; the abandoned-review limitation) and `isolated-agent-profiles.md`
  (60-minute wait, stall, no partial result).
- Check: `grep -n "ten-minute\|ten minutes"` on both files finds nothing;
  `node --test tests/documentation-target-review.test.mjs` passes (2).
- Rewrite reconciliation: the pending sentence is the plan-reviewed D6 text,
  copied exactly; the other edits keep each paragraph's existing meaning and
  add only the plan's limits, so no meaning changed beyond the plan.

## 3.2 Skill notes

- Added the D6 pending sentence, copied exactly, after the time-limit sentence
  in `osgk-plan-review`, `osgk-change-review` and `osgk-change-execute`.
- Check: `grep -c "review-poll"` gives 1, 1, 1 for the three skills, 2 for
  `review-and-response.md` (dispatch note and limits paragraph) and 0 for
  `harness-workspaces.md`, which is unchanged.

## 3.3 `osgk-native-timeout` text (mechanical proof)

- The fix text keeps "Do not rerun it" and gains: a killed
  `session-handoff.mjs review-poll` is the exception — rerun the same
  `review-poll` command, which continues from saved state and starts nothing;
  never rerun `start`.
- `tests/pi-extension.test.mjs` (23 pass) now asserts the text names
  `review-poll` and still says `Do not rerun` and `never rerun \`start\``.
  This is mechanical proof only; the recovery text acts only when a poll is
  killed, which the live check in 4.2 is unlikely to hit.

## 3.4 Testing guide

- The `session-handoff` row of `docs/testing.md` now names review polling
  (pending start, `review-poll`, stall and overall limit, private state and its
  cleanup). No new test file, so no inventory or size entry changed.

## 4.1 Integration checks

| Check | Result |
| --- | --- |
| `./osgk-test` (fast lane) | exit 0; 62 + 31 pass, lane 3.5 s of 300 s |
| `./osgk-test --integration` | exit 0; 82 pass, lane 15.9 s |
| `node scripts/test-rules.mjs --check` | exit 0, "static check passed" |
| `openspec validate poll-long-running-isolated-reviews --strict` | valid |
| `node --test tests/session-handoff.test.mjs tests/pi-extension.test.mjs` | 161 pass, 0 fail |

- `session-handoff` and `pi-extension` tests are on the owner's paused list
  (`scripts/paused-tests.mjs`), so `./osgk-test` skips them; they were run
  directly with `node --test` and are the proof for tasks 1.1–3.3.
- The first integration run failed `governance-fact-catalog` ("generated
  catalog is stable"): the generated `governance-actions.html` records a
  `sourceIdentity` hash of action sources, which changed because of the skill
  and standards edits. I regenerated it with
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs` (four hash lines,
  no other change) and the lane then passed. This generated file was not in
  the plan's path list; it is a mechanical consequence of the planned edits.

## 4.2 Live agent-behaviour check (prepared for Change Review)

- The live check runs during this change's own isolated Change Review: the
  presiding agent runs `session-handoff.mjs start` with the review-dispatch
  instructions as now written, and, if `start` returns `pending`, runs the
  returned `review-poll` command (Bash limit at least 660 s) until a final
  result, changing nothing in the worktree meanwhile.
- Limitation: if the reviewer finishes inside 600 s, `start` returns a final
  result and the `pending` / `review-poll` path is **not** exercised live. That
  is recorded as a limitation, not a pass; the mechanical proof is the
  injected-clock tests above.
- For later tuning, the Change Review should record the observed log-growth
  gaps and the observed outcome (final inside one call, or pending then
  polled). The 5-minute stall threshold remains a chosen bound.
- Evidence entry exists; the observed outcome belongs to the Change Review
  record, which is not written by Execute.

### 4.2 result (Change Review round 1)

The presiding agent ran `session-handoff.mjs start --kind change --coverage new
--round 1 --baseline 3cbdd96e…` from the planner session under the new
instructions. The reviewer (session `28cc90e5…`) finished inside the first
wait: `completed` / `review-collected`, post-check `completed`. The `pending`
and `review-poll` path was **not exercised live**; this is a limitation, not a
pass. That path's proof is the injected-clock tests in §1.2–2.2.

## Pre-integration check (before the `execute:` commit)

```text
pre-integration check: pass
tree: ab0f8f888f28bce28cd5be5bb1907d82cc09ca22
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 21536ms
pre-integration check: mode=full base=3cbdd96e6bea993e274ce614b26f0f15cdd75e9c (.agents/skills/osgk-change-execute/SKILL.md is outside the untested paths)
```

The recorded tree is the staged delivery before this record was added.
Staged whitespace check against the base `3cbdd96e6`: clean.

## Delivery summary for Change Review

- Code: `.openspec-kit/lib/session-handoff/review.mjs` (constants,
  `awaitReview`, state helpers, `pollReview`, `startReview` refactor),
  `index.mjs` (`review-poll` route, `pending` no-packet status),
  `.openspec-kit/bin/session-handoff.mjs` (`review-poll`, `--session`, usage).
- Text: `review-and-response.md`, `isolated-agent-profiles.md`, three skill
  notes, `osgk-native-timeout` fix text, `docs/testing.md` row, regenerated
  `governance-actions.html` hashes.
- Tests: `tests/session-handoff.test.mjs` (stubs aligned; 15 new tests),
  `tests/pi-extension.test.mjs` (one assertion block).
- Realization notes (within the plan): state file written at `pending`;
  delivery diff created under `<stateRoot>/diff-*` because its path is in the
  packet; unfiltered log used for progress; unknown `wait` statuses count as
  failed.
- Not done by Execute: independent review, Human Acceptance, the live check.

## Change Review round 1 corrections (F1, F2)

- **F1:** `review.mjs` size probe now uses a 256 MiB buffer (`REVIEW_MAX_BUFFER`) in both `run` wrappers. An unreadable log is "unknown": it records no growth and resets the stall clock; the 60-minute overall limit still bounds the review. New test `log-read failures alone never end a working reviewer as stalled` passes.
- **F2:** `review-and-response.md` and `isolated-agent-profiles.md` now say `review-stalled` also covers a failed or missing session in `start` or a poll. No reason code or spec change.
- **F3:** recorded limitation only (concurrent polls unlocked; design Risks).
- Checks: `node --test tests/session-handoff.test.mjs` 139 pass; `./osgk-test` exit 0; `node scripts/test-rules.mjs --check` passed; `openspec validate --strict` valid.

```text
pre-integration check: pass
tree: 5915bfd6eb08e71073cfdb1476101cbca6cfcf28
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 14444ms
```

The recorded tree is the staged correction before this record was added.

## Change Complete

### Practice archive and pre-integration check (step 5)

- Standalone change (no recorded roadmap origin item): roadmap Status edit is a no-op.
- Accepted checkpoint A = `4783dfbdcbef81da861346336beacfccb287ce28`; target T = `d2d3a56731aa29957e86fec8f6633d0d1f3423bf` (origin/main; three roadmap-only commits under `roadmaps/test-suite-standards/`, no overlap with this change).
- `openspec-archive-rehearsal.mjs --target-ref T --run-integration-check`: `passed`; whitespace findings none; `specCombination` passed (`openspec/specs/governed-review/spec.md` digest `bfd450d3…395eb2` matches).
- integrationCheck: `pass`, tree `40da78dcf216c1c5f87209841454130f265ae076`, T `d2d3a5673`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, `node scripts/pre-integration-check.mjs` exit 0.
- No incoming links to the active-change path and no repository-relative links in the change files, so no link rewrites.

### Real archive and verification (steps 6-7)

- `openspec-native.mjs archive --json --yes`: archived as `openspec/changes/archive/2026-11-16-poll-long-running-isolated-reviews`; specs updated (`governed-review`: 1 added, 5 modified, 0 removed, 0 renamed); no warnings.
- `--compare-synced` against the saved passing rehearsal: `passed` (no archive divergence).
- The active change path no longer exists; `openspec validate --specs --strict` passes. No link rewrites were needed.
- Paseo workspace `wks_615adcc7b9d7d9b9` is retained (ordinary completion does not archive it).

### Integration recheck (step 11)

- T unchanged at `d2d3a56731aa29957e86fec8f6633d0d1f3423bf`; the three target commits touch only `roadmaps/test-suite-standards/`, with no overlap with this change; no incoming links to the retired active path.
- Pre-integration check on integrated tree I = `8749a59f42c385a497dd7c0574960060ede7ccca` (X = rehearsal tree `40da78dcf216c1c5f87209841454130f265ae076`): `./osgk integration-check run` on a throwaway two-parent commit, exit 0 (pass).
- Route: publishing (`balanced`); `./osgk integrate` creates M, publishes and cleans up.
