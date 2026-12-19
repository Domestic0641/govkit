# Claude workers revert from bypassPermissions to default (Always Ask) once the Claude runtime session initializes

## Why it matters
Even after claude-workers-bypass-mode passes settings.modeId=bypassPermissions, workers still pause on tool permission prompts because Paseo/Claude resets runtimeInfo.modeId and currentModeId to default when sessionId is assigned.

## What was seen
Observed on worker fcb402db (tasks-20261219050523, claude-sonnet-5-5): persistence.metadata.modeId stayed bypassPermissions, while currentModeId and runtimeInfo.modeId dropped from bypassPermissions to default once runtimeInfo.sessionId initialized.

## Owner's words
"Yes"

## Possible approach
Verify whether Paseo requires a post-start set_agent_mode call or has a Claude adapter bug ignoring initial settings.modeId on session init, and add a live-session check.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-19
- session: 06731c1f-1d4c-433a-bb0c-d55d65d52f22
- authority: Yes
- base: fff101555
- summary: Claude workers revert from bypassPermissions to default (Always Ask) once the Claude runtime session initializes
- for: sessions
- seen-in: advance-and-card-convergence
- project: none
- raised-by: owner
- status: open
- note:
