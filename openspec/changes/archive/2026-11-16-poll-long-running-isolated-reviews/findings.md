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

## Round 2

- **Entry:** automatic, delivery return. **Checkpoint:** `255dc9709` (prior `efbb205c6`, baseline `3cbdd96e6`).
- **Coverage:** bounded; context-integrated Stage 1 over the changed surfaces
  (`review.mjs`, the two standards, the new test) and dependent proof.
- **F1:** resolved. 256 MiB `REVIEW_MAX_BUFFER` in both `run` wrappers; an
  unreadable size read records no growth and does not advance the stall clock;
  the 60-minute limit still bounds it. New test passes.
- **F2:** resolved. Both standards say `review-stalled` covers a failed or
  missing session in `start` or a poll; consistent with the spec.
- **Checks (this session):** `node --test tests/session-handoff.test.mjs`
  139 pass / 0 fail; `openspec validate --strict` valid; pre-integration
  record `pass`, tree `5915bfd6e` matches the checkpoint via
  `matchesCheckpoint` (true); `.osgk/integration-check.yaml` unchanged since base.
- **Result:** no remaining findings. Delivery **stable**.

### Human Acceptance

- **Outcome:** a reviewer still working at ten minutes keeps running and is
  polled; a stalled one or one past 60 minutes is ended. Proven by tests
  that simulate time passing; the live pending path was not exercised
  (limitation, evidence.md §4.2).
- **Limitations accepted in review:** F3 (no lock against concurrent polls);
  an abandoned review keeps running until Paseo ends it.
- **Owner decision:** `passed` — owner "Accept and complete" (2026-11-16), accepting the delivery with the listed limitations and approving Change Complete.
