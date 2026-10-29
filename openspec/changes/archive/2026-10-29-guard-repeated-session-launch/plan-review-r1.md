# Plan Review Stage 1: guard-repeated-session-launch @ 5651bc9f

**Scope read:** `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, `evidence.md`, `.openspec.yaml`.

**Primary evidence read:**
- Code: `.openspec-kit/lib/session-handoff/{launch,paseo,review,profiles}.mjs` and `.openspec-kit/bin/session-handoff.mjs`.
- Standards: `.openspec-kit/standards/harness-workspaces.md` (launch sections) and `review-and-response.md` (dispatch block and the one-isolated-Stage-1 rule).
- Accepted specs: `governed-work` 6307–6655 and `governed-review` 2285–2420.
- Cited history: the archived `isolate-test-git-identity/findings.md:13`, `return-planning-to-planner/evidence.md:142`, `recoverable-session-handoff-interruption/design.md` and `improvements/archive/2026-09-01-prevent-repeated-isolated-review-dispatch/`.

**Confirmed claims:**
- Both cited duplicates are on record.
- `execFileSync` without `stdio` passes child stderr through to the caller.
- `launchSession` already takes `paseoLabels`.
- `paseo.mjs` already lists sessions by label.
- The marker-based reconciliation cannot see an earlier call.
- The guard does not conflict with the "no persistent registry" requirement, because it uses existing Paseo labels.

## Review Finding 1: a review refusal still offers the external-reviewer fallback and the full packet

- **Source:** Stage 1 (reviewer).
- **Target/checkpoint:** design decisions 2–3, task 1.3, spec requirement "The helper refuses a repeated session launch", at 5651bc9f.
- **Claim:** the plan says a repeat is refused and "launches nothing". On the review path that refusal goes back through `review.mjs` `finish()` and then `result()`. For any status other than `completed`, that code adds `externalReviewer: true`, `stage1ContractIncluded` and the full reviewer packet (`review.mjs`, the `result` closure in `startReview`). So a `launch-already-made` refusal tells the caller to hand the same packet to an external reviewer. That is a second dispatch for the same target, which is what the change is meant to prevent.
- **Conflict with an accepted spec:** `governed-review` "The review helper starts a reviewer only for isolated coverage" (2318–2319) says: "A guard refusal SHALL carry no reviewer packet and no external-reviewer fallback, and SHALL state the value received, the accepted values and the recovery step." The plan's readiness note says governed-review is "unchanged-compatible", but it checks only requirement 2285 and misses this precedent.
- **Affected surfaces:** `review.mjs` result shaping, design decision 3, task 1.3, the spec delta, and tests 3.1.
- **Evidence:** `review.mjs` `startReview` `result` closure and the `if (launched.status !== 'launched') return await finish(...)` branch.
- **Confidence:** high.
- **Suggested remedy:**
  - State that `launch-already-made` and `launch-history-unavailable` are guard refusals: no packet, no `externalReviewer`, and a `recovery` field.
  - Add a scenario and a test for this.
- **Permission supplied:** none. This is a defect in the plan as written, and it stays inside the approved meaning ("launches nothing").

## Review Finding 2: callers drop `priorSessions`, so the earlier session ids never reach the caller

- **Source:** Stage 1.
- **Target:** design decision 2, task 1.3, and the spec phrases "report their session ids" and "names the earlier session".
- **Claim:** design decision 2 has `launchSession` return `priorSessions`. Neither caller passes through fields it doesn't know about:
  - `paseo.mjs` builds its refusal from `sessionId, observed, marker, validIds, thinkingOptionIds, observedSessions, requested`.
  - `review.mjs` passes `observed, marker, validIds, thinkingOptionIds, observedSessions, requested`.

  Task 1.3 says to forward and report `repeatApproval`, but says nothing about forwarding `priorSessions`. A test written only against `launchSession` would pass while the CLI result still leaves out the ids the spec requires.
- **Evidence:** `paseo.mjs` startLifecycle (`if (launched.status !== 'launched') return result(...)`); `review.mjs`, same branch.
- **Confidence:** high.
- **Suggested remedy:**
  - Name `priorSessions` forwarding in task 1.3.
  - Require the 3.1 tests to check `startLifecycle` and `startReview` results, or `main()` output, rather than only `launchSession`.
- **Permission supplied:** none. This is an implementation-completeness gap inside the existing scope.

## Review Finding 3: the stderr fix covers fewer run builders than the spec requires

- **Source:** Stage 1.
- **Target:** task 1.5, design decision 5, spec requirement "The helper keeps child stderr off its output".
- **Claim:** the spec says "every Paseo CLI call it makes". Task 1.5 names "both `run` builders (`paseo.mjs`, `review.mjs`)", but there are four Paseo `execFileSync` builders reachable from the helper:
  - `paseo.mjs:125` (`startLifecycle`)
  - `paseo.mjs:243` (`operation()`, used by `close-source` and `mark-planner`)
  - `review.mjs:168`
  - `profiles.mjs:98` (`profile`)

  "Both" in `paseo.mjs` + `review.mjs` probably means only two of these, which leaves `close-source`, `mark-planner` and `profile` out of line with the spec.
- **Also:**
  - Test 3.2's "unit-check the stdio option" can't reach these builders, because they are inline closures. Only the spawn variant proves the scenario.
  - The scenario ("the combined output parses as the helper's single JSON result") is stated without conditions. Other stderr sources stay unguarded: git `execFileSync` calls (`deriveTarget`, `writeReviewDiff`, `snapshot.mjs`) and Node runtime warnings. Either scope the scenario to Paseo output, or also tell callers not to merge stderr.
- **Confidence:** high on the builder count; medium on the scenario wording.
- **Suggested remedy:**
  - List all four builders, or factor out one shared Paseo runner.
  - Make 3.2 the spawn-based check.
  - Narrow the scenario wording to match what is actually proven.
- **Permission supplied:** none. Covering all four builders is within the stated requirement.

## Review Finding 4: the review launch key clashes with existing review-count rules, and its link to `--owner-request` is undefined

- **Source:** Stage 1.
- **Target:** design decision 1, the spec scenario "New round or checkpoint", and the CLI flags.
- **Claim:**
  1. **A legitimate restart may be blocked.** `governed-review` "An owner request after control returns starts a new count" (2364ff) restarts at round 1 after owner direction. If the owner asks for another review and the checkpoint hasn't moved, the key `review-<kind>-r1:<checkpoint>` matches the earlier round 1. The guard then refuses even though `--owner-request` already carries the owner's words. The plan doesn't say whether `--owner-request` or `--owner-decision` counts as repeat approval, or whether the caller must pass the same words twice.
  2. **The spec endorses a launch the standard forbids.** The scenario "round 2 at C … the launch proceeds normally" approves a second isolated Stage 1 for the same target and checkpoint. `review-and-response.md:270-272` limits a workflow to "at most one isolated Stage 1 for the same target and baseline". The helper doesn't have to enforce that rule, but the new spec shouldn't state the opposite as expected behavior.
  3. **The baseline is not part of the key.** For Change Review, the governing identity includes the baseline, but the key doesn't.
- **Evidence:** `governed-review/spec.md:2364-2381`; `review-and-response.md:270-272`; `session-handoff.mjs` FLAGS.
- **Confidence:** medium. Whether the checkpoint moves between rounds depends on when review records are committed, which I didn't trace.
- **Suggested remedy:**
  - Decide whether `--owner-request` satisfies the repeat guard.
  - Reword the "new round" scenario so it states only key distinctness, not that the launch is allowed.
  - Decide explicitly whether the baseline belongs in the key.
- **Permission supplied:** none. The `--owner-request` interplay may need owner confirmation, because it decides when the owner is asked.

## Review Finding 5: the refusal's recovery text and the agent-facing docs are missing on the review path

- **Source:** Stage 1.
- **Target:** design "Risks" ("the refusal names `--repeat-approval` as the recovery"), task 2.1, and the Documentation Plan in `evidence.md`.
- **Claim:**
  - No spec text or task makes the refusal carry a `recovery` field. Existing review refusals do (`coverageRefusal`, round-limit), and `governed-review` 2319 requires one for guard refusals.
  - The Documentation Plan updates only `harness-workspaces.md` § Owner-approved session launch, which covers lifecycle launches. The motivating case was a review dispatch. Agents dispatch reviews from the `review-and-response.md` `start --kind` block (around line 319, including its flag list) and from the `osgk-plan-review`, `osgk-change-review` and `osgk-change-execute` skills.
  - The recent precedent `recoverable-session-handoff-interruption` D2 put its instruction "at each place an agent is told to run `start`". Here the review-path documentation and the flag list in the `start --kind` example go unchanged, so `--repeat-approval` appears only in the helper usage text.
- **Confidence:** high.
- **Suggested remedy:**
  - Add the `recovery` text to design decision 2 and task 1.2.
  - Add the `start --kind` example and the one-sentence refusal handling to `review-and-response.md`, and link it from the three skills, or explicitly justify relying on the recovery field alone.
- **Permission supplied:** none. This is documentation completeness inside the change.

## Review Finding 6: the simpler alternatives weren't compared, and the evidence for rejecting adoption isn't shown

- **Source:** Stage 1.
- **Target:** proposal "Baselines" and design "Alternatives rejected".
- **Claim:**
  - Only adoption and a registry are compared. Two credible complete-scope alternatives are missing:
    - **Stderr capture only**, plus the existing procedural no-rerun rules (`review-and-response.md:270-272`, and the native-timeout "Do not rerun it" text). This removes the root cause of the first observed duplicate.
    - **A guard only for lifecycle sessions.** A duplicate lifecycle session keeps running, which is the real harm in the `return-planning-to-planner` case. A duplicate review has already stopped and been archived.
  - With the guard on reviews, the motivating scenario becomes an owner question: the first review result is lost, and the caller can't get any result without `--repeat-approval`. That cost isn't weighed.
  - The adoption rejection rests on "its text cannot be reliably returned". No evidence is recorded that `paseo logs <id>` fails for an archived session, even though `review.mjs` already reads results with `logs`.
- **Also, minor:** `evidence.md` says "tasks (10)", but `tasks.md` has 9.
- **Confidence:** medium. The owner has approved the protected meaning, which includes reviews. This finding is about whether the comparison and evidence back that choice, not about overturning it.
- **Suggested remedy:**
  - Add the two alternatives and the owner-interruption cost to the Baselines comparison.
  - Record a quick check of `paseo logs` on an archived session, or soften the rejection.
  - Fix the task count.
- **Permission supplied:** none. Narrowing the guard to lifecycle sessions would change the approved meaning and need the owner.

## Lower-severity notes (not raised as findings)

- **Label fallback:** design decision 1's fallback covers only label length. If the Paseo CLI rejects `:` in label values, no fallback is defined. Task 1.1 should record the accepted character set and the separator chosen.
- **Path matching:** `priorLaunches` should reuse the existing `expandHome` and realpath matching, since listing entries can hold `~/` paths.

## Limitations

- I didn't run the Paseo CLI. Label syntax, the ability to filter on label values, and whether `paseo logs` works on archived sessions are unverified.
- I didn't run `openspec validate --strict` or any tests. The readiness note's "Strict validation passes" is unverified.
- I didn't read `tests/session-handoff.test.mjs`, so I can't judge how easily the planned stub tests and the spawn-based stderr test can be written.
- I didn't trace when review records are committed relative to dispatch, which affects Finding 4.
- I didn't check the owner conversation or the source Paseo agent e5eee39f for the protected meaning or the "Appporve" confirmation. Origin is taken as recorded.
- I didn't read the full text of the `osgk-plan-review`, `osgk-change-review` and `osgk-change-execute` skills; Finding 5 relies on the archived change's account of their dispatch steps.
- I didn't verify the Paseo source reference `agent/run.js:386`.
