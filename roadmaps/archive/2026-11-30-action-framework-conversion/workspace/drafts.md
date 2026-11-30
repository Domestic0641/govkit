# Agent drafts (reference only)

The agent's first drafts of every action (2026-10-19), written from today's kit
and the decisions in STATUS.md before the owner had reviewed them. Reference
only: the owner writes the cards in `sketch.md` through conversation, and the
editor shows this draft under each field. `reference.md` checks these drafts
against the kit. Context and Model appear here on the routes into an action
(the draft's layout); in `sketch.md` they are fields on the action itself.
Plan review and change review are single actions here; `sketch.md` splits
each into Stage 1 and Stage 2, and both stages refer to the single draft.

# Owner

## owner · You (the owner)

**Dispositions:**
- **you propose work** → intake.route
  - When: You ask for something new, or to continue something, in any conversation.
  - Hands on: Your request, in your words.
  - Context: The conversation you are in.
  - Model: The model of that conversation.
- **you ask for a plan review** → plan-review.preflight
  - When: You ask for the plan of a change to be reviewed.
  - Hands on: Your request and what it covers.
  - Context: The conversation you are in (kit: an owner-entered review always stays in context; for a fresh review you open a fresh session yourself).
  - Model: The model of that conversation.
- **feedback on the plan** → plan-review.review
  - When: You (or another agent) give feedback on a plan. It goes straight to deciding (Stage 2) under its original source.
  - Hands on: The feedback, word for word, and who gave it.
  - Context: The planner's context for that change.
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).
- **you ask for a delivery review** → change-review.preflight
  - When: You ask for a change's delivery to be reviewed.
  - Hands on: Your request and what it covers.
  - Context: The conversation you are in (as for a plan review).
  - Model: The model of that conversation.
- **feedback on the delivery** → change-review.review
  - When: You (or another agent) give feedback on a delivery. It goes straight to deciding (Stage 2).
  - Hands on: The feedback, word for word, and who gave it.
  - Context: The context presiding over that change's review.
  - Model: Same as that context.
- **feedback on a roadmap** → roadmap.review
  - When: You give feedback on, or ask for a review of, a roadmap. Feedback goes straight to deciding.
  - Hands on: The feedback or request, word for word.
  - Context: The conversation you are in.
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).

# Intake

## intake.route · Route new work

**Status:** blank

**Norms:**

**Writes and effects:**

**Open questions:**
Not drafted: today's kit has no intake workflow. The `intake.discover` draft (earlier draft below) holds what we wrote on 2026-10-19; the decision since then is that intake is a quick match, not discovery.

**Sources:**

**Dispositions:**
- **new work** → change-initiate.frame-objective
  - When:
  - Hands on:
  - Context: Your note: must continue context.
  - Model:
- **existing roadmap** → roadmap.frame
  - When:
  - Hands on:
  - Context:
  - Model:
- **existing improvement** → improvement.frame
  - When:
  - Hands on:
  - Context:
  - Model:
- **existing change** → existing change
  - When:
  - Hands on:
  - Context:
  - Model:

# Change Initiate (planning)

## change-initiate.frame-objective · Frame the objective

**Status:** draft

**Norms:**
- **The objective is agreed in conversation before anything is written.** The agent SHALL work out with you the need, who it is for, the outcome, how you will know it is done, the essentials and the non-goals, asking questions back, and SHALL write nothing until you approve the objective.
  - *Scenario:* WHEN you describe a problem in a sentence THEN the agent asks the questions that would change the objective (one or two at a time), proposes wording, and writes nothing yet

- **Relation to existing strategy is checked, not assumed.** Before asking for approval the agent SHALL compare the objective with the published roadmaps and with active improvement packets and changes, and SHALL say which one it serves, or that it is standalone.
  - *Scenario:* WHEN the objective matches an item on a roadmap THEN the agent names the roadmap and item and proposes the objective as that item's change
  - *Scenario:* WHEN the objective overlaps two roadmaps and the relationship cannot be settled THEN the agent stops and offers Roadmap Develop or your decision

- **Supporting work stays subordinate.** When the objective turns out to need supporting work first, the agent SHALL keep the original objective as the goal and record the supporting work as a means to it, unless you explicitly approve it as an outcome of its own.
  - *Scenario:* WHEN the agent finds a missing tool the objective depends on THEN it proposes the tool as part of this objective's route, not as a new objective, and asks you only if it would be worth having on its own

**Writes and effects:**
- **Before your approval:** nothing.

- **On approval:** `objective.md` in the work's own folder on the default branch (need, audience, outcome, definition of done, essentials and non-goals, open questions, roadmap relationship and packets found). One commit containing only that folder. No push.

- **Never:** a branch or worktree, an OpenSpec change scaffold, an edit to a roadmap, packet or other change.

**Open questions:**
- Where the work folder lives before its destination is known, and its name (principle 15).

- Today's kit records the roadmap relationship as part of the authority gate, after the meaning is confirmed. Here it moves before the objective is approved. Right place?

- The kit's standalone route needs an "informed disclosure" decision from you when a roadmap applies. Keep that here, or at propose-meaning?

**Sources:**
- `.agents/skills/osgk-change-initiate/SKILL.md#Qualify the roadmap relationship`
- `.agents/skills/osgk-change-initiate/SKILL.md#Develop the intended planning meaning`
- `.openspec-kit/standards/roadmaps.md`
- `.openspec-kit/standards/change-boundaries.md`
- `openspec/specs/change-initiation/spec.md`

**Dispositions:**
- **objective approved** → research.plan
  - When: You approved the objective as worded.
  - Hands on: `objective.md` at its commit and your approval (words and where you gave them).
  - Context: Same session.
  - Model: Same model.

## change-initiate.propose-meaning · Propose the solution

**Status:** draft

**Norms:**
- **The smallest complete solution is shown, not claimed.** Before asking for approval the agent SHALL show the smallest complete solution, the material differences from it, work removed or routed elsewhere, and the reason for each piece of complexity it keeps.
  - *Scenario:* WHEN a simpler approach meets the objective without dropping a safeguard THEN the agent recommends the simpler approach

- **One approval covers everything execution will need.** The agent SHALL ask once for approval of the solution, every effect execution will have on each host, the acceptance checks you will do before completion, the agents for review and execution, and execution after a clean plan review; and SHALL say what a yes does not cover (acceptance, publication the policy reserves, escalation beyond the named agents).
  - *Scenario:* WHEN execution will run something on the work laptop THEN the request names that host, what runs there and why
  - *Scenario:* WHEN you approve but change the agents THEN the agent asks again only about the agents

- **The destination is recommended after research.** The agent SHALL recommend one change, a roadmap (the objective is too broad for one change), or returning to the objective (research showed it is wrong), with the reasons from the research.
  - *Scenario:* WHEN the research shows three outcomes that each need their own review and acceptance THEN the agent recommends a roadmap and explains why one change would not do

**Writes and effects:**
- **Before your approval:** nothing.

- **On approval of one change:** `design.md` written exactly as approved (solution, key decisions, effects per host, acceptance checks, agents), committed with the work folder.

- **On "too broad" or "objective wrong":** nothing; the reason travels on the route.

- **Never:** specs, tasks, implementation, roadmap or packet edits.

**Open questions:**
- Is "keep it for later as an improvement" a third outcome of planning here (route to improvement.propose)?

- Kit today keeps the solution in `proposal.md` and the frozen scope packet; the draft puts the approved solution in `design.md`. Plan Review readiness would follow.

**Sources:**
- `.agents/skills/osgk-change-initiate/SKILL.md#Develop the intended planning meaning`
- `.agents/skills/osgk-change-initiate/SKILL.md#Confirm the protected planning meaning`
- `.openspec-kit/standards/planning-and-exploration.md`
- `.openspec-kit/standards/change-boundaries.md`

**Dispositions:**
- **one change** → change-initiate.author
  - When: You approved the solution as one change, including its effects, acceptance checks, agents and execution after a clean review.
  - Hands on: `design.md` at its commit and your approval.
  - Context: Same session.
  - Model: Same model.
- **too broad: a roadmap** → roadmap.frame
  - When: You agreed the objective needs several outcomes in sequence, not one change.
  - Hands on: The objective, the research report and the reasons; the work folder as it stands.
  - Context: Same session.
  - Model: Same model.
- **objective wrong** → change-initiate.frame-objective
  - When: You agreed the research shows the objective itself is wrong or depends on something not yet delivered.
  - Hands on: The finding that changes the objective.
  - Context: Same session.
  - Model: Same model.

## change-initiate.author · Write the plan

**Status:** draft

**Norms:**
- **The plan is derived, not decided.** The agent SHALL write the specifications and tasks from the approved design without changing its meaning, and SHALL send any choice the design did not make back to propose-meaning.
  - *Scenario:* WHEN writing a task needs a choice the design left open THEN the agent stops and returns the gap; it does not decide it in the tasks

- **The plan is complete before it leaves.** The agent SHALL pass strict validation, the archive rehearsal and link checks, and confirm every artifact the schema requires exists, before committing and handing on.
  - *Scenario:* WHEN strict validation reports a defect THEN the agent fixes it before any commit

**Writes and effects:**
- **Writes:** the OpenSpec change (`proposal.md`, delta specs, `tasks.md`) in `openspec/changes/<name>/`, together with the work folder's `objective.md`, `research.md` and `design.md`; one `initiate:` commit.

- **Branch and worktree:** open (principle 15). Draft: still the default branch, the change's own folder only, no push; the fork happens at execution at the latest.

- **Never:** a decision the design did not make, implementation, roadmap status or links, push.

**Open questions:**
- Does the work fork into a branch and worktree here (kit today: at the start of Initiate), or at execution?

**Sources:**
- `.agents/skills/osgk-change-initiate/SKILL.md#Create the OpenSpec plan`
- `.agents/skills/osgk-change-initiate/SKILL.md#Writes, validation, and checkpoint`
- `.agents/skills/osgk-change-initiate/SKILL.md#Authority gate and declaration`
- `.openspec-kit/standards/planning-and-exploration.md`

**Dispositions:**
- **plan written** → plan-review.preflight
  - When: The plan validates, rehearses archive cleanly and is committed.
  - Hands on: The commit and your approval of the solution.
  - Context: Same session: Preflight needs to know exactly what was produced.
  - Model: Same model.
- **design gap** → change-initiate.propose-meaning
  - When: Writing the plan exposed a choice the approved design did not make.
  - Hands on: The gap, in one sentence, and where it came up.
  - Context: Same session.
  - Model: Same model.

# Research (shared by planning)

## research.plan · Plan the research

**Status:** draft

**Norms:**
- **Only the questions the decision depends on.** The agent SHALL list the questions the choice of solution (or strategy, or recommendation) depends on, cite the repository where it already answers one, and pick the smallest research course for each: none, repository reading, external research, or a bounded experiment.
  - *Scenario:* WHEN accepted specs already settle a question THEN the plan cites them and plans no research for it

- **Cost and effects need your approval.** A plan with real cost, external effects or a real experiment SHALL be put to you with its cost, effects and a recommendation before it runs; a plan without them proceeds without asking.
  - *Scenario:* WHEN the plan is repository reading and some web search THEN the agent goes ahead without asking
  - *Scenario:* WHEN the plan includes a paid or effectful experiment THEN the agent shows cost, effects and recommendation and waits

**Writes and effects:**
- **Writes:** the Plan part of `research.md` in the work folder (numbered questions, each with sources, depth and stop condition, and where it runs), committed with the folder. For a costly plan, only after your approval.

- **Never:** anything outside the work folder.

**Open questions:**
- The explorer's model: planner level, or lower for bounded reading (context-transitions Q3)?

- What research does a roadmap or improvement destination need that a change does not?

**Sources:**
- `.agents/skills/osgk-change-initiate/SKILL.md#Develop the intended planning meaning`
- `.openspec-kit/standards/research-and-decisions.md`
- `.openspec-kit/standards/testing-and-evidence.md`
- `.agents/skills/osgk-improvement-capture/SKILL.md#2. Gather evidence and research`

**Dispositions:**
- **run here** → research.run
  - When: The plan is small: bounded reading, no cost or effects, not worth a clean context.
  - Hands on: The Plan part of `research.md` at its commit.
  - Context: Same session.
  - Model: Same model.
- **delegate** → research.run
  - When: The plan is large enough to be worth a clean context (and, if costly, you approved it).
  - Hands on: `objective.md` and the Plan only, at their commit; any approval for cost or effects. Not the conversation.
  - Context: Fresh explorer session: the planner's context stays on judgment (principle 12).
  - Model: Open (Q3). Draft: planner role.

## research.run · Run the research

**Status:** draft

**Norms:**
- **Answer each question, then stop.** The agent SHALL answer each planned question with its evidence, limits and credible alternatives, and stop working on a question once it is answered well enough to decide.
  - *Scenario:* WHEN evidence settles a question THEN the Report says so with the source and the agent moves on
  - *Scenario:* WHEN the plan is exhausted and a question is still open THEN the Report marks it open with what was tried; no answer is assumed

- **Research changes nothing.** The agent SHALL change nothing outside the Report, except an approved experiment kept within its approved limits; two failed corrections at the same point stop the experiment.
  - *Scenario:* WHEN an experiment fails twice at the same point THEN the agent stops, records both attempts and returns the question open

**Writes and effects:**
- **Writes:** the Report part of `research.md` (an answer under each question number, then alternatives, a recommendation, and anything not done and why), committed with the work folder.

- **Effects:** only those of an approved experiment, within its limits.

- **Never:** objective, plan, code, roadmaps or packets.

**Open questions:**
- A delegated run hands back to the planner. Does the planner's session wait, or does a fork of it receive the report later (context-transitions Q2)?

**Sources:**
- `.openspec-kit/standards/research-and-decisions.md`
- `.openspec-kit/standards/testing-and-evidence.md`
- `.openspec-kit/standards/recovery.md`

**Dispositions:**
- **findings (change)** → change-initiate.propose-meaning
  - When: Every question is answered or marked open, for work framed as new work.
  - Hands on: `research.md` (Plan and Report) at its commit and any questions left open.
  - Context: Run here: same session. Delegated: back to the planner's context (the waiting session, or a fork of it; Q2).
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).
- **findings (roadmap)** → roadmap.propose
  - When: As above, for a roadmap framing.
  - Hands on: As above.
  - Context: As above.
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).
- **findings (improvement)** → improvement.propose
  - When: As above, for an improvement framing.
  - Hands on: As above.
  - Context: As above.
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).

# Plan Review

## plan-review.preflight · Prepare the plan review

**Status:** draft

**Norms:**
- **Ready before it is reviewed.** The agent SHALL check the exact commit, a clean worktree, strict validation and the archive rehearsal before choosing anything; an incomplete first plan goes back to be written.
  - *Scenario:* WHEN the rehearsal reports a blocked archive THEN it is recorded as a plan defect for Stage 2, and the plan cannot be stable while it stands

- **Coverage, rigor and placement decided once.** The agent SHALL judge coverage (new, effectively new, bounded, unbounded) and rigor (Verification, Focused, Deep, Adversarial) with reasons, and place Stage 1 by the kit's rule: an automatic new or effectively new review at Focused or above runs in an isolated, read-only reviewer; Verification, a bounded correction and any review you entered stay in context. Unbounded coverage stops for you.
  - *Scenario:* WHEN a first plan at Focused rigor THEN Stage 1 goes to an isolated reviewer
  - *Scenario:* WHEN a bounded correction at Focused rigor THEN Stage 1 runs in this session

**Writes and effects:**
- **Writes:** this round's Preflight section in `plan-review.md` (provenance, coverage, rigor, reasons, placement, the commit under review), committed under the source workflow's prefix.

- **Never:** the plan, roadmap or anything else.

**Open questions:**
- The paused 3b change sends Deep and Adversarial bounded reviews to a fresh session too. The draft keeps today's rule (as you decided on 2026-10-19).

**Sources:**
- `.agents/skills/osgk-plan-review/SKILL.md#Preflight`
- `.openspec-kit/standards/review-and-response.md`
- `.openspec-kit/standards/harness-workspaces.md#Model roles`

**Dispositions:**
- **review ready** → plan-review.review
  - When: Preflight is recorded and the commit under review is fixed.
  - Hands on: The Preflight record (round, coverage, rigor, placement, commit).
  - Context: Same session, which presides over the review. When Preflight chose isolation, Stage 1 runs in a fresh read-only reviewer launched from here with only the frozen packet, and its findings come back here.
  - Model: Presiding: same model. Isolated Stage 1: plan-reviewer (kit: Opus 5.5, medium reasoning).
- **plan incomplete** → change-initiate.author
  - When: A first plan is missing an artifact or fails validation.
  - Hands on: What is missing.
  - Context: Same session.
  - Model: Same model.

## plan-review.review · Review the plan

**Status:** draft

**Norms:**
- **Stage 1 challenges, and changes nothing.** Stage 1 SHALL check the plan against the approved objective and solution (outcome kept, smallest sufficient plan, evidence and acceptance planned, documentation planned, readable to you) and record each finding with evidence and a stable label, writing nothing itself.
  - *Scenario:* WHEN a task delivers something the design does not require THEN a finding names it with the design reference

- **Stage 2 decides every finding.** Stage 2 SHALL give each finding (and any feedback) a decision (accept, reject, defer) with reasons and a route, and SHALL ask you before any correction that would change the objective, an effect or an acceptance check.
  - *Scenario:* WHEN an accepted fix would add an effect on a host THEN the agent asks you to confirm that exact change before Update

- **Two correction rounds, then you decide.** After one consolidated correction and one follow-up, a further blocking result SHALL stop for your decision: continue, rescope, or stop.
  - *Scenario:* WHEN the follow-up review still blocks THEN the agent shows the rounds, the findings and the options, and waits

**Writes and effects:**
- **Writes:** findings and decisions in `plan-review.md`, committed (Stage 2 only).

- **Isolated Stage 1:** writes nothing.

- **Never:** the plan, implementation, roadmap, accepted specs.

**Open questions:**
- Is Stage 2 better in the planner's context, or fresh (context-transitions Q4)?

- If you choose "stop" at the convergence limit, where does the work go?

**Sources:**
- `.agents/skills/osgk-plan-review/SKILL.md#Stage 1 — inspect and challenge`
- `.agents/skills/osgk-plan-review/SKILL.md#Stage 2`
- `.agents/skills/osgk-plan-review/SKILL.md#Writes, validation, and checkpoint`
- `.openspec-kit/standards/review-and-response.md`

**Dispositions:**
- **corrections** → change-update.revise
  - When: Stage 2 accepted one or more corrections (confirmed by you where they change meaning).
  - Hands on: The decisions to apply, their labels, and your confirmation if any.
  - Context: The planner's context. A fresh planner only when the correction is a dramatic change of direction showing the planner was on the wrong path (principle 11; Q6).
  - Model: Your note: planner model. Draft: planner; a stronger tier for a dramatic change.
- **plan stable** → change-execute.run
  - When: No blocking finding remains and your solution approval covered execution after a clean review.
  - Hands on: The stable review record and your approval.
  - Context: Fresh executor session in the change's branch and worktree: role change, and the plan must be executable from the repository alone.
  - Model: Worker role (kit: GPT-6.1 Sol, low reasoning).

# Change Update

## change-update.revise · Apply a correction to the plan

**Status:** draft

**Norms:**
- **Exactly the decided correction.** The agent SHALL apply only the corrections Stage 2 decided, plus the edits needed to keep the plan consistent, and SHALL record every artifact it touched.
  - *Scenario:* WHEN the agent notices an unrelated defect while editing THEN it records it as a new finding for review and does not fix it

- **Every correction is reviewed again.** Every plan change SHALL go back to Plan Review Preflight with the changed paths and the claims it invalidates or keeps; Update never decides its own review.
  - *Scenario:* WHEN a one-line fix THEN it still returns to Preflight, which can place a bounded review in this session

**Writes and effects:**
- **Writes:** the existing plan artifacts the decisions name (and a missing child under a completed schema glob only when exactly authorized); one `update:` commit. Earlier reviewed commits are kept.

- **Never:** implementation, roadmap strategy, review decisions, acceptance.

**Open questions:**

**Sources:**
- `.agents/skills/osgk-change-update/SKILL.md#Procedure`
- `.agents/skills/osgk-change-update/SKILL.md#Writes, validation, and checkpoint`

**Dispositions:**
- **revised** → plan-review.preflight
  - When: The correction is validated and committed.
  - Hands on: The new commit, the labels implemented, changed paths, and the claims invalidated or kept.
  - Context: Same session.
  - Model: Same model.

# Execute

## change-execute.run · Deliver the plan

**Status:** draft

**Norms:**
- **Authority before effects.** Before delivering the agent SHALL check the plan is the reviewed one and that your approval covers every effect it will have on every host; an uncovered effect is asked about on its own.
  - *Scenario:* WHEN the plan changed after review THEN delivery does not start and the plan goes back to review

- **Verified units, from the repository.** The agent SHALL split the work into units with pass conditions, allowed paths and checks, do each here or hand it to a worker, and verify each from the repository, never from a report.
  - *Scenario:* WHEN a worker's change touched a path it was not allowed THEN the unit is not accepted: it is reverted or redone, with the violation recorded

- **The executor never changes the plan.** A different method that keeps the outcome SHALL be recorded in `evidence.md` for review to decide; a change to the outcome, a requirement, an effect or a proof SHALL stop that work and go to Plan Review.
  - *Scenario:* WHEN a test method is replaced by one that proves the same thing THEN it is recorded in evidence.md and delivery continues
  - *Scenario:* WHEN delivery shows the approved outcome is wrong THEN partial work is committed and the finding goes to Plan Review

- **Keep going while safe work remains.** The agent SHALL not stop while authorized, safe work remains; a blocker on one task does not stop the others.
  - *Scenario:* WHEN one task waits on access to a host THEN the other tasks continue and the blocked one is reported

**Writes and effects:**
- **On entry:** the change's branch and worktree, if not already there (principle 15: execution is the latest fork point).

- **Writes:** approved implementation, documentation, tasks, `evidence.md`; `execute:` commits as units are verified.

- **Effects:** only those your approval named, per host.

- **Never:** the plan's meaning, accepted specs, acceptance, archive, push, publication.

**Open questions:**
- Does the supervising session wait for a worker, or does a fork receive the result (Q2)?

**Sources:**
- `.agents/skills/osgk-change-execute/SKILL.md#Procedure`
- `.agents/skills/osgk-change-execute/SKILL.md#Correction boundary`
- `.agents/skills/osgk-change-execute/SKILL.md#Writes, validation, and checkpoint`
- `.agents/skills/osgk-change-execute/SKILL.md#Stop and return`

**Dispositions:**
- **delegate a unit** → worker.execute-unit
  - When: A unit is worth handing off: bounded, with clear pass conditions.
  - Hands on: The unit: tasks, pass conditions, allowed paths, checks, starting commit.
  - Context: Fresh worker session with only the unit (principle 12).
  - Model: Worker role; a stronger tier only after the same failure returns (needs your approval under the launch setting).
- **delivered** → change-review.preflight
  - When: Every task is delivered, verified and committed (or has a recorded blocker).
  - Hands on: The commit, task labels, evidence, method differences, limitations.
  - Context: Same session: Preflight needs to know exactly what was delivered.
  - Model: Same model.
- **plan must change** → plan-review.review
  - When: Delivery shows the outcome, a requirement, an effect or a proof must change.
  - Hands on: The finding in `evidence.md` and the partial-delivery commit.
  - Context: The planner's context (a fork of it), for Stage 2 and then Update.
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).

## worker.execute-unit · Do one unit of work

**Status:** draft

**Norms:**
- **The unit is the whole mandate.** The worker SHALL do only the unit's tasks within its allowed paths and run the named checks; anything else is reported, not done.
  - *Scenario:* WHEN the unit cannot pass without editing a file outside its paths THEN the worker stops and returns blocked, naming the file and why

- **The worker has no authority.** The worker SHALL NOT launch sessions, choose a model, escalate, ask you anything, edit the plan, make a design choice, or mark its own result verified.
  - *Scenario:* WHEN the unit asks it to pick an approach the plan left open THEN it returns the unit as invalid instead of deciding

**Writes and effects:**
- **Writes:** only the unit's allowed paths; one commit for the unit.

- **Never:** anything outside the allowed paths; the plan; sessions or launches.

**Open questions:**

**Sources:**
- `roadmaps/cli-agent-actions/roadmap.md`
- `.agents/skills/osgk-change-execute/SKILL.md#Procedure`

**Dispositions:**
- **unit done** → change-execute.run
  - When: The unit is done, blocked, or invalid.
  - Hands on: The commit, task labels, check results, paths touched, limitations, or why it stopped. No transcript.
  - Context: Back to the supervising Execute session.
  - Model: Same as that session.

# Change Review

## change-review.preflight · Prepare the delivery review

**Status:** draft

**Norms:**
- **Delivered before it is reviewed.** The agent SHALL check every task is done or has a recorded blocker, and the exact commit and clean worktree, before choosing anything; missing work goes back to delivery.
  - *Scenario:* WHEN a task is unchecked with no blocker THEN it goes back to Execute

- **Placement as for plan review.** The agent SHALL judge coverage and rigor with reasons and place Stage 1 by the same rule as plan review: a new or effectively new delivery at Focused or above is reviewed by an isolated, read-only reviewer; a bounded fix stays in context.
  - *Scenario:* WHEN the first delivery of a change THEN Stage 1 goes to an isolated reviewer

**Writes and effects:**
- **Writes:** this round's Preflight in `findings.md`, committed under the `execute:` prefix.

- **Never:** delivery, plan, tasks, acceptance.

**Open questions:**

**Sources:**
- `.agents/skills/osgk-change-review/SKILL.md#Preflight`
- `.openspec-kit/standards/review-and-response.md`

**Dispositions:**
- **review ready** → change-review.review
  - When: Preflight is recorded and the commit under review is fixed.
  - Hands on: The Preflight record.
  - Context: Presiding: open (Q1: the executor's context or a fork of the planner's; kit today moves to a planner session when Stage 1 is isolated). Isolated Stage 1: a fresh read-only reviewer.
  - Model: Isolated Stage 1: planner role (kit mapping; Q5).
- **delivery incomplete** → change-execute.run
  - When: Tasks are missing without a recorded blocker.
  - Hands on: The missing tasks.
  - Context: Same session.
  - Model: Same model.

## change-review.review · Review the delivery and ask for acceptance

**Status:** draft

**Norms:**
- **Judged against the plan.** Stage 1 SHALL compare the delivery with the plan, check the evidence for each claim, and write nothing; Stage 2 SHALL decide each finding and each recorded method difference (meets the outcome, or a finding).
  - *Scenario:* WHEN evidence.md records a different test method with its reason THEN Stage 2 decides it and records the decision; the plan changes only if the outcome did

- **Fixes go to their owner.** Implementation fixes SHALL go back to the executor; plan fixes SHALL go to the planner for Update and Plan Review. The review never implements.
  - *Scenario:* WHEN a fresh review finds a plan defect THEN it goes to the planner's context for Update

- **Acceptance is asked once and never inferred.** When nothing blocking remains the agent SHALL ask you once for acceptance and completion, listing each acceptance check with its evidence and what you should see; it SHALL record one result per check from your reply, ask only about checks your reply leaves open, and never record a waiver as a pass.
  - *Scenario:* WHEN your reply covers two of three checks THEN the agent asks about the third only
  - *Scenario:* WHEN you accept but say "don't integrate yet" THEN acceptance is recorded and Complete does not start

**Writes and effects:**
- **Writes:** findings, decisions and acceptance results in `findings.md` and `evidence.md` (Stage 2 only), committed.

- **Isolated Stage 1:** nothing.

- **Never:** delivery, plan, tasks, roadmap.

**Open questions:**
- Who decides delivery findings: the executor's context or a fork of the planner's (Q1)?

- Acceptance used to be a separate action; here it is part of the review because your reply comes back to the action that asked. Right?

**Sources:**
- `.agents/skills/osgk-change-review/SKILL.md#Stage 1 — inspect and challenge`
- `.agents/skills/osgk-change-review/SKILL.md#Stage 2 and corrections`
- `.agents/skills/osgk-change-review/SKILL.md#Evidence and acceptance`
- `.agents/skills/osgk-change-review/SKILL.md#Writes, validation, and checkpoint`

**Dispositions:**
- **fix delivery** → change-execute.run
  - When: Stage 2 accepted implementation fixes.
  - Hands on: The findings to fix, with labels.
  - Context: The executor's context (same session or a fork), unless that context is the problem (principle 11).
  - Model: Same as the executor.
- **fix plan** → change-update.revise
  - When: Stage 2 accepted a plan fix (confirmed by you if it changes meaning).
  - Hands on: The decisions and your confirmation.
  - Context: The planner's context (a fork of it).
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).
- **accepted** → change-complete.integrate
  - When: You accepted every check and approved completion, and did not hold it back.
  - Hands on: The acceptance record and the commit it covers.
  - Context: Fresh session: mostly mechanical, no planning context needed.
  - Model: Worker role.

# Complete

## change-complete.integrate · Complete the change

**Status:** draft

**Norms:**
- **Only what was accepted.** The agent SHALL check the acceptance covers the exact commit before any effect.
  - *Scenario:* WHEN a commit was added after acceptance THEN completion stops and says why

- **Integrate, never force.** The agent SHALL sync the specs, archive, integrate by the configured route and publish what the policy allows; a sync failure, a conflict or a publication the policy reserves SHALL stop for you with exactly what is blocked. Nothing is rewritten or forced.
  - *Scenario:* WHEN integration conflicts with the default branch THEN the agent reports the paths and stops

**Writes and effects:**
- **Writes:** spec sync, the change archive, its links, the roadmap item's Done status where the change came from one, evidence; a `complete:` commit.

- **Effects:** integration into the default branch, publication within the policy, cleanup of the branch and worktree.

- **Never:** delivered code or docs, the plan, strategy, a successor.

**Open questions:**
- When does Complete hand on to Roadmap Develop (reconcile strategy), and with what?

**Sources:**
- `.agents/skills/osgk-change-complete/SKILL.md#Procedure`
- `.agents/skills/osgk-change-complete/SKILL.md#Permitted writes`
- `.agents/skills/osgk-change-complete/SKILL.md#Stop and next action`
- `.openspec-kit/standards/operations-and-handoffs.md`

**Dispositions:**
- **completed** → done
  - When: Archived, integrated, published within the policy, cleaned up.
  - Hands on: The default-branch commit and the remote ref.
  - Context: —
  - Model: —
- **reconcile strategy** → roadmap.frame
  - When: The completed change has consequences for a roadmap beyond its item's Done status.
  - Hands on: The accepted evidence and what it changes for the roadmap.
  - Context: Same session (kit: Complete continues into Roadmap Develop).
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).

# Roadmap Develop

## roadmap.frame · Frame the roadmap

**Status:** draft

**Norms:**
- **Framing agreed before research.** The agent SHALL agree with you the roadmap's objective, who it serves, what is in and out, and how you will know it is done; for a revision, which items and claims may change.
  - *Scenario:* WHEN you ask to revise item 3 THEN the framing names item 3 and the claims elsewhere that depend on it

- **Work routed from planning is framed, not written.** When planning sends work that is too broad for one change, the agent SHALL frame it with you rather than write items from it.
  - *Scenario:* WHEN propose-meaning sends three outcomes THEN the agent proposes a framing and waits

**Writes and effects:**
- **Before your approval:** nothing.

- **On approval:** the framing in the work folder (open: or the roadmap's own folder), committed.

- **Never:** roadmap meaning, packets, changes.

**Open questions:**
- Where the framing is written before the roadmap workspace exists.

**Sources:**
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Modes and authority`
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Authoring procedure`
- `.openspec-kit/standards/roadmaps.md`

**Dispositions:**
- **framing approved** → research.plan
  - When: You approved the framing.
  - Hands on: The framing at its commit and your approval.
  - Context: Same session.
  - Model: Same model.

## roadmap.propose · Propose the strategy

**Status:** draft

**Norms:**
- **Bounded, provable items.** Each proposed item SHALL state its outcome, real dependencies, boundaries, how real use will prove it, and the next usable state.
  - *Scenario:* WHEN an item cannot say what real use will show THEN it is proposed as later direction, not an item

- **One approval for the whole sequence.** The agent SHALL show the smallest strategy that meets the objective and ask once for approval of the items, their order, what happens to each related packet, and authoring, review, conditional publication and cleanup.
  - *Scenario:* WHEN a packet is partly used THEN the request says which part is adopted and what happens to the rest

**Writes and effects:**
- **Before your approval:** nothing.

- **On approval:** nothing yet; Write the roadmap does the writing.

**Open questions:**

**Sources:**
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Authoring procedure`
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Placement and conditional publication`
- `.openspec-kit/standards/roadmaps.md`
- `.openspec-kit/standards/improvement-proposals.md`

**Dispositions:**
- **strategy approved** → roadmap.author
  - When: You approved the strategy and the sequence.
  - Hands on: The approved strategy and your approval.
  - Context: Same session.
  - Model: Same model.

## roadmap.author · Write the roadmap

**Status:** draft

**Norms:**
- **Exactly as approved.** The agent SHALL write the roadmap and the packet decisions exactly as approved, with the reasoning behind each choice, and send any unapproved strategic choice back to propose.
  - *Scenario:* WHEN writing needs an order the approval did not settle THEN the agent returns the gap

**Writes and effects:**
- **Writes:** the roadmap collection (`roadmap.md` and its support files), the affected links, and only the approved packet effects; `roadmap:` commits.

- **Branch and worktree:** kit today, an isolated roadmap worktree from the published default branch. Draft keeps it: a roadmap is shared by other work (principle 15).

- **Never:** an active change, other packets, publication (that follows review).

**Open questions:**

**Sources:**
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Authoring procedure`
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Writes, validation, and checkpoint`
- `.openspec-kit/standards/harness-workspaces.md#Isolated roadmap workspace`

**Dispositions:**
- **roadmap written** → roadmap.preflight
  - When: Written, links checked, committed.
  - Hands on: The commit.
  - Context: Same session.
  - Model: Same model.
- **strategy gap** → roadmap.propose
  - When: Writing needs a strategic choice you did not approve.
  - Hands on: The gap.
  - Context: Same session.
  - Model: Same model.

## roadmap.preflight · Prepare the roadmap review

**Status:** draft

**Norms:**
- **Placement decided once.** The agent SHALL judge coverage and rigor with reasons; a new roadmap is reviewed fresh, a bounded revision may be reviewed here.
  - *Scenario:* WHEN a new roadmap THEN the review goes to a fresh session

**Writes and effects:**
- **Writes:** the Preflight in `review.md`, committed.

- **Never:** roadmap meaning.

**Open questions:**

**Sources:**
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Review procedure`

**Dispositions:**
- **review ready** → roadmap.review
  - When: Preflight recorded.
  - Hands on: The Preflight record and commit.
  - Context: As Preflight chose: same session, or a fresh read-only reviewer for Stage 1.
  - Model: Fresh: plan-reviewer level (no roadmap role in the kit today).

## roadmap.review · Review the roadmap

**Status:** draft

**Norms:**
- **Challenge, decide, never rewrite.** The review SHALL challenge the objective, item boundaries, dependencies and preserved reasoning, decide every finding, and send corrections back to authoring; it never rewrites strategy itself.
  - *Scenario:* WHEN an item is found unbounded THEN the correction goes back to Write the roadmap

- **Stable means published by policy, not started.** A stable roadmap SHALL be published under the policy and SHALL name the next candidate item without starting it.
  - *Scenario:* WHEN no blocking finding remains THEN the roadmap is published and the next item named; no change is started

**Writes and effects:**
- **Writes:** `review.md` and review history, committed.

- **Effects when stable:** publication of the reviewed roadmap within the approved sequence and policy; cleanup.

- **Never:** roadmap meaning, changes.

**Open questions:**
- With a fresh reviewer, does authoring run in the reviewer's session (as Update does for plans) or the planner's?

**Sources:**
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Review procedure`
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Placement and conditional publication`
- `.agents/skills/osgk-roadmap-develop/SKILL.md#Stop and return`

**Dispositions:**
- **corrections** → roadmap.author
  - When: Stage 2 accepted corrections.
  - Hands on: The decisions.
  - Context: The authoring (planner) context.
  - Model: Planner (kit role `planner`: Opus 5.5, low reasoning).
- **roadmap stable** → done
  - When: No blocking finding; published within policy.
  - Hands on: The published commit and the next candidate item.
  - Context: —
  - Model: —

# Improvement Capture

## improvement.frame · Frame the improvement

**Status:** draft

**Norms:**
- **Classified and placed.** The agent SHALL agree with you what was observed, the outcome wanted, the kind (defect, feature, documentation, usability) and the owning repository, and SHALL check for an existing packet first.
  - *Scenario:* WHEN the observation is about the Governance Kit from a hosted project THEN the framing names the Kit as owner
  - *Scenario:* WHEN an existing packet probably covers it THEN the agent shows it and proposes enhancing it instead

**Writes and effects:**
- **Before your approval:** nothing.

- **On approval:** the framing in the work folder, committed (open, as for the objective).

- **Never:** a packet, a roadmap, a change.

**Open questions:**

**Sources:**
- `.agents/skills/osgk-improvement-capture/SKILL.md#1. Qualify the request`
- `.agents/skills/osgk-improvement-capture/SKILL.md#3. Classify the proposal and owner`
- `.openspec-kit/standards/improvement-proposals.md`

**Dispositions:**
- **framing approved** → research.plan
  - When: You approved the framing.
  - Hands on: The framing and your approval.
  - Context: Same session.
  - Model: Same model.

## improvement.propose · Propose the improvement packet

**Status:** draft

**Norms:**
- **Advisory, with options and value.** The agent SHALL state the evidence, limits, options, recommendation, likely value and roadmap fit, relating to roadmaps without adopting anything, and SHALL check it in context (never by a separate reviewer) before asking.
  - *Scenario:* WHEN the improvement credibly fits a roadmap THEN the agent recommends Roadmap Develop and does not start it

- **Exact capture approval.** The agent SHALL ask once for approval of the exact packet: owner, path, files, the commit, and whether it is published; and say a capture grants no roadmap, change or implementation.
  - *Scenario:* WHEN you change the wording of the recommendation THEN the approved packet carries your wording

**Writes and effects:**
- **Before your approval:** nothing.

- **On approval:** nothing yet; Capture writes.

**Open questions:**

**Sources:**
- `.agents/skills/osgk-improvement-capture/SKILL.md#4. Check related proposals and roadmap fit`
- `.agents/skills/osgk-improvement-capture/SKILL.md#5. Develop the recommendation`
- `.agents/skills/osgk-improvement-capture/SKILL.md#6. Review the proposal in context`
- `.agents/skills/osgk-improvement-capture/SKILL.md#7. Request exact capture approval`

**Dispositions:**
- **packet approved** → improvement.capture
  - When: You approved the exact packet and sequence.
  - Hands on: The approved packet and your approval.
  - Context: Same session.
  - Model: Same model.

## improvement.capture · Capture the improvement

**Status:** draft

**Norms:**
- **Exactly what was approved.** The written packet SHALL match the approval, with sensitive information removed; a difference that changes meaning stops for you.
  - *Scenario:* WHEN removing a hostname changes a claim THEN the agent shows only that difference and asks

- **Capture grants nothing.** Capturing SHALL NOT adopt the packet, edit a roadmap or start a change.
  - *Scenario:* WHEN your approval also says "and start a change for it" THEN capture finishes, and the change starts separately at intake

**Writes and effects:**
- **Writes:** the packet (`improvement.md`, optional evidence and support brief) at the approved path in the owning repository; one `improvement:` commit.

- **Effects:** integration and publication only as approved and as the policy allows.

- **Branch and worktree:** kit today, an isolated intake checkout. Draft: the default branch, the packet's folder only (principle 15).

- **Never:** adoption, roadmap edits, a change.

**Open questions:**
- Keep the kit's isolated intake checkout, or write on the default branch?

**Sources:**
- `.agents/skills/osgk-improvement-capture/SKILL.md#8. Write and verify the approved packet`
- `.agents/skills/osgk-improvement-capture/SKILL.md#9. Create the local checkpoint`
- `.agents/skills/osgk-improvement-capture/SKILL.md#11. Integrate only the approved sequence`

**Dispositions:**
- **captured** → done
  - When: Written, matching the approval, committed, and published as approved.
  - Hands on: The packet path and commit.
  - Context: —
  - Model: —
