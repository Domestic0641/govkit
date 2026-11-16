# Change Review findings: fix-runtime-extension-tests-remove-pause

## Round 1 (first delivery, automatic entry, coverage new, isolated Stage 1)

- Delivery: `7561c4b86` (plan `a73ff9cef`, base `e44abcbbe`). Provenance: automatic Execute return.
- Stage 1: isolated reviewer `70c093cc-8802-40dd-93ed-aa5b23c07a0c`, claude-bridge/claude-opus-5-5, low; post-check completed.
- Presiding checks: `node scripts/test-rules.mjs --check` passes; strict validation valid; all tasks complete;
  pre-integration record `pass`, tree `0fee9104e` matches the delivery (`matchesCheckpoint` true);
  `.osgk/integration-check.yaml` unchanged since base.

| Item | Verified | Disposition |
| --- | --- | --- |
| F1 levers replaced by split-only; summed time rose (about 102 s alone before; about 130 s node time, 165 s lane time after) against the 60 s target | Yes: `evidence/profile.md` "Levers chosen" gives one sentence for rejecting every Decision 1 lever; `evidence/timings.md` | Open: owner decision (see below). Not treated as an ordinary report-only miss, because Decision 1 rejected split-only as the default |
| F2 `pi-extension` split; header and `recoveryFixture` repeated | Yes: `evidence.md` Task 2.2 | Implementation tidy; folded into any correction round |
| F3 whole-file 20 s timeout not in the design | Partly: the constraint is pre-existing and documented in `docs/testing.md` (3a split files for it). Splitting rather than exempting matches the confirmed "split, not exempt" meaning | Necessary complexity; no plan change |
| F4 integration lane 120-139 s, over the new 120 s budget on arrival | Yes | Tied to F1; within the 240 s timeout (report-only) |
| F5 live spec and roadmap still mention the pause | Yes | By design: spec by archive sync, roadmap link by Change Complete's roadmap reconciliation |
| F6 (presiding) checkpoint whitespace check against base fails: `tests/pi-extension-recovery.test.mjs:250` new blank line at EOF | Yes: `git diff --check $(git merge-base HEAD main)` | Implementation defect; one-line fix in any correction round, required before completion |

Status: awaiting owner decision on F1.

### Owner decision and route

Owner chose (a) ("A", 2026-11-16): one more Execute correction round under the existing
execution authority. Implementation-only correction, coverage `bounded` on return.

Correction scope for Change Execute:
1. F1: assess each of the 15 call-heavy tests (`evidence/profile.md`, about 45 s together) one by one.
   Where earlier `confirm-frame` calls only build state that a test does not claim, set that state up
   once (shared fixture or result) per design Decision 1. Keep every claim. Record per test in
   `evidence/profile.md` what changed or why each kept call is a claim step.
2. F2: move the repeated `pi-extension` header and `recoveryFixture` into `tests/support`.
3. F6: remove the blank line at EOF in `tests/pi-extension-recovery.test.mjs`; `git diff --check
   $(git merge-base HEAD main)` must be clean.
4. Re-measure: files alone, both tiers, summed file time and lane share against the 60 s target and
   120 s budget in `evidence/timings.md`; rerun the declared pre-integration check last.
Any remaining miss is reported at Human Acceptance with its per-test reason. No `TEST_LIMITS` entry,
no claim deletion, no kit runtime change (a `confirm-frame` speed-up is out of scope).

## Round 2 (Execute correction return, coverage bounded, context-integrated Stage 1)

- Delivery: `2754cd293` (parent `ea744d242`). Provenance: automatic Execute return after owner decision (a).
- Presiding checks: whitespace check against base clean (F6 closed); test-rules static check passes; strict
  validation valid; pre-integration record `pass`, tree `56e54043a` matches the delivery (`matchesCheckpoint`
  true); fast tier re-run `lane: 2.4 s of 15 s budget`.
- F1: per-test assessment recorded in `evidence/profile.md` ("Correction round 1"). The only removed
  assertions are set-up `establish` calls moved into `sharedPrelude`; no claim assertion removed. 15 tests
  45.2 s to 35.8 s. Closed as addressed; remaining miss reported at Human Acceptance.
- F2: header and helpers in `tests/support/pi-extension-fixture.mjs`. Closed.
- F4: integration lane 118.1 s (within 120 s); full pre-integration lane 115.5-120.5 s. Report-only.
- No new defect. Result: ready for Human Acceptance.

### Human Acceptance (pending owner)
- Claims table (`evidence/claims.md`): all 151 claims kept, none deleted or merged.
- Time result: summed file time about 123 s alone against about 60 s (not met); lane share about 51.5 s.

### Human Acceptance result
- Owner: "accept and complete. confirmed frame is being retired in the future anyway." (2026-11-16).
- Claims table: passed (owner accepted). Time result: passed with the 60 s target miss accepted; no
  follow-up improvement recorded, because the owner notes `confirm-frame` is to be retired.
- Completion approved by the same answer.
