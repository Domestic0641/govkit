# S1: routing, follow-ups and focus drafting (Claude Fable 5.2, high)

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

## Read first

1. `C/confirmed-meaning.md` in full: it is the protected meaning. Do not
   depart from it; record any conflict in `for-owner.md`.
2. `C/proposal.md`, `C/design.md` (above all D3–D5).
3. `W/docs/mapping-brief.md` (destination vocabulary, errata last),
   `W/STATUS.md`, `K/schema/action-schema.md`, `K/docs/principles.md`.
4. `roadmaps/action-framework-conversion/roadmap.md` item A6a and
   `roadmaps/action-framework-conversion/evidence/2026-11-15-simplest-design-review.md`
   (Q1–Q5 and §3).
5. `K/docs/roadmap-as-idea.md`, `K/docs/infrastructure-requirements.md`
   §1, §2, §4; `W/docs/planning-lead.md` for reasoning only (superseded).
6. `K/framework.md` cards for `idea.intent`, `change.complete`,
   `review.dispose` and the `open-items` fact; `W/drafts/complete.md`,
   `W/drafts/review.md`, `W/drafts/execute.md` and their mappings.
7. Baseline for focus: the managed block in `AGENTS.md` and
   `.openspec-kit/pi/package/extensions/index.ts` with its README.

## Work, in order, one commit per step

Keep `W/conversion/routing/progress.md` current after every step (state,
sources read). If earlier steps' commits already exist (an owner-approved
relaunch), resume at the next step.

1. **Drift (D4).** List every distinct source file cited by a row in
   `held-rows.md`. For each, `git diff <the row's T= commit, default
   64424a6f> 2a15af7a -- <file>`; also diff
   `.openspec-kit/pi/package/extensions/index.ts` and its README (the focus
   baseline). Expect about 19 changed files, not 3. Write
   `W/conversion/routing/drift.md`: each change and its effect on held rows
   or the focus baseline, and a seeded one-in-five sample of unchanged
   cited sources (seed named). Add each new routing statement you find as
   a row in a **Drift** section of `held-rows.md` (Kind `drift`, Source,
   Statement). Commit `S1 drift`.
2. **Placement (D5.1).** Fill Placement and Draft locator for every row in
   `W/conversion/routing/held-rows.md`, ledger by ledger, committing after
   each ledger (`S1 place <ledger>`). For `note-only` rows confirm they are
   not held, or place them. Place the `routing-layer` mentions in
   `W/conversion/drift/register.md` in a section of `held-rows.md`, and the
   Drift section's rows. Do not edit any ledger or the register:
   placements live only in `held-rows.md` and the mapping. Rows whose design
   belongs to A6b (session launch, planner session and new sessions) are
   placed `governance-today`, with the v1 locator plus "design: A6b"
   (design D5.1).
3. **Drafts (D5.2–D5.5).** Write `W/drafts/routing.md` and
   `W/drafts/routing.mapping.md`; make the D5.5 edit to `W/drafts/complete.md`
   and nothing else there: it changes the existing `record-completion`
   step's text and the closing message only, and adds no step, route or
   record. Do not edit `K/framework.md`, `W/drafts/execute.md` or
   `W/drafts/review.md`: record each needed change there as a held
   amendment item `H-R<n>` in the mapping, with its exact target locator
   and text (design D5.3). Use the schema's shape and the existing drafts'
   style. Commit `S1 drafts`.
4. **Gaps and path fix (D5.4, D5.6).** Record the gap settlements in the
   mapping; fix the single cite in `K/docs/roadmap-as-idea.md` (lines 4–5
   and 126 cite `docs/planning-lead.md`; point them to
   `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md`).
   No other K edit. Commit `S1 gaps`.
5. **Owner sheet and status (D5.7).** Write
   `W/conversion/routing/for-owner.md` (Questions for the owner; empty Owner
   answers); add A6a's state to `W/STATUS.md`. Run from W
   `node bin/check-mapping.mjs` on each ledger you touched and record the
   output in `W/conversion/routing/progress.md` with a handoff note. Commit
   `S1 done`.

## Done when

No empty Placement cell; every locator resolves to a heading or item in a
draft or a named v1 / post-cutover owner; `git diff --name-only 2a15af7a`
lies inside design "Effect envelope".
