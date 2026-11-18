# P1: the exact operations (Claude Opus 5.5, medium)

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

You turn what is already exact into operations the script can apply. You
decide nothing. Where the register says `needs placing`, or where you
cannot find an old text exactly once, you write no operation and leave the
entry for S2.

## Read

- `C/design.md`: D3 (the operation format and the script's rules) and D4
  ("P1, the exact operations").
- `N/register.md`, in full.
- For each entry you handle: its source in the mapping file, and its
  target as it stands (`K/framework.md`, `K/schema/action-schema.md`,
  `K/templates/`, `K/docs/`, or the draft).

## You write

`N/ops/10-exact.md`; in `N/decisions.md` (create it with a title line),
the one list "Draft items not spliced"; and one handoff note in
`N/progress.md`.

## Do

1. **Splices.** Write one `splice` for each register entry of Kind
   `whole item`, with the place that design D4 gives for its section.
   For an id that two drafts hold, write the splice only when the
   register's quotes say which draft holds the full text; name it with
   `draft-section` if needed, and add a "Not spliced" line for the other.
   Otherwise leave both for S2. Commit `P1 splices`.
2. **Not spliced.** For each entry of Kind `partial item`, add a line to
   "Draft items not spliced" in the form design D4 gives, naming the held
   item that carries the draft item's content.
3. **Templates, examples and the adapter sections.** One `copy-file` for
   each drafted template and example whose target path the register
   gives, and the two `copy-section` operations of design D4. Commit
   `P1 templates`.
4. **Exact held items.** For each entry with `Text: exact` and no
   `Adoption: none`, in the register's order, respecting `Depends on`:
   - write the operation or operations that apply it. Copy the new text
     from the source word for word. Do not improve it;
   - target the draft when the entry's target is an item of a draft that
     is spliced whole, and K when its target is an adopted item or a file
     under K;
   - choose `old` as the shortest text that the source names and that
     occurs once in the target; use `within` to keep the search inside
     the item;
   - `source` names the register entry and the held item's own id.
   Run the script's `build --out ~/.cache/osgk-work/a4b/p1-<n>` often. If
   an operation fails, fix its form. If its old text cannot be found once,
   or two entries collide on the same passage, remove the operation and
   leave the entry for S2. Commit `P1 held items`.
5. **Opening section** of `10-exact.md`: the counts of operations by
   kind, and of entries handled and left.

## Rules

- Never write an operation for an entry marked `needs placing`, for an
  open point, or for anything where you would have to choose between two
  readings.
- Never change a draft file or K by hand. The build writes only under
  the folder you name.
- Operation ids are `OP-E1`, `OP-E2`, …

## Check, commit, hand off

- The script's `build --out <folder>` must print `ok`.
- Commit `P1 done` last.
- Handoff note, under `## P1, <date>`: the counts; and a list "Left for
  S2", one line for each entry you left, with the reason (marked `needs
  placing`; old text not found once; collides with AD<n>; two drafts hold
  the id and no source says which is full).
