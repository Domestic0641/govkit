# F1: the owner's answers applied (Claude Fable 5.2, medium)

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

The owner has answered, and the planner has decided which audit items are
fixed. You write those decisions as exact operations. You decide nothing:
where the decisions do not settle a text, you list it and write no
operation.

## Read

- `C/design.md`: D3, D4 ("The plain-language pass"), D7 and D8.
- `N/decisions.md`, section "The owner's stop": the `OA<n>` answers with
  their sorting, and the `AU<n>` dispositions.
- `N/for-owner.md`, `N/audit.md`, and the operations under `N/ops/`.

## You write

`N/ops/40-answers.md`; part 5 of `N/for-owner.md`; and one handoff note
in `N/progress.md`.

## Do

1. **Each owner answer.** For `OA<n>`:
   - *no change* (the owner accepted the recommendation): write the
     operations that adopt the exact text the sheet gave for it;
   - *change within the plan:* write the operations for the option or the
     wording the owner chose. Where the owner gave words, use them; fit
     them to the item's style only as far as grammar needs, and say so;
   - an answer sorted as a *meaning change* is not yours: it went through
     a plan update, and the updated plan tells you what to do. If
     `N/decisions.md` still shows one as open, stop and say so in your
     handoff note.
   For the shared-checkout questions, the operations put each adopted
   text into the item the sheet named; where the owner deferred a
   question, write no operation for it. For a failed live claim, they
   write the wording the owner chose, or nothing when the owner accepted
   the limitation. For a state line, they write it only if the owner
   approved one, with the text and the place that the subsection "State
   line" of `N/decisions.md` gives. Commit `F1 answers`.
2. **Each accepted audit item.** Write the operations that fix it, as its
   disposition says. An item that is not accepted gets none. An accepted
   item about a register entry, a sweep entry or a decision line is fixed
   in the operations only: you do not edit those files, and you note the
   correction in your handoff note. Commit `F1 audit items`.
3. **Replacing earlier operations.** When your text replaces the new
   text of an earlier operation, your operation's old text is that text
   as it stands in the build. Do not edit the earlier files. Where the
   build then fails because the earlier operation's new text is gone
   ("its new text occurs 0 times"), give your operation the line
   `- supersedes: <that operation's id>` (several ids, separated by
   commas).
3a. **`routing.progress`.** In its Statement, "briefly update the user"
   becomes "briefly update the owner": one operation on
   `openspec-kit2/framework.md`, within `## routing.progress ·`, with
   `- supersedes: OP-P289` if the build needs it, and source `AD253;
   C/plan-review.md, Execute escalation: S3's wording operations`.
4. **Part 5 of the sheet:** one line for each question: the owner's
   answer in the owner's words, and the operations that apply it. Commit
   `F1 owner sheet`.
5. **The plain-language pass** over every new text of your operations.

## Rules

- Never edit a draft file or K by hand. Never edit `N/decisions.md`,
  `N/audit.md`, the register or the sweep.
- What you cannot settle from the decisions goes under "Undecided" in
  your handoff note, with the question that would settle it. Never guess
  an owner's meaning.
- New text in agent-read fields carries no date, attribution, decision
  id or history.
- Operation ids are `OP-A1`, `OP-A2`, …
- A block line that must end with a space ends with `⟨sp⟩` instead
  (design D2, "Whitespace"). Leave no trailing space in any file.

## Check, commit, hand off

- The script's `check ops` prints `ok`, and `build --out
  ~/.cache/osgk-work/a4b/f1-<n>` prints `ok`.
- From K, `check-framework.mjs --framework` on your build: every line
  `ok` except "parser forms: preamble topics". The script's `verify
  --candidate <your build>` prints `ok`.
- From W, with the drafts corrected by `apply drafts` and restored with
  `git checkout -- roadmaps/action-framework-conversion/workspace/drafts`
  before you commit, the six mapping checkers report 0 problems, plain
  and `--strict`. (The orchestrator committed corrected drafts before the
  stop; your restore returns them to that commit.)
- Run the script's `always-on` on your build and give its sha256 in your
  handoff note, with whether it differs from the one L1 proved.
- Commit `F1 done` last.
- Handoff note, under `## F1, <date>`: each decision and the operations
  that apply it; "Undecided"; the "Rewrite coverage" table; the sha256.
