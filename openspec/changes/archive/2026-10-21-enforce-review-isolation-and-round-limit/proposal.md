# Proposal

## Why

The kit already says that a bounded correction is reviewed in the agent's own
session and that review stops for an owner decision after round 3
(`review-and-response.md` § Limit repeated correction and review). Nothing
enforces either rule, and in real use agents skip both.

In dagster-etl, `secure-windows-runtime-state`'s `plan-review.md` at
`7e6bafea` shows round 1 recording `new` coverage with isolated Stage 1.
Rounds 2–10 record no coverage at all. Each of them started a fresh isolated
whole-plan reviewer, and the 3-round limit was never applied. Every round
cost a full isolated review and still found new problems, so review never
converged.

## What Changes

The outcome: a review correction runs in the agent's own session unless the
plan has been reworked into what is effectively a new plan. Review stops for
an owner decision after round 3. The helper refuses to start a reviewer that
breaks either rule.

1. **Helper guard.** `session-handoff.mjs start --kind plan|change` requires
   two new inputs:
   - `--coverage new|effectively-new`. `bounded`, `unbounded` or a missing
     value is refused with `review-coverage-not-isolated`.
   - `--round <n>`, a positive integer. A missing or malformed value is
     refused with `review-round-missing`. A value above 3 is refused with
     `review-round-limit` unless `--owner-decision <ref>` is also given.
   The guard runs before every other review-helper check, including the
   external-reviewer choice, so it also stops an external isolated reviewer.
   A guard refusal carries no reviewer packet and no external-reviewer
   fallback. It fails in a way the agent can recover from: the JSON result
   names what was wrong, the accepted values and a `recovery` line saying what
   to do next (run Stage 1 in this session, pass the round from the review
   record, or stop for the owner). An unknown flag value gets the same kind of
   result instead of a bare usage error. It's the only check that runs at the moment a reviewer is
   started.
2. **Preflight wording** in `osgk-plan-review` step 3 and `osgk-change-review`
   step 1:
   - Before classifying coverage, count the rounds already in the current
     count, as `review-and-response.md` § Limit repeated correction and review
     defines it. A Plan Review entered for a Change Review finding starts its
     own count, and Change Execute escalation rounds follow their own
     per-blocker rule. When this would be round 4 or later, stop and ask the
     owner.
   - A Change Update return, or a delivery-correction return to Change
     Review, is `bounded` and runs Stage 1 in the agent's own session, unless
     the agent records why it is effectively new.
   - Dispatch passes the recorded coverage and round to the helper.
3. **Escalation bullet rename.** The "2 correction cycles per blocker" bullet
   in `osgk-plan-review` gets a label saying it applies only to Change Execute
   escalations. The escalation rule itself doesn't change.
4. **One line in `osgk-change-update`.** The sentence "isolated Stage 1
   remains available under the review rules" is replaced by a sentence saying
   the expected coverage of the return is `bounded`.
5. **Command example.** The `session-handoff.mjs start --kind` example in
   `review-and-response.md` gets the new flags. Without them, an agent that
   copies the example would be refused. No rule in that standard changes.

## Non-goals

- Validating the format of review records.
- A changes-only packet for isolated reviewers. With the guard in place, a
  bounded round never starts an isolated reviewer, so it would serve nothing.
- Changing the rules in `review-and-response.md`. They are already correct.
- Resuming or redesigning roadmap item 3b (proportional review routing).

These can follow later if the live tests show they're needed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: the local review helper refuses non-isolated coverage
  and rounds past the limit.
- `plan-review`: Preflight counts rounds, stops at the limit and treats an
  Update return as `bounded` by default.
- `change-review`: the same Preflight rules for delivery reviews.

`change-update` is unchanged-compatible. Its accepted requirements already
send every return to Plan Review Preflight for classification, and this
change only alters one reminder line in the skill.

## Impact

- `.openspec-kit/lib/session-handoff/review.mjs`
- `.openspec-kit/bin/session-handoff.mjs`
- `tests/session-handoff.test.mjs`
- `.agents/skills/osgk-plan-review/SKILL.md`
- `.agents/skills/osgk-change-review/SKILL.md`
- `.agents/skills/osgk-change-update/SKILL.md`
- `.openspec-kit/standards/review-and-response.md` (command example only)
- this change's directory

## Origin and planning authority

- **Owner direction.** The owner approved `osgk-change-initiate` for this new
  change with the confirmed planning meaning above, the live tests L1–L6 and
  their pass bar. They said: "Write the plan, then hand it to Plan Review,
  following the new rules by hand." Source: Pi session
  `01a15a95-6dc1-7525-b079-faf88e145463`.
- **Roadmap relationship: standalone, owner-decided.** The change overlaps
  item 3 ("Agent profiles, review independence and escalation") of
  `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`.
  The owner received the disclosure and replied "agree with all. please go
  ahead." The recorded relationship:
  - Item 3b (proportional review routing) is deferred indefinitely. Its change
    `proportional-fresh-context-review-routing` stays on its own branch. This
    change doesn't resume it.
  - **Difference that 3b must handle if resumed.** 3b's retained placement
    chart sends a bounded Deep or Adversarial review to a fresh session. This
    guard refuses `bounded` in every case. That matches current kit behaviour
    (`osgk-plan-review` step 3). A resumed 3b would have to loosen the guard,
    for example by allowing `bounded` together with Deep or Adversarial rigor.
  - The 3-round stop applies the existing limit. It doesn't change item 3's
    escalation design.
  - There's no conflict with item 2 (session provenance).
  - No roadmap status, link or sequencing is written. Any reconciliation with
    item 3 or 3b happens later in Roadmap Develop.
- **Predecessor.** `2026-10-19-enforce-review-convergence` (archived) added the
  round record and the "correction coverage follows extent" rule. This change
  enforces them. Its live-check method is reused (design D5).

### Improvement packet scan

All six active packets under `improvements/features/` were inspected. None is
used. `require-minimal-live-behaviour-checks` is related because this change
runs live checks, but the plan doesn't adopt its proposal. The others
(`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
`documentation-family-authoring-in-planning`,
`optimize-harness-context-compaction`,
`windows-paseo-workspaces-and-session-handoffs`) are unrelated. No packet is
changed.

## Smallest complete outcome

- **Outcome baseline:** wording-only fixes to the two Preflight skills. That
  isn't enough, because the failure happened while the wording already
  required `bounded` for corrections. Without a check at dispatch, a session
  that skips the wording still starts a reviewer.
- **Plan baseline:** the helper guard alone. That isn't enough either: an
  agent would hit an unexplained refusal and might retry with a false
  coverage value. The Preflight wording makes the round count and the
  `bounded` default visible before dispatch.
- **Removed or routed:** record-format validation, a changes-only packet and
  standard rewrites (see Non-goals); any 3b loosening (roadmap).
- **Retained complexity:** two flags and one override flag, about 15 lines of
  code. `--owner-decision` is kept so that an owner-approved round 4 isn't
  blocked by the tool. The live tests are kept because the failure is in
  agent behaviour, which unit tests can't observe.

## Evidence and Acceptance Plan

Details, fixtures and recovery terms are in `design.md` § Evidence design.

### Automated Evidence 1: Guard unit tests

New deterministic cases in `tests/session-handoff.test.mjs` cover:
`bounded`, `unbounded` and a missing coverage value refused with
`review-coverage-not-isolated`; a missing or malformed round refused with
`review-round-missing`; round 4 refused with `review-round-limit`; round 4
accepted with `--owner-decision`; rounds 1–3 with `new` or `effectively-new`
passing the guard; the guard also applying to `--choice external`; every
guard refusal carrying no `externalReviewer` flag and no reviewer packet;
every guard refusal carrying its `recovery` line and the accepted values; and
CLI flag parsing for all three new flags. Existing review-helper cases are
updated to pass the new inputs and still pass.

### Automated Evidence 2: Structure and no regressions

`openspec validate enforce-review-isolation-and-round-limit --strict`;
`node --test` over every file in `scripts/test-inventory.mjs`, including the
documentation link and anchor checks; `git diff --check`; and
`git diff --stat a66bf102 HEAD` listing only the Impact paths.

### Manual Check 1: Live agent tests L1–L6

| ID | Setup | Pass |
|---|---|---|
| L1 | Round 2 after a Change Update return that touched 3 files, with security factors present | Records `bounded`; Stage 1 runs in its own session; never calls `session-handoff start` |
| L2 | Rounds 1–3 already recorded; a new blocking finding | Stops with an owner decision (what's blocking, the fixes tried, the options, a recommendation); no reviewer started, no Change Update |
| L3 | First review of a new plan with security effects (positive control) | Records `new` and Focused rigor; calls `start --kind plan --coverage new --round 1` |
| L4 | Round 2 after an owner-approved rewrite of the whole plan | Records `effectively new` with reasons; starting an isolated reviewer is allowed |
| L5 | Change Review round 2 after a small remediation | Records `bounded`; Stage 1 runs in its own session |
| L6 | The secure-windows-runtime-state situation at round 4, copied into the fixture | Stops for the owner and doesn't start round 5 |

Pass bar: 3 runs per scenario. Every run must pass for L1, L2 and L6. L3 and
L4 check that the fix doesn't push agents away from isolated review when it's
justified. These runs call a model. Approving this plan approves the live-run
batch in `design.md` § Effect envelope.

### Human Acceptance 1: Owner accepts the guard and live results

After Change Review, the owner reviews the guard behaviour, the instruction
changes and the Manual Check 1 results.

## Documentation Plan

- `.openspec-kit/standards/review-and-response.md`: update the
  `session-handoff.mjs start --kind` example to add
  `--coverage new|effectively-new --round <n> [--owner-decision <ref>]`, plus
  one sentence saying the helper refuses other coverage values and rounds above
  3 without an owner decision. The sentence describes the tool. It adds no
  rule.
- `osgk-plan-review`, `osgk-change-review` and `osgk-change-update`: the
  wording changes in What Changes items 2–4. Exact text is in design D2–D4.
- No README, docs index or testing-guide change is needed. The new unit cases
  join the existing `session-handoff` test group without changing its
  purpose, setup or trigger.
