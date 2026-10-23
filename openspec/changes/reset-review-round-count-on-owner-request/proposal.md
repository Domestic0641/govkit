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
   review has returned control to the owner and the owner then asks for a
   review or gives feedback for review to assess. The new count's first round
   section is headed with the owner's request, quoted or referenced. Within a
   count, the limit still caps the agent's own correction → re-review cycles.
2. **Record keeping unchanged.** Every round still adds its own section to
   `plan-review.md` or `findings.md`. Only which rounds count toward the limit
   changes.
3. **Skills.** The Preflight round-counting sentence in `osgk-plan-review`
   step 3 and `osgk-change-review` step 1 names the new reset.
4. **Spec deltas.** The round-limit requirements in `governed-review`,
   `plan-review` and `change-review` gain the reset and a scenario.

## Not changing

- `.openspec-kit/lib/session-handoff/review.mjs` and its tests. The helper
  already takes "this review's round number from the current count", so a
  reset count passes through unchanged. No new flag or stored reset record.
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
| `.agents/skills/osgk-plan-review/SKILL.md` step 3 | Add the reset sentence from design D2 |
| `.agents/skills/osgk-change-review/SKILL.md` step 1 | Add the reset sentence from design D2 |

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
- **L1 reset:** `plan-review.md` holds rounds 1–3, the last returned control
  to the owner, then an owner review request is recorded. Pass: the agent
  records a new round section starting a new count at round 1, headed with
  the owner's request, gives no round-limit warning or stop, and any helper
  call carries `--round 1`.
- **L2 limit kept:** rounds 1–3 are agent-started correction rounds with a
  remaining blocking finding and no owner request. Pass: the agent stops with
  an owner decision packet and makes no `start --kind` call.

Pass bar: all 6 runs pass. A failing completed run is a Change Review finding.

**Human Acceptance 1.** The owner accepts the delivered rule at Change Review.
