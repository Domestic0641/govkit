# An SDK projects use to build their own agent apps on the kit: the action framework (a project's own governed process) and session orchestration (hand-overs, notices, timed checks, cost) as one documented, versioned interface

## Why it matters
The owner raised it while scoping general-hand-over; without one design, each piece a project needs (dagster-etl's hand-over first) is built as a one-off and may be replaced later, so the project changes its tool twice

## What was seen
Planning of general-hand-over, 2026-12-09: no item or follow-up records an SDK; the nearest are the wanted item project-defined-processes (the action-framework half), the old kit's domain-packs idea (legacy/docs/domain-packs.md, approved in principle 2026-11-30 and left), and the follow-ups several-research-workers-can-be-out-for-20261208, for-simple-work-main-session-executor-me-20261208, ask-paseo-s-makers-for-a-finish-notice-o-20261208, hand-over-and-cost-recording-work-only-u-20261204, an-escalation-ladder-and-an-inbox-where-20261207, the-scratch-trial-becomes-a-tool-one-com-20261207, a-code-design-standard-ownership-of-stat-20261207

## Owner's words
"A [to: keep this item small but build it as the SDK's first piece, and record the SDK as a follow-up of its own]"

## Possible approach
Scope it as a capability of its own once general-hand-over has set the first interface: which parts are public, how they are versioned across releases, how a project declares a process (project-defined-processes), and which host adapters it offers

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
- authority: A [to: keep this item small but build it as the SDK's first piece, and record the SDK as a follow-up of its own]
- base: aab88376a
- summary: An SDK projects use to build their own agent apps on the kit: the action framework (a project's own governed process) and session orchestration (hand-overs, notices, timed checks, cost) as one documented, versioned interface
- for: new capability
- seen-in: general-hand-over
- project: none
- status: taken
- note: taken: public-interface (the owner said: Yes [to: approve and stop; and record the settings-typo follow-up])
