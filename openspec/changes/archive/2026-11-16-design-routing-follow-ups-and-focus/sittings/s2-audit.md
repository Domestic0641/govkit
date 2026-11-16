# S2: independent audit (Claude Opus 5.5, high, fresh)

You audit S1's work. You have not seen S1, and **you fix nothing.**

## Your frame and limits

You are a work session inside the Execute stage of governed change
`design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`,
item A6a). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-routing-follow-ups-and-focus`, authorized entry
  `osgk-change-execute`. Provenance: the owner approved this plan and its
  execution at Plan Review (`C/plan-review.md`); that approval covers this
  task text verbatim at the reviewed commit and its model pair. A separate
  ask before each launch was waived.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start a
  server, push or publish. Never edit `K/framework.md`, the kit
  (`.openspec-kit/`, `.agents/`), the Pi extension, `AGENTS.md`, improvement
  packets, roadmap files (`roadmaps/action-framework-conversion/roadmap.md`
  and `roadmaps/action-framework-conversion/evidence/`), any
  `W/conversion/*/ledger.md`, or `W/conversion/drift/register.md`.
- **Owner decisions.** Write them to `W/conversion/routing/for-owner.md`. Do
  not ask.
- **Committing.** Commit only on `change/design-routing-follow-ups-and-focus`.
  Do not amend, rebase or reset.

## Paths

Work from the worktree root. W is `roadmaps/action-framework-conversion/workspace/`,
K is `openspec-kit2/`, C is `openspec/changes/design-routing-follow-ups-and-focus/`.
Base is `2a15af7a`.

## Read

`C/confirmed-meaning.md`, `C/proposal.md`, `C/design.md` (D3–D6); the
sources S1 read (its list in `W/conversion/routing/progress.md`); then the
work: `W/conversion/routing/*`, `W/drafts/routing.md`,
`W/drafts/routing.mapping.md`, `git diff 2a15af7a -- W/drafts/complete.md
W/conversion K/docs/roadmap-as-idea.md`. Use `W/conversion/complete/audit.md`
as a model.

## Write `W/conversion/routing/audit.md` (design D6)

1. **Coverage (all rows).** Every held, note-only and drift row has a Placement
   from the vocabulary and a locator that resolves. List any that fail.
2. **Correctness (sample).** A seeded one-in-ten sample (seed named, row ids
   listed); judge each placement against its statement and the confirmed
   meaning.
3. **Drift re-sample.** Re-check two files from `drift.md` and a seeded
   sample of unchanged cited sources. Confirm `drift.md` covers every
   source file cited in `held-rows.md` that changed between its `T=` commit
   and `2a15af7a` (mechanical: `git diff --name-only`).
4. **Paper replays**, each step citing the draft rule used:
   (a) the archived change `2026-11-10-draft-complete-workflow` (A1c)
   closes with one real item noticed in it (name it and its evidence); the
   agent raises it with "later or now?", it gets the outcome *send to its
   target*, and it is sent to an existing idea; that idea's next action
   surfaces the line with its evidence link;
   (b) a follow-up whose destination does not exist creates a new idea via
   "approve and leave for now", with the follow-up as its first open item;
   (c) two real overlapping ideas, which you name from `improvements/` or
   `roadmaps/` with the reason they overlap, merged under *primary idea
   first*, the other
   closed through the trace table, including one empty-cell case that keeps
   it open.
   Also check the closing rule: nothing archives while a follow-up lacks an
   outcome.
5. **Confirmed meaning.** Each of its seven outcome parts against the
   drafts: present, absent or departed.
6. **Scope.** `git diff --name-only 2a15af7a` against design "Effect
   envelope"; no ledger or drift-register change.
7. **Remediation list**, each item labelled material or minor, and by kind.

Add any owner questions to `for-owner.md`. Change no other file except
`W/conversion/routing/progress.md` (one handoff note). Commit
`S2 audit`.
