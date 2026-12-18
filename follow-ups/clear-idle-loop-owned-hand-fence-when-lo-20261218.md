# Clear idle loop-owned hand fence when loop stop or hand stop runs after a dead loop

## Why it matters
When a loop host dies after a worker finishes (idle), govkit next skips loop-owned hands and hand stop keeps the fence up because Paseo reports idle rather than terminated, blocking loop restart

## What was seen
research-anytime loop-20261218162500 / tasks-20261218162602

## Owner's words
none yet

## Possible approach
Have loop stop or hand stop treat an idle worker from a dead/stopped loop as terminal (or allow loop start to clear its own stopped predecessor's idle hand)

## Not checked
not checked across non-Paseo launchers

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-18
- session: 16fba539-2727-44f8-9e9b-9cc2258955d1
- authority: none needed
- base: 486c1102d
- summary: Clear idle loop-owned hand fence when loop stop or hand stop runs after a dead loop
- for: sessions
- seen-in: research-anytime
- project: none
- raised-by: agent
- status: open
- note: open: yes
