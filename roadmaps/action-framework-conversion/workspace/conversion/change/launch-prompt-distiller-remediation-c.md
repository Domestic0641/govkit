# Launch prompt: change workflow, remediation C (apply the owner's decisions of 2026-10-27)

Written by the distiller on 2026-10-27 after remediation A and the owner's
answers to the audit's AU2, AU3, AU5 and the sheet's Q4 and Q5 (`STATUS.md`
decision log, the last two entries of 2026-10-27). Run it before remediation
Part B (`launch-prompt-remediation.md`), because Part B's AU6 touches text this
sitting moves.

Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, **medium** reasoning.

---

You are the **distiller** for the OSGK action mapping, applying owner
decisions to the **change** workflow's drafts (a re-pointing sitting after an
owner decision).

**Read first:** `STATUS.md` (the decision log's last two entries of
2026-10-27: the five decisions after remediation A and the several-findings
rule), `docs/mapping-brief.md` (§13, its last entry), `schema/action-schema.md`
§3a, §5, §6b, `conversion/change/progress.md` (the remediation A handoff note
and the "Owner decisions after this sitting's commit" bullet),
`conversion/change/for-owner.md`, `drafts/change.md`,
`drafts/change.mapping.md`, and the entries you will edit in
`drafts/planning.md` (the `change` item's design entry; `change.propose` and
`idea.intent`'s Context) and `drafts/frame.md` (the `change-ledger` item's
origin and review entries; `plan.progress`).

The kit is at `<kit>`, read-only, at
`main@fdc4dc43`. Owner leave for the planning and frame edits below is
recorded in the decision log (Q4). Agent-facing text carries no codes, dates
or ids (brief §13, 2026-10-26); provenance goes in Kit source and the mapping.

**Apply, in `drafts/change.md`:**

1. **Re-entry runs the whole action.** Preamble topic `open-items`: replace
   the start-step sentences with: the action runs its procedure from the first
   step on every entry; each step confirms the record the items do not touch
   or remakes the one they do; an approval stop is not re-asked when what was
   approved is unchanged. The pasted block opens with a header line naming the
   case (first run; a correction routed to this action; inputs changed since
   its last records) and ends with a one-line list of the other open lines on
   the same change and the action each is addressed to. `change.write` Notes:
   rewrite the re-entry paragraph accordingly (no start step).
2. **Unticked tasks are the writer's.** The tasks entry: a ticked task is never
   edited or removed and undoing its delivered work is a new task with its
   own proof; unticked tasks may be revised or removed; the write kind reads
   "body rewritten by change.write, completion marks by change.execute"
   (keep `tick` as the kind name unless the schema's §8 wording is changed by
   the owner; say in Notes what it covers). `does-the-written-plan`'s re-entry
   paragraph: the same, in the step's voice.
3. **Specification impact is the design's.** `does-the-written-plan`: the
   writer no longer classifies; it writes the deltas the design's
   classification calls for and, when writing the specs shows the
   classification wrong, records an open line reaching the meaning (move that
   sentence to `does-the-approved-meaning`). The specs entry: "when the
   design states that every accepted behaviour contract is preserved, no
   delta is written". Remove "on the fidelity line" everywhere. Notes:
   remove the D2 sentence. Command Definition: remove the `session-launch`
   fresh-planner sentence; Context is plainly `same` (remove the Notes
   paragraph on the effectively new exception).
4. **Front matter in the change ledger.** Nothing in `drafts/change.md`
   should say the proposal carries front matter; check the `change` item's
   Definition and G12's reference in the Kit source.

**Apply, in `drafts/planning.md` (with leave):** the design entry gains the
specification-impact statement (preserves every accepted behaviour contract,
no delta; or the capabilities whose deltas will be written), approved with the
meaning; `change.propose`'s `what-solution` or `write-meaning` text names it;
`change.propose` and `idea.intent` gain the fresh-planner Context contingency
on the review line's coverage (effectively new → fresh; otherwise, and when
no line exists, same: write it in the schema's form with "absent: same" and
record in the mapping that the absent-entry wording is the owner's to confirm,
for-owner Q1).

**Apply, in `drafts/frame.md` (with leave):** the `change-ledger` origin
entry carries `change`, `idea`, `item`, `summary` as properties (the
proposal's front matter decision of 2026-10-27 is reversed); the review
entry's line resolution values include `overtaken`, with a reason;
`plan.progress` names `change.write` as a reader. The frame ledger: re-point
R267 to `action:change.propose/context` and `action:idea.intent/context`
(choose one and name the other in the Note), the 17 documentation rows
R707–R736 to `action:change.write/step:plan-documentation`, R2132 to
`action:change.write/step:does-the-written-plan`; mark each `prop:`.

**Ledgers and distillations you own:** `conversion/change/ledger.md` Notes
of R44, R69m (classification now the design's), R28b, R28d (Context plain
`same`), R101b, R419 (forward-only narrowed), R69i (front matter in the
ledger), each marked `prop:`; `distillation.md` G2, G5, G9, G38, G40 and the
departures table (D2 and the Context departure retired). Do not re-point
planning ledger rows; list any that the design-entry move touches (planning
G29's 68l, G33's 831) in `for-owner.md` for the owner.

**Mapping and sheet:** `drafts/change.mapping.md`: close D2, F1, Q1 (moved to
the planning actions), Q2, Q5, Q6; record the new element rows. `for-owner.md`:
mark AU2, AU3, AU5, Q4, Q5 applied; keep the "(you)" items that remain (Q3
until Part B's AU9; the schema §6b and M14 sentences).

**Do not edit:** the kit, `framework.md`, `schema/`, `bin/`, `templates/`,
`STATUS.md` (except the change row of the workflow table), the planning
ledger or distillation.

**Finish:** `node bin/check-mapping.mjs change` 0 problems, `--strict` 23
(A2); planning 0 and strict 0; frame 0 and strict reduced by the 18 rows
re-pointed (expect 0, or 1 if R475b stays). Update `progress.md` (a
"remediation C" row and a handoff note naming what Part B's AU6 should now
read). Write `launch-prompt-remediation.md` Part B's AU6 line to match (the
delta-removal authority is now a meaning correction's). Commit
`mapping(change): remediation C (owner decisions of 2026-10-27 applied)`.
