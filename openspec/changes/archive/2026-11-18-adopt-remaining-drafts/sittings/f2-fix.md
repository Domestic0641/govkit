# F2: the spare fix sitting (Claude Fable 5.2, medium)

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

Something was left after F1: a check failed, or F1 listed something as
undecided and the planner has now decided it. You fix exactly that, as
operations, and nothing else.

## Read

- `C/design.md`: D3 and D8.
- `C/evidence.md`: the last record, which lists the failures and the
  undecided items.
- `N/decisions.md`: "The owner's stop" and "The owner's stop, second
  part".
- `N/progress.md` (F1's note), and the operations under `N/ops/`.

## You write

`N/ops/50-fixes.md`, and one handoff note in `N/progress.md`.

## Do

1. For each undecided item that "The owner's stop, second part" now
   decides, write the operations that apply the decision, as F1 would
   have.
2. For each failed check that `C/evidence.md` lists, find the operation
   or operations that cause it, and write a later operation that corrects
   the text. Do not edit the earlier files; where your operation
   replaces an earlier one's new text, give it `- supersedes: <id>`. If the failure is not caused
   by an operation's text (for example a fixed expectation of
   `check-framework.mjs`), write nothing for it and say so.
3. Run the plain-language pass over your new texts.

## Rules

- The rules of F1 apply: never edit a draft file or K by hand; never
  guess; no dates or decision ids in agent-read text.
- Fix nothing that is not on the two lists.
- Operation ids are `OP-F1`, `OP-F2`, …
- A block line that must end with a space ends with `⟨sp⟩` instead
  (design D2, "Whitespace"). Leave no trailing space in any file.

## Check, commit, hand off

- The script's `check ops`, a build and `verify --candidate` on that
  build print `ok`; `check-framework.mjs
  --framework` on your build reports every line `ok` except "parser
  forms: preamble topics", or, if K is already adopted and its three
  `bin` files are edited, every line `ok`; the six mapping checkers
  report 0 problems as in F1's check.
- One commit, `F2 fixes`.
- Handoff note, under `## F2, <date>`: each item and the operations that
  fix it; anything still under "Undecided"; the "Rewrite coverage" rows;
  the sha256 of the always-on set of your build.
