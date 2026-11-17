# S1: the design side (Claude Opus 5.5, high)

You catalogue what the v2 design text reads and writes by fixed procedure,
and every fact its steps need. You write two tables of facts. You do not
say where anything should go.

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
- **Write only these files:** in M: `steps.md`, `facts-needed.md` and
  `progress.md`.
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

## You report facts, and choose nothing

The owner directed, on 2026-11-17, that the sittings on Opus "really just
feed a very comprehensive, complete, and clear set of facts and
information" to the planner on Fable, "honest about" gaps, so that Fable is
"not biased" and makes the judgments (`C/proposal.md`, "Origin and roadmap
trace").

- Write what the source says, with its locator (`path:line`). Use the
  source's own words where you can.
- Do not say where anything should go in v2. Do not write a home, a class,
  a recommendation or a preference, and do not mark anything as dropped,
  retired, covered or a gap. A later sitting names candidates, and the
  planner decides.
- Say what you could not establish, in the row and in your handoff note.
  "Not found", with where you looked, is a good answer. A guess is not.
- Be complete before you are short. A row left out is worse than a row
  too many.

## Read first

1. `C/confirmed-meaning.md`, `C/proposal.md` and `C/design.md`: the
   Context, D3 and D4. D3's "Forms the script reads" binds your tables.
2. Item A1d in `roadmaps/action-framework-conversion/roadmap.md`.
3. `M/README.md` and `M/units.md`: the steps, draft items, facts and
   commands you must account for.
4. `K/schema/action-schema.md`, and in `K/framework.md` the preamble
   (above all "How to read a step"), the thirteen actions, and the Facts
   and Commands catalogues.
5. `K/docs/rule-mechanics.md`, for what "a read or write by fixed
   procedure" has meant in this conversion: files, records, labels, Git
   state and commands. Comparing, weighing and deciding are judgment and
   are left out.
6. The five drafts in full: `W/drafts/review.md`, `execute.md`,
   `complete.md`, `routing.md` and `sessions.md`. Read their mapping files
   for held items that change a step, a fact or a command, above all
   H-A1d-1 in `routing.mapping.md` and the rows "held for A1d" in
   `sessions.mapping.md`.

Do not read the kit's code. S2 does that.

## Do

1. **`M/steps.md`.** One table. For every `step:` unit and every `item:`
   unit of `units.md`, write one row `M<n>` for each fixed-procedure read
   or write the text holds. The columns:
   - Row;
   - Unit, in backticks, exactly as `units.md` gives it;
   - Source: `path:line` of the sentence. For a step whose text is in a
     draft, read the draft's text, and note in the last column any
     difference from the card in `K/framework.md`;
   - Reads or writes: `reads` or `writes`, and what (a record entry, a
     file, Git state, OpenSpec state, session state, a label, a
     configuration value);
   - Text: the sentence, shortened in its own words;
   - Named in the text: the helpers and facts of the step's `Ref`, and any
     command, fact or H item the sentence itself names. `none` when it
     names none;
   - Spelled out in prose: `yes` when the text describes how to do the
     read or write step by step where it could name a helper, with the
     words that do so; otherwise `no`;
   - Notes: anything you could not establish.

   A step with several mechanical reads or writes gets several rows. A
   unit with none gets one row that says `none` under "Reads or writes",
   with the reason under Notes. The held items you read in step 6 above
   are part of the text: where one changes a step's mechanics, give it a
   row and name the held item.

   Commit `S1 steps`.
2. **`M/facts-needed.md`.** One table, one row `FN<n>` for each fact a
   step needs. A fact is something true about the project, the Git state,
   the OpenSpec state, the session or the configuration that a step must
   know and does not itself decide. The columns:
   - Row;
   - Fact: the unit id in backticks (`fact:<id>`) when the design defines
     it; otherwise a short name of your own, and the word `undefined`;
   - What it is;
   - Where it comes from;
   - Read by: the steps that need it, as unit ids, and when;
   - Observed by, as written: the text of the fact's "Observed by" field,
     or `none`;
   - Named in `Ref`: which of those steps name it in `Ref`, and which rely
     on it without naming it;
   - Remembered or reconstructed: `yes` when, as the text stands, the
     agent would have to remember the fact or work it out from records or
     commands, with the words that show it; otherwise `no`;
   - `M` rows: the rows of `steps.md` that are this reading.

   The nine defined facts are rows. So is every fact that a step's `Ref`
   names. Go through every step again for facts it relies on and nobody
   defined: a branch name, a commit, whether the worktree is clean, which
   session is the planner's, whether a review entry exists, a policy
   setting. Each is a row.

   Commit `S1 facts`.
3. **Check and hand off.** Run
   `node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check facts`
   and correct your two files until its `steps` and `facts` sections
   report no failure. The `code` and `tests` sections fail until S2 and S3
   have run: leave them. Write your handoff note in `M/progress.md`
   (create the file, with the title `# Progress`): what you read in full
   and in part, the number of rows of each kind, and a list "Not
   established". Commit `S1 done`.

## Done when

The `steps` and `facts` sections report no failure; every row has a source
locator; no row names a home or a preference; and `git diff --name-only`
since you started lists only your three files.
