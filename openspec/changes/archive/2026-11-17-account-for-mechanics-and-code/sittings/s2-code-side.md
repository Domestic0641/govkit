# S2: the code side (Claude Opus 5.5, high)

You catalogue what today's kit code does: every guard, hook, failure code
and rule it holds, everything it reads about the project and the session,
the parts of the Pi extension, and the parts that depend on Paseo. You
write four tables of facts. You do not say where anything should go.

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
- **Write only these files:** in M: `code-behaviours.md`,
  `code-exports.md`, `code-observers.md`, `code-parts.md` and `progress.md`
  (append your note).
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
2. Item A1d in `roadmaps/action-framework-conversion/roadmap.md`, for the
   examples it names: the governance reminder on each owner message, the
   recovery classes, the refusal of overlapping Bash calls and the "do not
   rerun" rule after a timeout.
3. `M/README.md` and `M/units.md`: the code files, exports, hooks,
   registrations, failure-code strings, subcommands and catalogued facts
   you must account for. They are a floor: the script cannot see a guard
   inside a function.

Do not read the v2 design text or the drafts. Whether the design carries a
behaviour is a later sitting's question.

## Do

Read every one of the 62 code files in full, in three passes, and write as
you go. Read as inputs, without rows of their own:
`.openspec-kit/config/agent-actions/` (`facts.yaml`, `effects.yaml`, the
four procedure texts and the schemas), `.openspec-kit/config/session-admission.yaml`,
`.openspec-kit/config/model-roles.yaml` and
`.openspec-kit/pi/package/README.md`.

The four tables:

- **`M/code-behaviours.md`,** one row `K<n>` for each guard (a refusal, a
  stop, a limit or a required order), each hook, each registration, each
  failure code with its cause, each command `osgk` dispatches (the ten
  `subcommand:` units, and any other you find), and each rule the code
  enforces. The columns: Row; Units (the `hook:`, `register:`, `code:` or `subcommand:`
  ids it covers, in backticks, and the `export:` id of the function it
  lives in); Code (`path:line`); Trigger (what sets it off); Effect (what
  the code does); Shown (the text or result the agent or the owner gets,
  shortened, and for a failure code its recovery class); Tests (test files
  that name it, by `grep`; `none found` otherwise); Stated in the kit's
  text (the locator in `.openspec-kit/standards/`, `.agents/skills/osgk-*/`
  or `openspec/specs/` where the same rule is written, or `not found`, with
  where you looked); Notes. Say in Notes, as a fact from the code, when a
  failure code belongs to the context binding.
- **`M/code-exports.md`,** one row `X<n>` for each `file:` unit and each
  `export:` unit: Row; Unit; Does (one line); Rows (the `K` and `O` rows
  that carry its behaviour, by id, or `none` with the reason, for example
  "a path constant"). An export that tests exercise and that holds a rule
  or a guard always has a `K` row.
- **`M/code-observers.md`,** one row `O<n>` for each function or command
  that reads project, Git, OpenSpec or session state: Row; Units (the
  `export:` id, and the `fact-today:` id when `facts.yaml` lists it);
  Reads (what); How (the Git or OpenSpec command, the file, the
  environment variable); Freshness (read at each call, cached, bound once
  per session); Reached by (how an agent gets it today: a command, a fact
  of `./osgk actions facts`, or not at all). Every one of the 16 catalogued
  facts is a row.
- **`M/code-parts.md`,** two tables.
  - *Extension parts.* One row `P<n>` for each part of
    `.openspec-kit/pi/package/extensions/index.ts`, where a part is a group
    of code that does one job. The columns: Row; Kind, which is
    `extension`; Part (a plain name); Code (the line ranges); Pi
    interfaces used (events, tools, session entries, settings); Depends on
    it (what else in the kit, the skills or the standards relies on it,
    with locators); `K` rows inside it.
  - *Paseo parts.* One row `P<n>` for each part of today's kit that
    depends on Paseo. Start from the 17 files that name it. The columns:
    Row; Kind, which is `paseo`; Part; Code; Paseo command, variable or
    file used; What it is for; `K` rows inside it.

  Every line of `index.ts` belongs to one extension part, and every
  mention of Paseo in the code to one Paseo part, or the Notes say why
  not.

The passes and their commits:

1. **The extension:** `index.ts`, the shim `.pi/extensions/osgk.ts`, and
   `.openspec-kit/config/agent-actions/governance/command.mjs`. Commit
   `S2 extension`.
2. **`.openspec-kit/lib/`,** folder by folder. Commit `S2 lib`.
3. **`.openspec-kit/bin/`,** `osgk` and `osgk.cmd`. Commit `S2 bin`.
4. **The parts.** Write `code-parts.md` once the three passes are done,
   and go back over `code-exports.md` so that every export names its rows.
   Commit `S2 parts`.
5. **Check and hand off.** Run
   `node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check facts`
   and correct your files until its `code` section reports no failure.
   Append your handoff note to `M/progress.md`: the files read in full, any
   read in part with the reason, the number of rows of each kind, and a
   list "Not established". Commit `S2 done`.

## Done when

The `code` section reports no failure; every `K`, `O` and `P` row has a
code locator; no row names a home, a class or a preference; and
`git diff --name-only` since you started lists only your five files.
