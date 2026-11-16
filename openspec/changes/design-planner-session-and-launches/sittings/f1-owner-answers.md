# F1: apply the owner's answers (Claude Fable 5.2, high)

You apply the owner's answers from their early read of the session design.
The orchestrator launches this session only when the planner sorted at
least one answer as a text change (design D6).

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
  `W/drafts/sessions.mapping.md`, `W/STATUS.md` (the A6b section only), and
  in `W/conversion/sessions/`: `rows.md`, `mentions.md`, `drift.md`,
  `for-owner.md` and `progress.md`.
- **Never edit** anything under `K/`, the kit (`.openspec-kit/`,
  `.agents/`), `AGENTS.md`, the improvement packets, the roadmap files, any
  `W/conversion/*/ledger.md`, `W/conversion/drift/register.md`, any file of
  `W/conversion/routing/`, any other file of `W/drafts/`, or
  `W/conversion/sessions/README.md` and `sources.md`. A change that one
  of these needs is a held item in the mapping, with its exact text.
- **Owner decisions.** If an answer needs a decision the owner has not
  given, change nothing for it, say why in your handoff note, and go on.
  Do not ask.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read first

1. `C/confirmed-meaning.md` in full. It is the protected meaning.
2. `C/design.md`, D5, D6 and D8.
3. `W/conversion/sessions/progress.md` and its latest handoff note.
4. `W/conversion/sessions/for-owner.md` in full, above all **Owner
   answers**. They are the owner's words, copied word for word by the
   orchestrator. They are the only new authority this session has.
5. `C/plan-review.md`, the section "Execute escalation: owner's read
   (design D6)": the planner's sorting of each answer.
6. `W/drafts/sessions.md` and `W/drafts/sessions.mapping.md`.

## Work, in one commit

For each answer the planner sorted as a text change, in order:

1. Find every passage the answer touches in the drafts, the held text and
   the mapping, and change it to what the owner said. Where the owner gave
   wording, use it word for word.
2. If the answer conflicts with `C/confirmed-meaning.md`, or the planner
   sorted it as a meaning change, change nothing for it. Name it and the
   conflict in your handoff note.
3. Keep the mapping, `rows.md` and `mentions.md` true: a locator that
   moved is updated, and a clause table still accounts for every clause.

Then:

4. Bring `for-owner.md` up to date. Mark each answered question as
   answered, with the place where the answer is applied, and bring "How it
   works for you" and "What you no longer do by hand" into line with the
   drafts as they now stand. Leave "Owner answers" exactly as it is.
5. Re-read every passage you changed, in the drafts, the held text, the
   mapping's prose, the owner's sheet and the STATUS section, for leaked
   notes and for anything hard to follow, as S1's plain-language pass
   did. Add one row per target you changed to the "Rewrite coverage"
   table in `progress.md`, with F1 as the sitting.
6. Keep the A6b section of `W/STATUS.md` true.
7. Run
   `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
   and correct your files until it exits 0.
8. Add a row and a handoff note to `progress.md`: each answer, where it
   was applied, and any answer you did not apply, with the reason.

Commit `F1 owner answers`. If that commit already exists, you have
nothing to do.

## Done when

Every text-change answer is applied or named as not applied with its
reason; the script's `--check` exits 0; and `git diff --name-only` since
you started lists only the files you may write.
