# R1: remediation (Claude Fable 5.2, high) — runs only if S2 lists any item or an S3 probe fails without the reminder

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

## Work

Read `W/conversion/routing/audit.md`, `C/live-check/results.md` and
`for-owner.md`. Fix every item in the audit's remediation list, material
and minor, within S1's permitted paths, or write it to `for-owner.md` with
the reason. Do not reopen placements
the audit judged correct. If a fix would depart from `C/confirmed-meaning.md`,
write it to `for-owner.md` instead. If `results.md` shows a probe that
failed without the reminder and passed with it, mark the reserve reminder
**adopted** in `W/drafts/routing.md` (design D8). Do not try to fix a probe
that failed even with the reminder; leave it in `for-owner.md`. If you
change focus-rule text other than the reminder's status, say so in your
handoff note, because the orchestrator then reruns S3. Record each item's
fix (or why not) in `W/conversion/routing/progress.md`. Commit `R1
remediation`.
