# git-store.mjs and install.mjs now import each other

## Why it matters
a module cycle that works only while neither uses the other's exports at load time; one small top-level use breaks the kit

## What was seen
`import {locateBlock} from './install.mjs'` in git-store.mjs, `import {git} from './git-store.mjs'` in install.mjs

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
- date: 2026-12-06
- session: 01a24b90-4433-75f5-a543-2b5968bbb48c
- authority: none needed
- base: db8b3708b
- summary: git-store.mjs and install.mjs now import each other
- for: distribution
- seen-in: projects-stay-current
- status: dropped
- note: dropped: Yeah (proceed with dropping the 6 obsolete/superseded follow-ups)
