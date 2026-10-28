---
id: research.run
title: "Run the research"
workflow: research
status: new
owner: []
routes:
  - id: findings.written
    to: change-initiate.propose-meaning
    context: return
  - id: findings.written
    to: roadmap.propose
    context: return
  - id: findings.written
    to: improvement.propose
    context: return
---
# Run the research

## Purpose
Carry out the exploration plan without changing anything, and write down what was found, the alternatives and the limits, so the planner can choose a solution.

## Invoked when
`research.plan` has finished, either in the same session or as a fresh explorer session.

## Input
The objective, the exploration plan, and any approval for costs or experiments.

## On invocation
Runs in the planning session for a small plan. For a delegated plan, a new session opens on the explorer profile with only this input: no planning transcript.

## Facts
- The objective and the plan at their commit.
- Whatever the plan points at (repository areas, sources).

## Rules
- `rule.research`: weigh evidence against the claim it supports.
- `rule.experiments`: stay inside an experiment's approved limits.
- `rule.recovery`: what to do when an attempt fails, and when to stop.
- `rule.evidence`: how findings are recorded.

## Procedure
1. Check that the plan you were given is the one written in the workspace.
2. Work through each question with the planned evidence. Stop on a question once it's answered well enough to choose.
3. Run any approved experiment within its limits; keep failed runs as evidence.
4. Write the findings: per question, the answer, the evidence, credible alternatives and what remains uncertain. Commit them.

## Dispositions
- **findings.written**: every question is answered or marked open with what was tried → the calling workflow's propose action (`change-initiate.propose-meaning`, `roadmap.propose` or `improvement.propose`). It stays in the same session if run here; a delegated run hands back to the planning session. Payload: the findings at their commit, and any questions left open.

## Spec
### Requirement: Findings are written per question
The agent SHALL record, for each planned question, the evidence found, its source and limits, credible alternatives it supports, and whether the question is resolved.

#### Scenario: Question resolved
- **WHEN** evidence settles a question
- **THEN** the findings say so with the source and the agent stops gathering more on it

#### Scenario: Question unresolved
- **WHEN** evidence is insufficient after the plan is exhausted
- **THEN** the findings mark it open with what was tried; no solution is assumed

### Requirement: Exploration is read-only outside approved experiments
The agent SHALL make no repository or external change beyond writing findings, and SHALL keep any approved experiment within its approved limits and recovery allowance.

#### Scenario: Experiment fails twice at the same point
- **WHEN** two corrections leave the failure at the same point
- **THEN** the agent stops, records the attempts, and returns the open question

### Requirement: A delegated explorer returns by reference
A fresh explorer session SHALL checkpoint its findings and return their reference to the planning session; the planning session SHALL not read the explorer's transcript.

#### Scenario: Return
- **WHEN** findings are checkpointed
- **THEN** the planning session resumes propose-meaning with the findings reference and the explorer session is archived

## Open questions
- "Hand back to the planning session" conflicts with "never return to an old session". Does a delegated run end by notifying the planning session, or does propose start in a fresh session that reads the objective and findings from the repository?

## Sources in today's kit
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation translates evidence-driven exploration into an Apply-ready plan`
- `openspec/specs/change-initiation/spec.md#Requirement: Experiment plans explain how trustworthy evidence will be produced`
- `.openspec-kit/standards/research-and-decisions.md#Validate evidence relative to its claim`
- `.openspec-kit/standards/testing-and-evidence.md#Prepare a worthwhile experiment`
