# Project check runs without installed dependencies; say so

## Why it matters
Completion runs the project's check in a fresh worktree with no node_modules (or venv), so a Node project's check must install first; nothing in the kit says this

## What was seen
Moving paseo-remote-exec to govkit, 2026-12-07

## Owner's words
"Yes (to the five kit follow-ups)"

## Possible approach
State it where govkit.yaml's check is described and in the move skill's step that proposes the check

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a250bb-c16e-7446-8102-8c8fc67028f1
- authority: Yes (to the five kit follow-ups)
- base: 22e2ec6d6
- summary: Project check runs without installed dependencies; say so
- for: distribution
- seen-in: direct work
- project: none
- status: open
- note:
