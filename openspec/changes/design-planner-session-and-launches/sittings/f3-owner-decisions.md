# F3: apply the owner's answers after the audit (Claude Fable 5.2, high)

You apply the owner's two answers that came after the independent audit.
The audit's fix sitting (F2) left one material item for the owner, audit
item SA-4, and the owner's sheet held one more open question. The owner
answered both. The audit does not run again after you.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`design-planner-session-and-launches` (roadmap `action-framework-conversion`,
item A6b). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-planner-session-and-launches`, authorized entry
  `osgk-change-execute`. Provenance: on 2026-11-16 the owner approved
  this change's protected meaning and its execution
  (`C/confirmed-meaning.md`), corrected it at the early read, and after
  the audit answered questions N2 and N1 and said yes to this fifth work
  session (`C/plan-review.md`, section "Execute escalation: SA-4 not
  fixed (design D8)"). The planner wrote this task text from those
  answers, and Plan Review returned the plan, with this text, stable.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
- **Write only these files:** `W/drafts/sessions.md`,
  `W/drafts/sessions.mapping.md`, `W/STATUS.md` (the A6b section only), and
  in `W/conversion/sessions/`: `rows.md`, `mentions.md`, `drift.md`,
  `for-owner.md` and `progress.md`.
- **Do not edit** `W/conversion/sessions/audit.md`.
- **Never edit** anything under `K/`, the kit (`.openspec-kit/`,
  `.agents/`), `AGENTS.md`, the improvement packets, the roadmap files, any
  `W/conversion/*/ledger.md`, `W/conversion/drift/register.md`, any file of
  `W/conversion/routing/`, any other file of `W/drafts/`, or
  `W/conversion/sessions/README.md` and `sources.md`. A change that one
  of these needs is a held item in the mapping, with its exact text.
- **Owner decisions.** The points of design D5, "Owner's answers after
  the audit", are settled. Draft them and do not reopen them. If a point
  cannot be applied without changing one of the eight decisions, an
  outcome part, a boundary or an earlier answer of the owner, do not
  apply it: write it to `W/conversion/sessions/for-owner.md` with the
  reason and a recommendation. Do not guess, and do not ask.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read first

1. `C/confirmed-meaning.md` in full, and `C/design.md`, D5 to D8. In D5,
   "Owner corrections at the early read" and "Owner's answers after the
   audit" say how the confirmed meaning now reads.
2. `C/plan-review.md`, section "Execute escalation: SA-4 not fixed
   (design D8)" in full: the owner's messages word for word, and the
   planner's reading of the owner's condition, as revised there after
   the owner's messages on the control panel and on Paseo. That
   section changes direction more than once. The last word is "Owner's
   choice: A, with a requirement": Paseo is one adapter of the session
   interface, and each idea and each change is a workspace. The earlier
   reading "Paseo is a layer on top, and not the driver" is replaced
   and is not to be drafted. Design D5 holds the settled form.
3. `W/conversion/sessions/audit.md`, part 10, item SA-4, and the replays
   (c) and (e) of part 4 that exposed it.
4. `W/conversion/sessions/progress.md`, above all "Handoff note (F2)",
   and `W/conversion/sessions/for-owner.md`.
5. `W/drafts/sessions.md` and `W/drafts/sessions.mapping.md`: the rules
   `sessions.planner`, `sessions.planner-session`, `sessions.launches`
   and `sessions.cleanup`; the command `session` (`find`, `label` and
   `close`); both adapter tables; and held item H-S7 with the adopted
   text it replaces.
6. For the adapter lines you change: the harness's own documentation.
   For Pi, `sessions.md`, `session-format.md` and `cli.md` under
   `~/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/docs/`.
   For Claude Code, `claude --help`. For the Paseo table: what today's
   kit already runs (`.openspec-kit/lib/session-handoff/paseo.mjs` and
   `.openspec-kit/bin/paseo-workspace.mjs`); the help text of `paseo`,
   `paseo run`, `paseo import`, `paseo workspace create` and
   `paseo agent`; and "Facts checked for the requirement" in the
   section of `C/plan-review.md` named above. Run nothing against a
   session, and create no workspace. Mark each line as documented,
   proven or a gap, as the tables already do.

## Work, in one commit

1. **N2: where the planner session works** (D5, N2 items 1 to 6). Say it
   in `sessions.planner-session` › "Where planner actions run", in
   `sessions.launches` › "Where a session runs" and in
   `sessions.cleanup`, and in H-S7 if the adopted sentence needs it.
   Then search the drafts and the held text for any passage that still
   says or assumes that a planner session moves to the worktree, or that
   a planner session is replaced when execution starts, and bring it
   into line. Check replays (c) and (e) of the audit against your text:
   each planner action after the worktree exists has a place to run, and
   the last cleanup removes no worktree that a session still needs.
2. **The owner's condition** (D5, the five points). Check the three
   things point 1 names, and fix what fails. Draft point 2 in the
   completion's question on leftovers and in `sessions.cleanup`. Draft
   point 3, the overview, in the command `session` (`find` with no
   target) and in both adapter tables: say where each field of an entry
   comes from, and add no operation and no stored list. For point 4,
   judge honestly from the documentation whether each harness's own
   list meets the condition, and say on the owner's sheet what is
   missing where it does not. For point 5:
   - write the layout in `sessions.launches` › "Where a session runs",
     as a requirement on the owner's display, in words that name no
     harness;
   - say, where the adapters are introduced, that which adapter an
     installation uses is a setting, and that no adapter's titles or
     labels are ever read as the record;
   - add the table "Paseo" to the adapters section, with one line for
     each operation of the interface and each part of the layout, the
     mark for each line, the two named gaps whatever else you find, and
     the fallback for the second gap;
   - place again every row whose home is `retired`, and every clause
     you find dropped, only because Paseo was to go; leave the nine
     replaced lines of adopted text replaced;
   - write the held note for the roadmap in the mapping's "Held for
     others", with the owner's messages on the panel and on Paseo word
     for word and the three notes;
   - add the departure to the mapping's "Departures", beside the
     earlier ones;
   - build nothing, and do not design the control panel.

   Name Paseo only in the adapters section, in the held note and the
   departure, and on the owner's sheet.
3. **N1** (D5). Check that no passage says otherwise.
4. Keep the mapping, `rows.md` and `mentions.md` true after each change.
   A new held item continues the `H-S<n>` numbering.
5. **The owner's sheet, `for-owner.md`.**
   - Append to "Owner answers" each owner message recorded in the
     section of `C/plan-review.md` named above, word for word, in order,
     each with its date and the heading it comes from, in the form the
     earlier messages have. Change nothing else there.
   - Move N1 and N2 to the answered questions, each with the owner's
     answer and what was done.
   - Bring "How it works for you" and "What changed after your read"
     into line with the drafts. Add a short part for the answers after
     the audit. It says, in plain words: where the planner session
     works; how the owner sees which idea or change a session is for;
     how the main checkout's list stays short; the overview that lists
     the ideas and changes underway, with what each entry shows; and the
     difference from today's grouping of sessions under each change's
     worktree. Say plainly, in the owner's own terms: Paseo keeps
     running the sessions, so nothing the owner relies on in Paseo is
     lost; each idea and each change is one workspace, and a click
     shows its planning session and the sessions under it; what the
     design changes from today's use of Paseo; the two parts that are
     not yet proven, and what the owner sees if the second one fails;
     and that the full control panel stays with its later item. Show
     the planner's reading as a reading that the owner may change.
6. Re-read every passage you changed, in the drafts, the held text, the
   mapping's prose, the owner's sheet and the STATUS section, for leaked
   notes and for anything hard to follow. Use plain words and explain
   every code where the owner reads it. Add one row per target you
   changed to the "Rewrite coverage" table in `progress.md`, with F3 as
   the sitting.
7. Keep the A6b section of `W/STATUS.md` true.
8. Run
   `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
   and correct your files until it exits 0. End each file you change
   with exactly one newline.
9. Add a row and a handoff note to `progress.md`. For each point of D5,
   "Owner's answers after the audit" (N2 items 1 to 6, the five points
   of the condition, and N1), give one of: applied, with the place; or
   not applied, with the reason. Say plainly whether any point is not
   applied, and list any decision of yours that Change Review should
   judge.

Commit `F3 owner decisions`. If that commit already exists, you have
nothing to do.

## Done when

Every point has one of the two results in `progress.md`; the owner's
sheet has no open question that the owner has answered; the script's
`--check` exits 0; and `git diff --name-only` since you started lists
only the files you may write.
