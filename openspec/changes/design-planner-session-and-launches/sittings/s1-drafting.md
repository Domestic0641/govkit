# S1: session design drafting (Claude Fable 5.2, high)

You draft the session design of roadmap item A6b: the planner session,
launches, the harness-neutral session interface, flexible orchestration and
cleanup. You write design text only. Nothing is built or run live.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`design-planner-session-and-launches` (roadmap `action-framework-conversion`,
item A6b). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-planner-session-and-launches`, authorized entry
  `osgk-change-execute`. Provenance: on 2026-11-16 the owner approved
  this change's protected meaning, which names this sitting and its model,
  and its execution (`C/confirmed-meaning.md`). The planner wrote this
  task text from that approval, and Plan Review returned the plan, with
  this text, stable (`C/plan-review.md`).
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
- **Write only these files:** `W/drafts/sessions.md`,
  `W/drafts/sessions.mapping.md`, `W/STATUS.md` (one new section), and in
  `W/conversion/sessions/`: `rows.md`, `mentions.md`, `drift.md`,
  `for-owner.md` and `progress.md`.
- **Never edit** anything under `K/`, the kit (`.openspec-kit/`,
  `.agents/`), `AGENTS.md`, the improvement packets, the roadmap files, any
  `W/conversion/*/ledger.md`, `W/conversion/drift/register.md`, any file of
  `W/conversion/routing/`, any other file of `W/drafts/`, or
  `W/conversion/sessions/README.md` and `sources.md`. A change that one of
  these needs is a held item in the mapping, with its exact text.
- **Owner decisions.** Do not ask. Write each one to
  `W/conversion/sessions/for-owner.md` with a recommendation, draft the
  recommendation, and say that you did.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read first

1. `C/confirmed-meaning.md` in full. It is the protected meaning. Do not
   depart from it. Record any conflict in `for-owner.md`.
2. `C/proposal.md` and `C/design.md`, above all D3 to D6. D5's "settled
   design" is settled: draft it, do not reopen it.
3. `roadmaps/action-framework-conversion/roadmap.md`: Source direction
   (the entries of 2026-11-15 and 2026-11-16), "The cutover line",
   Principles, and item A6b. Then the two entries dated 2026-11-16 in
   `roadmaps/action-framework-conversion/review.md`.
4. `K/schema/action-schema.md`, `K/docs/principles.md`,
   `W/docs/mapping-brief.md` (§7 and §13), and the A6a section of
   `W/STATUS.md`.
5. A6a's design, in full: `W/drafts/routing.md`,
   `W/drafts/routing.mapping.md` (above all "Held items for A6b and A4b"
   and H-L1), and `W/conversion/routing/drift.md`.
6. `W/drafts/review.md`, `W/drafts/execute.md` and `W/drafts/complete.md`
   with their mappings, for their routes and their Context and Profile
   fields.
7. In `K/framework.md`: every action's Context, Profile and routes; the
   commands `session-launch`, `worktree`, `branch-cleanup`, `model-roles`,
   `reviewer-dispatch` and `integrate`; and the profiles.
8. `roadmaps/action-framework-conversion/evidence/2026-11-15-simplest-design-review.md`:
   Q4, and section 3 items 2, 7 and 8. `K/docs/infrastructure-requirements.md`
   sections 1, 2 and 4.
9. `W/conversion/sessions/README.md`, `rows.md`, `mentions.md` and
   `sources.md`, which the script collected. Then today's baseline, at the
   base: every file listed in `sources.md`. Read the code files for what
   they do when a session starts, waits, returns, is found or is closed,
   and at cleanup.
10. The three improvement packets the roadmap names, read-only:
    `improvements/features/title-close-and-resume-job-workers/`,
    `improvements/bugs/kit-work-return-across-worktrees/` and
    `improvements/features/optimize-harness-context-compaction/`.
11. `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
    (its escalation rules, and items 5 to 7).
12. The runtime's B3 spike:
    `openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`
    and `evidence.md`.
13. For the adapter table: Pi's installed documentation in
    `~/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/docs/`
    (`sessions.md`, `session-format.md`, `cli.md`, `json.md`, `rpc.md`,
    `sdk.md`, `extensions.md`), with `pi --version`; and for Claude Code,
    `claude --help` with `claude --version`.

## Work, in order, one commit per step

Keep `W/conversion/sessions/progress.md` current after every step: the
step's state, the sources read, and what the next step needs. If the
commits of earlier steps already exist, resume at the next step.

1. **Drift (design D4).** For each file that `sources.md` shows as
   changed, read `git diff 64424a6f 137ebaa3 -- <file>`. Write
   `W/conversion/sessions/drift.md`:
   - for each changed file, named by its full path, each change that adds,
     changes or removes a launch, session or cleanup statement, and its
     effect on any of the 34 rows. Mark a row whose cited text changed as
     stale, and give the current text;
   - for each changed file with no such change, one line saying so.

   Use `W/conversion/routing/drift.md` as an index. You may cite one of
   its entries in place of restating a change, but read each diff
   yourself. Add each new statement that no existing row carries to the
   Drift table of `rows.md` as `SD1`, `SD2` and so on (Kind `drift`, with
   Source and Statement). Commit `S1 drift`.
2. **Drafts (design D5).** Write `W/drafts/sessions.md` in the schema's
   shape and the style of the existing drafts, with the items and the
   order that D5 "The files" item 1 gives. Draft every point of D5's
   settled design. The one new command is the session interface. Do not
   redraft a command that `K/framework.md` already has: its replacement
   text is a held item (step 3). Put every rule and command under a `# `
   section heading (`# Rules`, `# Commands`), as the other drafts do, and
   nothing but the origin note between the title and the first section
   heading. The section `# Harness adapters` holds the Pi table and the
   Claude Code table. Name no harness anywhere else, except in Kit
   source fields and the opening paragraph. Draft no action card in full.
   Check every new id against the ids in `K/framework.md` and the other
   drafts. Commit `S1 drafts`.
3. **Mapping and held text (design D5).** Write
   `W/drafts/sessions.mapping.md` with everything D5 "The files" item 2
   lists:
   - each drafted item with what it carries;
   - the held items `H-S<n>`, each with its exact target locator and the
     text A4b adopts. Every line of the "Adopted and drafted text" table
     of `mentions.md` that names Paseo or `session-launch` must be
     covered by one. When a passage stays correct word for word, because
     the name it uses survives, give the passage as it stands after
     adoption and say what the name now refers to;
   - a clause table for each replaced Definition or Effects. List every
     clause as it stands, and mark it kept, reworded, moved or retired,
     with its place in the replacement or the reason. Retire only what
     exists because of Paseo. Keep every other condition. No replacement
     text names Paseo or another harness;
   - the route table: every route of the adopted actions in
     `K/framework.md` and of the drafted actions in `W/drafts/`, with its
     kind;
   - the settlement of H-A6b-1 to H-A6b-8, H-L1 and design-review items
     2, 7 and 8, each with a locator;
   - any departure from the roadmap text or the confirmed meaning;
   - items held for A1d, A4b or the runtime, each with its owner and
     reason.

   Commit `S1 mapping`.
4. **Rows and mentions (design D5).** Fill **Home** and **Locator** for
   every row of `rows.md`, the drift rows included, and **Disposition**
   and **Locator or reason** for every row of `mentions.md`. Use only the
   two vocabularies in `README.md`. Write `\|` for a pipe inside a cell.
   Change no other cell. A line that names Paseo or `session-launch` in
   adopted or drafted text is always `replaced`, with its `H-S<n>` item
   as the locator. Commit `S1 rows`.
5. **Owner sheet and status (design D6).** Write
   `W/conversion/sessions/for-owner.md` with its four parts: "How it
   works for you" (at most eight short scenarios, each starting where the
   owner starts); "What you no longer do by hand"; "Questions for the
   owner", each with a recommendation, and any conflict with the confirmed
   meaning; and an empty "Owner answers". Write it for the owner, in plain
   language, with no rule ids in the scenarios. Add one section for A6b to
   `W/STATUS.md`, with a sitting table and the state after S1. Commit
   `S1 owner sheet`.
6. **Plain-language pass (design D5).** Re-read, in this order:
   - every rule and command text of `sessions.md`;
   - every held replacement text;
   - the prose of `sessions.mapping.md` (not its tables of ids and
     locators);
   - `for-owner.md`;
   - the A6b section of `W/STATUS.md`.

   Remove design, planning and review notes that leaked into rule,
   command or held text, and move them to the mapping. Rewrite what is
   hard to follow, without changing meaning. If a rewrite would change
   meaning, leave the passage and add a question to `for-owner.md`. Add a
   table "Rewrite coverage" to `progress.md`, with one row per target:
   the target, the sitting (S1), whether you simplified it or kept it as
   written, the number of passages changed, and the reason when you kept
   it. Commit `S1 plain language`.
7. **Check and hand off.** Run
   `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
   and correct your files until it exits 0. Record its output and a
   handoff note in `progress.md`. Commit `S1 done`.

## Done when

The script's `--check` exits 0; no Home, Locator, Disposition or reason is
empty; every locator resolves to an item of the drafts, an `H-S<n>` item,
a named adopted or drafted passage, or a named later owner; every point of
D5's settled design is drafted; the "Rewrite coverage" table in
`progress.md` has a row for each of the five targets of step 6; and
`git diff --name-only` since you started lists only the files you may
write.
