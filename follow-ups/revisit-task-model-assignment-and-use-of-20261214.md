# Revisit task model assignment and use of the mechanical execution loop to reduce cost

## Why it matters
Use the cheapest capable model for as much implementation as possible without weakening proof, write boundaries or review. Measure total cost per verified task, including retries, escalations and planner time, rather than comparing model prices alone.

## What was seen
In delivery-check coordination, the planner marked the approved write-boundary implementation strong-architect; govkit used Astra 6.3 medium for execution even though Astra was requested for review and the normal executor was available. The plan made all runtime tasks loop-ineligible; the loop can in fact run an eligible prefix of a mixed plan when started explicitly.

## Owner's words
"There needs to be a follow up to revisit how models are assigned to tasks and when the loop is used with the objective of delegating as much of the work as possible to cheaper models and saving money"

## Possible approach
Compare the direct-hand and loop paths on real task evidence. Check how planning can separate judgment from implementation, slice work into short provable tasks, use the cheap executor for eligible prefixes and the regular executor for bounded ineligible work, and reserve stronger models for named judgment or review. Check the default profile, justification for exceptions and the bounded escalation path. Preserve the approved authority and independent proof.

## Not checked
No comparison of cost or failure rates across worker profiles has been run for this follow-up.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-14
- session: 01a2729a-8bec-731d-b76b-e8e75b750a80
- authority: There needs to be a follow up to revisit how models are assigned to tasks and when the loop is used with the objective of delegating as much of the work as possible to cheaper models and saving money
- base: 6063daf50
- summary: Revisit task model assignment and use of the mechanical execution loop to reduce cost
- for: model-selection
- seen-in: delivery-check-coordination
- project: none
- raised-by: owner
- status: taken
- note: taken: execution-cost-guard (the owner said: Yes)
