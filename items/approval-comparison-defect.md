# Compare task corrections with the plan the owner approved

## Why
After the owner approves a plan corrected during review, a later task-only correction can be rejected as a change to what they approved, blocking execution.

## Contributes to
- owner-approvals: keeps the decision based on what the owner actually approved.
- Objective: Owner's time: avoids asking again when only tasks changed.

## What changes
- A task-only correction after approval is checked against the approved version of the plan, even when review changed that version before approval.
- A task-only correction can go ahead without another approval when the existing review checks pass.
- A real change to what the owner approved still takes the existing approval route.

## Why this is the least
Fix which version is compared and test the sequence that failed, without changing when approval or review is required.

## You will see
- A regression check exercises review, correction, approval, and a later task-only correction.

## Not included
- Changes to the approval or review rules, or to the completed-session planning change itself.

## Depends on
none

## Capability: owner-approvals
No requirement changes: restores the existing approval boundary for task-only corrections.

## Follow-ups taken up
- task-corrections-must-use-the-plan-versi-20261211

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-11
- session: 01a26522-87ab-7676-b8f2-2065c458ddf9
- authority: Yes
- base: de8ab76575f1bdcacd9868770c8c8f302730a6d1
- summary: Compare task corrections with the plan the owner approved
- status: wanted
- note:
