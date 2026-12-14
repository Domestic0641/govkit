# On a real Windows host the Windows branch of `sameFolder` compares the written paths only, so a junction or an 8.3 short name in a reported `cwd` would read as another folder and the session would be archived.

## Why it matters
the POSIX branch resolves real paths, the Windows one does not

## What was seen
`govkit/bin/lib/launch.mjs` `sameFolder` and `windowsFolder`

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-14
- session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
- authority: none needed
- base: bab635aef
- summary: On a real Windows host the Windows branch of `sameFolder` compares the written paths only, so a junction or an 8.3 short name in a reported `cwd` would read as another folder and the session would be archived.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
