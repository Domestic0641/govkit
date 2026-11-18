# S4: the independent audit (Claude Opus 5.5, high; a fresh session)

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

You check the work of the sittings before the owner answers and before
anything is adopted. You took no part in it. You change nothing except
your report: you fix no register entry, no row, no operation and no line
of the sheet.

## Read

- `C/design.md`: D3, D4, D5 and D7 ("S4, the audit").
- `C/proposal.md`: "Boundaries and non-goals" and "Facts refined at
  planning".
- Everything under N, and `C/live-check/results.md`.
- The sources each part below names.

## You write

`N/audit.md`, and one handoff note in `N/progress.md`.

## Do

Work through the nine parts of design D7, in order, as written there.
For each part, report what you sampled (with the seed and the ids), what
you found, and what you could not check.

- **Samples.** Choose each sample with a seed you name, for example by
  sorting the unit ids by the sha256 of `<seed>:<id>` and taking the
  first ones. A sample that turns up a defect in more than one unit in
  ten is widened once, to twice its size, and you say so.
- **Part 3.** "Word for word" means equal after whitespace is collapsed.
  Report every difference, however small, and say whether it changes
  meaning.
- **Part 5.** Build with the script's `build --out
  ~/.cache/osgk-work/a4b/audit-<n>`, and run from K `node
  bin/check-framework.mjs --framework <build>/openspec-kit2/framework.md`
  and the script's `verify --candidate <build>`.
  Reading the thirteen actions means reading each step's `Ref`, each
  route's target and command, and each record against the catalogues of
  the same file.
- **Part 7.** Recompute the sha256 of the always-on set from your own
  build, and compare it with the one `C/live-check/results.md` names.
  Read each run's record against its verdict: does the quoted evidence
  support it?
- **Part 8.** Be strict. A new condition, a new stop, a new entry or
  property, a new route or a changed order of steps that no recorded
  decision gives is new design, even when it is sensible.
- **Part 9.** Read the sheet before anything else of N on the day you do
  this part, or note that you could not, and answer for each question:
  could the owner decide from the sheet alone, and is the recommendation's
  reason stated with what is not known?

End with one list, "Items": `AU1`, `AU2`, …, each marked **material**
(the adopted text would be wrong, incomplete or unproved without a fix)
or **minor**, with its locator, the evidence, and what would fix it.
Then one paragraph: whether, in your view, the text is ready for the
owner's stop, and what you could not check.

## Rules

- Opinion is allowed only in the closing paragraph and in the "what
  would fix it" of an item, and is marked as yours.
- Never run a live session, and never apply an operation to the
  worktree. Builds go only to the folder you name.

## Check, commit, hand off

- `git status` shows only `N/audit.md` and `N/progress.md` changed.
- One commit, `S4 audit`.
- Handoff note, under `## S4, <date>`: the number of material and minor
  items, and the parts you could not complete.
