# Launch prompt: change workflow, pass 0 (distiller)

Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, **medium** reasoning.

---

You are the **distiller** for the OSGK action mapping, opening the **change**
workflow with **pass 0**: the source set, the skeleton and the converter's
launch prompt for passes 1 and 2a. Read, in this order: `docs/mapping-brief.md`
in full (§13 errata last; the entries of 2026-10-26 and 2026-10-27 change what
the earlier sections say); `STATUS.md` (plan of record, "Next step" item 6, the
decision-log entries of 2026-10-26 and 2026-10-27); `schema/action-schema.md`;
`docs/principles.md`; `conversion/frame/progress.md` (the last handoff note,
"propagation sitting done → change workflow, pass 0") and
`conversion/planning/progress.md` (its pass 0 and pass 1 rows, for the shape
of a source set and a skeleton run); `framework.md`'s `change.propose`,
`change.write`, `review.planning` and `review.dispose` cards and its `change`
and `change-ledger` Information items; `drafts/frame.md`'s `change` and
`change-ledger` items and the commands `plan-readiness`, `openspec-preflight`
and `openspec-archive-rehearsal`; the held groups for `change.write` in
`conversion/planning/distillation.md` (G28, G33) and
`conversion/frame/distillation.md` (G2, and G49–G51 for the specs and tasks
entries); `conversion/planning/sources.txt` and `conversion/frame/sources.txt`
(the format and the comments); `conversion/change-initiate/sources.txt` and
the header of `conversion/change-initiate/ledger.md` (the earlier ledger of
the authoring half, read at `791b4317`, which the skeleton carries forward by
source heading). Work in `<workspace>`. Do not read
`drafts.md`, `sketch.md`, `actions/` or `reference.md`. The kit at
`<kit>` is read-only, at `main@fdc4dc43`.

**What pass 0 is.** The brief's §10 names `sources.txt` as the distiller's
pass 0 output; the planning and frame workflows then ran
`node bin/skeleton.mjs <workflow>` to write the ledger skeleton and
`progress.md`, and the distiller wrote the converter's launch prompt for
passes 1 and 2a. Do the same for the change workflow:

1. **Write `conversion/change/sources.txt`** from the brief's §5 row for the
   change workflow: the skill `osgk-change-update`; the specs `change-update`
   and `plan-review` (the planner's side: the parts about writing and
   correcting the plan, not the review's own judgments, which the review
   workflow takes; say in the comments which headings you take and why, and
   leave the rest for the review set); the standards `testing-and-evidence`
   and `documentation` (the planning parts: the task proofs, the Evidence and
   Acceptance Plan that dissolved into the intent and the tasks, M4; the
   Documentation Plan and the drafted documents); the authoring half of
   `osgk-change-initiate` (the headings from "Create the OpenSpec plan" on,
   and the "Writes, validation, and checkpoint" and "Stop and return"
   sections; the planning half is the planning workflow's and stays out).
   Decide from the frame ledger's G2 rows whether any upstream OpenSpec skill
   (`openspec-update-change`, `openspec-new-change`, `openspec-ff-change`,
   `openspec-continue-change`) belongs in the set under M12 (the CLI's own
   behaviour is `left-to:openspec`; a duty is mapped like any other); where
   the frame already ledgered a file, the skeleton's `carry:` pointers reuse
   its rows and the comment says so. Use the format of the planning and frame
   files: `<kit path>` for a whole file, `<kit path>#<exact heading>` for a
   section; one comment line per group saying why it is in the set. Verify
   that every path and heading exists at `fdc4dc43`
   (`node bin/check-mapping.mjs change` reports "source missing in kit" and
   "not in ledger" otherwise).
2. **Run the skeleton**: `node bin/skeleton.mjs change`. Read its output and
   the `carry:` pointers it found (the earlier change-initiate ledger, the
   planning and frame ledgers, `provenance/rules-ledger.md`); record the
   counts (rows, headings, prefilled paragraphs, carry pointers) in
   `conversion/change/progress.md`, which the skeleton creates.
3. **Run the checker** on the empty ledger: `node bin/check-mapping.mjs
   change`. Every source must resolve and every heading have a row; fix the
   source set, never the kit, until it reports only the "no destination"
   problems the converter will fill.
4. **Write the converter's launch prompt**
   `conversion/change/launch-prompt-converter-1.md` (Claude Opus 5.5,
   `claude-opus-5-5`, **medium**; model line directly before the paste text,
   brief §13), modelled on `conversion/frame/launch-prompt.md`, and paste its
   full text in your reply in one fenced block. Tell the converter what is
   different about this workflow: one action, `change.write`, already drafted
   thinly in `framework.md` with the steps `does-the-written-plan`,
   `review-plan-fidelity` and `does-the-approved-meaning`; the 17 frame rows
   held as `change.write/step:*` (A5) wait for the documentation drafting step
   this workflow labels in pass 2b; the plan's independent review is
   `review.planning` (six judgments, then the execution approval) and its
   rows go there, not to `change.write`; the proposal and design are frozen
   and written by `change.propose`, so rows that write or confirm them before
   the plan go `superseded:M1`; the task ledger only moves forward and
   `change.write` writes the unwind tasks on re-entry (owner 2026-10-26);
   `planning-ledger` is `idea-ledger` and `review.plan` is `review.planning`
   (owner 2026-10-27; the kit does not use either name, the earlier ledgers'
   `carry:` notes do); the ids available are those of `framework.md`,
   `drafts/*.md` and the planning and frame additions (`review:fact:<id>` or
   `review:command:<id>` for anything else, with the kit's own id as the
   proposed id); the decision register's M1, M4, M5, M10, M11, M12 and M14
   settle most of what the sources say about scaffolding, preflight,
   worktrees, OpenSpec artifacts and reviews.
5. **Record and commit.** `progress.md`: a row "0 sources and skeleton" with
   the counts and a handoff note naming anything the converter must know that
   the files do not say. `STATUS.md`: the change row of "Where each workflow
   stands" and "Next step" item 6 updated. Commit the change workflow's files,
   `STATUS.md` and the prompt with the message `mapping(change): pass 0
   distiller` and one line on what was done.

**Permissions.** You may create and edit `conversion/change/*`, and edit
`STATUS.md` and `conversion/frame/progress.md` (a one-line pointer to the new
workflow). Do not edit `framework.md`, `schema/`, `bin/`, `docs/` (except a
§13 erratum of the brief, if a method correction is needed), `drafts/`,
`templates/` or another workflow's folder; a tooling defect goes in
`conversion/change/for-owner.md` under **Tooling**. Design nothing: pass 0
chooses sources and writes prompts.

**Pending the owner, not yours to decide (list them in the converter prompt as
things to mark `review:` when the sources touch them):** the support-material
wording (files beside the artifact, named from a report or evidence entry,
sanitized, advisory, read by nothing); front matter on `proposal.md` (change,
idea, item, summary; OpenSpec 1.8.0 tolerates it); whether the intent summary
must name capabilities (assumed yes). Also open from the frame: AU17's
`framework.md` observations the owner has not yet answered, inherited by this
workflow as they stand.

**Check.** `node bin/check-mapping.mjs change` resolves every source;
`node bin/check-mapping.mjs planning --strict` and `frame --strict` are
unchanged (0 and 18). Nothing outside `conversion/change/`, `STATUS.md` and
the frame progress pointer is modified.
