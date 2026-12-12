# Automatically start independent intake from any session or workspace without the owner switching

## Why it matters
A new request must not displace active work or bypass role restrictions. The owner chose to save this as a follow-up and pause separate planning.

## What was seen
Generic planning inherited the active workspace and intake refused active-change. That launch was stopped; separate primary intake was used. At 47cfcb765 see govkit/bin/lib/hand.mjs and launch.mjs: generic planning lacks the explicit primary placement used by intake research.

## Owner's words
"Yes"

## Possible approach
Select and positively verify primary workspace and checkout before intake acts. Preserve active work, ownership, notices and restrictions; relay restricted requests automatically. Carry exact requests and verify recorded approvals without inferring consent. Reconcile uncertain launches and prevent duplicates across retries and restarts. Plan a live end-to-end trial from a disposable active workspace proving all this, including repeated triggers and cleanup.

## Not checked
No live recovery trial or incident log verification yet.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-12
- session: 01a26843-ee90-77a4-99c3-a0b0032797f3
- authority: Yes
- base: 47cfcb765
- summary: Automatically start independent intake from any session or workspace without the owner switching
- for: sessions
- seen-in: session-recovery
- project: none
- status: open
- note:
