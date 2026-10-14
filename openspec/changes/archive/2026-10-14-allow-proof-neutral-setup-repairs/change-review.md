# Change Review: allow-proof-neutral-setup-repairs

## Round 1

- **Reviewed checkpoint:** `32ebedf2` (execute working commit; delivery `22ae3957..32ebedf2`).
- **Entry:** automatic from Change Execute. Coverage: new.
- **Stage 1:** external advisor, at the owner's direction ("route to external reviwer"). The External Governed Work Packet was returned manually into the presiding conversation; it was not published.
- **Stage 2:** presiding local agent, with owner review comments on the delivered diff.

| Item | Summary | Class | Disposition |
| --- | --- | --- | --- |
| F1 (material) | Canonical `change-initiation` "Finite recovery envelopes are optional and bounded" still required failure-and-repair pairing | Plan defect | Accepted; MODIFIED requirement added to the `change-initiation` delta, design reconciliation and Evidence 3 widened to canonical specs |
| F2 (minor) | Execute step 4 lost "If no in-scope path remains" | Plan defect | Accepted; condition restored in X1 |
| F3 (minor) | Removal reason overstated what the merged requirement kept | Plan defect | Accepted; "Each such path SHALL either be prohibited or satisfy the experiment recovery rule" added to the merged requirement |
| Placement | Owner asked whether recovery should be its own standard | Owner direction | Accepted ("i like the idea of creating a recovery standard"); new `recovery.md`, short summary kept in `workflow-rules.md` |
| Comment 1 | Execute step 4 restated the shared rule | Plan defect | Accepted; step 4 links to the standard without restating it |
| Comments 2–3 | "Effectful" and "freeze more than a run holds fixed" unclear | Plan defect | Accepted; plain wording in R1, P1, the standard and the deltas |
| Comment 4 | Why planning needs recovery; duplicated with Initiate | Plan defect | Accepted; kept in the planning standard, I1 withdrawn |
| Comment 5 | Scored experiments positioned as default? | No change | The testing standard's method ladder already places controlled scored experiments last; the new standard opens with ordinary failures |

Preserved: the six-edit meaning apart from the items above, the default of 2 with justified owner-approved increases, wall-clock and fast-loop priority, the experiment integrity rules, the Operations retry prohibitions, the case classifications, static proof and the `AGENTS.md` block exclusion.

Owner approval: "approve" (the six-item Change Update scope). Route: Change Update, then Plan Review, then Change Execute remediation, which returns to this Change Review.
