# S0: the baseline register (Claude Opus 5.5, high)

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

Everything after you works from your register. An item that you miss is
not adopted, and nobody later looks for it. You supply facts. You never
choose a place, a wording or a treatment, and you say what you could not
establish.

## Read

- `C/design.md`: D3 (the units and the register entry) and D4 ("S0, the
  baseline").
- `N/README.md` and `N/units.md`.
- The A4b item of `roadmaps/action-framework-conversion/roadmap.md`
  ("### A4b. Adopt the remaining drafts").
- The six mapping files in `W/drafts/` (`review`, `execute`, `complete`,
  `routing`, `sessions`, `mechanics`), in full.
- `W/HANDOFF.md`, in full.
- The five drafts' opening paragraphs and section introductions, which say
  what each draft holds whole and what only in part.
- For each `MN` unit, the line in its file, with enough around it to
  understand it.

## You write

`N/register.md`, and one handoff note in `N/progress.md` (create the file
with a title line if it does not exist).

## Do

1. **Held items.** For each `HI` unit, read the held item in its mapping
   file and write a register entry in the form of design D3. Two units
   that state the same thing (for example C3-1 and the item that carries
   it) share one entry. A range ("H-T1 to H-T6") is one entry when its
   members share a target, and one entry per member when they do not.
   - `Target` is what the item names, in its own terms: the file, the
     item, and the element or paragraph.
   - `Text: exact` only when the item gives the words to adopt and a place
     that a search can find once in the target as it stands, or as it will
     stand after the entries it depends on. Check the place: search the
     target for the anchor the item names. If the anchor is missing,
     changed or found more than once, the entry is `needs placing`, and
     you say which.
   - `Text: needs placing: …` when the item leaves the place, the words or
     a choice open, in so many words or in fact. Quote the phrase that
     leaves it open.
   - `Depends on` and `Overlaps`: read each item's own cross-references
     ("with A6a's H-A4b-1", "H-K3 decides which ledger"), and search the
     other mapping files for the same target passage. Two entries that
     change the same sentence or field always list each other.
   - `Adoption: none: …` for a withdrawn item, an item held for another
     owner, and a note that asks nothing of A4b. Name the other owner as
     the item does.
2. **Draft items.** For each `DI` unit, write an entry, or add the unit to
   the entry of the held item that describes it. `Kind` is `whole item`
   when the draft holds the whole item, and `partial item` when the draft
   or its mapping says it holds only part ("Only the elements of
   `idea.intent` that change"). For an id that two drafts hold, write one
   entry for each, and quote what each draft and each mapping says about
   which one is the full text. For each template and example file, name
   the path under `K/templates/` that its held item gives, and whether a
   file exists there now.
3. **What the roadmap item names and no mapping file holds as an item.**
   Write an entry for each point that design D4 lists under "S0, the
   baseline", and for anything else in the A4b item's Outcome and
   Boundaries. For each, find every place in W that records the decision
   or its text, quote the governing words with their locator, and say
   whether exact text exists anywhere. Do not write the text yourself.
4. **Mentions.** For each `MN` unit, read the line. Add the unit to the
   entry it concerns. If it concerns none, either it is something to
   adopt that the steps above missed, and gets a new entry, or it needs
   none. Those go in a closing table "Mentions that need no entry", with
   one of these reasons: `record of finished work`, `restates the
   roadmap`, `names A4b as the owner of AD<n>`, `method note`.
5. **A last search.** Search the six mapping files and the five drafts
   for "A4b", "at adoption", "when it adopts", "adopts" and "held for",
   and confirm that each hit is covered. Record the searches and their
   counts in your handoff note.
6. **Opening section.** Start `register.md` with: the base; the counts of
   entries by `Kind` and by `Text`; and a list "Could not establish", with
   each question you could not settle from the files and where you looked.

## Rules for the text

- Facts only. Do not recommend, and do not write "should".
- Quote, with a locator (`file:line` or file › heading), every phrase
  that makes an entry `needs placing` or `Adoption: none`.
- Entry ids are `AD1`, `AD2`, … in the order of the mapping files as
  listed above, then the roadmap points, then the rest. Never reuse or
  renumber an id.

## Check, commit, hand off

- Run the script's `check register`. It must print `ok`.
- Commit `S0 register` as you go (at least once after each mapping file),
  and `S0 done` last.
- Handoff note, under a heading `## S0, <date>`: what you read; the
  counts; the searches of step 5; what you could not establish; and
  anything in the sources that looks wrong or contradictory, marked as an
  observation.
