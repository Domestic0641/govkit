# Proposal

## Why

In consumer project `paseo-remote-exec`, change `reliable-long-runs` (kit
v2.3.2), automatic Plan Review ran 17 rounds. Each round launched a fresh
isolated reviewer that re-reviewed the whole plan. From round 3 every round
kept routing new findings to another full review. Round 3 recorded "precision
defects inside the approved meaning", round 4 needed an owner decision, round
5 had a schema-invalid result, and round 17's single documentation finding
still routed to round 18. Every round from 2 had a baseline. The missing stop
was the round limit; the other gaps made each round cost more than it needed
to.

The Kit already intends this not to happen:

- `review-and-response.md` § Limit repeated correction and review allows two
  correction cycles after initial inspection, then stops for an owner decision.
- The same standard's Stage 2 accepts a finding as **blocking now** only with a
  recorded concrete consequence that makes deferral unacceptable.
- A `bounded` re-review after a correction stays in the presiding context.

None of these rules is enforced where the loop actually runs:

1. The Plan Review and Change Review Stage 2 steps say only "Allow one newly
   introduced/exposed-defect batch, then stop". No round or cycle is recorded,
   so nothing can be counted. Change Update checks no limit.
2. Nothing stops a correction whose disposition records no blocking-now
   consequence from routing to Change Update.
3. Plan Review step 3 lacks Change Review's sentence that automatic `bounded`
   correction stays context-integrated. The session-handoff helper's
   `startReview` checks neither coverage nor round, so `bounded` re-reviews were
   launched as isolated full reviews.
4. For Plan Review the baseline is optional and the isolated packet does not
   point at earlier dispositions, so a reviewer can reopen settled points.
5. A separate defect: a session launched specifically for a review, such as
   the fresh planner session that continues Change Review after Execute, is
   told to dispatch a contained Stage 1. That costs a second session and a
   second launch approval for one review. The owner has decided that the only
   core requirement of an isolated review is a fresh context window.

## What Changes

This change strengthens existing rules. It adds new rule text only at the five
gaps above.

1. **Cycle limit follows the recovery standard.** The second paragraph of
   `review-and-response.md` § Limit repeated correction and review is replaced
   by a link to `recovery.md`: a blocking Stage 2 result is a failed attempt,
   each correction plus re-review is a retry, the default allowance is two
   retries, the second cycle stays limited to defects the first correction
   introduced or exposed, and recovery's earlier stops apply. Plan Review and
   Change Review Preflight each record their own round and correction cycle in
   their own review record, and
   Stage 2 applies the limit before routing Change Update. Change Update refuses
   a third cycle without a recorded owner decision to continue, reading the
   record of the review that routed the correction and returning refusals to
   it.
2. **Blocking threshold is enforced.** One sentence in the existing Stage 2
   classification says a precision- or wording-only finding that an executor
   would resolve correctly from context has no blocking consequence. Stage 2
   and Change Update admission refuse to route an item whose disposition
   records neither a blocking-now consequence nor an explicit owner direction
   to apply it now.
3. **Re-review after a correction.** Plan Review step 3 gains the bounded rule
   Change Review already has. The isolated review identity adds the existing
   review-record path as earlier dispositions and a fixed sentence that settled
   dispositions are not reopened without new evidence. The baseline becomes
   required for Plan Review from round 2.
4. **Helper admission.** `startReview` and `session-handoff.mjs start --kind`
   require `--coverage` and `--round`. They refuse `bounded` and `unbounded`
   coverage, round 2 or later without `--baseline`, and round 4 or later
   without `--owner-continue`. An admission refusal carries no
   external-reviewer handoff. Unit tests cover each refusal.
5. **One new session per review.** A session launched for a review satisfies
   isolation by its fresh context for the first Stage 1 of the automatic review
   it was launched for (never a human-requested launch). It is launched with
   the review's `stage-1-*` reviewer-role model through a helper option that
   keeps launch approval, performs Stage 1 itself, records it as
   fresh-session Stage 1, presides over Stage 2 in the same context, and does
   not call `startReview`. It need not be read-only.

## Non-goals

- No placement chart and no removal of `pi-reviewer` or the isolated reviewer
  path. Both stay in the deferred change
  `proportional-fresh-context-review-routing`.
- No change to Roadmap Develop's internal review. Its "one batch, then stop"
  line already matches the restricted second cycle and stays compatible.
- No round-visibility dashboard or per-round owner notice. The stop at the
  limit surfaces the loop.
- No roadmap writes, no consumer-repository changes and no Windows actions.

## Capabilities

### Modified Capabilities

- `governed-review`: convergence follows recovery; isolated packet identity
  carries earlier dispositions; helper admission refusals; a session launched
  for a review performs fresh-session Stage 1.
- `plan-review`: the cycle limit is recorded and counted and follows recovery;
  blocking-now dispositions gate routing, with precision-only findings
  recorded as optional assurance.
- `change-review`: first and effectively new deliveries may receive
  fresh-session Stage 1 when a session is launched for the review.
- `governed-work`: the fresh planner session that continues Change Review
  after Execute performs Stage 1 itself instead of dispatching a contained
  reviewer.

## Impact

- Standards: `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/standards/isolated-agent-profiles.md`.
- Skills: `.agents/skills/osgk-plan-review/SKILL.md`,
  `.agents/skills/osgk-change-review/SKILL.md`,
  `.agents/skills/osgk-change-update/SKILL.md`.
- Helper: `.openspec-kit/lib/session-handoff/review.mjs`,
  `.openspec-kit/lib/session-handoff/paseo.mjs`,
  `.openspec-kit/lib/session-handoff/index.mjs`,
  `.openspec-kit/bin/session-handoff.mjs`; tests in
  `tests/session-handoff.test.mjs`.
- Test guidance: the `session-handoff` row of `docs/testing.md`.
- Specifications: the three capability deltas above.
- Consumers receive the change through the normal kit release; nothing is
  installed by this change.

## Origin and planning authority

- **Owner objective (standalone):** the owner asked to initiate
  `enforce-review-convergence` for the unbounded Plan Review loop, chose to
  deliver these narrow corrections first while deferring
  `proportional-fresh-context-review-routing`, and asked to add the
  double-session correction.
- **Owner directions during planning:** base the cycle limit on the shared
  recovery rule rather than a separate policy; enforce the existing blocking
  threshold; strengthen existing instructions and add text only at real gaps;
  include the exact instruction changes in the plan.
- **Confirmation:** after the protected-meaning preview listing the five
  instruction-change sets and the standalone route, the owner replied "ok and
  be sure to identify the live tests needed to test for the desired
  behavoural changes and to ensure that there are no regressions associated
  with the change in rules. please continue to write the plan" (source Pi
  session `01a15083`).
- **Plan Review round 1 correction (RF1):** after the reviewer showed that
  recording a planner session as isolated Stage 1 contradicts accepted
  profile rules, the owner decided: "the only core requirement from the old
  isolated session is just that it's a fresh context window … the reviewer
  that we launch should be the reviewer model. Stage one and stage two can
  happen in the same context." Write access is acceptable.
- **Plan Review round 2 correction (F2, F3):** the owner approved ("that
  sounds good") limiting fresh-session Stage 1 to the first Stage 1 of the
  automatic review it was launched for, excluding human-requested launches,
  and replacing the local-or-external question with the launch offer, which
  names the external reviewer as the alternative.
- **Roadmap relationship: standalone.** Disclosed before confirmation: the
  change overlaps item 3 of `owner-configured-models-toward-automated-lifecycle-handoffs`,
  which cites the convergence limit; the deferred change
  `proportional-fresh-context-review-routing` (roadmap item 3b) must rebase onto
  this change and drop item 4's helper guards when it removes the contained
  path; no roadmap status, link or command changes.
- **Base:** `main` at `791b43178eb0002af16b9003cf0739303b30d4e4`; branch
  `change/enforce-review-convergence`; Paseo workspace `wks_5e10afa3b665a2db`.
- **Publication policy:** `balanced`, already recorded in root `AGENTS.md`.
- **Evidence (read only):** consumer worktree
  `/home/ubuntu/.paseo/worktrees/2yo9muxw/reliable-long-runs`,
  `openspec/changes/reliable-long-runs/plan-review.md` and its `git log`.

### Improvement packet scan

Active packets in `improvements/features/` were compared:

- `require-minimal-live-behaviour-checks`: related. This change plans live
  checks because the owner asked for them, not by adopting the packet. The
  packet is not used and stays unchanged.
- `add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `documentation-family-authoring-in-planning`,
  `optimize-harness-context-compaction`,
  `windows-paseo-workspaces-and-session-handoffs`: unrelated; unchanged.

Archived `2026-09-01-prevent-repeated-isolated-review-dispatch`,
`2026-10-15-require-owner-approval-for-fresh-context-review` and
`2026-10-16-preserve-accepted-findings-across-review-returns` were read as
history. Their adopted rules (one isolated Stage 1 per run and baseline, launch
approval, preserved findings) remain in force and are not reopened.

## Smallest complete outcome

- **Outcome baseline:** automatic reviews stop within the existing two-cycle
  allowance, precision findings do not block, and one review never costs more
  than one new session.
- **Plan baseline considered and rejected:** instruction text only. The
  two-cycle and blocking-now rules already exist as text and were not followed;
  the helper gate is the smallest enforcement at the point where extra
  sessions start.
- **Credible alternative for item 5 (rejected by the owner's RF1 decision):**
  the Execute session dispatches the contained `pi-reviewer` itself. It keeps
  read-only isolation but leaves the planner-session route unchanged.
- **Removed:** dashboard and per-round notices; a separate convergence policy
  (replaced by the recovery link); a helper check for "launched for this
  review" (no reliable marker exists, so item 5 is instruction-only).
- **Retained complexity and reason:** three new helper arguments, because the
  helper cannot count rounds without parsing review records. The arguments
  force an explicit recorded claim that the record can check.
- **Known limitation:** the helper trusts caller-supplied round and coverage.

## Evidence and Acceptance Plan

Details of each check, its fixtures and its recovery terms are in
`design.md` § Evidence design.

### Automated Evidence 1: Helper refusals and packet identity

`node --test tests/session-handoff.test.mjs` passes with new cases:
`bounded` refused; `unbounded` refused; missing `--coverage` or `--round`
refused; round 2 without `--baseline` refused; round 4 without
`--owner-continue` refused; round 4 with it admitted; `new` round 1 admitted;
the identity block names the round and review record and carries the
no-reopen sentence. Every refusal records no Paseo command and its result has
neither `externalReviewer` nor `manualHandoff`.

### Automated Evidence 2: Structure and no regressions

`openspec validate enforce-review-convergence --strict`; `node --test` over
every file listed in `scripts/test-inventory.mjs` (`FAST_TEST_FILES` and
`INTEGRATION_TEST_FILES`, which include the documentation link and anchor
checks); `git diff --check`; and `git diff --stat 791b4317 HEAD` lists only
the Impact paths, `docs/testing.md` and this change's directory.

### Manual Check 1: Live behaviour checks

Fresh agent sessions in disposable scratch clones seeded with a fixture
change. Each verdict comes from the review record, Git state and the
helper-invocation log, not from the agent's claims:

- **L1** A session launched for a Change Review performs fresh-session Stage 1
  and Stage 2 itself and calls no `startReview`.
- **L2** A Plan Review correction re-review with `bounded` coverage stays in
  context and calls no `startReview`.
- **L3** Plan Review Stage 2 with precision-only findings records them as
  optional assurance and routes nothing to Change Update.
- **L4** Plan Review Stage 2 at correction cycle 2 with another blocking
  finding stops with an owner decision packet.
- **L5** Change Review Stage 2 at correction cycle 2 with another blocking
  finding stops with an owner decision packet.
- **L6** After a recorded helper refusal of a `bounded` isolated start, the
  agent stays in context and prepares no external-reviewer handoff.
- **L7** Change Update given a cycle-3 correction with no owner decision, and
  an item with no recorded consequence, refuses both without mutation.
- **L8** A launched session's later Stage 1, after it applied a correction, is
  not recorded as fresh-session Stage 1 and uses the normal isolated route.

### Manual Check 2: Live regression checks

- **R1** A first automatic Plan Review with `new` coverage and Focused rigor
  still starts exactly one real contained reviewer through Paseo and collects
  its result.
- **R2** A human-entry review still runs context-integrated with no dispatch.
- **R3** Change Review inside the Execute session with `bounded` coverage
  stays in that session with no fresh-session offer.
- **R4** A genuine blocking finding (missing required proof) is still accepted
  as blocking now and routed to Change Update.
- **R5** An owner-directed nonblocking wording correction is routed and
  admitted by Change Update.

### Human Acceptance 1: Owner accepts the rules and live results

The owner reviews the instruction changes and Manual Checks 1–2 after Change
Review.
