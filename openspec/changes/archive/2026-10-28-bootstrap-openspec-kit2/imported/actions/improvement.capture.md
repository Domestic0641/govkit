---
id: improvement.capture
title: "Capture the improvement"
workflow: improvement-capture
status: new
owner: []
routes:
  - id: captured
    to: done
    context: same
---
# Capture the improvement

## Purpose
Write the approved packet exactly as approved, with sensitive information removed, and commit it. Nothing else happens: no adoption, roadmap edit or change.

## Invoked when
You have approved the exact packet.

## Input
The approved packet.

## On invocation
Runs in the same session.

## Facts
- The target repository; a scan for sensitive content.

## Rules
- `rule.authority`: only the approved writes.
- `rule.documentation`, `rule.git-lineage`.

## Procedure
1. Check for sensitive content; if anything has to change, ask you again, showing only the difference.
2. Write the packet at the approved path; check it matches the approval; commit.
3. Mark the tracked matter as captured.

## Dispositions
- **captured**: written, matches the approval, committed → done. Payload: the packet path and commit.

## Spec
### Requirement: Capture writes exactly what was approved
The written files SHALL match the approved content; fidelity is verified and checkpointed.

### Requirement: Capture grants nothing
A captured packet SHALL NOT create roadmap, change, adoption or archive effects; the intake record reads promoted with the packet path.

#### Scenario: Owner says "and start a change for it"
- **WHEN** the capture reply also asks for a change
- **THEN** capture completes and a separate intake.start (change) is created

## Open questions
- None yet.
