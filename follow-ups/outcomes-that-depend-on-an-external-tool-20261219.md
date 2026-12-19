# Outcomes that depend on an external tool's runtime behaviour need a live-check scenario and cannot be rated low openness

## Why it matters
claude-workers-bypass-mode merged with every proof against fake Paseo stubs; the real Claude session reset modeId to default, so the change did nothing in practice.

## What was seen
plans/claude-workers-bypass-mode: openness low on 'verified from Paseo interfaces'; all scenarios confirmed by stubbed contract tests; live-check model named but no live-check task; plan and delivery review did not flag it.

## Owner's words
"Yes"

## Possible approach
Planning and plan-review rules: when a scenario's outcome depends on third-party runtime behaviour, openness is at least middle and at least one scenario is confirmed by a live check per standards/live-check.md.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-19
- session: a8e0b4e2-1db2-4fd0-a87a-feba19d17f05
- authority: Yes
- base: ddb3dd3ce
- summary: Outcomes that depend on an external tool's runtime behaviour need a live-check scenario and cannot be rated low openness
- for: planning
- seen-in: claude-workers-bypass-mode
- project: none
- raised-by: owner
- status: open
- note:
