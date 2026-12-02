# Proposal

## Why

When the kit closes a Paseo agent (`paseo stop`, then `paseo archive`), the agent's `pi` process ends. Later kit calls start it again: reading a closed agent's log (`paseo logs`) restarts its process, and sending to it (`paseo send`) restarts it and takes it out of the archive. A restarted agent runs on, about 130 MB each, until the host restarts, and a second close cannot end it. Observed on Paseo 0.11.2 (idea `session-close-stops-process`, research reports 3 to 5, 7 and 8; follow-up `2026-12-02-archived-sessions-keep-running`).

## What Changes

- Before the kit reads a session's Paseo log or sends to it, it checks Paseo's agent record on disk. For a closed session it never calls Paseo: the last reply and the record size come from Pi's session file, or "no reply available"; a delivery is refused.
- `osgk cleanup` lists archived agents whose process is still running, with their memory use, so they can be cleaned up. Report only: it ends nothing.
- Not changed: how a session is closed, upgrading Paseo, Windows hosts. The kit ends no process.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: the session rules live in `.openspec-kit/framework.md`; no accepted requirement changes.

## Impact

`.openspec-kit/bin/lib/session-adapter.mjs`, `.openspec-kit/bin/cleanup.mjs` (and the library it reads its list from), a sentence each in `framework.md`'s session and cleanup contracts with its rendered copies, and tests.
