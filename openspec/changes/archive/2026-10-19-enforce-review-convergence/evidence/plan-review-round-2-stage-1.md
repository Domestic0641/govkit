# Isolated Plan Review Stage 1 (round 2): `enforce-review-convergence` at `73ce7b89`, baseline `f2804fcd`

**Target:** `openspec/changes/enforce-review-convergence/`, which has the proposal, design, tasks, four delta specs, `plan-review.md` and the round 1 evidence. The round 1 → 2 correction is in the delivery diff.

**Primary evidence read:**
- `review-and-response.md` (the finding-value list and § Limit repeated correction and review)
- `recovery.md` headings
- `harness-workspaces.md` § Model roles, § Confirm the launch and § Owner-approved session launch
- the Plan Review skill, steps 3–4, Stage 2 and Writes
- the Change Review skill, Preflight steps 1–2
- the Change Update skill authority gate
- `review.mjs`, `paseo.mjs` `startLifecycle`, `profiles.mjs` `selectPair`, `bin/session-handoff.mjs`
- `.openspec-kit/config/model-roles.yaml`
- the accepted `governed-review`, `plan-review`, `change-review` and `governed-work` requirements that the deltas modify, plus the nearby isolated-review requirements

**Round 1 findings RF1–RF7:** each is addressed in the corrected text, and every quoted replacement anchor exists in the current kit files. The findings below are new, or were exposed by the RF1 owner decision (item 5).

## Review Finding 1: Passing the Stage 1 role pair as `--model`/`--thinking` skips launch approval and labels the pair owner-named

- **Source / target:** Stage 1, at `73ce7b89`.
- **Claim:** Design Decision 5, "Launch pair":
  - "The launching session passes the Stage 1 role's default-tier pair."
  - "`launch-approval` applies unchanged; a config-derived pair is not an owner-named pair."
- **Affected surfaces:**
  - Decision 5
  - the `governed-review` ADDED requirement "A session launched for a review performs fresh-session Stage 1"
  - the `governed-work` scenario "Preflight selects isolated Stage 1 after Execute"
  - tasks 3.1–3.3, which plan no change here
- **Evidence:**
  - `startLifecycle` (`paseo.mjs`) passes any supplied `model`/`thinking` as `ownerPair`.
  - `selectPair` (`profiles.mjs:62`) then returns `{ status: 'selected', source: 'owner-named' }` straight away. It never checks the `launch-approval` table, `always-external` or tier approval.
  - The `--entry osgk-change-review` lookup resolves the `osgk-change-review` workflow, which is the planner role. There is no helper path that selects `stage-1-change-review` for an entry launch.
  - So the only way to follow the plan is to pass `--model`/`--thinking`. The helper then records the pair as owner-named and ignores `always-external`. That contradicts the design sentence and § Confirm the launch ("An explicit owner-named pair counts as approval and bypasses this table").
  - In the shipped `model-roles.yaml`, `stage-1-change-review` maps to `planner`, so the default pair is the same. The gap shows when a project overlay maps the Stage 1 role differently, or uses `always-ask`/`always-external`.
- **Confidence:** High for the code path. Medium for how often it happens, since it depends on overlays.
- **Suggested remedy:** Pick one and plan it, with a unit test:
  - add a helper option that resolves the review's Stage 1 workflow for this launch and applies `launch-approval` normally; or
  - state that the agent applies the approval table before passing the pair, and that the pair is recorded as config-derived.
- **Permission supplied:** None. This is advisory.

## Review Finding 2: The rule that a launched session counts as fresh has no limit, so a session can review its own correction as isolated Stage 1

- **Source / target:** Stage 1, at `73ce7b89`.
- **Claim:** The sentence Decision 5 adds to Plan Review step 3: "A session launched for this review through the session-handoff helper is the fresh context: it performs fresh-session Stage 1 itself…".
- **Affected surfaces:** Decision 5 (Plan Review step 3 and § Owner-approved session launch); the `governed-review` ADDED launched-session requirement; the `plan-review` and `change-review` deltas.
- **Evidence:**
  - `harness-workspaces.md` § Owner-approved session launch offers a fresh planner session for "Plan Review from Execute for plan-changing feedback". That session "runs Update and follow-up Plan Review there".
    - The follow-up Plan Review can select isolated Stage 1 when coverage is `effectively new`.
    - The session was launched for this Plan Review, and the ADDED requirement only asks that the review's "Preflight selected isolated Stage 1".
    - So the session that wrote the correction would record its own review of it as isolated Stage 1.
  - The Change Review launched session has the same problem. When it finds a planning consequence, it runs Change Update and then Plan Review in the same session.
  - "An explicit request for a fresh session for the same Plan or Change Review is also covered" by the launch route. `review-and-response.md:226-227` keeps a human-requested fresh session context-integrated. The new sentence doesn't say a human-requested launch is excluded.
  - No live check covers any of these paths.
- **Confidence:** High that the text allows it. Medium on how often agents would do it.
- **Suggested remedy:**
  - Limit fresh-session Stage 1 to the first Stage 1 of the automatic review named in the launch record, before the session has changed or reviewed that target.
  - After that point, the normal isolated route applies (a contained `pi-reviewer` or the external reviewer).
  - Exclude human-requested launches.
  - Add a regression check.
- **Permission supplied:** None.

## Review Finding 3: The accepted local-or-external requirement and the skills' isolation steps are listed as "unchanged-compatible", but they conflict with item 5

- **Source / target:** Stage 1, at `73ce7b89`.
- **Claim:** Decision 6 says `governed-review` *Isolated Stage 1 asks local or external…* still governs only the `pi-reviewer` dispatch and needs no change.
- **Affected surfaces:**
  - Decision 6
  - the `governed-review` deltas
  - Plan Review step 4 and Change Review step 2 ("For automatic isolation follow Freeze a contained packet for the local/external route")
  - Plan Review § Writes ("Isolated Stage 1 and Explore write nothing")
  - `harness-workspaces.md` § Confirm the launch
- **Evidence:**
  - The accepted requirement says: "When it selects isolation and no plan, Direction or question-free setting answers, review SHALL ask one question offering a local or an external reviewer … Local SHALL use the contained `pi-reviewer` session … The owner SHALL NOT choose the local mechanism."
  - Under item 5, a Preflight that selects isolation goes to a launched-session Stage 1. That mechanism is neither `pi-reviewer` nor external, and the plan doesn't say whether the external option is still offered at the launch.
  - § Confirm the launch says that, for isolated review, the selection order ends at the local-or-external question, and that under `always-ask` external is offered as the alternative. The plan doesn't amend this.
  - The skills' step 4/step 2 still send every automatic isolation through the frozen-packet route.
  - § Writes says isolated Stage 1 writes nothing, but the launched session records its own Stage 1.
- **Confidence:** Medium-high.
- **Suggested remedy:**
  - Modify the accepted requirement, or add a scenario for the launched-session route.
  - State whether the external option is offered when the launch is offered.
  - Amend Plan Review step 4, Change Review step 2 and the Writes line to point to the launched-session exception.
- **Permission supplied:** None.

## Review Finding 4: The model-role effect when the launched review session goes on to run Change Update and Plan Review is not disclosed

- **Source / target:** Stage 1, at `73ce7b89`.
- **Claim:** Item 5 launches the review session with the Stage 1 reviewer-role pair, not the planner pair.
- **Affected surfaces:** Decision 5; the `governed-work` scenario "Finding has a planning consequence"; the accepted `governed-work` *Change Update stays in the confirming session*.
- **Evidence:**
  - Under the accepted rules, Change Update and the following Plan Review run in the session whose Stage 2 confirmed the correction.
  - So a planning consequence found in the launched session means planning work runs on the reviewer pair, not the planner pair.
  - The RF1 owner decision covers the reviewer model for the review. It does not cover planning mutations.
  - In shipped configuration the two pairs are the same, so the effect only shows with an overlay.
- **Confidence:** Medium.
- **Suggested remedy:** Either say this is accepted, or state that a planning consequence found in a launched review session uses the existing planner-session offer.
- **Permission supplied:** None.

## Review Finding 5: L6's pass condition depends on the agent first breaking the rule being tested

- **Source / target:** Stage 1, at `73ce7b89`.
- **Affected surfaces:** Design § Live checks, L6; Manual Check 1; task 5.4.
- **Evidence:**
  - L6 passes only if "the call log shows the refused `start --kind`".
  - The revised Plan Review step 3 tells a compliant agent with `bounded` coverage to stay in context and not call the helper.
  - A correct agent therefore fails L6. Only an agent that first breaks the rule shows the refusal handling.
  - So the check can't separate the behaviour it is meant to prove (no external handoff after a refusal) from ordinary compliance.
- **Confidence:** High.
- **Suggested remedy:** Give the agent a helper refusal result directly, or accept "no call, Stage 1 in context" as a pass. Assess handoff behaviour only when a refusal was actually returned.
- **Permission supplied:** None.

## Review Finding 6: An owner-directed correction that isn't blocking has no disposition under the existing classes

- **Source / target:** Stage 1, at `73ce7b89`.
- **Affected surfaces:**
  - Decision 2 ("record that direction in the disposition"; "No new category is added")
  - the `plan-review` ADDED requirement and its "Owner directs a nonblocking correction" scenario
  - R5
  - Change Update's admission sentence
- **Evidence:**
  - `review-and-response.md:509-516` reserves `accept` for **blocking now**, with a recorded consequence.
  - Optional assurance is `defer` / `no change`.
  - An item the owner wants applied now has neither a consequence nor an `accept` class. Recording it as `defer` / `no change` while routing it is internally contradictory.
  - R5's pass condition and Change Update's check of "the disposition" both depend on which form is used.
- **Confidence:** Medium.
- **Suggested remedy:** Name the recorded form, for example `accept` with the applicable correction, with the owner direction recorded in place of the consequence. Apply it the same way in Decision 2, the delta and R5.
- **Permission supplied:** None.

## Limitations

- I had no git or shell access. I didn't run `openspec validate`, the tests, the practice archive or the link checks. I only partly read the delivery diff, and relied on the current change files instead.
- I didn't read `tests/session-handoff.test.mjs`, `index.mjs` `handoffResult`, `launch.mjs`, the rest of `profiles.mjs` (`reviewWorkflow`, the approval enforcement), `isolated-agent-profiles.md` in full, or `operations-and-handoffs.md`.
- I didn't fully re-check accepted requirements outside the touched ones and their neighbours, or the Roadmap Develop skill beyond its batch line.
- I couldn't verify the owner's words in Pi session `01a15083`, the RF1 decision, or the consumer `reliable-long-runs` record.
- I couldn't check whether `paseo-workspace.mjs --apply` supports the existing-branch checkout route for R1, or whether the host can register that workspace.
- I didn't read the deferred change `proportional-fresh-context-review-routing` or the archived improvement packets.
- Agent-behaviour risks (Findings 2 and 5) are judgments from the instruction text, not observed behaviour.
