# F1: apply the owner's answers and corrections (Claude Fable 5.2, high)

You apply what the owner decided at their early read of the session
design. The owner changed the design in four places and asked for four
smaller changes. All of it is settled in the plan. You draft it, and you
reopen none of it.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`design-planner-session-and-launches` (roadmap `action-framework-conversion`,
item A6b). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-planner-session-and-launches`, authorized entry
  `osgk-change-execute`. Provenance: on 2026-11-16 the owner approved
  this change's protected meaning, which names this sitting and its model,
  and its execution (`C/confirmed-meaning.md`). On the same day the owner
  approved the correction that this task applies (`C/plan-review.md`,
  "Owner's confirmation"). The planner wrote this task text from those
  approvals, and Plan Review returned the plan, with this text, stable.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
- **Write only these files:** `W/drafts/sessions.md`,
  `W/drafts/sessions.mapping.md`, `W/STATUS.md` (the A6b section only), and
  in `W/conversion/sessions/`: `rows.md`, `mentions.md`, `drift.md`,
  `for-owner.md` and `progress.md`.
- **Never edit** anything under `K/`, the kit (`.openspec-kit/`,
  `.agents/`), `AGENTS.md`, the improvement packets, the roadmap files, any
  `W/conversion/*/ledger.md`, `W/conversion/drift/register.md`, any file of
  `W/conversion/routing/`, any other file of `W/drafts/`, or
  `W/conversion/sessions/README.md` and `sources.md`. A change that one
  of these needs is a held item in the mapping, with its exact text.
- **Owner decisions.** If a point needs a decision the owner has not
  given, draft the reading that design D5 gives, add a question to
  "Questions for the owner" in `for-owner.md` with your recommendation,
  and go on. Do not ask.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read first

1. `C/confirmed-meaning.md` in full, then `C/proposal.md`, "Correction to
   the confirmed meaning". Together they are the protected meaning.
2. `C/design.md`, D5 in full. **"Owner corrections at the early read" is
   your specification.** Then D6, D7 (so that you know what the audit
   will check) and D8.
3. `C/plan-review.md`, the section "Execute escalation: owner's read
   (design D6)": the owner's three messages, the sorting table A1 to
   A12, the two readings by the planner, and the confirmed correction.
4. `W/conversion/sessions/progress.md` and its latest handoff note.
5. `W/conversion/sessions/for-owner.md` in full. "Owner answers" holds
   the owner's three messages, copied word for word by the orchestrator.
6. `W/drafts/sessions.md` and `W/drafts/sessions.mapping.md` in full.
7. For C2: `K/schema/action-schema.md` §6a; `W/drafts/execute.md` and its
   mapping (the owner's answer Q7, on how execution chooses its
   contexts); and the route table of `W/drafts/sessions.mapping.md`.
8. For C3, in `K/framework.md`: `change.propose` step 5;
   `review.planning` step 8 `execute-now-or-hold` and its routes; the
   rule paragraph "Permission to act is not permission to continue"; and
   the sentence "One request for a spanning correction". Then
   `review.planning` as drafted in `W/drafts/review.md`. For today's
   behaviour: `.openspec-kit/standards/planning-and-exploration.md`,
   "Add requirements for protected planning meaning" (its last
   paragraph), and `.agents/skills/osgk-plan-review/SKILL.md`, "Stop and
   return".
9. For the two new interface operations: Pi's installed documentation in
   `~/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/docs/`
   (`cli.md`, "Sessions"; `sessions.md`, "Choose how to branch";
   `rpc-commands.md`), with `pi --version`; and `claude --help`.

## Work, in order, one commit per step

Keep `W/conversion/sessions/progress.md` current after every step. If
the commits of earlier steps already exist, resume at the next step.

1. **Rules and the interface.** In `W/drafts/sessions.md`:
   - **C1.** Rewrite the rule on owner questions to design D5, C1, items
     1 to 6. Keep the worker's exact question and the owner's exact
     answer in the records.
   - **C2.** Add one rule for the session context, to design D5, C2,
     items 1 to 11. Reword the second route kind (item 8). Bring every
     other rule into line with it: no rule may still say that a session
     never resumes, or that nothing is sent to a session.
   - **The interface.** Add the two operations of C2, item 10, with what
     each takes and returns. Add the check of A8 to the start operation.
     Add a row for each new operation to both adapter tables: for Pi,
     what it provides, with the file and heading in its documentation,
     marked "documented, not proven here"; for Claude Code, what that
     adapter would need, marked "not built".
   - **Q1.** Add the sentence that a profile never fixes a model to the
     launch rule.
   - **C3.** Change the launch table's row "The approved plan, or the
     execution approval" to match C3.
   - **A3, A8, A10 and A11.** Apply each as design D5 gives it. For A11,
     split the planner rule: its always-on part keeps only what applies
     outside any action, as short as you can make it, and the rest goes
     into a rule shown with the actions that need it.

   Name no harness outside the `# Harness adapters` section, the Kit
   source fields and the opening note. Check every new id against the
   ids in `K/framework.md` and the other drafts. Commit `F1 rules`.
2. **Held text and the mapping.** In `W/drafts/sessions.mapping.md`:
   - **C3.** Write a held item `H-S<n>`, with the exact text A4b adopts
     and a clause table, for each passage of design D5, C3, item 4.
     Search the adopted and drafted text for any other passage that
     depends on a separate execution approval, and list each with a held
     item or a reason (item 5). Keep every condition that is not the
     separate approval itself: the effects stay inside the approved
     envelope, "plan only" holds the plan, a meaning correction goes
     back to the owner, and the acceptance preview stays.
   - **C2.** From the route table, list every action whose incoming
     routes carry the context choice. For each, write its own short
     considerations: in the draft for a rule of this file, and as a held
     item for an adopted or already drafted action. Add a column to the
     route table, or a table beside it, that gives each such route's
     default (resume, branch or fresh) and its reason. Write the held
     item for any change that the rule needs in
     `K/schema/action-schema.md` §6a.
   - **Q1.** Add the sentence that a profile never fixes a model to the
     executor profile's held text (H-S21).
   - Bring every existing held item and clause table into line with step
     1. A held text that quotes a rule you changed is changed with it.
   - **Departures.** Add the two new ones: a branch is designed now, and
     the held text of C3 lies outside the roadmap's A6b item. Mark Q1
     and Q2 (D1 and D2) as answered by the owner.
   - **Held for others.** Add the owner's future idea (A4), in the
     owner's words, with "not designed here".
   - Add each drafted item of step 1 to "Draft items" and "Rows by draft
     item", with the owner's point it carries (A1 to A12).

   Keep `rows.md` and `mentions.md` true: update a locator that moved,
   and change no other cell. Commit `F1 held text`.
3. **The owner's sheet, the pass and the check.**
   - Bring `for-owner.md` up to date. Rewrite the scenarios that changed,
     so that no position from before the answers remains as current. Add
     a short part "What changed after your read", in plain language,
     that names each of the owner's points and what was done. In it, set
     out the two readings by the planner (when the planner may answer
     itself, and what counts as a technical constraint or an issue) and
     say that they are readings. Mark Q1 to Q6 as answered. Leave "Owner
     answers" exactly as it is.
   - Keep the A6b section of `W/STATUS.md` true.
   - Re-read every passage you changed, in the drafts, the held text,
     the mapping's prose, the owner's sheet and the STATUS section, for
     leaked notes and for anything hard to follow, as S1's
     plain-language pass did. Add one row per target you changed to the
     "Rewrite coverage" table in `progress.md`, with F1 as the sitting.
   - Run
     `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
     and correct your files until it exits 0.
   - Add a row and a handoff note to `progress.md`: each of the owner's
     points A1 to A12, where it was applied, and any point you did not
     apply, with the reason. Name any conflict you found with the
     confirmed meaning as corrected.

   Commit `F1 owner answers`.

## Done when

Every item of design D5, "Owner corrections at the early read", is
drafted or named as not applied with its reason; every passage of C3 has
a held item with a clause table; every action that faces the context
choice has its considerations; the script's `--check` exits 0; and
`git diff --name-only` since you started lists only the files you may
write.
