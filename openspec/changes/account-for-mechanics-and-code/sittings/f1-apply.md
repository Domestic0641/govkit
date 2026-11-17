# F1: apply the judgments, the answers and the audit's list (Claude Opus 5.5, high)

The planner has decided every question, and the owner has answered. You
apply those decisions to the inventory. **You decide nothing.** What the
decisions do not settle, you list and leave.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`account-for-mechanics-and-code` (roadmap `action-framework-conversion`,
item A1d). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `account-for-mechanics-and-code`, authorized entry `osgk-change-execute`.
  Provenance: on 2026-11-17 the owner approved this change's protected
  meaning, which names this sitting and its model, and its execution
  (`C/confirmed-meaning.md`). The planner wrote this task text from that
  approval, and Plan Review returned the plan, with this text, stable
  (`C/plan-review.md`).
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Run no kit command that writes, and no test
  suite.
- **Write only these files:** in M: `homes.md` (new), `helpers.md`,
  `for-owner.md`, `progress.md` (append your note) and, only to fix an
  audit item the planner accepted, the facts files (`steps.md`,
  `facts-needed.md`, the four `code-*.md` files, `tests.md`) and
  `candidates.md`; `W/drafts/mechanics.mapping.md`; and `W/STATUS.md` (one
  new section).
- **Never edit** anything else. That includes everything under `K/`, the
  kit (`.openspec-kit/`, `.agents/`, `.pi/`, `tests/`, `scripts/`),
  `AGENTS.md`, the improvement packets, the roadmap files, the five drafts
  and their mapping files, every other folder of `W/conversion/`, and
  `M/README.md`, `M/units.md` and `M/units-tests.md`.
  `M/brief.md`, `M/opinions.md`, `M/audit.md`, `M/replay.md` and
  `M/decisions.md` are records and are not edited, with one exception:
  in `M/replay.md` you may change a `GAP` cell to `GAP resolved: <row
  ids>` when a decision gave the step a row.
- **Owner decisions.** Do not ask the owner anything.
- **Committing.** Commit only on `change/account-for-mechanics-and-code`,
  with the messages this task names. Do not amend, rebase or reset.
- **If you are a relaunch.** Read `git log` since `main` and
  `M/progress.md`, keep what is committed, and continue from the first
  step that has no commit.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/account-for-mechanics-and-code/`, and M is
`W/conversion/mechanics/`. The base is `9c653ade`. The script is
`C/bin/mechanics-inventory.mjs`.

## Read first

1. `C/confirmed-meaning.md`, `C/proposal.md` and `C/design.md` in full. D3
   gives the homes and the forms the script reads. D8 is your task.
2. `M/decisions.md` in full: the planner's judgments `J<n>`, the
   dispositions of the audit's items `AU<n>`, and the owner's answers
   `OA<n>`. They are the only source of a home.
3. `M/brief.md`, `M/candidates.md`, `M/audit.md`, `M/replay.md`,
   `M/helpers.md`, `M/for-owner.md` and `W/drafts/mechanics.mapping.md`.
4. The facts files and the design text, wherever a decision names them.
5. The A6b section of `W/STATUS.md`, as the model for your section.

## Do

1. **The audit's items.** For each `AU<n>` that accepts an item, make the
   fix it calls for: add the missing row, correct the wrong one, add the
   fact. A new row that needs a home gets the next free id and a line in
   `candidates.md` that names the home its `AU<n>` gives, marked `single`.
   When the `AU<n>` gives no home, add the row and list it as undecided.
   For each `AU<n>` that does not accept an item, change nothing. Never
   renumber a row.
2. **`M/homes.md`.** One table with the columns Row, Home, Locator and
   Decided by, in that order. One line for every `M`, `FN`, `K`, `P` and
   `T` row, and for every `X` row that names no `K` row and no `O` row.
   - The home is the one the decision gives, in the words of design D3.
   - The locator is the one design D3 asks for that home.
   - Decided by is the id of the judgment or answer: the `J<n>` of the
     row's question; the `J<n>` on the `single` rows, for a `single` row
     that it accepts; an `OA<n>`; or an `AU<n>`.
   - A drop (`drop`, `dropped`, `retired`) needs an owner answer. A
     planner's recommendation is not enough. The one exception is a drop
     that a judgment rests on a direction the owner had already given:
     write the judgment and the direction's locator, as
     `J<n>; settled: <locator>`, and only where the judgment itself names
     that direction.
   - `retired-with-code` names a `K` or `P` row that is itself a drop.
   - A row whose home the decisions do not give gets no line. List it in
     your handoff note under "Undecided", with what is missing.

   Commit `F1 homes`.
3. **`W/drafts/mechanics.mapping.md`.** Set each candidate to `held` when
   a decided home uses it, and to `withdrawn`, with the decision id, when
   none does. Correct a held text where a judgment requires it. Add an
   item, in the same form, where a decided home needs text that no
   candidate drafted. Bring the two closing lists up to date: the gaps
   for the session design that were decided as gaps, and the helper list.
   Complete
   `M/helpers.md`: for each line, whether a decided home uses it; for H1
   to H16 and each new H item, the decided state. Commit `F1 held items`.
4. **`M/for-owner.md` and `W/STATUS.md`.** Fill part 4 with the planner's
   recommendation for each item and part 5 with the owner's answer, word
   for word, each with its id in `decisions.md`. Bring parts 1 to 3 up to
   date so that no position from before the decisions remains as current,
   and add a short list of anything still open. In `W/STATUS.md`, add one
   section "Mechanics and code accounted for (2026-11, roadmap item A1d)"
   directly after the A6b section: what the change did, where its results
   are, the counts, and a sitting table with one row per sitting and its
   state left for the orchestrator to complete. Change nothing else in
   that file. Commit `F1 owner sheet`.
5. **Plain-language pass.** Re-read every held text of
   `W/drafts/mechanics.mapping.md`, `M/for-owner.md` and your section of
   `W/STATUS.md`. Remove design, planning and review notes that leaked
   into a held text. Rewrite what is hard to follow, without changing
   meaning. If a rewrite would change meaning, leave the passage and list
   it in your handoff note. Add your rows to the table "Rewrite coverage"
   in `M/progress.md`: the target, the sitting (F1), whether you
   simplified it or kept it as written, the number of passages changed,
   and the reason when you kept it. Amend nothing: commit the pass with
   the next commit.
6. **Check and hand off.** Run
   `node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check final`
   and correct your files until it exits 0, without giving any row a home
   the decisions do not give. If it cannot pass for that reason, leave it
   failing and say so. Append your handoff note to `M/progress.md`: each
   decision id and where it was applied; each audit fix; the count of
   held and withdrawn items; and the list "Undecided", or "Undecided:
   none". Commit `F1 done`.

## Done when

The script's `--check final` exits 0, or every failure left is a row
listed under "Undecided"; every line of `homes.md` names a decision; no
candidate item is left; the "Rewrite coverage" table has your row for
each of the three targets; and `git diff --name-only` since you started lists
only the files you may write.
