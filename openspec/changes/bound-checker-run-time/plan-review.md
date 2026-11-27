# Plan Review: bound-checker-run-time

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Reviewed commit:** a5e3e8efcd6f141309273e33c94ecbe3793a0591.
- **Baseline:** 8cbafd554aca7d55f45bde80d951af00d38aa264.
- **Coverage:** new.
- **Stage 1:** isolated, run by pi-reviewer with claude-bridge/claude-opus-5-5 at medium reasoning (requested and observed). The result passed validation with no problems. The reviewer ran no commands.
- **Stage 2:** presiding planner session.

### Stage 2 dispositions

| Finding | Disposition | Correction class | Route |
| --- | --- | --- | --- |
| 1. Splitting check-interface removes group 9's coverage without any signal | Accepted. Confirmed: `check-interface.mjs:18`, `:882`. A grep of every checker for cross-group collectors and subset guards finds no other case: check-records' guard at `:1240` only selects sections. | Bounded, inside protected meaning: it keeps check-all a complete check. | Change Update: D1 lists `interface` as run whole, with the reason. A task has the executor re-audit for cross-group state and record the result. |
| 2. The whole-run lock hold conflicts with "Short holds" and has no timeout | Accepted. A per-unit timeout (600 s, matching `docs/testing.md`) and a run-level timeout that release the lock are bounded. A `waiting for lock` state in `--status` is bounded. Holding one lock across concurrent units still departs from "releases the lock between groups". Item 3 of the confirmed plan says "one bounded run", but nobody told the owner about the conflict. | The departure is an owner decision (question A). | Owner, then Change Update. |
| 3. The Outcome claims more coordination than the lock gives | Accepted. Narrow the claim to OSGK runs that take the lock, and keep the load check for everything else. | Protected meaning: outcome wording (question B). | Owner, then Change Update. |
| 4. The guidance proof is not faithful | Accepted. The plan should name the route, not leave it to review. Recommended: one short live check. | Protected meaning: effect envelope or waiver (question C). | Owner, then Change Update. |
| 5. The ~2-minute target leaves out the serial check-execute tail | Accepted. Define the target as the parallel phase plus check-execute's alone time, with a concrete reconsider threshold. | Protected meaning: acceptance criterion (question D). | Owner, then Change Update. |
| 6. A subset run could overwrite the whole timings cache | Accepted. Merge finished units into the existing cache. | Bounded. | Change Update. |
| Minor: the `check-all.mjs` usage header is not named; check-session declares group 8 twice | Accepted. Name the header in task 4.1; note in D5 that one result line covers both declarations. | Bounded. | Change Update. |

Expected Change Update coverage: bounded, in this session.

### Pending owner decision

Questions A–D were put to the owner on 2026-11-27, with these recommendations:

- **A.** Hold the lock for the whole run, with a 600 s limit per unit and a 15-minute limit per run. Either limit releases the lock.
- **B.** Narrow the outcome to OSGK heavy runs, and keep the load check for every other run.
- **C.** One short live check of the guidance.
- **D.** A target of about 3 minutes on a quiet host. A run over 4 minutes triggers the reconsideration note.

Owner answer: "Ok appprve" (2026-11-27). This approves all four recommendations as stated and keeps execution approved. Correction route: Change Update, bounded, in this session.
