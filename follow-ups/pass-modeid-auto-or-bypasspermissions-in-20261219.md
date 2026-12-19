# Pass modeId (auto or bypassPermissions) in launch-core.mjs when launching headless claude workers on Paseo

## Why it matters
Paseo starts claude agents in Always Ask (default) mode when no modeId is passed, pausing unattended execution-loop workers on tool permission prompts even when ~/.claude/settings.json sets defaultMode

## What was seen
Tasks 2, 3, and 5 of verification-hardening-and-research-citations paused on tool permission when running strong-executor on provider claude

## Owner's words
"2"

## Possible approach
Add configurable or default unattended modeId (e.g. auto or bypassPermissions) to createAgentRequest in govkit/bin/lib/launch-core.mjs for provider claude

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-19
- session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
- authority: 2
- base: 113d25bb0
- summary: Pass modeId (auto or bypassPermissions) in launch-core.mjs when launching headless claude workers on Paseo
- for: execution
- seen-in: verification-hardening-and-research-citations
- project: none
- raised-by: owner
- status: open
- note:
