<<<OSGK-REVIEW-RESULT

# Isolated Plan Review Stage 1: `enforce-review-convergence` @ `f2804fcd`

**Target:** `openspec/changes/enforce-review-convergence/` (proposal, design, three delta specs, tasks, `plan-review.md` round 1 Preflight).

**Primary evidence read:**
- `review-and-response.md`, `recovery.md`, `harness-workspaces.md` and `isolated-agent-profiles.md`
- The Plan Review, Change Review and Change Update skills
- `review.mjs`, `index.mjs`, `paseo.mjs` and `bin/session-handoff.mjs`
- Part of `tests/session-handoff.test.mjs` and the `docs/testing.md` row
- The accepted `governed-review`, `plan-review` and `change-review` specs
- The worktree reflog
- The consumer `reliable-long-runs/plan-review.md`

## Review Finding 1: Decision 5 calls a non-isolated session "isolated Stage 1" and contradicts accepted requirements that the plan doesn't modify

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Claim:** A planner session launched for a review "is the isolated context", does Stage 1 itself and records it as isolated Stage 1.
- **Affected surfaces:**
  - Design Decision 5 and Decision 6
  - The `governed-review` ADDED requirement "A session launched for a review performs its own Stage 1"
  - The `governed-work` deltas
  - Proposal What Changes item 5 and Impact
- **Evidence:** Several accepted rules say isolated Stage 1 means a fresh, read-only `pi-reviewer` session that receives a frozen packet:
  - `isolated-agent-profiles.md`: "`stage-1-reviewer` … is fresh-context and exactly `read-only`; it may not mutate … review records". Also: "Local always means a fresh Paseo `pi-reviewer` session, never an internal subagent or another adapter."
  - `harness-workspaces.md` § Model roles: "The review rules decide whether review is isolated and require its fresh `pi-reviewer` session and frozen packet". Isolated Stage 1 looks up the `stage-1-plan-review` / `stage-1-change-review` role. The launch route uses `pi` and "never use `pi-reviewer`".
  - Accepted `governed-review` *Isolated Stage 1 asks local or external…* says local SHALL use the contained `pi-reviewer` session. *The local reviewer runs on one contained Paseo profile* says records carry the label `paseo-session: contained (pi-reviewer)`.
  - Accepted `change-review` *First and effectively new deliveries receive isolated Stage 1*: Stage 1 is "selected through the shared `stage-1-reviewer` profile". It "retains Stage 2 with the presiding review owner".

  The planner session breaks all of these. It is a `pi` session, not `pi-reviewer`. It runs the planner-role model, not the owner-configured `stage-1-*` reviewer role. It has write tools. It reads `findings.md` and the move reason instead of the frozen packet. It then presides over its own Stage 2.

  Neither `isolated-agent-profiles.md` nor the `change-review` spec is in Impact or Decision 6. Recording that session as "isolated Stage 1" would be an untruthful runtime record. It also silently bypasses the owner's configured reviewer model.
- **Simpler alternatives not compared:** The proposal's Smallest complete outcome compares no alternative for item 5. Two credible ones exist:
  - (a) The Execute session dispatches the one contained `pi-reviewer` itself, and the planner session is offered only for a planning consequence. That is still one new session per review, and the profile rules are kept.
  - (b) Record the fresh planner session's Stage 1 truthfully as context-integrated in a fresh session, which already has precedent for human entry. This would need an owner decision that isolation isn't required there.
- **Confidence:** High.
- **Suggested remedy:** Choose (a) or (b) through the owner. Reconcile the affected accepted requirements and `isolated-agent-profiles.md`. Disclose the reviewer-model consequence.
- **Permission supplied:** None. This is advisory.

## Review Finding 2: Decision 1 loosens the second-cycle restriction it claims to strengthen

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Claim:** The proposal says the change "strengthens existing rules".
- **Affected surfaces:** Decision 1's replacement paragraph and skill bullet; the `governed-review` and `plan-review` MODIFIED requirements; the proposal Non-goals.
- **Evidence:** The current rule allows the second cycle "only for a defect newly introduced or exposed by the first correction". That restriction appears in:
  - `review-and-response.md:761-764`
  - accepted `governed-review` *Bounded corrections converge…* ("MAY permit one further batch only for a defect newly introduced or newly exposed by the first batch")
  - accepted `plan-review:706-709`
  - both skills' "one newly introduced/exposed-defect batch" line

  The replacement text, the replaced skill bullet and both MODIFIED requirements drop that restriction. Any blocking finding, including one a reviewer missed earlier, can now consume cycle 2.

  The plan also contradicts itself on which rule is stricter. Proposal Non-goals says Roadmap Develop's line "stays compatible with the stricter shared rule". Decision 6 says that line is "stricter than the shared limit".
- **Confidence:** High.
- **Suggested remedy:** Keep the newly-introduced/exposed restriction for cycle 2 alongside the recovery link and stops. Fix the Non-goals sentence.
- **Permission supplied:** None.

## Review Finding 3: The new helper refusals return the full packet flagged for an external reviewer, so a refusal can turn into an isolated review

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Claim:** Decision 4 says the refusals "start nothing". Automated Evidence 1 proves this only by "no Paseo command recorded".
- **Affected surfaces:** Decision 4; task 3.1 and task 3.3; § Freeze a contained packet (fallback text).
- **Evidence:** In `review.mjs:110-112`, every result whose status isn't `completed` gets `externalReviewer: true`. `index.mjs:10` adds `manualHandoff: packet`. The standard says failures "return the external-reviewer handoff".

  So `bounded-review-stays-in-context` and `convergence-limit-owner-decision-required` would hand back the complete isolated packet labelled for external review. The presiding agent can then run an isolated review externally, which is the outcome the guard exists to prevent. The plan neither suppresses this nor tests for it.
- **Confidence:** High for the code path; medium for how often agents would follow it.
- **Suggested remedy:** Admission refusals should omit `externalReviewer` and `manualHandoff`, or mark the result as not a fallback. State in the standard that an admission refusal is not an external-reviewer fallback. Add assertions for both in the unit tests.
- **Permission supplied:** None.

## Review Finding 4: The Change Update blocking-now gate is too broad and blocks owner-directed corrections

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Claim:** Change Update refuses "any routed item whose Stage 2 disposition does not record its blocking-now consequence".
- **Affected surfaces:**
  - Decision 1's Change Update paragraph and Decision 2's routing clauses
  - The `plan-review` ADDED requirement "Change Update admits only consequence-bearing corrections…"
  - The `plan-review` *Precision-only finding* scenario
- **Evidence:** Human feedback and owner directions enter Stage 2 directly (Plan Review and Change Review Eligibility). An owner may knowingly ask for a correction that isn't blocking, such as a wording or clarity fix, or an improvement they want now.

  Under the new text that item can't be routed at all: no blocking-now consequence exists, so Change Update refuses it. The plan has no exception for an owner decision or direction. No live regression check covers owner-directed nonblocking corrections, even though the owner explicitly asked for regression coverage of the rule changes.
- **Confidence:** Medium-high.
- **Suggested remedy:** Admit items whose disposition records either a blocking-now consequence or an explicit owner decision to apply them now. Add a regression check for this case.
- **Permission supplied:** None.

## Review Finding 5: Round and correction-cycle counting is undefined across the lifecycle routes

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Claim:** "`Round: <n>` — 1 for the initial review of the current target; increments on every re-entry after a correction". Change Update reads "the allowance recorded in the review record".
- **Affected surfaces:** Decision 1's record fields and Change Update refusal; the `plan-review` ADDED requirement ("returns either refusal to Plan Review"); the `governed-review` ADDED round requirement.
- **Evidence:** Change Update also receives Change Review-origin corrections (Change Update Eligibility). The route is Change Review → Update → Plan Review → Execute → Change Review. The plan never says:
  - which record (`plan-review.md` or `findings.md`) Change Update reads for those corrections;
  - whether a post-delivery Plan Review continues the pre-execution round count or restarts at 1;
  - where refusals go when the origin was Change Review, since the spec names only Plan Review.

  Implementation-only corrections routed to Change Execute have no admission check; only the Stage 2 instruction covers them. If counts continue, legitimate post-delivery corrections stop. If counts reset, the loop can repeat through delivery.
- **Confidence:** Medium-high.
- **Suggested remedy:** Define per-target counting, which record holds it for each route, and the refusal return route for Change Review-origin corrections.
- **Permission supplied:** None.

## Review Finding 6: Live checks have setup and faithfulness gaps, and the regression coverage misses the riskiest changes

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Affected surfaces:** Design § Live checks; Manual Checks 1–2; tasks 5.3–5.5.
- **Evidence:**
  - **R1 can't pass as set up.** It hands off to the real helper from "one disposable scratch clone … outside the worktree". `startReview` requires a registered worktree for the branch at the checkpoint, and a Paseo project/workspace whose title equals the branch with `isolation: worktree` (`review.mjs:148-163`). The setup provisions no Paseo workspace. It also has no approval or cleanup for one, and no `change/fixture-review` branch. R1 would be refused.
  - **L1's prompt doesn't come from the helper.** It is "the exact packet produced by `start --entry osgk-change-review --implementation manual --packet-file <f>`". The manual implementation just echoes the caller's file, so the operator writes the packet. It is not the `composeLifecyclePacket` output that a real launch sends.
  - **Regression gaps:**
    - nothing checks that an agent receiving an admission refusal doesn't switch to the external route (see Review Finding 3);
    - Change Update's own refusals are never exercised live;
    - there is no owner-directed nonblocking-correction case (see Review Finding 4);
    - L4 doesn't say whether it is Plan Review or Change Review;
    - no Change Review convergence case exists.
- **Confidence:** High for R1 and L1; medium for the coverage gaps.
- **Suggested remedy:**
  - Plan Paseo workspace provisioning for the scratch, with approval and cleanup, or rescope R1.
  - Build L1's packet with `composeLifecyclePacket`.
  - Add the missing regression cases.
- **Permission supplied:** None.

## Review Finding 7: The Why section overstates the consumer evidence

- **Source / checkpoint:** Stage 1, at `f2804fcd`.
- **Claim:**
  - "From round 3 every round recorded only 'precision defects inside the approved meaning'".
  - "every reviewer started from scratch" because the baseline was optional.
- **Evidence:** The consumer `plan-review.md` doesn't support either claim:
  - Only round 3 carries the "precision defects" note.
  - Round 4 has an owner decision on behaviour semantics (RF4, option B).
  - Round 5 RF1 is a schema-invalid result.
  - Every round from 2 onward recorded a baseline.

  So the precision-only rule (item 2) and the baseline requirement (item 4) wouldn't have stopped most of those rounds. The round cap is what actually controls the loop.
- **Confidence:** High.
- **Suggested remedy:** Correct the Why section so the justification for each item matches the evidence. Nothing indicates the cap itself is wrong.
- **Permission supplied:** None.

## Review Finding 8: The Preflight record commit uses the wrong prefix

- **Source / checkpoint:** Stage 1, commit `f2804fcd`.
- **Evidence:** The reflog shows `f2804fcd` as "review: record Plan Review round 1 Preflight …" during an automatic run. The Plan Review skill says: "Keep the mutation prefix; `review:` is only for a human record-only review outside an active run."

  Separately, the Preflight records target checkpoint `ef246acc`, while the dispatched identity names `f2804fcd`. The only difference between the two is this record.
- **Confidence:** Medium. This is a record and checkpoint defect, not a plan defect.
- **Suggested remedy:** Stage 2 should decide whether a successor checkpoint with the correct prefix is needed.
- **Permission supplied:** None.

## Limitations

- I had no git access. I couldn't run `git diff`, `git log` or `git show`. I inferred commit identity and messages from the worktree reflog file only.
- I didn't run `openspec validate`, the tests, the practice archive or the link checks.
- I didn't read the full accepted spec files. I read only the requirements the deltas touch and the nearby isolated-review requirements. Other conflicts may remain.
- I read only parts of `tests/session-handoff.test.mjs`, `paseo.mjs`, `profiles.mjs`, `operations-and-handoffs.md` and the Roadmap Develop skill.
- I couldn't verify the owner confirmation in Pi session `01a15083`. I also couldn't check what the protected-meaning preview disclosed about item 5's reviewer-model consequence.
- I didn't read the archived improvement packets or the deferred change `proportional-fresh-context-review-routing`.
- I couldn't check whether the Paseo host could register a scratch workspace for R1.
- Agent-behaviour risks are judgments from the instruction text. They aren't observed behaviour.

OSGK-REVIEW-RESULT>>>
