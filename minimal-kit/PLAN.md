# Plan: build the minimal kit

Goal: a working minimal kit that follows `constitution.md`, reusing as much
of the old kit's commands (`legacy/bin/`, about 26,700 lines) as fits.

## Status

| # | Step | Who | Status |
|---|---|---|---|
| 1 | Set up this repository | planner | done |
| 2 | Finish the framework draft | planner (Fable) | drafted; owner to read and approve |
| 3 | Inventory the machinery | cheap workers | not started |
| 4 | Inventory the old framework's content | cheap workers | not started |
| 5 | Review the inventories and recommend | planner (Fable) | not started |
| 6 | Owner decides the gaps and notable drops | owner | not started |
| 7 | Build one thin path end to end | planner and workers | not started |
| 8 | Trial on a real small change | planner | not started |
| 9 | Decide the cutover and migration | owner | not started |

Steps 3 and 4 can run while step 2 is being finished.

## Steps

### 2. Finish the framework draft

Done so far: the constitution (draft 9, not yet approved as final), the six
cards, the three record templates and the findings rule.

Also drafted, not yet approved: the always-on rules (`rules/always.md`),
the follow-up rule and its record (`rules/follow-ups.md`,
`records/follow-ups.md`) and `needs.md`.

Still to do:

- the owner reads the cards in full, starting with `cards/planning.md` and
  `records/plan.md`;
- the owner settles the four points in `needs.md`, "Asked for, but not yet
  possible".

### 3. Inventory the machinery

One row per command, library module, template, config file and test under
`legacy/` and `tests/`: what it does; what it reads and writes; what it is
tied to (an old action, the ideas branch, OpenSpec, the session adapter);
its size; whether tests cover it. Facts only, no recommendations. Output:
`minimal-kit/audit/machinery.md`.

### 4. Inventory the old framework's content

One row per section of `legacy/framework.md` (about 190 sections): the
guarantee it gives, in one line, and the command that enforces it, if any.
Facts only. Output: `minimal-kit/audit/framework.md`.

### 5. Review the inventories and recommend

Match `needs.md` against both inventories:

- each need: reuse as is, adapt, or write new, naming the legacy file;
- each old guarantee: covered by a clause or card, a proven gap, or parked;
- "possibly needed" goes on the parked list below and is not built.

Output: `minimal-kit/audit/recommendations.md`.

### 6. Owner decides

The owner sees only the proven gaps and the notable drops, in one request.

### 7. Build one thin path end to end

Purpose through Completion on a toy change, in this order: session label,
record commit and worktree; the action command (prints inputs, card and
template); the record-completeness check; reviewer dispatch; integration.

### 8. Trial

Run one real small change through the kit. Re-add only what the trial
proves is missing.

### 9. Cutover and migration

Decide how the old repository and the hosted projects move to the minimal
kit, and what happens to their OpenSpec records.

## Decisions made

- No OpenSpec formats: the kit uses its own record templates.
- Two records: the capability record (Purpose, Delivered, Planned) with its
  approvals log, and the plan (one per change).
- No "sequence" and no "intent" as terms: a capability has planned items.
- Disposition is a rule (`rules/findings.md`), not an action.
- Planned items are committed to the default branch when approved. A change
  gets its branch when the meaning of its plan is approved.

- The Purpose is committed to the default branch, as planned items are.
- Direct work: the owner's words go in the commit message; no other record.
- Clauses 19 and 14 ("more than half") get no command check.
- Cards do not cite clauses; the trace from clause to card lives elsewhere.
- A card's judgments live in its record template, not on the card.
- There is no supplied "surface list": the relevant surfaces are a product
  of research, written up as a report, and the plan review checks them.

## Owner feedback awaiting a proposal (second read of step 2)

Follow-up context and evidence; dependencies between planned items instead
of a fixed order; a research record and a rule for research scope; one
simple set of rigor categories for model choice and review isolation; where
records live (default branch assumed, feasibility to check); "change" versus
"plan" wording; fewest items possible; meaning records versus an append-only
ledger; delegating the executor; before-and-after text for the Delivered
part, applied by Completion.

## Open questions

- How deeply `legacy/bin/` depends on OpenSpec, the ideas branch and the old
  action names (step 3 answers this).
- The repository surface list that proves a scan does not exist yet.
- Whether to keep the word "idea" anywhere, and the kit's name without
  OpenSpec.
- What to do with the carried-over `docs/`, `tests/`, `scripts/`,
  `.agents/skills/` and `.github/`.

## Parked (not built until proven needed)

- Nothing yet.
