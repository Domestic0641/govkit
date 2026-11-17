# S5: independent audit and replay (Claude Opus 5.5, high, fresh)

You audit the inventory that earlier sittings wrote, and you replay one
real completion against it. You have not seen those sittings, and **you fix
nothing.**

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
  suite. You may write a throwaway script under the system temporary
  directory to read the Pi session file named below.
- **Write only these files:** in M: `audit.md` (new), `replay.md` (new)
  and `progress.md` (one handoff note).
- **Never edit** anything else. That includes everything under `K/`, the
  kit (`.openspec-kit/`, `.agents/`, `.pi/`, `tests/`, `scripts/`),
  `AGENTS.md`, the improvement packets, the roadmap files, the five drafts
  and their mapping files, every other folder of `W/conversion/`, and
  `M/README.md`, `M/units.md` and `M/units-tests.md`.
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

## The rule the earlier sittings worked under

The owner directed that the sittings give the planner "complete, balanced
information", "honest about" gaps, with their "own opinions" marked, so
that the planner is "not biased" (`C/design.md` D5). You check that they
did. You also choose no home yourself: when you find a candidate that was
missed, you name it as a candidate.

## Read

1. `C/confirmed-meaning.md`, `C/proposal.md` and `C/design.md` (D3 to D7).
2. Item A1d in `roadmaps/action-framework-conversion/roadmap.md`.
3. The work: every file of M except `opinions.md`, and
   `W/drafts/mechanics.mapping.md`. Read `M/opinions.md` only after you
   have written part 8.
4. The sources, as each part below needs them.

## Write `M/audit.md` (design D7)

Run
`node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check join`
once and copy its output into part 1. Name the seed you use for every
sample, and how you drew the sample from it.

1. **Units, mechanical.** The script's output.
2. **What the lists cannot hold.** Pick six code files: the extension's
   `index.ts`, one file of `.openspec-kit/lib/session-handoff/`, and four
   more by your seed. Read each in full and list every guard, refusal,
   limit or state read that no `K` or `O` row carries. Pick eight steps:
   two of `change.complete`, and six more by your seed. Read each in the
   design text and list every fixed-procedure read or write that no `M`
   row carries.
3. **Rows against sources.** Take one row in ten, by your seed, from each
   of `steps.md`, `code-behaviours.md`, `code-observers.md` and
   `tests.md`, and every row of `code-parts.md`. Open the source of each
   and list every row that says something the source does not say, or
   leaves out a condition the source has.
4. **Facts.** For the eight steps of part 2 and every step of
   `change.complete`, list any fact the step relies on that
   `facts-needed.md` lacks. For one `FN` row in five, by your seed, check
   in the code that each `O` row `candidates.md` names can supply that
   fact, and list each that cannot.
5. **The replay.** Write `M/replay.md` as below, and summarize it here:
   the number of steps, how many are carried, and each `GAP`.
6. **Candidates.** Take one `single` row in ten, by your seed. For each,
   look in the design text and the code for a credible candidate that
   `candidates.md` does not list. Give the number checked, the number
   with a missed candidate, and each one. For every open row with `none
   found`, say whether the places looked in were the right ones.
7. **Held items.** For each candidate item of
   `W/drafts/mechanics.mapping.md`: does its target exist as named; is
   the text in the shape of `K/schema/action-schema.md`; does it carry
   its rows without adding meaning; and does it hold a design, planning
   or review note that is not rule text?
8. **Balance.** For each question of `M/brief.md`: does every option have
   evidence for and against, and what follows from it; is any option
   worded, ordered or weighted so that it leans; is a fact you know from
   the sources missing; does the brief, the candidates file, the helper
   list or the owner sheet hold an opinion or a preference? Write this
   part before you read `M/opinions.md`. Then read it, and add only
   whether any opinion appears outside it.
9. **The owner sheet, read alone.** Read only parts 1 to 3 of
   `M/for-owner.md`, as the owner would. For each item say whether it can
   be answered from the sheet alone, and what is missing if not. List
   every term that is not explained.
10. **List of items.** Number every item found above `A<n>`. Label each
    material or minor, and by kind (missing row, wrong row, fact,
    observer, replay gap, missed candidate, held item, balance, owner
    sheet, scope). End with the counts.

## Write `M/replay.md`

The real case is the Change Complete run of `draft-execute-workflow` on
2026-11-09.

- **Its record:** the section "Change Complete" of
  `openspec/changes/archive/2026-11-09-draft-execute-workflow/evidence.md`.
- **Its Pi session file:**
  `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-draft-execute-workflow--/2026-11-09T23-33-57-403Z_01a1c2a9-4c1a-71d0-b181-e8345624ad41.jsonl`.
  Read it with a throwaway script. Take from it only the order of the tool
  calls, the commands run, the failure codes returned as tool results, and
  counts. Copy no message text, no owner words and no file content into
  the repository. Describe each step in your own words.
- **What it is replayed against:** the drafted `change.complete` in
  `W/drafts/complete.md`, and the inventory.

Write one table, one row `RP<n>` for each step the run did, in order. The
columns: Row; What the run did; Kind (`by hand`, `helper called`, `failure
code` or `fact used`); Step of `change.complete` it belongs to, or `none`;
Rows (the `M`, `FN`, `K`, `P`, `T` or `X` rows that carry it, or `GAP`).

- Give rows to the pre-integration check on the merged tree, the
  session-file mapping for the cost record, and the link and evidence
  steps, which the roadmap item names.
- Give a row to each failure code the run hit. The roadmap names two,
  `osgk-native-bash-overlap-unsupported` and `osgk-native-timeout`. Say
  above the table how you told a code the run hit (a tool result) from a
  code that only appears in text the run read, and name any other code the
  run hit.
- Give a row to each fact the run used: what it read about the branch,
  the worktree, the change, the plan's progress, the default branch and
  the session.
- If the session file is missing or unreadable, replay from the record
  alone, say so above the table, and list it as a material item.

Re-read part 10 of `audit.md` for plain language before you finish. Add
one handoff note to `M/progress.md`: the seed, the counts of part 10, the
counts of the replay, and that you re-read part 10. Commit `S5 audit`.

## Done when

`audit.md` has its ten parts and `replay.md` its table; every item of part
10 has a locator; nothing from the session file is copied beyond commands
and failure codes; and `git diff --name-only` since you started lists only
your three files.
