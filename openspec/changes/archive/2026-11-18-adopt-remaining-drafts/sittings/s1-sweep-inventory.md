# S1: the sweep inventory (Claude Opus 5.5, medium)

## Your frame and limits

You are a work session inside the Execute stage of governed change
`adopt-remaining-drafts` (roadmap `action-framework-conversion`, item A4b).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `adopt-remaining-drafts`,
  authorized entry `osgk-change-execute`. Provenance: the owner confirmed
  this change's protected planning meaning on 2026-11-17 ("One chnage",
  "Confirm"; `C/confirmed-meaning.md`), which names this sitting and its
  model and approves execution after a stable Plan Review
  (`C/plan-review.md`). That covers this task text at the reviewed commit.
  A separate question before each launch is not asked (design D2).
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md`
  or hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
- **Never edit:** anything under `openspec-kit2/`; the kit
  (`.openspec-kit/`, `.agents/`, `AGENTS.md`, `openspec/specs/`); the Pi
  extension; the tests; improvement packets; roadmap files
  (`roadmaps/action-framework-conversion/roadmap.md`, `review.md`,
  `conversion-process.md`, `evidence/`); any file under `W/drafts/` or
  `W/history/` (a task may tell you to apply the draft operations for a
  check; you then restore the drafts before you commit); `C/tasks.md`, `C/design.md`, `C/proposal.md` and the task
  files. Edit only the paths this task names under "You write".
- **Owner decisions.** Write them to the owner sheet, `N/for-owner.md`, or
  to your handoff note when your task does not write the sheet. Do not
  ask the owner.
- **Committing.** Commit only on `change/adopt-remaining-drafts`, only
  the paths this task names, with the commit messages it names. Do not
  amend, rebase or reset. If you are relaunched, read `git log` and
  `N/progress.md` first, and resume from the commits already made.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/adopt-remaining-drafts/`, and N is
`W/conversion/adoption/`. The base is `main@03d40b79`. "The script" is
`node openspec/changes/adopt-remaining-drafts/bin/adopt.mjs <command>`; it
prints `ok` as its last line when nothing failed. "The brief" is
`W/docs/mapping-brief.md`.

## Purpose

The drafts were written from ledgers read at older commits of the kit. You
list, exactly, what changed in the kit since then and what cites the
changed text. You supply facts. S2 decides what each change means for the
text. You never resolve a `review:` row and never classify a change as in
or out of the conversion.

## Read

- `C/design.md`: D3 (the units and the sweep entry) and D4 ("S1, the sweep
  inventory").
- The brief, "### Checkpoint move" and "## 7. Destination vocabulary".
- `N/hunks.md`: the nine lists. For each hunk, the diff itself:
  `git diff -U3 <from> <to> -- <file>`, with the commits in the list's
  heading.
- For each ledger: `W/conversion/<ledger>/sources.txt`, `ledger.md`, and
  the mapping file `W/drafts/<ledger>.mapping.md` (for planning, frame and
  change: `W/history/adopted-drafts/<ledger>.mapping.md`).
- As indexes only: `W/conversion/routing/drift.md` and `held-rows.md`,
  `W/conversion/sessions/drift.md` and `rows.md`, and
  `W/conversion/mechanics/README.md` with the files it names.
- `N/register.md`, to name the entries a changed statement feeds.

## You write

`N/sweep.md`; new rows in the six `W/conversion/<ledger>/ledger.md`, and
the Note of each row a new row replaces; one new section in
`W/conversion/drift/register.md`; and one handoff note in `N/progress.md`.

## Do

For each ledger, in the order planning, frame, change, review, execute,
complete:

1. **Align** (brief, step 2). For each hunk of the ledger's list, find
   the statements it changes, and class each as added, modified, removed
   or moved.
2. **Rows** (brief, step 3). Never delete or renumber a row. Each added,
   modified or moved statement gets a new row with the next number, its
   locator at the base and its statement in the kit's words, and a Note
   that begins `T=03d40b79 <hunk id>`. The row it replaces keeps its
   destination, and its Note gains `superseded by R<n> (T=03d40b79)`. A
   removed statement gets no new row: the Note of each row that cited it
   gains `removed at T=03d40b79 (<hunk id>)`.
   - Destination of a new row: its precedent's destination, unchanged,
     only when the statement moved or its change leaves the duty the
     same. In every other case `review:<your best guess>`.
   - The headings that the checker reports as "not in ledger" (31 at the
     base) get rows the same way: one row for each statement under the
     heading, as the brief's pass 1 cuts them.
3. **Sweep entries.** Write one entry in the form of design D3 for each
   changed statement, or for a group of statements that one hunk changes
   together under one heading. `Feeds` names what was built from the old
   rows: follow each old row through the ledger's distillation and
   mapping file to the draft item, held item or adopted item, and give
   the register entry where there is one. Write "not traced" when you
   cannot follow it, and say where the trail ends.
4. **Carried forward.** A hunk with no changed statement goes in the
   closing table "Carried forward", with the hunk id and the reason
   (scenario-only, code under an unchanged usage line, formatting, a
   moved block with no change of words).
5. **Check** from W: `node bin/check-mapping.mjs <ledger>`. It must
   report no "not in ledger" line, and no problem about row order or
   numbering. Record the counts. Commit `S1 <ledger>`.

Then the three segments (`seg1`, `seg2`, `seg3`):

6. For each hunk, write a sweep entry or a "Carried forward" line, as
   above. Add no ledger row. In `Rows`, name the catalogue rows that cite
   the old text: for routing, the rows of `conversion/routing/held-rows.md`
   and its Drift rows; for sessions, the rows of `conversion/sessions/rows.md`;
   for mechanics (`seg3` only), the rows of the files under
   `conversion/mechanics/`. In `Already read by`, name the earlier drift
   record that covers the same change, if one does. A hunk that a ledger
   list also holds says so, with that entry's id, and is not described
   twice. Commit `S1 segments`.

Then:

7. **Changes archived in the range** (brief, step 5). Add a section
   "64424a6f → 03d40b79" to `W/conversion/drift/register.md`, in the
   table form of the section above it: one row for each change archived
   under `openspec/changes/archive/` after `2026-11-02-move-conversion-kit-checkpoint`
   and up to the base, with the kit files it touched and the hunk ids
   attributed to it. Leave the Disposition cell as `for S2`. Changes that
   touched no kit path are listed with "no kit path".
8. **Opening section** of `sweep.md`: the base; for each list, the number
   of hunks, of sweep entries, of carried-forward hunks, of new rows and
   of `review:` rows; and a list "Could not establish".

## Rules for the text

- Facts only. Quote the kit's words. Do not say what a change "means for"
  a draft, and do not recommend.
- Entry ids are `SW1`, `SW2`, … Never reuse or renumber an id.
- Every `HK` id of `N/hunks.md` appears in `sweep.md`, in an entry or in
  "Carried forward".

## Check, commit, hand off

- Run the script's `check sweep`. It must print `ok`.
- Commit `S1 done` last.
- Handoff note, under `## S1, <date>`: the counts; the checker's result
  for each ledger; what you could not trace or establish; and anything
  that looks like a contradiction between the kit at the base and a
  draft, marked as an observation for S2.
