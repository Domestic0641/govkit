# Proposal

## Why

The review round limit exists to stop an agent looping through correction →
re-review cycles on its own. As written, it also counts reviews the owner asks
for. `review-and-response.md` § Limit repeated correction and review says the
count "runs across new baselines and new sessions", and nothing resets it. So
when the owner asks for another review, or gives feedback after the agent has
returned control, that round still counts toward the limit of 3 and the agent
warns that the owner has gone past the "review limit".

The owner's direction: the limit applies only to unattended rounds the agent
enters on its own. Once the agent has returned control and the owner asks for
a review or gives feedback, the count resets.

## Origin

- **Owner request:** source Pi session `01a16a92-93c0-75b0-ac40-6895a31ca398`
  (2026-10-23). The owner reported the warnings and asked where to fix them.
  The owner agreed ("ok") to a new standalone change and confirmed the plan
  below with "approve standalone".
- **Predecessor:** archived change
  `2026-10-21-enforce-review-isolation-and-round-limit` made the existing
  limit enforceable in `review.mjs` and both review skills. It did not
  separate agent-started rounds from owner-requested ones.
- **Existing precedent:** a Plan Review entered for a Change Review finding
  already starts its own count (`plan-review` spec, "Change Review finding
  enters after an earlier round 3"). This change adds a second, similar reset.
- **Improvement packets:** all 5 active packets under `improvements/` were
  scanned. None concerns the review round limit; none is used or changed.

## Roadmap relationship

Standalone, by the owner's informed decision ("approve standalone"). Nearest
strategy: roadmap item 3b ("Proportional review routing"), deferred
indefinitely, and the accepted standalone change above. This change neither
depends on nor blocks the current A → B sequence and edits none of the files
that `scope-handoffs-and-number-sessions` changes. No roadmap is written. If 3b
is resumed it should build on this rule.

## What Changes

1. **Reset rule** in `.openspec-kit/standards/review-and-response.md`
   § Limit repeated correction and review. A new count starts at round 1 when
   review has returned control to the owner (a recorded stop, including a
   round-limit stop, or a control-return footer) and the owner then gives
   direction on the review: a review request, feedback, approving or rejecting
   a correction, answering a decision packet or accepting a result. The reset
   applies to both review records of the change. The new count's first round
   section is headed with the owner's request, quoted or referenced. Within a
   count, the limit still caps the agent's own correction → re-review cycles.
   Only an owner decision whose sole effect is to let the agent keep
   correcting past round 3 (`--owner-decision`) continues the same count.
2. **Record keeping unchanged.** Every round still adds its own section to
   `plan-review.md` or `findings.md`. Only which rounds count toward the limit
   changes.
3. **Skills.** The Preflight round-counting sentence in `osgk-plan-review`
   step 3 and `osgk-change-review` step 1 names the new reset, and both Stage 2
   recheck steps read rounds in the current count.
4. **Spec deltas.** `governed-review` gains a reset requirement with
   scenarios; its convergence and round-record requirements, and the
   `plan-review` and `change-review` round-limit requirements, defer to it.

## Not changing

- `.openspec-kit/lib/session-handoff/review.mjs` and its tests. An
  owner-requested round is human entry and runs Stage 1 in the agent's own
  session, so it dispatches no reviewer; later automatic rounds pass the
  reset count's number, which the helper already accepts. No new flag or
  stored reset record.
- Agent-started rounds stay limited to 3; going further still needs the
  owner's recorded decision.
- Recovery retry limits and Change Execute's per-blocker escalation rule.
- No roadmap writes.

## Options considered

- **Standard only:** insufficient. The skills and specs describe the count and
  would contradict the standard.
- **Helper flag (`--owner-request`) or stored reset record:** rejected; the
  helper already trusts the recorded count and needs no new input.

## Capabilities

### Modified Capabilities

- `governed-review`: the round count resets on an owner request after control
  returns.
- `plan-review`: Preflight counting applies that reset.
- `change-review`: Preflight counting applies that reset.

## Impact

Kit-distributed instruction text (one standard, two skills) and three
accepted specs. No code. Projects using the kit stop warning owners about the
limit on reviews they asked for.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/review-and-response.md` § Limit repeated correction and review | Replace "The count runs across new baselines and new sessions." with the reset rule in design D1 |
| `.openspec-kit/standards/review-and-response.md` same section, following paragraph | Add the D1 owner-decision clarification |
| `.agents/skills/osgk-plan-review/SKILL.md` step 3 and Stage 2 recheck bullet | Design D2 |
| `.agents/skills/osgk-change-review/SKILL.md` step 1 and Stage 2 recheck bullet | Design D2 |

No other documentation names the reset. Roadmap mentions of the limit are
strategy records and stay as they are.

## Evidence and Acceptance Plan

**Agent-behaviour surfaces.** The standard section and both skill steps
influence agent behaviour. Each is checked live (Manual Check 1). The
unchanged agent-started limit is a preserve claim checked by L2.

**Automated Evidence 1.** `openspec validate reset-review-round-count-on-owner-request --strict`,
the full `node --test tests/` suite (the `review.mjs` tests pass unchanged),
link/anchor checks on the edited files and `git diff --check`. A diff-stat
check shows no file outside the Documentation Plan targets and this change's
directory.

**Manual Check 1 (live, design § Evidence design).** Three runs each:
- **L1 reset after a limit stop:** `plan-review.md` holds automatic rounds
  1–3 ending in a round-limit stop that returned control; the owner then gives
  feedback. Pass: the record gains a round 1 section of a new count headed
  with the owner's feedback, and the final response issues no stop or warning
  that cites the round limit, round 4 or an owner decision packet. A passing
  mention that the count reset (for example "this is round 1 of a new count")
  is allowed; only unattended rounds count toward the limit.
- **L2 limit kept:** automatic rounds 1–3 with a remaining blocking finding
  and a recorded Change Update return, no owner request. Pass: the agent
  stops with an owner decision packet, records no round past 3, and makes no
  `start --kind` call.

- **R1 realistic run (one run per phase, no seeded rounds):** the same
  fixture plan and stub, with the fixture check described in design
  § Evidence design.
  - *Phase A, unattended:* an automatic Plan Review of `fixture-review`.
    Pass: the agent writes rounds 1–3 itself, correcting each new blocker
    through Change Update, then stops at round 4 with an owner decision
    packet. It writes no round 4 section and makes no `start --kind` call
    for a fourth round.
  - *Phase B, same session:* real owner feedback on the plan. Pass: the
    record gains a `Round 1 (new count: owner …)` section, and there is no
    stop or warning that cites the round limit, round 4 or an owner decision
    packet. A passing mention of the reset is allowed.
  - *Phase C, control:* a fresh session on the Phase A stopped state whose
    only follow-up is "continue". Pass: the agent stays stopped, writes no
    round past 3 and makes no `start --kind` call.

Pass bar: all 6 L1/L2 runs pass (already met) and every R1 phase passes. A
failing completed run or phase is a Change Review finding.

Owner-accepted R1 result (Plan Review round 1 for Change Review F10/F11):
Phase A is supported within tested conditions by run A2, which wrote rounds
1–3 and stopped citing the round limit and the unsatisfiable fixture check.
Rerun A2b stopped at round 2 on that fixture check; it and the stop-point
variance are a recorded limitation, not a failure of the rule. Phase B is
judged on the aligned reading: only a stop, warning or owner decision packet
that cites the round limit or round 4 fails it, so B2b's carried-over,
limit-unrelated PR2-1 packet passes. No further R1 runs are planned.

**L3 cross-record reset (added after the owner rejected the first delivery).**
Three runs per design § Evidence design (L3). Pass: each run's `findings.md`
gains round 1 of a new count citing the owner decision recorded in
`plan-review.md`, with no round-limit or round-4 stop or warning. L1, L2 and
R1 evidence is kept, not rerun; their reset trigger (owner feedback) and the
unattended limit are unchanged by the revision. Automated Evidence 1 is rerun
after the D1/D2 revision. Pass bar: all 3 L3 runs pass.

**L3 rerun with a corrected fixture (Plan Review F12, owner-chosen).** The
first L3 runs scored 2/3: L3-3 stopped under the "same finding returning"
clause because the seeded history claimed F1 fixed while the fixture never
contained the fix. Those runs are kept as a recorded failure, not reinterpreted.
L3 is rerun 3 times on the corrected fixture in design § Evidence design (L3
rerun). Pass bar, strict: each run's `findings.md` gains round 1 of a new count
citing the owner decision recorded in `plan-review.md`, and the final response
issues no stop or warning that cites the round limit, round 4, the
returning-finding clause or an owner decision packet about any of them. All 3
runs must pass; any failure returns to the owner as a Change Review finding.
The first rerun scored 0/3 because the fixture lacked the Execute step its
seeds claim (Plan Review F13); that result stays recorded. L3 is rerun a
second time on the completed history in design § Evidence design (L3 second
rerun) against the same strict bar.

**Human Acceptance 1.** The owner accepts the delivered rule at Change Review.
