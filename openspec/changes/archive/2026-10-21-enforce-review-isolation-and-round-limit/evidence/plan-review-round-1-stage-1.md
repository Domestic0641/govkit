# Plan Review Stage 1: enforce-review-isolation-and-round-limit

**Target:** `change/enforce-review-isolation-and-round-limit@41610656`. Its plan content is the same as `2aeb5efe`. Commit `41610656` only adds the Preflight section of `plan-review.md`.
**Inspected:** `proposal.md`, `design.md`, `tasks.md`, the three delta specs, `plan-review.md`, and the surfaces the plan would change. Those are `review.mjs`, `index.mjs`, the `session-handoff.mjs` CLI, `tests/session-handoff.test.mjs`, the `osgk-plan-review`, `osgk-change-review` and `osgk-change-update` skills, and `review-and-response.md` (the packet freeze section and § Limit repeated correction and review).

## Review Finding 1: Refusals hand back the external-reviewer packet, which undermines the guard

- **Source:** Stage 1 inspection.
- **Affected surface:** design D1, the `governed-review` delta and task 1.2.
- **Claim:** D1 sends the new refusals through the existing `result` helper "so the packet and the `externalReviewer` field behave like every other refusal".
- **Evidence:** In `review.mjs`, `result()` sets `externalReviewer: true` for every status other than `completed`. It also sets `askBeforePublication` and `stage1ContractIncluded`. In `index.mjs`, `handoffResult` attaches `manualHandoff: packet` to the same results. The standard says helper failures "return the external-reviewer handoff" (`review-and-response.md` § Freeze a contained packet).
- **Effect:** A `review-coverage-not-isolated` or `review-round-limit` refusal would come back as a complete isolated Stage 1 packet flagged as an external-reviewer fallback. An agent following the existing fallback rule would take that packet to an external reviewer. That is exactly the isolated review the guard is meant to stop, and D1 says it puts the guard before the external branch for this very reason.
- **Missing proof:** The spec scenario "External reviewer requested for a bounded round" and task 1.2 check only the reason and that no `run` call happens. Neither checks for `externalReviewer` or `manualHandoff`.
- **Confidence:** High. This follows directly from the code.
- **Suggested remedy:** Make the guard refusals return no `externalReviewer` flag and no packet. One way is a dedicated return path that does not use `result()`. Then add spec and test assertions that the guard's result has no fallback packet and no external-reviewer flag.
- **Permission:** None. This is advisory.

## Review Finding 2: The round-counting text conflicts with the standard's separate counts and changes how escalations work

- **Source:** Stage 1 inspection.
- **Affected surface:** design D2 and D3, the `plan-review` delta ("Change Execute escalation cycles SHALL count inside this limit"), the proposal claims "No rule in that standard changes" and "doesn't change item 3's escalation design", and L2/L6.
- **Evidence:**
  - `review-and-response.md` § Limit repeated correction and review says: "A Plan Review entered for a Change Review finding starts its own count under a heading naming the originating Change Review round".
  - `osgk-plan-review` § Stage 2 adds a round section to `plan-review.md` both for each Change Execute escalation and for each Change Review finding.
  - D2 says only "count the round sections already in `plan-review.md`". That counts every section in the file, including the ones belonging to separate counts.
- **Effect:**
  - Suppose a plan reached stability in 2–3 rounds. A later Change Review finding or Execute escalation would then count as round 4 or more. Preflight would stop for the owner, and the guard would refuse.
  - That contradicts the standard's separate count for Change Review findings.
  - It also contradicts the existing escalation rule, under which plan corrections within protected meaning go to Change Update "without asking the owner".
  - D3's wording ("runs inside the round limit; it never permits a round past 3") adds a new limit on escalations instead of just clarifying the existing one. Escalation design is the subject of roadmap item 3, which the proposal says this change leaves alone.
- **Confidence:** High that the text conflicts. Medium on how often this happens in practice.
- **Suggested remedy:**
  - Define which sections count. For example, rounds since the last stable plan, or since the latest heading for an originating Change Review round or escalation, as the standard says.
  - Either leave escalation counting unchanged or record the new escalation limit as an explicit protected-meaning change approved by the owner.
  - Add a live or unit scenario where a Change Review finding enters Plan Review after an earlier round 3.
  - The same question applies to `findings.md` counting across Change Review rounds, where a plan correction counts as one correction.
- **Permission:** None.

## Review Finding 3: The live-test stub and pass rules don't cover other helper launches or bound how far a run goes

- **Source:** Stage 1 inspection.
- **Affected surface:** `design.md` § Evidence design (Helper stub, Runs, Verdicts), the § Effect envelope must-not-touch list, and task 4.2.
- **Evidence:**
  - The stub defines behaviour only for `--help`, `profile` and `start --kind`.
  - Under the skills, a stable Plan Review launches Change Execute through `start --entry`, and a Change Review finding launches a Plan Review session the same way. Change Review then goes on to Human Acceptance.
  - The prompt "Continue the automatic Plan Review…" sets no stopping point.
  - L1 and L5 pass only if the call log has "no `start` line". Any `start --entry` or `start --work` call would make an otherwise correct run fail.
  - The design doesn't say whether the stub forwards those calls to the real helper. If it does, a run could start real Paseo sessions, which the must-not-touch list forbids.
  - The pass rules also don't say whether Change Update commits or later workflow steps inside the scratch are expected or allowed.
- **Effect:** Verdicts can come out wrong in either direction, and the envelope could be breached.
- **Confidence:** Medium-high.
- **Suggested remedy:**
  - Have the stub log and refuse, without starting anything, every `start` form other than `start --kind`.
  - Restrict the verdict to `start --kind` lines.
  - Set an end point for each scenario, for example stop after Stage 2's disposition or route.
  - Say what scratch commits are acceptable.
- **Permission:** None.

## Review Finding 4: The live tests may block on the role-pair confirmation

- **Source:** Stage 1 inspection.
- **Affected surface:** L3 and L4, and the design's Runs paragraph.
- **Evidence:** `plan-review.md` records Model roles `ask-on-escalation`. The packet freeze section of the standard sends "an omitted pair and its confirmation" through Model roles. The plan doesn't say whether a print-mode session can dispatch without asking the owner.
- **Effect:** A positive-control run that stops to ask for confirmation can't show `start --kind plan --coverage new --round 1`. It would also count against the 30-session budget.
- **Confidence:** Low-medium. I didn't read the Model roles section.
- **Suggested remedy:** State the pre-approved pair, or the approval input, that each scenario's seed supplies.

## Minor observations (not blocking)

- **"Before every other check" is slightly overstated.** `index.mjs` refuses free packet text and unknown operations before `startReview` runs. That doesn't hurt the outcome, but the proposal's wording isn't exact.
- **The `--request-file` path skips CLI validation.** The CLI merges a request file under the flags, so a request file can supply `coverage` or `round`. The guard still applies, so this is fine. Agents are told not to write request files.
- **The round 1 record commit uses the `review:` prefix.** Its message is `review: record plan review round 1 preflight`. `osgk-plan-review` reserves `review:` for "a human record-only review outside an active run", and this is an automatic run. The plan text is unaffected.
- **The recorded checkpoint differs from the dispatched one.** `plan-review.md` records `2aeb5efe` as the reviewed checkpoint, while dispatch was at `41610656`. The only difference is this record, so this is a matter of record precision.

## Things checked that hold up

- The proposed coverage rule matches the existing standard: bounded corrections stay context-integrated, and `effectively new` only for replacement-level change.
- The CLI flag mapping and the existing-test updates in task 1.1 are feasible. The existing cases at `tests/session-handoff.test.mjs:394` and `:461`, and the request-file external case, would now hit the guard first, and 1.1 covers updating them.
- The `review-and-response.md` example at line 300 is the only `start --kind` example in the docs, so the Documentation Plan's scope is complete.
- The smallest-complete-outcome reasoning is sound: the guard plus the wording, with the live tests justified by the failure being in agent behaviour.
- The roadmap relationship and the open difference with item 3b are disclosed.

## Limitations

- **Read-only file tools only.** I couldn't run git, `openspec validate`, the tests or the archive rehearsal. I worked out the checkpoint relationship from the worktree's reflog, not `git diff`.
- **Not read:** the predecessor change `2026-10-19-enforce-review-convergence` (its live-check method), the Model roles and isolated-agent-profiles sections, `recovery.md`, the guidance-evaluation harness, the roadmap item 3/3b text, and the improvement packets.
- **dagster-etl** is outside this checkout. I couldn't check the claims about `secure-windows-runtime-state` at `7e6bafea`.
- **Owner approvals not seen.** I couldn't verify the owner approvals the proposal cites (Pi session `01a15a95-…`).
- **Live tests not assessed in practice.** I couldn't judge whether the L1–L6 fixtures can actually be set up or how long a run takes.
