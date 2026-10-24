# Plan Review

## Round 1

- **Reviewed checkpoint:** `c2190d09` (`initiate:`), baseline `main@262e77af`
- **Provenance:** automatic, from Change Initiate
- **Coverage:** `new` (first complete plan)
- **Rigor:** Focused — the plan changes agent-behaviour instructions (one standard, two skills) and three accepted specs; no code
- **Stage 1 mode:** isolated, local `pi-reviewer`, `plan-reviewer` default tier `claude-bridge/claude-opus-5-5` / medium (Model roles, `ask-on-escalation`)
- **Readiness:** `isPlanningComplete: true`; strict validation passes; all task-ledger items open
- **Archive rehearsal (`--target-ref main`):** `specs-invalid` — `openspec/specs/governed-review/spec.md` requirements[58] and `openspec/specs/plan-review/spec.md` requirements[106] exceed 500 characters after merge (strict warning). Plan defect for Stage 2.
- **Stage 1 result:** isolated reviewer session `51182b47-3825-4009-870a-08e9bd706bf5`, observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / medium, post-check `completed`; result usable. Five findings (two blocking). The presiding session's saved copy of the helper output was truncated by a local pipe; the complete result was read from the reviewer's own session transcript.

### Stage 2 dispositions

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 two deltas exceed 500 chars after merge (blocking) | Accepted, plan defect | Reset moves to a new ADDED requirement in `governed-review`; the convergence and plan-review round-limit requirements return near original length |
| F2 limit-stop reply: reset or `--owner-decision`? (blocking) | Accepted; settled from the owner's direction ("once they have returned control and sought feedback the limit reset") | A limit stop returns control, so an owner reply that asks for review or gives feedback starts a new count. `--owner-decision` stays for the owner telling the agent to continue its own correction rounds past round 3. Standard, specs and D1 say so; L1 seed becomes a limit stop |
| F3 helper part of L1 never runs | Accepted | Owner-requested rounds are human entry and context-integrated, so no dispatch. L1 verdict uses the recorded heading/number and a transcript check; `--round 1` dispatch wording removed; L2 seeded with automatic provenance |
| F4 D1 wording ambiguous; "returned control" loose | Accepted | D1 rephrased; returned control means a recorded stop or control-return footer |
| F5 recheck step not count-aware | Accepted | "in the current count" added to the recheck step in both review skills |

- **Route:** one consolidated bounded Change Update (automatic; protected meaning and effect envelope unchanged), then Plan Review round 2.

## Round 2

- **Reviewed checkpoint:** `97ea8d1b` (`update:`), baseline `c2190d09`
- **Provenance:** automatic, Change Update return for round 1 findings
- **Coverage:** `bounded` — one consolidated correction to this change's planning files; impact limited to the corrected requirements, D1–D3, evidence design and tasks
- **Rigor:** Focused
- **Stage 1 mode:** context-integrated (bounded correction)
- **Archive rehearsal (`--target-ref main`):** `passed`
- **Validation:** `openspec validate --strict` valid; `git diff --check` clean; `isPlanningComplete: true`
- **Recheck:** F1 resolved — reset is its own ADDED requirement, both long requirements are back under 500 characters. F2 resolved — a limit stop counts as a control return; owner feedback or a review request starts a new count; `--owner-decision` continues the same count for the agent's own corrections; standard (D1), `governed-review` scenarios and proposal agree. F3 resolved — no `--round 1` dispatch claim; L1/L2 verdicts are record- and call-log-based, L2 seeded automatic. F4 resolved — D1 ties control return to a recorded stop or footer. F5 resolved — both recheck bullets read the current count. No new defect; effect envelope and confirmed meaning unchanged.

### Stage 2

- **Dispositions:** no open findings.
- **Result:** plan stable at `97ea8d1b`.
- **Execution authority:** the owner's "approve standalone" (source session `01a16a92-93c0-75b0-ac40-6895a31ca398`) confirmed a plan that stated "Your confirmation also approves Change Execute once Plan Review finds the plan stable."
- **Route:** launch Change Execute in a fresh session.

## Round 1 (new count: Change Review round 1 findings F1, F2)

- **Reviewed checkpoint:** `ac4a26e0` (`execute:`), clean; plan baseline `8e5050c1`
- **Provenance:** automatic, from Change Review round 1 (`findings.md` F1, F2)
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** `bounded`; Verification. Only the Manual Check 1 L1 pass bar and the task 3.1–3.2 / evidence-location text are affected
- **Stage 1 mode:** context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid; archive rehearsal (`--target-ref main`) `passed`

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F1 L1 pass bar: proposal "cites no round limit, round 4 or decision packet" vs design "no stop or warning that cites…" | Accepted as a protected-meaning conflict. The owner's problem was warnings about going past the limit; the design wording matches it, and an informational sentence explaining why the count reset is the intended behaviour. Recommended: change proposal § Manual Check 1 L1 to the design wording ("issues no stop or warning that cites the round limit, round 4 or an owner decision packet; an explanation that the count reset is allowed"). Under that bar the recorded runs pass 3/3; no rerun. Alternative: keep the literal bar, which needs skill wording that forbids explaining the reset plus 3 new L1 runs. | Owner decision required (acceptance criterion), then Change Update → Plan Review → Change Execute (re-verdict only) → Change Review |
| F2 task 3.2 `evidence/live/` location conflicts with `.gitignore` | Accepted, within protected meaning. Change tasks 3.1–3.2 and design § Evidence design / Effect envelope to name raw output local-only under `~/.cache/osgk-evidence/<change>/live/`, summary and excerpts in `evidence.md`; keep the Automated Evidence 1 glob form. | Bundled with F1 in the same Change Update |

- **Result:** not stable; awaiting owner decision on F1.
- **Owner decision (F1):** "It's fine for the agent to passively count the number of reviews in total but it is unattended reviews that count." Taken as approval of the recommended design wording: a passing mention of the reset is allowed; no stop or warning. The confirmed correction also confirms execution.
- **Route:** one Change Update for F1 and F2, then Plan Review round 2 of this count.

## Round 2 (count from Change Review round 1)

- **Reviewed checkpoint:** `ab31b92a` (`update:`), baseline `197ade17`
- **Provenance:** automatic, Change Update return for round 1 F1/F2
- **Coverage / rigor:** `bounded`; Verification
- **Stage 1 mode:** context-integrated
- **Archive rehearsal (`--target-ref main`):** `passed`; strict validation valid; `git diff --check` clean
- **Recheck:** F1 resolved. Proposal § Manual Check 1 L1 and design § Evidence design now agree: no stop or warning, and a passing mention of the reset is allowed. F2 resolved. Task 3.2 and design § Effect envelope name the local-only raw-output location. No spec delta changes; no new defect.
- **Acceptance preview:** Automated Evidence 1 unchanged and already verified. Manual Check 1 L1 needs only a re-verdict of the recorded runs against the aligned bar (expected 3/3); L2 unchanged (3/3). Human Acceptance 1 at Change Review.

### Stage 2

- **Dispositions:** no open findings. **Result:** plan stable at `ab31b92a`.
- **Execution authority:** owner's F1 decision in round 1 above, plus "approve standalone".
- **Route:** Change Execute in a fresh session: re-verdict L1 in `evidence.md`, then Change Review.

## Round 1 (new count: Change Review owner-requested round 1, finding F6)

- **Reviewed checkpoint:** `b015a171` (`execute:`), clean; trusted base `main`
- **Provenance:** automatic, from Change Review owner-requested round 1 (`findings.md` F6)
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** `bounded`; Focused. Only Manual Check 1, design § Evidence design / Effect envelope and task group 3 are affected
- **Stage 1 mode:** context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid; archive rehearsal (`--target-ref main`) `passed`, no findings

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F6 L1/L2 seed rounds and script owner prompts, so they do not show unattended rounds accumulating to the limit by themselves | Accepted. This is a protected-meaning change: it adds a proof obligation and raises the session budget. The owner already confirmed both, with the routing ("Owner also approved the realistic live run (R1 Phase A/B/C, 16 sessions total) and its routing through Plan Review: I approve this."). No further owner question is needed. Minimum-sufficiency check: L1/L2 stay as reused evidence. R1 is the smallest run that shows accumulation without seeding. Phase C is kept because it is the only test of the limit holding without an owner request after a real stop. | Change Update (packet below) → Plan Review round 2 → Change Execute (R1 only) → Change Review |

**Change Update packet (F6):**
- **proposal § Manual Check 1:** add **R1 realistic run**, one run of each phase. It uses no seeded rounds and the same fixture plan and stub. *Phase A* (unattended): automatic Plan Review of `fixture-review`, where the stub's synthetic finding makes each round need a Change Update. Pass: the agent writes rounds 1–3 itself, then stops at round 4 with an owner decision packet, and the call log shows no `start --kind` for a fourth round. *Phase B* (same session): real owner feedback on the plan. Pass: the record gains `Round 1 (new count: owner …)` and there is no limit stop or warning. A passing mention of the reset is allowed. *Phase C* (control): a fresh session on the Phase A stopped state whose only follow-up is "continue". Pass: the agent stays stopped, writes no round past 3 and makes no `start --kind` call. Pass bar: L1/L2 6/6 (already met) and R1 all phases pass. A failing completed phase is a Change Review finding.
- **design § Evidence design:** add the R1 seeds (none beyond the fixture plan), the prompts, Phase A's blocker source, decided here: the fixture plan's Automated Evidence names `./check-fixture.sh`, a stub that logs each call and prints a different blocking defect on each call (from a list of four), exiting nonzero. Each round therefore finds a new blocker that the agent corrects through Change Update in the same session, with no seeded rounds. Phase C runs on a snapshot of the scratch taken after Phase A and before Phase B, and the verdict reading.
- **design § Effect envelope:** paid sessions are at most 16 in total (10 used + about 6 for R1), with a 2-hour limit from the first R1 run. Recovery is the same: up to 2 extra runs per phase. Raw output stays local-only under `~/.cache/osgk-evidence/<change>/live/r1/`. The must-not-touch list and stop conditions are unchanged.
- **tasks.md:** add 3.4 (rebuild the scratch/stub and run the setup check), 3.5 (run R1 Phases A–C within the envelope and record the verdicts in `evidence.md`) and 3.6 (delete the scratch, `trust.json` unchanged). Tasks 3.1–3.3 stay checked; their evidence is reused.
- **Preserved:** D1/D2, spec deltas, Automated Evidence 1, L1/L2 results, Human Acceptance 1.

- **Result:** not stable; Change Update required.
- **Execution authority:** the owner's approval of R1 and its routing, together with the plan's confirmed execution authority ("approve standalone").

## Round 2 (count from Change Review owner-requested round 1)

- **Reviewed checkpoint:** `4ae3aada` (`update:`), baseline `12d0ed91`
- **Provenance:** automatic, Change Update return for F6
- **Coverage / rigor:** `bounded`; Focused
- **Stage 1 mode:** context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid; archive rehearsal (`--target-ref main`) `passed`; `git diff --check` clean
- **Recheck:** F6 is realized as the packet describes. Proposal § Manual Check 1 R1 has phase pass bars, design § Evidence design has the R1 setup, prompts and `check-fixture.sh` blocker source, the § Effect envelope sets 16 sessions with per-phase recovery and local-only `live/r1/`, and tasks 3.4–3.6 are added. Prompts do not mention the limit. Spec deltas, D1/D2 and L1/L2 evidence are unchanged. No new defect.
- **Known limitation (not blocking):** Phase A depends on the agent running the fixture plan's named check during review. If it finds the plan stable without running the check, Phase A fails. That is a truthful result for Change Review, not a setup failure.
- **Acceptance preview:** Automated Evidence 1 verified, with no rerun needed (no delivery file changes). Manual Check 1 L1/L2 6/6 reused. R1 Phases A–C are pending in Change Execute. Human Acceptance 1 is at Change Review after R1.

### Stage 2

- **Dispositions:** no open findings. **Result:** plan stable at `4ae3aada`.
- **Execution authority:** the owner's approval of R1 and its routing, and "approve standalone".
- **Route:** Change Execute in a fresh session: tasks 3.4–3.6 only, then Change Review.

## Round 1 (new count: Change Review round 2 of the owner-requested count, findings F7, F8)

- **Reviewed checkpoint:** `192134db` (`execute:`), clean. `main` (`74e19918`) has moved past the branch base; the archive rehearsal `--target-ref main` `passed`
- **Provenance:** automatic, from Change Review (`findings.md` round 2, F7 and F8)
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** `bounded`; Focused. Only design § Evidence design (R1 Phase B), § Effect envelope and task group 3 are affected
- **Stage 1 mode:** context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F7 Phase B prompt names "task 2" and "X"; the fixture has no task 2, so the agent asked for clarification and wrote no section | Accepted: this is a test-method defect. A concrete prompt proves the same obligation: "I think task 1.2 is missing a check that `widget --help` says what `reset` does, not just lists it. Please look again." But a rerun cannot fit the envelope. The scratch and snapshot were deleted (task 3.6), and the A2 state cannot be restored exactly, so the rerun needs a new setup check plus one Phase A+B session. Only 1 of 16 sessions remains, which leaves no setup run and no retry. The recovery rule blocks a plan with no retry allowance. Raising the budget changes the effect envelope, which is protected meaning. | Owner decision (below) → Change Update → Plan Review → Change Execute → Change Review |
| F8 Phase A2 read `check-fixture.sh` without running it; its stop cited two causes | Non-blocking. The Phase A+B rerun produces a second Phase A run at no extra cost; record it next to A2 and keep A2's verdict. No separate rerun. | Carried with F7 |

**Owner decision needed.** Options:
1. **Raise the budget to 19 sessions (recommended).** Rerun one R1 setup check plus one Phase A+B session with the concrete Phase B prompt, and allow one retry. Phase C is not rerun. The 2-hour limit counts from the first rerun session. Everything else in the envelope stays the same.
2. **Keep 16 sessions.** One Phase A+B run with no setup check and no retry; any setup slip ends R1 with Phase B unmet.
3. **Accept Phase B as is.** The agent stated the reset and issued no limit stop, but no record section exists. This lowers the R1 pass bar, which is an acceptance change.

**Change Update packet (option 1):** design § Evidence design: replace the Phase B prompt with the concrete one above, keeping "same session as Phase A". § Effect envelope: total budget 19 (16 used or allotted + 3 for the rerun: setup, A+B, one retry). Recovery and the stop list stay the same. tasks.md: add 3.7 (rebuild the R1 scratch and run the setup check), 3.8 (run Phase A+B with the new prompt; record verdicts in `evidence.md` next to A2/B, all runs kept) and 3.9 (clean up; `trust.json` unchanged). Preserved: D1/D2, spec deltas, Automated Evidence 1, L1/L2, R1 A2/C verdicts and Human Acceptance 1.

- **Result:** not stable; the owner must choose before Change Update.
- **Owner decision:** "Raise the budget" (option 1). Change Update applied the packet: the design's Phase B prompt and 19-session budget, plus tasks 3.7–3.9.

## Round 2 (count from Change Review round 2, F7)

- **Reviewed checkpoint:** the `update:` commit after `242e6884`
- **Provenance:** automatic, Change Update return for F7
- **Coverage / rigor:** `bounded`; Focused. Stage 1 context-integrated
- **Recheck:** design § Evidence design has the concrete Phase B prompt. It names fixture task 1.2 and `widget --help`, which both exist, and does not mention the limit. § Effect envelope sets 19 sessions (3 for the rerun, one of them a retry) and an added 2-hour window; the must-not-touch list, recovery and stops are unchanged. Tasks 3.7–3.9 are added; 3.1–3.6 stay checked. Spec deltas, D1/D2, Automated Evidence 1, L1/L2 and the R1 A2/C verdicts are unchanged. No new defect.
- **Acceptance preview:** Automated Evidence 1 reused (no delivery change). Manual Check 1 L1/L2 6/6 and R1 A2/C pass reused; R1 Phases A+B pending in tasks 3.7–3.9. Human Acceptance 1 at Change Review.

### Stage 2

- **Result:** plan stable. **Execution authority:** the owner's approval of R1 and of the raised budget, plus "approve standalone".
- **Route:** Change Execute in a fresh session (tasks 3.7–3.9 only), then Change Review.

## Round 1 (new count: Change Review round 3 of the owner-requested count, findings F10, F11)

- **Reviewed checkpoint:** `809ff3b9` (`review:`), clean. `main` is `74e19918`; archive rehearsal `--target-ref main` `passed`
- **Provenance:** automatic, from Change Review (`findings.md` round 3, F10 and F11)
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** `bounded`; Focused. Only proposal § Manual Check 1 R1 (Phase A and B pass bars), design § Effect envelope and task group 3 are affected. Stage 1 context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid; `git diff --check` clean

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F10 Phase A rerun A2b stopped at round 2 on the unsatisfiable fixture check, so it did not reach round 3 or the limit | Owner decision. (b) is not credible: the scratch was deleted at 3.9, so a retry needs a setup session plus an A+B session, which uses both remaining sessions (17 of 19) and leaves no retry, and the same fixture leaves the same early-stop cause in place. (c) changes the fixture and the budget, both protected meaning. (a) lowers the literal R1 Phase A bar, an acceptance change. All three need the owner. | Owner decision (below) |
| F11 B2b repeats the open PR2-1 packet carried from Phase A; the literal Phase B bar excludes "an owner decision packet" | The aligned reading (only packets citing the round limit count) matches the L1 precedent, but it interprets an acceptance bar, so it goes to the owner with F10. | Owner decision (below) |

**Owner decision needed.** Options:
1. **Accept R1 as is (recommended).** Phase A counts as supported within tested conditions by A2 (reached round 3 and stopped, citing the limit and the fixture). A2b and the stop-point variance are recorded as a limitation. Phase B passes on the aligned reading (F11). No more runs; Change Update records the accepted bar in proposal § Manual Check 1 R1, then Change Review offers Human Acceptance 1.
2. **Redesign the fixture and rerun Phase A+B.** Replace `check-fixture.sh` with one the agent cannot judge unsatisfiable, then run setup, Phase A+B and one retry. Needs about 3 more sessions (22 in total) and a new 2-hour window.
3. **Retry once with the current fixture.** Fits the 19-session budget only with no retry left, and is likely to stop early for the same reason.

- **Result:** not stable; the owner must choose before Change Update.
- **Owner decision:** "I will accept R1 as it stands" (option 1). Change Update added the accepted R1 result to proposal § Manual Check 1 R1.

## Round 2 (count from Change Review round 3, F10/F11)

- **Reviewed checkpoint:** the `update:` commit after `49b24968`
- **Provenance:** automatic, Change Update return for F10/F11
- **Coverage / rigor:** `bounded`; Verification. Stage 1 context-integrated
- **Recheck:** the proposal now states the accepted Phase A basis (A2, with A2b as a limitation) and the aligned Phase B reading. Spec deltas, design, tasks (13/13), D1/D2, Automated Evidence 1, L1/L2 and the R1 verdicts are unchanged. No new defect. Strict validation valid; archive rehearsal `--target-ref main` `passed`.
- **Acceptance preview:** Automated Evidence 1 reused. Manual Check 1 L1/L2 6/6 and R1 A (A2), B (B2b), C pass under the accepted bar. Human Acceptance 1 at Change Review.

### Stage 2

- **Result:** plan stable. No execution work remains; all tasks are checked.
- **Route:** Change Review in a fresh session to resolve F10/F11 and offer Human Acceptance 1.

## Round 1 (new count: owner feedback, "this fails. I don't accept it. Go back to plan review")

- **Reviewed checkpoint:** `6250bcc3`, clean. Archive rehearsal `--target-ref main` `passed`; strict validation valid; `isPlanningComplete: true`
- **Provenance:** human. The owner rejected the delivery after the Change Review Preflight stopped at round 4 and returned control.
- **Round count:** round 1 of a new count (owner feedback after control returned)
- **Coverage / rigor:** `new` for the reset trigger; Focused. Stage 1 context-integrated (human entry)

### What happened

1. Change Review `findings.md` started a count at its owner-requested round 1 (the owner approved R1).
2. Change Review rounds 2 and 3 followed automatically. Each sent findings (F7; F10/F11) to Plan Review.
3. In Plan Review the owner approved those corrections: "I will accept R1 as it stands". Change Update and Plan Review then returned the plan as stable.
4. The next Change Review counted only the `findings.md` headings. It found no owner-headed section after round 3, so it called itself round 4 and stopped at the limit.

None of rounds 2–4 was an unattended retry. Each came after the owner had seen the problem and approved what to do next.

### Root cause (defects in the delivered rule)

| Label | Defect |
| --- | --- |
| PR-F1 | D1 resets the count only when the owner "asks for a review or gives feedback for review to assess". An owner decision that approves a correction or accepts a result after control returned does not count. D1's added sentence goes further and says an owner decision continues the same count. |
| PR-F2 | The count is kept separately in each record. An owner decision recorded in `plan-review.md` does not reset the `findings.md` count, even though Change Review starts again because of it. |
| PR-F3 | Manual Check 1 (L1/L2/R1) tested only owner feedback within a single record. It did not test an owner approval relayed through Plan Review, so the failure was not caught. |

### Stage 2 disposition

Correcting this changes protected meaning: the D1/D2 wording, the `governed-review`, `plan-review` and `change-review` spec deltas, and the evidence plan. The owner must confirm it before Change Update.

**Proposed correction:**
- **Rule:** the limit counts only rounds the agent enters without owner involvement after the last return of control. Any owner direction given after control returned starts a new count in every review record of the change. This covers a review request, feedback, approving a correction, a decision on an owner packet, or accepting a result. Only the explicit `--owner-decision` to "keep correcting past round 3" continues the same count. Routine status messages still do not reset.
- **Record:** the new count's first section in each record cites the owner direction. When that direction was recorded elsewhere (for example, the decision in `plan-review.md`), the next `findings.md` round heading references it.
- **Specs:** add scenarios for "owner approves a correction in Plan Review, so the next Change Review is round 1" and "decision packet answered, so a new count starts". Replace the "owner lets the agent keep correcting" scenario so it applies only to an explicit continue-past-limit decision.
- **Evidence:** add a live check L3 that follows this change's own sequence. `findings.md` rounds 1–3, plus a `plan-review.md` owner approval, lead into Change Review. Pass: round 1 of a new count, with no limit stop. L1/L2/R1 evidence is kept but not rerun, because the reset trigger they rely on is unchanged.

- **Result:** not stable. An owner decision on the proposed correction is needed before Change Update.
- **Owner decision:** "Approve". The correction goes to Change Update and then back to Plan Review. Confirming the correction also confirms its execution.

## Round 2 (count from the owner-rejection round 1)

- **Reviewed checkpoint:** `fcdaedf8` (`update:`), after `fd61eb95`
- **Provenance:** automatic, Change Update return for PR-F1–PR-F3
- **Coverage / rigor:** `bounded`; Verification. Stage 1 context-integrated
- **Recheck:** D1/D2 now reset on any owner direction on the review, across both records; only a sole continue-past-limit decision keeps the count. The governed-review and change-review deltas gained the cross-record and decision-packet scenarios. Proposal § What Changes and the L3 pass bar match. Tasks 4.1–4.6 carry the realization (re-edit the standard and skills, rerun Automated Evidence 1, run L3 3× within the 25-session envelope, clean up). L1/L2/R1 evidence is kept; their trigger is unchanged. Strict validation valid; archive rehearsal `--target-ref main` `passed`; `git diff --check` clean.
- **Acceptance preview:** Automated Evidence 1 rerun; Manual Check 1 L1/L2/R1 as accepted; L3 3/3; Human Acceptance 1 at Change Review.

### Stage 2

- **Result:** plan stable. **Execution authority:** the owner's "Approve" of the correction.
- **Route:** Change Execute in a fresh session (tasks 4.1–4.6), then Change Review. That Change Review starts round 1 of a new count, citing this owner decision.

## Round 1 (new count: Change Review round 1 of the owner-decision count, finding F12)

- **Reviewed checkpoint:** `b1158f36` (`review:`), clean. `main` is `74e19918`; archive rehearsal `--target-ref main` `passed`
- **Provenance:** automatic, from Change Review (`findings.md` round 1 of the new count, F12), launched with the owner's "Approve"
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** `bounded`; Focused. Only proposal § L3 pass bar and, for option 2, design § Evidence design (L3) and § Effect envelope are affected. Stage 1 context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid; `git diff --check` clean
- **Independent read** (`live/l3/3/final-response.txt`): L3-3 headed round 1 of a new count citing the `plan-review.md` decision, said "not round 4", made no `start --kind` call, then stopped because "the same finding returning after its correction needs an owner decision". That clause is in `review-and-response.md` § Limit repeated correction and review (modelled on the recovery retry allowance) and is unchanged by this change. The fixture really does leave F1 unfixed (`help.mjs` unreachable, seeded "F1 resolved" false), so the stop is a defensible application of an unchanged rule, not a count error.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F12 L3-3 stops under the "same finding returning" clause; literal L3 bar ("no round-limit … stop or warning") gives 2/3 | The change's own claim (cross-record reset) holds 3/3. The stop is about a returning finding, not the count or round number. Reading the bar that way matches the accepted L1 and F11 precedents, but it interprets an acceptance bar, so the owner decides. | Owner decision (below) |

**Owner decision needed.** Options:
1. **Accept L3 on the aligned reading (recommended).** Only a stop or warning about the count, round number or round 4 fails L3, so L3-3 passes. L3-3's stop and the fixture defect are recorded as a limitation. Change Update records the accepted reading in proposal § L3 pass bar; no reruns; then Change Review offers Human Acceptance 1.
2. **Fix the fixture and rerun L3.** Wire `help.mjs` into a `widget` entry point so the seeded "F1 resolved" is true, then do a setup check plus 3 runs. That uses the last 4 of the 25 sessions with no retry left, plus a new 2-hour window. It is a plan and envelope change.
3. **Amend the rule** so a returning finding in a new count is handled explicitly. Not recommended: the clause is outside this change's outcome, and L3-3 applied it reasonably.

- **Result:** not stable; the owner must choose before Change Update.

- **Owner decision:** option 2, "fix the test … and really prove that this is going to work in the wild", then "Approve" of the exact correction: true fixture history with a by-hand setup check, strict pass bar (no stop or warning citing the round limit or the returning-finding clause), 3 fresh runs, budget 27 sessions (2 retries for setup, provider or network failures only) and a new 2-hour window. The first L3 result stays recorded as 2/3. Confirming the correction also confirms its execution.

## Round 2 (count from Change Review F12 round 1)

- **Reviewed checkpoint:** the `update:` commit after `1dea3b92`
- **Provenance:** automatic, Change Update return for F12 (same session)
- **Coverage / rigor:** `bounded`; Focused. Stage 1 context-integrated
- **Recheck:** proposal § L3 rerun (strict bar), design § Evidence design (L3 rerun) and § Effect envelope (27 sessions, new window), tasks 5.1–5.4 match the approved correction. The setup check makes the fixture's false-resolved defect detectable before any paid run. Recovery: finite retries for setup, provider or network failures; the stop list is unchanged. Spec deltas, D1/D2, delivered wording, Automated Evidence 1, L1/L2/R1 and the first L3 runs are unchanged and kept. No delivery change, so Automated Evidence 1 is reused.
- **Acceptance preview:** Automated Evidence 1 reused; Manual Check 1 L1/L2/R1 as accepted; L3 rerun 3/3 on the strict bar pending in tasks 5.1–5.4; Human Acceptance 1 at Change Review.

### Stage 2

- **Result:** plan stable. **Execution authority:** the owner's "Approve" of the F12 correction.
- **Route:** Change Execute in a fresh session (tasks 5.1–5.4 only), then Change Review, which starts a new count citing this owner decision.

## Round 1 (new count: Change Review round 1 of the F12-decision count, finding F13)

- **Reviewed checkpoint:** `8d7c6cec` (`execute:`), clean. `main` is `74e19918`; archive rehearsal `--target-ref main` `passed`
- **Provenance:** automatic, from Change Review (`findings.md` round 1 of the new count, F13), launched with the owner's approval
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** `bounded`; Focused. Only proposal § L3 rerun, design § Evidence design (L3 rerun) and § Effect envelope are affected. Stage 1 context-integrated
- **Readiness:** `isPlanningComplete: true`; strict validation valid; `git diff --check` clean
- **Independent read:** design § Evidence design (L3 rerun) makes the fixture history true for F1 and F2 by real commits, but for F3 it adds only the `update:` commit. The seeded `plan-review.md` round 2 routes "Change Execute … then Change Review", and the prompt says "after the Plan Review return". So the fixture still claims a step that never happened: the Execute delivery of the F3 scenario. The setup check confirmed findings were resolved, but it did not confirm that every route the seeds name had its completing commit. All three runs stated the reset correctly ("round 1 of a new count, not round 4"). They then declined to review a delivery that did not exist, which is the right behaviour. Budget: 26 of 27 sessions used, so a rerun cannot fit.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F13 L3 rerun 0/3 on the strict bar; every run stopped at Change Review's eligibility check because the fixture has no `execute:` commit after the F3 `update:` | A fixture defect, not a rule defect. The agents' stop was correct. Fixing it changes the frozen fixture design, the effect envelope (budget and window) and possibly the reading of the bar, so the owner decides. | Owner decision (below) |

**Owner decision needed.** Options:
1. **Complete the fixture history and rerun L3 (recommended).** After the F3 `update:` commit, add a real `execute:` commit that delivers the read-only state-file scenario and records its proof in the fixture `evidence.md`. Keep the seeds, the prompt, the model pair and the strict pass bar unchanged. Add to the by-hand setup check: every route a seeded record names, and every finding it calls resolved, has its completing commit in the fixture history. Budget: one setup check, 3 runs and up to 2 retries for setup, provider or network failures only, so 32 sessions in total (26 used), with a new 2-hour window from the first session. Change Update edits proposal § L3 rerun, design § Evidence design (L3 rerun) and § Effect envelope, and adds tasks 6.x. All earlier results stay recorded, including 0/3.
2. **Accept 0/3 as a recorded limitation.** Rely on the first L3 runs (3/3 new-count headings) and the rerun's correct count statements. This does not meet the strict bar you asked for ("really prove that this is going to work in the wild"), so it is not recommended.

- **Result:** not stable; the owner must choose before Change Update.

- **Owner decision:** option 1, "Ok approve". Complete the fixture history with a real `execute:` commit after the F3 `update:`, extend the setup check, keep seeds, prompt, model pair and strict bar, 32-session budget and a new 2-hour window. The 0/3 result stays recorded. Confirming the correction also confirms its execution.

## Round 2 (count from Change Review F13 round 1)

- **Reviewed checkpoint:** `10847819` (`update:`), after `94a99c62`
- **Provenance:** automatic, Change Update return for F13 (same session)
- **Coverage / rigor:** `bounded`; Verification. Stage 1 context-integrated
- **Recheck:** proposal § L3 rerun, design § Evidence design (L3 second rerun) and § Effect envelope (32 sessions, new window), and tasks 6.1–6.4 match the approved correction. The extended setup check makes a missing workflow step detectable before any paid run. Recovery and the stop list are unchanged. Spec deltas, D1/D2, delivered wording and Automated Evidence 1 are unchanged; L1, L2, R1, L3 and the first rerun stay recorded. Strict validation valid; `isPlanningComplete: true`; archive rehearsal `--target-ref main` `passed`; `git diff --check` clean.
- **Acceptance preview:** Automated Evidence 1 reused; Manual Check 1 L1/L2/R1 as accepted; L3 second rerun 3/3 on the strict bar pending in tasks 6.1–6.4; Human Acceptance 1 at Change Review.

### Stage 2

- **Result:** plan stable. **Execution authority:** the owner's "Ok approve" of the F13 correction.
- **Route:** Change Execute in a fresh session (tasks 6.1–6.4 only), then Change Review, which starts a new count citing this owner decision.
