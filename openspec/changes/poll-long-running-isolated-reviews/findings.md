# Change Review findings

## Round 1

- **Entry:** automatic, delivery return from Change Execute.
- **Checkpoint:** `change/poll-long-running-isolated-reviews@c6d209f59`, baseline `3cbdd96e6`.
- **Coverage:** new. **Stage 1:** isolated local `pi-reviewer`, session
  `28cc90e5-3609-43ab-883b-53a03f4d2c78`, `review-collected`, no validation
  problems, post-check `completed`, label `paseo-session: contained (pi-reviewer)`.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F1 a large or unreadable reviewer log counts as no growth and can end a working reviewer as `review-stalled` (4 MiB `maxBuffer`, silent `catch`) | Accepted, implementation defect: it reproduces the failure this change exists to fix | Change Execute: give the size probe a buffer large enough for a 60-minute log (e.g. 256 MiB) and treat a failed size read as "unknown", which neither records growth nor counts toward the stall clock (the 60-minute limit still bounds the review); add a test that log-read failures alone never produce `review-stalled` |
| F2 a failed session during `start` is reported `review-stalled`, but the standards describe stall only as no log growth | Accepted, implementation documentation defect; the spec's "Isolation failures" requirement already treats a stalled reviewer and failure alike | Change Execute: in `review-and-response.md` and `isolated-agent-profiles.md`, say `review-stalled` also covers a failed or missing session, in `start` or a poll. No reason code or spec change |
| F3 concurrent polls are not locked | Accepted as a known limitation (design Risks already records it; outcome fails safe) | None |

Both corrections are within the reviewed plan, bounded, and use the Change
Execute authority from the owner's "Approve all - standalone". The next
delivery returns here as round 2 (bounded).
