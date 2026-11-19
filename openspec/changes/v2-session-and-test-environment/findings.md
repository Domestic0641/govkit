# Change Review findings: v2-session-and-test-environment

## Round 1 (2026-11-19)

### Preflight

- **Entry:** automatic, the delivery handoff of Change Execute, returned
  to the change's planner session.
- **Delivery checkpoint:** `552febdac9997fad47bdaf5ce04fadbdb5a21b6c` on
  `change/v2-session-and-test-environment`, clean. Base `3704dfcbc`.
- **Scope packet:** 46 files, all under `openspec-kit2/` or this change
  folder. 24 of 24 tasks are done (`openspec instructions apply`: state
  `all_done`). Strict validation is valid.
- **Coverage:** `new`, the first complete delivery. Round 1 of this
  count.
- **Rigor:** isolated read-only Stage 1, then Stage 2 here.

### Stage 1 (isolated)

- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `15a69dbf-536e-47ba-9e69-f09c49779a6d`. Requested and observed:
  `claude-bridge/claude-opus-5-5`, `high`. The build behind the alias is
  unknown.
- **Result:** collected and valid (9,924 bytes). The repository
  post-check completed. It cannot detect pushes, writes outside the
  reviewed worktree, or changes to other branches, worktrees or the
  stash.
- **The reviewer's overall view:** the claimed results are backed by the
  records it checked, the approved architecture held, and no correction
  bypassed Plan Review.
- **The reviewer's limits:** it ran no command, so it re-ran no checker
  and no build; it did not recheck every scoring row; it did not compare
  the F, S and CW edits with the drafts word by word.

| Label | Claim |
|---|---|
| CR1 | `session-label set --help` is read as a label line and refused as `bad-label`. Every counted run made this call before its real `set`. |
| CR2 | `docs/test-environment.md` reads as a standing procedure for direct Paseo control, but the owner's approval covered this change only. It also points to the driver by a path that moves when the change is archived. |
| CR3 | In `docs/harness-adapters.md`: (a) the Paseo "Deliver the packet" cell is marked proven with `--no-wait`, which the driver did not use; (b) the cells about the starting session are marked proven, but every live session stored none; (c) four Pi cells now read "Documented, not proven here. Proven by C3a", two statuses that contradict each other. |

### Stage 2

**What the presiding session checked itself**, with the results in
`evidence.md`, "Change Review round 1":

- every judgment row of `live-check/scores.md`, against the three
  session files and the snapshots;
- Automated Evidence 1, 2, 3, 4, 8, 13 and 14 by running the commands;
- the three findings, against the code and the documents.

**The scoring holds.** In each of the three runs the session file shows
what `scores.md` says: 45 owner messages before the DIRECT message; no
writing call in the base conversation; the say-back text first in the
DIRECT turn, with the four parts; the label written by `./osgk
session-label set` in a call of its own, whose result shows the GOVERNED
label under `replaced:`; the edit in a later message; one changed line
after the run. LC1 is 3 of 3 and LC2 is 3 of 3. The scorer's list of what
weakens the verdicts is accurate and is kept.

| Label | Assessment | Disposition | Class and route |
|---|---|---|---|
| CR1 | Confirmed in `bin/session-label.mjs` and in all three session files. Nothing was stored by the refused call, and no verdict changes. But the first use of the command failed for every agent, and C3b's action commands build on it. | Accepted. A help request after any verb prints the usage and the contract, exits 0 and stores nothing, with a known-answer case in `check-session`. | Implementation, with a new task; Plan Review Stage 2 for the task, then Change Execute |
| CR2 | Confirmed: the document names no approval. The kit's rule against a direct `paseo run` and `paseo send` still stands for every later change. | Accepted. The document says that each change needs the owner's approval for direct Paseo control, recorded in its confirmed meaning, and gives this change's as the example. It says where the driver is after archiving. | Documentation, inside the planned seven parts; same route |
| CR3 | (a) and (b) confirmed from the driver (`send` with no `--no-wait`; `startedBy: null`). (c) confirmed, and it follows from the plan's own rule that nothing else in a cell changes. | Accepted. The rule for a status cell is corrected, and the cells are rewritten under it. | Plan defect (drafts, section 6); Plan Review Stage 2, Change Update, Change Execute |

**Kept as it is.** The reviewer's note on a doubled import in
`follow-up.mjs` is cosmetic; it is added to the correction of CR1 at no
cost. The limits it lists that this session did not close are in
`evidence.md`.

**Smallest complete baseline.** The delivery adds what the plan names and
nothing found beyond it. The two adapter corrections the executor made
(label values; the last reply read from the session record) are inside
the adapter module, as return condition 5 allows, and each has a check.

**Result of round 1: not yet ready for acceptance.** Three corrections
go through Plan Review Stage 2 in this session (`plan-review.md`, round
3) and one executor round. No live session is repeated: the counted runs
stand, with the limit that they ran on the kit before the correction of
CR1 (the difference is the help path of one command).
