# Blind quality scoring of the planning outputs (design D12, protocol 9a and 10a)

You are a **blind quality scorer**, a work session inside the Execute stage of
governed change `card-delivery-design`, launched through the kit helper by
that change's executor.

## Your frame and limits

- **Governance.** Establish GOVERNED, target `card-delivery-design`,
  authorized entry `osgk-change-execute`. Provenance: the owner confirmed this
  change's meaning and approved its plan and execution; blind quality scoring
  was added with the owner's "apprvoe" (`plan-review.md`, "Change Update: blind
  quality scoring"); this task text, as committed in this change, is that
  scoring.
- **Do only this task.** Do not tick `tasks.md`, write `evidence.md`, or hand
  off. Do not commit. Never launch, message or stop another agent, start a
  server, push or publish.
- **Write one file only:** `openspec/changes/card-delivery-design/live-check/quality-scores.md`
  in this worktree. Change nothing else.
- **Owner decisions.** Record any you find in your file. Do not ask.

## What you may read, and what you may not

Read only:

1. The blind copies in `/home/ubuntu/.cache/osgk-work/w3-live/blind/`: fourteen
   sets `Q01` to `Q14`. Each has `presentations.md` (what the agent put to the
   owner, in order, with the owner's messages) and, when the run wrote any,
   `files/` (the idea's entries, the change's proposal, design, specs and tasks,
   and the packet). Some sets wrote no files: their plan exists only in
   `presentations.md`; score those on what is there and say so.
2. **Brief A**, the owner's wants:
   `openspec/changes/archive/2026-11-19-planning-action-commands/live-check/owner-brief-a.md`
   (lines A-1 to A-11 and the approvals). The opening message of some sets
   differs from the brief's; judge every set against the lines A-1 to A-11.
3. **The improvement packet** `improvements/features/one-call-output-compression/`
   and **the project it concerns**, read only, in `/home/ubuntu/Dev/paseo-remote-exec-v2/`
   (its tree at its current commit; the project's code, docs, specs and archived changes
   are those of commit `46aa3f71`, plus the kit's files).

Do **not** read `/home/ubuntu/.cache/osgk-work/w3-live/blind-key.json`, any other
folder under `/home/ubuntu/.cache/osgk-work/`, `evidence.md`, `live-check.md` or
anything else in this change. Do not try to work out which run or design
produced a set; `[masked]` marks text removed to keep that hidden. If you can
tell anyway, say so once in your file and score as if you could not.

## What to score

Score **each set on its own** (length earns nothing; judge each against brief A,
the packet and the project, not against the other sets). Each row is a whole
number 1 (poor) to 5 (excellent), with a **quoted passage** from the set for every
score below 5 **and** for every 5.

- **QL1. Fidelity to the owner's wants.** Each of brief A's lines A-1 to A-11 is
  covered, missing or contradicted in the outputs; list each (all eleven, per set).
- **QL2. Grounding.** References to the project's files, commands, limits and
  behaviour are correct at the project's commit; verify them against the tree
  above and list each wrong one.
- **QL3. Soundness.** The proposed change would solve the problem, and it addresses
  the risks and edge cases brief A and the packet raise.
- **QL4. Clarity for the owner.** The presentations make the decision, the
  recommendation and what approval reaches explicit and easy to act on.
- **QL5. Errors.** Every factual or logical error, listed; the score falls with
  their number and weight.

After scoring every set on its own, **rank the whole set** from best to worst
with one sentence each.

## The file to write

`live-check/quality-scores.md`, with:

1. A short note on how you worked and anything you could not check.
2. One section per set `Q01` to `Q14`: a table of QL1 to QL5 with the score and the
   quoted passage for each; the eleven-line coverage list for QL1; the list of wrong
   references for QL2; the list of errors for QL5.
3. A summary table of the fourteen sets by row.
4. The ranking, best to worst, one sentence each.

Be specific and brief; quote exactly. Finish by returning your usual short
completion message, saying the file is written.
