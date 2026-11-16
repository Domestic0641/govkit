# Tasks

## 1. Shared wait loop and pending start

- [x] 1.1 Check the installed `paseo wait --json` and `paseo inspect` status values and timeout exit behaviour (read-only commands against an existing session, or Paseo's help/docs), and which `paseo logs` filter grows with tool calls as well as text (design D2 step 2), and align the test stub in `tests/session-handoff.test.mjs` (~line 1372) with them; record the observed values in `evidence.md`. Verify: evidence entry exists and stub matches it.
- [x] 1.2 In `.openspec-kit/lib/session-handoff/review.mjs` replace `CEILING_SECONDS` with the D1 constants (including `FINISH_RESERVE_SECONDS`) and add the injectable clock; implement `awaitReview` per design D2 (60 s waits, log-length progress, done / failed / no-progress-after-600 s / overall / pending outcomes; idle without result stays `review-result-unlocated`). Verify: new small tests for on-track pending, stall on flat log in a poll, no stall inside `start`, failed session, idle-without-result, and overall limit pass.
- [x] 1.3 Make `startReview` use `awaitReview` after send, with the call budget counted from before launch (D1); on `pending`, write the D3 state file (including frozen packet, selection, attempts, admission, needsPublication) and return the D4 `pending` shape; add `pending` to `handoffResult`'s no-packet statuses in `index.mjs`; keep the delivery diff under the state root per D3. Verify: existing `review-collected` tests pass with unchanged call order; new test asserts `pending` has no log text, no `manualHandoff`, and a 0600 state file in a 0700 directory outside the worktree; clock test shows `start` returns within `WAIT_SECONDS`.

## 2. review-poll

- [x] 2.1 Add `pollReview({ sessionId, ... })` in `review.mjs` per D3/D4: validate the id format (`review-session-invalid`), delete abandoned state (D3), read and validate state (refuse `review-session-unknown` before any Paseo call), run `awaitReview` with the D1 call budget, rewrite state after each progress observation, and on a final outcome call the existing `finish()` path against the saved `before` snapshot with the saved frozen packet and selection/attempts/admission, then delete state and the diff directory. Verify: new tests — poll collects and post-checks; unknown session and mismatched target refused with `run` never called; interrupted poll resumes with the same `startedAt`; final result fields and `manualHandoff` equal `start`'s (with feedback); malformed id refused; stale state deleted; worktree change between polls → `review-post-check-failed`.
- [x] 2.2 Wire `review-poll --session <id>` per D5: `OPERATIONS`, `FLAGS['--session']`, `labelOf` → `paseo-review`, routing before the `paseo-start-only` guard, target derivation and USAGE text. Verify: CLI test that `--help` shows `review-poll` and that `review-poll` without `--session` is refused with a corrected command and no Paseo call.

## 3. Instructions and documentation

- [x] 3.1 Update `.openspec-kit/standards/review-and-response.md` and `.openspec-kit/standards/isolated-agent-profiles.md` per design D6 and the Documentation Plan. Verify: no remaining "ten-minute ceiling" / "within ten minutes" wording for reviews (`grep -n "ten-minute\|ten minutes"` on both files); links check passes.
- [x] 3.2 Add the D6 pending sentence to the review-dispatch notes in `.agents/skills/osgk-plan-review/SKILL.md`, `osgk-change-review/SKILL.md` and `osgk-change-execute/SKILL.md`; leave `harness-workspaces.md` unchanged. Verify: together with 3.1, `grep -n "review-poll"` finds the D6 sentence in all four review-dispatch places (three skills here, `review-and-response.md` from 3.1) and none in `harness-workspaces.md`.
- [x] 3.3 Update the `osgk-native-timeout` fix text in `.openspec-kit/pi/package/extensions/index.ts` per D6. Verify: the extension's existing tests pass and a test asserts the text names `review-poll` and still says not to rerun `start`.
- [x] 3.4 Update the `session-handoff` row in `docs/testing.md` per the Evidence and Acceptance Plan. Verify: row mentions review polling, stall and overall limit.

## 4. Integration checks

- [x] 4.1 Run `./osgk-test`, `node scripts/test-rules.mjs --check` and `openspec validate poll-long-running-isolated-reviews --strict`; record results in `evidence.md`. Verify: all pass.
- [x] 4.2 Prepare the live agent-behaviour check for Change Review: record in `evidence.md` that the check runs during this change's isolated Change Review (start, then `review-poll` if `pending`), and that a review finishing within 600 s leaves the `pending` path unexercised live, recorded as a limitation. Verify: evidence entry exists; the Change Review records the observed outcome.
