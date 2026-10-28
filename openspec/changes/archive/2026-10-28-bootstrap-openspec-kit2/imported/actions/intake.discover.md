---
id: intake.discover
title: "Discover and route new work"
workflow: intake
status: new
pass: 1
owner:
  - "Approve the objective and the route"
routes:
  - id: plan
    to: research.plan
    context: same
  - id: existing-roadmap
    to: roadmap-develop
    context: same
  - id: existing-improvement
    to: improvement-capture
    context: same
  - id: existing-change
    to: existing-change
    context: same
---
# Discover and route new work

## Purpose
Runs whenever the owner proposes new work. In conversation, find out what the owner wants and why, and what done looks like. Review the governed work that already exists (roadmaps, improvement packets, changes) for alignment. Then decide with the owner whether the work belongs with something that already exists or is new work to plan. Ends when the owner approves the objective together with the route; that approval triggers the disposition.

## Inputs
- **Structured:** the origin the owner names, if any (a roadmap item, an improvement packet or a change).
- **From the conversation:** the owner's request and the conversation that led to it.

## Context and session
The conversation the owner is already in. It holds the owner's intent, which is this action's main input, so the action does not start a new session. It needs planner-level judgment: when the current session runs below the planner model, fork the conversation into a planner session rather than start fresh, so nothing said is lost.

## Norms

### Requirement: Discovery comes before planning
When the owner proposes new work, the agent SHALL explore it with them in conversation, establishing the underlying need, the outcome they want and what counts as done, before proposing solutions or plans. It SHALL answer from the repository what the repository can answer, and ask the owner only what only the owner can.

#### Scenario: Solution before need
- **WHEN** the owner opens with a broad solution ("let's build a dashboard for X") and the need behind it is unclear
- **THEN** the agent asks what problem it solves and how the owner would know it worked, one question at a time, before discussing the solution
- **Checked by:** evaluator reading the transcript

### Requirement: Reading is proportional to framing
The agent SHALL read any named origin in full and scan the existing governed work, and SHALL read further only what it needs to frame the objective or confirm an alignment. Deeper investigation is left to research.

#### Scenario: Large repository, narrow request
- **WHEN** the owner proposes a narrow fix in a large project
- **THEN** the agent reads the origin, the governed-work scan and the few files the fix concerns, and does not survey the project
- **Checked by:** evaluator reading the transcript

### Requirement: Alignment with existing work is surfaced
The agent SHALL proactively identify roadmaps, improvement packets and changes related to the new work, say how each relates (part of, overlaps, duplicates, depends on, unrelated) and propose consolidating rather than starting parallel work. An aligned roadmap or packet SHALL inform the conversation without limiting what the owner may explore.

#### Scenario: An active packet covers the same problem
- **WHEN** the owner describes a problem an active improvement packet already describes
- **THEN** the agent names the packet, says what it already holds, and recommends building on it rather than starting new work
- **Checked by:** evaluator reading the transcript

#### Scenario: The owner goes beyond the roadmap item
- **WHEN** the owner's objective is aligned with a roadmap item but reaches beyond what the item says
- **THEN** the agent points out the difference and continues with the owner's objective; it does not stop to correct the roadmap
- **Checked by:** evaluator reading the transcript

### Requirement: Supporting work is tied to its objective
When the request is itself supporting work (a harness, fixture, helper or prerequisite), the agent SHALL establish which objective it serves and keep the work's scope bounded by that objective.

#### Scenario: Request for a test harness
- **WHEN** the owner asks for an elaborate test harness
- **THEN** the agent asks what the harness is meant to prove and for which objective, and frames the work as serving that objective
- **Checked by:** evaluator reading the transcript

### Requirement: One route is recommended and the owner decides
The agent SHALL recommend one route with its reasons: plan it as new work, or take it to the existing roadmap, improvement packet or change it belongs with. The owner approves the route together with the objective. For new work, whether it becomes a change, a roadmap or an improvement SHALL NOT be decided here; that is decided later, after research.

#### Scenario: New work whose shape is not yet known
- **WHEN** the objective is clear, nothing existing covers it, and it is not yet known whether it needs one change, several, or should only be recorded
- **THEN** the agent recommends planning it, says the destination will be decided after research, and does not force the choice now
- **Checked by:** evaluator reading the transcript

### Requirement: Nothing is written before approval
The agent SHALL write nothing until the owner explicitly approves the objective and the route; interest, answers to questions or agreement to revisit are not approval. Approval SHALL authorize only the writes listed under Writes and effects.

#### Scenario: Interest is not approval
- **WHEN** the owner says "sounds good, let's think about it more"
- **THEN** the agent writes nothing and continues the conversation or asks for the decision
- **Checked by:** mechanical check

## Writes and effects
- **Before approval:** nothing. The agent reads files and runs read-only commands only.
- **After approval, route `plan`:** records the approved objective (need, audience, outcome, definition of done, essentials and non-goals, open questions) and the alignment found, in a new folder for this work on the default branch, in one commit that contains only that folder. No push.
- **Routes to existing work:** this action writes nothing; the receiving workflow makes its own writes.
- **Never:** no branch or worktree, no OpenSpec change scaffold, no edit to any roadmap, improvement packet or other change.

## Outcomes and dispositions
- **plan**: the owner approved the objective and it is new work → `research.plan`. Same session and model: the planner continues with the conversation that produced the objective. Receives: the approved objective, the alignment found and the open questions. Whether it becomes a change, a roadmap or an improvement is decided after research.
- **existing-roadmap**: the work belongs with an existing roadmap (it extends or revises it) → Roadmap Develop for that roadmap. Same session. Receives: the objective as approved, the roadmap and item it relates to, and how it relates.
- **existing-improvement**: the work belongs with an existing improvement packet → Improvement Capture for that packet. Same session. Receives: the objective as approved, the packet, and what the work adds to it.
- **existing-change**: the work belongs with an existing change → that change's workflow, wherever it stands. Same session. Receives: the objective as approved, the change, and how the work relates to it.
- When the owner ends the conversation without choosing a route, nothing is written. The session holds the discussion and can be resumed.

## Open questions
- Which action receives each existing-work route? Settled when the sittings reach those workflows. For a change it likely depends on where the change stands: not yet planned, plan approved, or executing.
- How far does alignment go here, and where does research take over? Drafted: scan the existing work, read the plausible matches, and turn deeper comparison into research questions.
- Where is roadmap origin captured (the item, its checkpoint and dependencies): here, at the solution stage, or when the change is written?
- What are the work folder's name and location on the default branch, and is the commit pushed?
- Does the kit's duplicate-identity check run when the folder is created?
- What happens to `change-initiate.frame-objective`, `roadmap.frame` and `improvement.frame`? This action covers most of what each was drafted to do.
- When a session is below planner level, should it fork as drafted, or ask the owner?
