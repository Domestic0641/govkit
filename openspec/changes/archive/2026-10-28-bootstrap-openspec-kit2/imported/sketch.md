# Sketch: every action at a high level

Your writing space for the first pass (principle 16). The fields start
empty; we fill them in conversation, card by card. Under each field the
editor shows the agent's draft (`drafts.md`) and the kit reference and draft
check (`reference.md`), for reference. Status: blank, reviewed (gone
through with you), agreed.

Edit in the browser: `node bin/sketch-server.mjs --host <host>`
(graph on the left, the selected card on the right). It saves to this file;
you can also edit this file directly, keeping the format below.

- `# Heading` is a workflow; `## id · Title` is an action. The `owner`
  action is you: its routes are the ways you enter the graph directly.
- **Context**: which session the action runs in (same, fresh, fork, isolated)
  and why. **Model**: which model and reasoning it gets, and why.
- **Norms**: how the agent must behave, as few rules as will drive and test
  its instructions, each with one or two scenarios. **Writes and effects**:
  everything it writes or changes, and when; and what it must not change.
  **Open questions**: what is still undecided.
- **Dispositions** are the routes out, `- **name** → target`, with
  `When:` (the criteria) and `Hands on:` (what the next action receives).
  What an action receives is the Hands on of the routes into it.

Your two notes from the first sketch are kept: "must continue context" on
Frame the objective, and "planner model" (written on the single review card)
on both plan review stages.

# Owner

## owner · You (the owner)

**Dispositions:**
- **you propose work** → intake.route
  - When:
  - Hands on:
- **you ask for a plan review** → plan-review.preflight
  - When:
  - Hands on:
- **feedback on the plan** → plan-review.stage2
  - When:
  - Hands on:
- **you ask for a delivery review** → change-review.preflight
  - When:
  - Hands on:
- **feedback on the delivery** → change-review.stage2
  - When:
  - Hands on:
- **feedback on a roadmap** → roadmap.review
  - When:
  - Hands on:

# Intake

## intake.route · Route the request

**Status:** blank

**Context:**
The same conversation the owner is talking in, as part of the reply to their message. No new session.

**Model:**
The model the owner is already talking to. No switch.

**Norms:**
Today's governance kernel, unchanged (kit `AGENTS.md`, managed block: Frame Decision Rules, Submission, Working mode guidance). Addition: a repository-state filter before routing (owner, 2026-10-20). Parked until the workflow cards are done.

**Writes and effects:**

**Open questions:**
- What the repository-state filter checks, and whether it is the same check each workflow runs for admission (to settle after the workflow cards).

**Dispositions:**
- **governed: a change to plan** → change-initiate.frame-objective
  - When: Project-changing work on one specific modification, new or not yet fully planned (kernel entry: Change Initiate).
  - Hands on: The target (kind, and its name if it exists) and the workflow entry.
- **governed: a roadmap** → roadmap.frame
  - When: Developing or revising strategy, priorities, sequencing or dependencies (kernel entry: Roadmap Develop).
  - Hands on: The target (kind, and its name if it exists) and the workflow entry.
- **governed: an improvement** → improvement.frame
  - When: Investigating or recording an opportunity: a feature, enhancement or defect (kernel entry: Improvement Capture).
  - Hands on: The target (kind, and its name if it exists) and the workflow entry.
- **governed: an existing change** → existing change
  - When: An existing active change: review its plan, implement, review the delivery, or complete it (kernel entries: Plan Review, Change Execute, Change Review, Change Complete).
  - Hands on: The target (kind, and its name if it exists) and the workflow entry.
- **operate** → operate
  - When: Using an established capability for its accepted purpose, without changing it.
  - Hands on:
- **direct** → direct
  - When: Project-changing work the owner explicitly asks to do outside the governed workflows.
  - Hands on:
- **read-only** → read-only
  - When: A question or an inspection with no changes or operational effects.
  - Hands on:

# Change Initiate (planning)

## change-initiate.frame-objective · Frame the objective

**Status:** blank

**Context:**
must continue context

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **objective approved** → research.plan
  - When:
  - Hands on:

## change-initiate.propose-meaning · Propose the solution

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **one change** → change-initiate.author
  - When:
  - Hands on:
- **too broad: a roadmap** → roadmap.frame
  - When:
  - Hands on:
- **objective wrong** → change-initiate.frame-objective
  - When:
  - Hands on:

## change-initiate.author · Write the plan

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **plan written** → plan-review.preflight
  - When:
  - Hands on:
- **design gap** → change-initiate.propose-meaning
  - When:
  - Hands on:

# Research (shared by planning)

## research.plan · Plan the research

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **run here** → research.run
  - When:
  - Hands on:
- **delegate** → research.run
  - When:
  - Hands on:

## research.run · Run the research

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **findings (change)** → change-initiate.propose-meaning
  - When:
  - Hands on:
- **findings (roadmap)** → roadmap.propose
  - When:
  - Hands on:
- **findings (improvement)** → improvement.propose
  - When:
  - Hands on:

# Plan Review

## plan-review.preflight · Prepare the plan review

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **review ready** → plan-review.stage1
  - When:
  - Hands on:
- **plan incomplete** → change-initiate.author
  - When:
  - Hands on:

## plan-review.stage1 · Plan review Stage 1: find problems

**Status:** blank

**Context:**

**Model:**
planner model

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **findings** → plan-review.stage2
  - When:
  - Hands on:

## plan-review.stage2 · Plan review Stage 2: decide each finding

**Status:** blank

**Context:**

**Model:**
planner model

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **corrections** → change-update.revise
  - When:
  - Hands on:
- **plan stable** → change-execute.run
  - When:
  - Hands on:

# Change Update

## change-update.revise · Apply a correction to the plan

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **revised** → plan-review.preflight
  - When:
  - Hands on:

# Execute

## change-execute.run · Deliver the plan

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **delegate a unit** → worker.execute-unit
  - When:
  - Hands on:
- **delivered** → change-review.preflight
  - When:
  - Hands on:
- **plan must change** → plan-review.stage2
  - When:
  - Hands on:

## worker.execute-unit · Do one unit of work

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **unit done** → change-execute.run
  - When:
  - Hands on:

# Change Review

## change-review.preflight · Prepare the delivery review

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **review ready** → change-review.stage1
  - When:
  - Hands on:
- **delivery incomplete** → change-execute.run
  - When:
  - Hands on:

## change-review.stage1 · Delivery review Stage 1: find problems

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **findings** → change-review.stage2
  - When:
  - Hands on:

## change-review.stage2 · Delivery review Stage 2: decide each finding and ask for acceptance

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **fix delivery** → change-execute.run
  - When:
  - Hands on:
- **possible plan change** → plan-review.stage2
  - When:
  - Hands on:
- **accepted** → change-complete.integrate
  - When:
  - Hands on:

# Complete

## change-complete.integrate · Complete the change

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **completed** → done
  - When:
  - Hands on:
- **reconcile strategy** → roadmap.frame
  - When:
  - Hands on:

# Roadmap Develop

## roadmap.frame · Frame the roadmap

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **framing approved** → research.plan
  - When:
  - Hands on:

## roadmap.propose · Propose the strategy

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **strategy approved** → roadmap.author
  - When:
  - Hands on:

## roadmap.author · Write the roadmap

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **roadmap written** → roadmap.preflight
  - When:
  - Hands on:
- **strategy gap** → roadmap.propose
  - When:
  - Hands on:

## roadmap.preflight · Prepare the roadmap review

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **review ready** → roadmap.review
  - When:
  - Hands on:

## roadmap.review · Review the roadmap

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **corrections** → roadmap.author
  - When:
  - Hands on:
- **roadmap stable** → done
  - When:
  - Hands on:

# Improvement Capture

## improvement.frame · Frame the improvement

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **framing approved** → research.plan
  - When:
  - Hands on:

## improvement.propose · Propose the improvement packet

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **packet approved** → improvement.capture
  - When:
  - Hands on:

## improvement.capture · Capture the improvement

**Status:** blank

**Context:**

**Model:**

**Norms:**

**Writes and effects:**

**Open questions:**

**Dispositions:**
- **captured** → done
  - When:
  - Hands on:
