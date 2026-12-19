# Squash completed changes and keep plans and records private

## Why
Merging every intermediate retry, block, and correction commit onto the default branch bloats repository history, and public repositories currently expose internal planning folders and governance records on the public remote.

## What changes
- Completing a change squash-merges its work into a single clean commit on the default branch by default, while preserving full worker usage, timing, and ROI metrics in the plan's completion record.
- Projects can configure completion to archive finished plan folders onto the separate `records` branch instead of keeping them on the default branch, while keeping living capability specifications on the default branch.
- Projects can configure a separate remote (or local-only mode) for publishing the `records` branch, so public repositories push only clean default-branch commits while all plans, items, follow-ups, research, and ledgers stay backed up privately.
- Stale legacy leftovers from the old kit (`.osgk/` and `.agents/skills/.openspec-target`) are removed from this repository.

## You will see
- Accepting a change adds one clean commit to the default branch instead of pulling in intermediate retry and correction commits, and `govkit measure` still reports full cost and worker metrics for it.
- With private-records settings enabled, finished `plans/<name>/` folders live on the `records` branch, `capabilities/` stays on the default branch, and pushing sends `main` to `origin` and `records` only to the configured records remote (or nowhere if local-only).

## Not included
- Rewriting or squashing historical commits already on `main`.
- Moving living `capabilities/` specifications off the default branch.
- Removing `move-from-old-kit` itself (kept until project five finishes migrating, per project rules).

## Depends on
- verification-hardening-and-research-citations: Completion ROI metrics and measure fixes land first so squashed completion records preserve the full metric format.

## Priority
Priority 3 of the pre-freeze sequence (after `verification-hardening-and-research-citations` and `owner-ux-and-visual-explorer`, before the 30-day govkit feature freeze).

## Capability: completion

### Added requirements

#### Requirement: A completed change lands as one clean commit with private-records control
Completion lands a change on the default branch as one squashed commit by default while preserving its full governance and measurement records, and lets a project keep finished plans and the records branch off its public default branch and public remote.

##### Scenario: Default squash-merge at completion
- WHEN a change is accepted and merged into the default branch
- THEN the default branch receives one squashed commit for the change rather than intermediate change-branch retry or correction commits, and the change's measurement and usage summary remains readable afterwards

##### Scenario: Archiving plans onto the records branch
- WHEN a project configures finished plans to archive onto the `records` branch
- THEN completion writes the finished plan folder (`change.md`, `ledger.md`, and timing records) to the `records` branch, keeps `capabilities/` updates on the default branch, and omits the finished plan folder from the default-branch commit

##### Scenario: Publishing records to a separate remote or locally only
- WHEN a project sets a dedicated records remote or local-only records mode in its settings
- THEN completion pushes the default branch according to its publication setting and pushes the `records` branch only to the configured records remote (or skips pushing `records` in local-only mode)

## Capability: records
No requirement changes: storing archived finished plans on the existing `records` branch preserves `records` R1 (*Decisions, approvals and evidence are committed*) and R4 (*Records are safe to keep*).

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-19
- session: 743edd9d-39c3-4b5a-b1a7-c9a68e66e2c5
- authority: Yes
- base: 1c478b8c3e38e919f1c417da2cd61734d62abd4c
- summary: Squash completed changes and keep plans and records private
- status: wanted
- note:
