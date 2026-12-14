# Teach `sameFolder` the host's own path forms (a Windows drive path, a case-insensitive folder), so placement verification does not refuse every start on a host that reports `C:\…`

## Why it matters
this task made the folder comparison universal on every reported cwd, and it now assumes a POSIX absolute path

## What was seen
`govkit/bin/lib/launch.mjs`, `sameFolder` and `checkWhere`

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
- date: 2026-12-13
- session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
- authority: none needed
- base: 51f98f567
- summary: Teach `sameFolder` the host's own path forms (a Windows drive path, a case-insensitive folder), so placement verification does not refuse every start on a host that reports `C:\…`
- for: new capability
- seen-in: live-convergence
- project: none
- status: taken
- note: taken: execution-loop-runtime (the owner said: Yes)
