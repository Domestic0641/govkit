---
name: move-from-old-kit
description: Move a project from the old kit (OSGK, `.openspec-kit/`) to govkit, one project at a time, with a helper script that surveys, checks, applies and finishes the move. Use when the owner asks to move a project to govkit. Run from the govkit repository only; no release holds this skill.
---

# Move a project from the old kit to govkit

For the agent that moves a project, and the owner who reads what it will do.
The skill is in this repository only. No release holds it, so no project
receives it. It, its helper `move.mjs` and its tests
(`tests/govkit/move-from-old-kit.test.mjs`) are removed once the fifth project
has moved.

Run every step from this repository:

```
node .agents/skills/move-from-old-kit/move.mjs <survey|check|apply|finish> <project folder> [options]
```

The project folder is the top of its git checkout. Nothing is merged or
pushed by any step; the project's own checkout and default branch are never
changed.

## The order

1. **Survey** (`survey <project>`). Writes nothing. Lists the old kit's
   version and files (its own list, expanded, with any tracked file under
   those paths that its install record does not hold named apart), the
   extras its install added (`.agents/skills/openspec-*`,
   `.agents/skills/.openspec-target`), the settings under `.osgk/`, whether
   `AGENTS.md` holds the old block and which publication policy it sets, each spec with each requirement by its
   key (`<spec>/<requirement title>`) and its count of scenarios, the
   history, each change in flight, every `change/` branch (merged or not,
   and any worktree that holds one), each live roadmap and open proposal, and
   every other tracked file that names `osgk` or `openspec-kit`. Read it
   whole before writing anything.
2. **Proposal.** Write `<project>/.govkit/move/proposal.md` by hand, in the
   form below. It stays untracked in the project.
3. **Check** (`check <project>`). Reads the proposal against a fresh survey.
   It either refuses, naming each problem, or prints the owner's one ask.
   Repeat 2 and 3 until it prints the ask.
4. **The owner's one ask.** Show the owner the ask `check` printed, whole,
   in the reply. It ends "Say yes to …". Their yes covers all of it. Nothing
   has been changed yet.
5. **Apply and finish, at once, on that yes.**
   `apply <project> [--kit <kit repository>]` makes the branch
   `move-to-govkit` in its own worktree at
   `<project>/.govkit/worktrees/move-to-govkit` and commits nothing.
   Then `finish <project> --owner "<their words>"` commits that branch with
   their words, records the purposes and follow-ups, deletes each `change/`
   branch already merged into the default branch (the report gives its last
   commit), renames every other one to `old-kit/<name>`, removes the worktree (keeping the branch) and
   prints the report. `apply` installs govkit from the kit repository's latest
   release (a tag `govkit-v<major>.<minor>.<patch>`; the kit repository
   defaults to this one; cut a release with `bin/govkit release minor` first
   if it has none).
6. **The owner looks at the committed branch** `move-to-govkit`, with the
   report in hand.
7. **The merge is a separate yes.** Merging `move-to-govkit` into the
   default branch is ordinary git in the project, done only on the owner's own
   yes. This helper never merges.

## What the agent decides (the judgment)

- **Grouping into capabilities.** Apply the rule `capabilities` (print it with
  `bin/govkit rule capabilities`): a stage or a concern, one question each,
  filed by its THEN, said once, changing together, short enough to read. Old
  specs may be merged or split; every requirement is placed once or dropped
  with a reason. A capability name is lower-case letters, digits and hyphens.
- **Purposes.** Each capability has the five parts of a purpose, whole and in
  plain words: What it is; Why it exists; Who uses it, and for what; Scope
  (what it covers / what it leaves out); Success. They come from the old
  specs' `## Purpose` and the project, not from invention.
- **Out of date.** Judge each requirement against the project as it stands.
  Flag the ones that look out of date, with a recommendation: keep, correct
  (with the corrected sentence, which replaces the requirement's sentence;
  its scenarios stay), or drop. A "drop" must be dropped in the Requirements
  section too, and a "keep" or "correct" must be placed.
- **Unfinished wants.** Read each live roadmap and open proposal. An
  unfinished want is recommended keep (filed as a follow-up pointing to its
  place under `history/`) or drop (with a reason). The rest are closed with a
  reason. Do not write wanted items for them.
- **Changes in flight.** One is parked with the owner's own words (and a
  capability or `new` for its follow-up), or it has finished and is absent.
  A change cannot be "finished" while the survey still shows it.
- **Settings.** Carry from `.osgk/` only what the owner approves; the helper
  accepts a check before a merge taken from `.osgk/integration-check.yaml`.
  `.osgk/` itself is kept whole under `history/`.

## The proposal file

```
# Proposal

## Capabilities

### <capability name>
- **What it is:** <one or two sentences>
- **Why it exists:** <the owner's objective it serves>
- **Who uses it, and for what:** <the intended use>
- **Scope:** <what it covers> / <what it leaves out>
- **Success:** <how the owner will know it is succeeding>

## Requirements
- `<spec>/<requirement title>` → <capability name>
- `<spec>/<requirement title>` → dropped: <reason>

## Out of date
- `<spec>/<requirement title>` · keep
- `<spec>/<requirement title>` · correct: <the corrected sentence>
- `<spec>/<requirement title>` · drop: <reason>

## Wants
- `<roadmap or proposal key>` · keep · for: <capability name | new> · <summary>
- `<roadmap or proposal key>` · drop · <summary> · why: <reason>
- `<roadmap or proposal key>` · closed · <reason>

## Changes in flight
- `<change name>` · parked · for: <capability name | new> · owner: "<their words>"
- `<change name>` · finished

## Settings
- check: ["cmd", "arg"] · timeout <seconds>
- none
```

Keys are the ones the survey prints. A want may appear on several lines (one
for each unfinished item in a roadmap); each live roadmap and open proposal
needs at least one. In `## Settings` write one of the two forms. In
`## Out of date` and `## Capabilities`, leave a section empty when nothing
applies.

## What the helper writes

`apply`, in the worktree only: removes the old kit's listed files, its
extras and the old block of `AGENTS.md` (the rest of that file kept exactly);
installs govkit; adds the carried check to `govkit.yaml`; carries the
publication policy from `AGENTS.md` (its section "Repository publication
policy", line `Policy: manual|balanced|always`) into `govkit.yaml` and removes
that section, or leaves govkit's default `manual` when there is none; writes
`capabilities/<name>.md` for each capability (requirements numbered R1
onwards, every scenario kept, GIVEN and AND lines carried into the WHEN or
THEN they belong to, no plan mark); and moves `openspec/`, `roadmaps/`,
`improvements/` and `.osgk/` unchanged under `history/`. It lists what it wrote,
removed and moved.

`finish`: commits everything in the worktree on `move-to-govkit` with the
owner's words in the message; on the project's records branch commits one
purpose file for each capability, then one follow-up (status `open`, with
the owner's words) for each want kept and each parked change; deletes each
`change/<name>` branch whose tip is already in the default branch's history
(the report gives its last commit) and renames every other one to
`old-kit/<name>`, unchanged; removes the worktree and keeps the
branch; and prints the report. Places that name the old kit are listed,
never edited.

## Refusals and what to do

| Refusal | What it means | What to do |
|---|---|---|
| `no-folder`, `not-a-checkout-top` | the folder is missing or not the top of a git checkout | give the project's top folder |
| `no-old-kit` | no `.openspec-kit/` | the project is not on the old kit |
| `unreadable-spec` | a spec has a scenario line other than bold WHEN, THEN, AND or GIVEN, or a scenario without a WHEN or a THEN (the survey names each) | deal with that spec (the owner's decision), then start again |
| `no-proposal` | no `.govkit/move/proposal.md` | write it |
| `check-refused` | the proposal lists problems: a requirement placed twice, nowhere or dropped with no reason; a missing purpose part or a name the kit does not accept; a want or change not accounted for; a `change/` branch held by a worktree (remove the worktree with `git worktree remove`, keeping the branch); an `old-kit/<name>` branch that already exists | fix each line named, run `check` again |
| `not-on-default` | the project's checkout is not on its default branch | check the default branch out |
| `dirty-tree` | the project has changes other than under `.govkit/` | commit or put them away |
| `branch-exists` | `move-to-govkit` or its worktree exists | to start again, remove the worktree and delete the branch (the refusal prints both commands) |
| `apply-failed` | a step failed after the worktree was made | run the two commands it prints; the project's own checkout was not touched |
| `needs-owner` | `finish` has no words from the owner | ask the owner, pass `--owner "<their words>"` |
| `no-worktree`, `no-state` | `finish` was run without a prior `apply`, or twice | run `apply` first |
| `proposal-changed`, `survey-changed` | the proposal or the project changed since `apply`, so the owner's yes no longer covers it | run `check`, ask again, remove the worktree and branch, apply again |

## Undoing a move

Before the merge, the move is undone by: deleting the branch
(`git branch -D move-to-govkit`); renaming the `old-kit/` branches back
(`git branch -m old-kit/<name> change/<name>`); making each deleted branch
again at the last commit the report gave (`git branch change/<name> <commit>`);
and dropping the purposes and
follow-ups the move recorded on the project's records branch (the report lists
them). After `apply` and before `finish`, only the worktree and the branch
exist: `git worktree remove --force <worktree>` and `git branch -D
move-to-govkit`.
