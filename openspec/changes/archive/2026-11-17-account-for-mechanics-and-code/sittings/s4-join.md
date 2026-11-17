# S4: the join, the brief and the opinions (Claude Opus 5.5, high)

You join the three sides that earlier sittings catalogued, and you prepare
the decisions of the planner. **You decide nothing.** You name every
candidate home for every row, with the evidence for and against it. You
keep your own opinions in a separate file.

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
- **Write only these files:** in M: `candidates.md`, `brief.md`,
  `opinions.md`, `helpers.md`, `for-owner.md` and `progress.md` (append
  your note); and the new file `W/drafts/mechanics.mapping.md`.
- **Never edit** anything else. That includes everything under `K/`, the
  kit (`.openspec-kit/`, `.agents/`, `.pi/`, `tests/`, `scripts/`),
  `AGENTS.md`, the improvement packets, the roadmap files, the five drafts
  and their mapping files, every other folder of `W/conversion/`, and
  `M/README.md`, `M/units.md` and `M/units-tests.md`.
  The facts files (`steps.md`, `facts-needed.md`, the four `code-*.md`
  files and `tests.md`) are also not yours: a mistake you find in one goes
  in your handoff note, for the audit.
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

## The rule you work under

The owner directed, on 2026-11-17, that the sittings on Opus give the
planner on Fable "complete, balanced information", "honest about" gaps and
with "its own opinions" marked, so that Fable is "not biased by what Opus
is doing" and makes the judgments (`C/proposal.md`, "Origin and roadmap
trace"; `C/design.md` D5).

- **Candidates, not choices.** Give every home that the sources make
  possible for a row. Never mark one as recommended, likely, preferred,
  best, obvious or default.
- **Both sides.** For each option of a question give the evidence for it,
  the evidence against it, and what follows from choosing it.
- **Order.** List options in the order of the vocabulary in design D3,
  never in order of preference.
- **Gaps in what you know.** Say what you could not establish and what it
  would take to find out.
- **Opinions apart.** Your own view goes only in `opinions.md`. The brief,
  the candidates, the helper list and the owner sheet hold none, and do
  not point to it.

## Read first

1. `C/confirmed-meaning.md`, `C/proposal.md` and `C/design.md` in full.
   D3 gives the homes and the forms the script reads. D5 is your task.
2. Item A1d in `roadmaps/action-framework-conversion/roadmap.md`, and the
   "Delivered differently" note of item A6b.
3. Everything in M: `README.md`, `units.md`, `progress.md`, `steps.md`,
   `facts-needed.md`, the four `code-*.md` files and `tests.md`.
4. The design text: `K/framework.md`, `K/schema/action-schema.md`,
   `K/docs/rule-mechanics.md`, and the five drafts with their mapping
   files. In `W/drafts/sessions.md`, the command `session` with its nine
   operations and the three adapter tables.
5. `K/runtime.md`, which says what the framework's commands do when an
   action is invoked and rendered. A4b does not adopt it. Cite a passage
   of it as evidence that the runtime already plans a behaviour, for
   example as the locator of a candidate `runtime-guard`.
6. The code, wherever a row's facts are not enough to name candidates.

The ledgers under `W/conversion/*/ledger.md` read the kit at older
commits. Use them only to find a passage. Evidence that the design already
carries something is a passage of the design text itself.

## Do

1. **`M/candidates.md`.** One table with the columns Row, Candidates,
   Mark, Question and Not established, in that order. One line for every
   `M`, `FN`, `K`, `P` and `T` row, and for every `X` row that names no
   `K` row and no `O` row.
   - Candidates: each possible home from the row's vocabulary (design D3),
     with its locator and the evidence, separated by `;`. When you find
     none, write `none found` and say where you looked.
   - Mark: `single` only when the sources leave one candidate and you cite
     why no other applies; otherwise `open`. Every candidate `drop`,
     `dropped`, `retired` and `gap-a6b` is `open`. For the failure codes of
     the context binding, check whether the drafts retire the binding and
     cite the passage: the roadmap settles their home only "when A6a
     retires it".
   - Question: the `Q<n>` of the brief, for an open row.
   - For a `T` row, a candidate `retired-with-code` names the `K` or `P`
     row whose own candidates include a drop. An `X` row is never a drop.
     When the code under test has only an `X` row, say so under "Not
     established" and mark the row `open`.
   - For an `FN` row, name the `O` rows that can supply the fact, all of
     them, and say when there is none.

   Commit `S4 candidates`.
2. **`M/helpers.md`.** One line for each `command:` unit, each `h:` unit
   and each `subcommand:` unit, with the id in backticks: what it reads or
   writes; whether today's kit has it, with the code unit, or `not built`;
   the rows whose candidates name it; and, for H1 to H16, what the sources
   show about whether it is still needed, was renamed, or is covered by a
   command the design has defined since. Add a line for each candidate new
   H item, numbered from H17, with what it would read or write and the
   rows that would use it. Add a table "Facts and observers": each `FN`
   row, the `O` rows that can supply it, and a mark where there is more
   than one or none; and each `O` row that supplies no listed fact.
   Commit `S4 helpers`.
3. **`W/drafts/mechanics.mapping.md`.** Start with one paragraph on its
   origin, in the style of the other mapping files. Then one item for each
   text that at least one candidate would need, in the form
   `- **H-M<n> · <title>** (candidate)`, followed by: its kind (a step
   rewrite, a new observe step, a fact definition, text for a rule held
   only in code, a statement for a runtime guard, an addition to a
   command); its exact target (the file, the item, and the step or field);
   the text A4b would adopt, in the shape of `K/schema/action-schema.md`;
   the rows it carries; and the candidate it serves. Draft an item for
   every `M` row marked "spelled out in prose", every `FN` row marked
   "remembered or reconstructed", and every `K` row whose candidates
   include a rule, a helper or a runtime guard that the design text does
   not yet state. Add two lists at the end: "Gaps for the session design"
   (the candidate `gap-a6b` rows) and "The helper list" (a pointer to
   `M/helpers.md`, which A4b uses to update `K/docs/rule-mechanics.md`).
   Commit `S4 held candidates`.
4. **`M/brief.md` and `M/opinions.md`.** Group the open rows into
   questions, so that rows asking the same thing are decided once. Order
   the questions: drops; gaps for the session design; conflicts between
   the design text and the code; the classes of the extension parts; the
   classes of the Paseo parts; steps; facts and observers; tests; the
   state of H1 to H16. Each question is a heading `### Q<n> · <the
   question>` with four parts: the rows it decides; the facts, with
   locators; each option with the evidence for it, the evidence against
   it and what follows from it; and what is not known. Start the brief
   with a table of the questions and their row counts, and one paragraph
   on the `single` rows: how many, of which kinds, and the rule you used
   to mark them.

   In `opinions.md`, write one heading `### Q<n>` for each question, with
   your own view and your reason in a few lines, or "no opinion".

   Commit `S4 brief`.
5. **`M/for-owner.md`.** Five parts, as design D5 gives them: "What was
   counted"; "What is asked of you" (each candidate drop, each candidate
   gap for the session design and each conflict, in plain words, with what
   would be lost or changed, what speaks for it and what against, and its
   question id; group items of the same kind); "What is not known"; "The
   planner's recommendations" (empty); "Your answers" (empty). Write for a
   reader who has not seen the tables. Explain each term where it first
   appears. Keep it as short as the items allow.
6. **Plain-language pass.** Re-read the held texts of
   `W/drafts/mechanics.mapping.md`, `M/brief.md` and parts 1 to 3 of
   `M/for-owner.md`. Remove design, planning and review notes that leaked
   into a held text. Rewrite what is hard to follow, without changing
   meaning and without adding a preference. Add a table "Rewrite coverage"
   to `M/progress.md`, with one row per target: the target, the sitting
   (S4), whether you simplified it or kept it as written, the number of
   passages changed, and the reason when you kept it.
7. **Check and hand off.** Run
   `node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check join`
   and correct your files until it exits 0. Append your handoff note to
   `M/progress.md`: the number of `single` and `open` rows by kind, the
   number of questions and of candidate held items, the mistakes you found
   in the facts files, and a list "Not established". If you could not
   join the three sides in this one sitting, say so in the first line of
   the note, and say what is left. Commit `S4 done`.

## Done when

The script's `--check join` exits 0; no candidate, option or sheet item is
marked as preferred; every question has its four parts and an entry in
`opinions.md`; every candidate held item names its exact target; the
"Rewrite coverage" table has a row for each of the three targets; and
`git diff --name-only` since you started lists only your seven files.
