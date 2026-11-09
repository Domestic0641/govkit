# For the owner: review

Pass 5b, written by the converter (Claude Opus 5.5, high, fresh) on 2026-11-09 in S3 of change `draft-review-workflow`. It builds on two sources:
- the distiller's sheet from passes 2b–4b (Claude Fable 5.1 high, S2);
- the audit, `audit.md`, with findings AF-1 to AF-7.

Read it with:
- `drafts/review.md`: the four review actions, the two ledger items and `execution-stop`;
- `drafts/review.mapping.md`;
- the drafted templates under `drafts/templates/`.

Decide from this sheet; the ledger is evidence. Each question below has a recommendation, and the drafts already follow it, so a yes changes nothing.

The questions below are kept as you saw them. Your answers, under Owner answers at the end, take precedence; in particular, question 1 was not drafted as (a).

**Remediation needed first: done.** R1 (Claude Fable 5.1 high, 2026-11-09, commits `636936e7` to `b280c126`) fixed AF-1, AF-2 and the four minor findings; R2 (Claude Fable 5.1 high, 2026-11-09, `af27343f`) fixed AF-3 with your answer to question 2; `audit.md`'s remediation list records each. Of the three material findings:
- **AF-1 and AF-2:** two kit conditions were recorded as "already stated" in `framework.md` but are not there. Fixed as held items H-K4 and H-K5 for A4b; neither needed you.
- **AF-3:** fixed in R2 by your answer to question 2, option (a).

## Conflicts

The distiller raised none. Two apparent conflicts were already decided by you and are classified:
- **Owner-requested isolation** (R238, R358, R239, R359, R301b). The kit spec tells you to open a fresh session, and only automatic entry may isolate; the skills say the opposite. You decided frame C1 on 2026-10-25: one isolated review, dispatched from the planning session, unless you ask for it in context. The spec rows are `superseded:M3`.
- **The round count** (R53a, R65c, R289, R390, R770–R772c). The kit counts Execute escalations per blocker, apart from review rounds. You decided one count per change, with two unattended rounds (decision B, 2026-10-27). The audit found what that leaves open: see question 2.

R717's "pending owner decision" disposition is replaced, not lost. The owner need is routed to the earliest action whose stop can ask it (HANDOFF §c item 43 a).

## Material drops and rows you might want back

- **AF-1. The practice archive's full-tree whitespace check on every round** (R52a, R283a, R283c).
  - **What G66 claimed:** that `openspec-archive-rehearsal` already states the check.
  - **What the item says:** it runs only the bounded policy, and only at completion.
  - **Consequence:** replayed on the archived change `adopt-planning-frame-change-drafts`, its CR4 (trailing whitespace in captured evidence) would surface only after your acceptance, not at the plan review that caught it.
  - **Fix:** done in R1, held item H-K4 (`drafts/review.mapping.md`).
- **AF-2. OpenSpec store handling** (R94b, R347, R348).
  - **What G65 claimed:** that `openspec-apply-instructions` states it.
  - **What `framework.md` says:** nothing; "store" appears nowhere in it.
  - **What is lost:** a review can silently read the nearest local root.
  - **Fix:** done in R1, held item H-K5. R1 judged stores inside the design: the frame left the OpenSpec skills' store *selection* to the CLI, but these rows are the kit's guard around it, and no decision removes stores.
- **Superseded rows you might want back.** There are 180 superseded rows. Almost all are structural:

  | Decision | Rows | What it removed |
  |---|---|---|
  | M7 | 66 | dropped workflows |
  | M4 | 44 | records |
  | M14 | 32 | later workflows |
  | M2 | 11 | one planning workflow for every kind of work |
  | M3 | 8 | Context and Profile as the action's own settings |
  | M6 | 7 | separate roles |
  | M12 | 7 | OpenSpec's workflow skills |
  | M10 | 3 | isolation only where work can collide |
  | M1 | 2 | meaning made in conversation, then written |

  Two are real choices:
  - **R75b and R222b.** "The owner's confirmation of the correction also confirms execution unless the owner withholds it." Under the design, your meaning approval does not carry execution by default; an explicit direction does (`framework.md:66`). **Recommendation: leave them superseded.**
  - **R519 and R520.** A reviewer model pair chosen by the plan, overriding the role default. M3 removed plan-held reviewer choices. **Recommendation: leave them superseded.**

## Departures

Each departure is recorded with the schema rule it touches in `drafts/review.mapping.md`.
- **D1.** `review.delivery` reviews in three steps (`review-delivery`, `documents-match-plan`, `outcome-evidenced`), not one.
- **D2.** The kit's Preflight owner stop becomes a Blocked if on `read-plan` and `read-delivery`.
- **D3.** The acceptance preview is shown at `execute-now-or-hold`.
- **D4.** `review.dispose` has a `resume` route and a `none` reach, for a run whose lines are all rejected or overtaken.
- **D5.** The archived-correction review (KM-11) is a scope condition, pending A1c.
- **D6.** `review.dispose` proposes "effectively new"; the proposing action's stop asks it (question 4).
- **D7.** `review.dispose` writes its own `review disposition` entry; the line it disposes is never edited (item 11).
- **D8.** The worker's packet check is text (tooling T4).
- **D9.** An explicit `blocked` route on `review.planning` and `review.delivery`, dropped at adoption (H-C1).
- **D10.** No correction inside a review round: the kit could correct one newly exposed defect inside the same plan review round (archived R2-1); under the drafts a review step only records, so the defect goes through `review.dispose` and costs a round. Added by R1 (AF-4); its knock-on on the round count is question 2.

## Assumptions

- **A1.** A line raised against the idea is disposed in the idea ledger, and one raised against the change in the change ledger.
- **A2.** The blocker entry the blocked route writes is declared by neither ledger; declaring it is A4b's (H-K3).
- **A3.** The archived own-branch correction review (R96–R104, R396, R774) waits for A1c.

## Questions for the owner

1. **Item 29: who checks `change.write`'s own choices.**
   - **The choices:** task decomposition, order and proof. No owner approves them.
   - **The weak point:** `plan-faithful` judges them "against the design and the tasks entry's rules". That catches a task that contradicts the design, but not a task that settles something the design leaves open. That case rests on you reading the task shape in the acceptance preview at `execute-now-or-hold`.
   - **Options:**
     - (a) keep that sentence and the existing judgments;
     - (b) add a named `review.planning` judgment (for example `tasks-well-chosen`);
     - (c) fix the choices in the design at `change.propose`.
   - **Recommendation: (a).** Your execution yes, after independent review and with the preview, is the approval of the task choices. Option (b) repeats `plan-faithful` and `done-items-reached`. Option (c) puts execution detail into the meaning.
   - Drafted as (a), marked pending.
2. **One round count across plan and delivery reviews (AF-3).**
   - **The rule:** H-R1 runs one count across every review entry of the change, and only your direction resets it.
   - **The problem:** your execution approval is often given in advance, and then no stop asks. In that case the planning rounds use up the delivery's rounds. In the replay, the first delivery review is round 4: `reviewer-dispatch` refuses the isolated review it requires, and the run stops for you where the kit ran unattended.
   - **Options:**
     - (a) the first review of a complete delivery starts a new count at 1, and a plan review entered for a delivery finding carries that delivery count;
     - (b) keep one count and accept the extra stop, recorded as a departure.
   - **Recommendation: (a).** It keeps decision B's limit of two unattended correction rounds for each product, and matches what the kit did.
3. **The disposition entry's name.**
   - **Options:** (a) `review disposition` in both ledgers; (b) `finding disposition`; (c) `disposition` in the change ledger only.
   - **Recommendation: (a).** `review.dispose` writes to either ledger, and `idea-ledger` › `disposition` already means an idea's outcome.
   - Drafted as (a); A4b adds the Template fields.
4. **Where "effectively new" is asked** (R53c, R146j, R608b).
   - **The kit:** asks it at Stage 2.
   - **The drafts:** `review.dispose` sets the routed line's coverage with its reason, and the proposing action's stop (`change.propose` or `idea.intent`) asks it with the re-approval.
   - **Recommendation: keep this.** It follows `review.isolation` and adds no stop.
   - Knock-on: those actions' Context contingencies read `review disposition.coverage` (H-K1, A4b or A6).

## Tooling

- **T1.** The R211 warning is resolved.
- **T2.** `command:integration-check` is declared three times, once per workflow's additions file. `review.delivery` reads its record, so it depends on A4b adopting it.
- **T3.** The change checker shows 5 more warnings (25 rather than D6's 20): review rows R4e, R186a, R187a, R584 and R585, held for `change.write`. This is expected.
- **T4.** The checker does not merge `framework.md`'s preamble topics, so the drafts carry D8 and D9 (C1).
- **T5.** The `resume` route's variable target resolves to no action id (C1).
- **T6.** There is no `## information:` form for one added property (C1).
- **New:** the checker reads `drafts/review.md` but not `drafts/review.mapping.md`. The audit checked the mapping's citations with its own script.

## Counts

**Ledger:** 1,284 rows, 734 in scope, 0 `review:`.

**Checker** (before and after the audit, after R1 and after R2, unchanged):

| Ledger | Normal | `--strict` |
|---|---|---|
| review | 0 problems, 0 warnings | 0 problems, 0 warnings |
| planning | 7 problems | 7 problems |
| frame | 3 problems | 4 problems |
| change | 0 problems, 25 warnings | 23 problems, 25 warnings |

All match design D6 except T3.

**Audit:**

| Measure | Count |
|---|---|
| Sample | 74 rows, seed 20261109 |
| Misses | 2: R94b, condition lost (material); R518, record error (minor) |
| Drafted elements checked | 73 |
| Elements without support | 0 |
| Conditions lost | 2, both material |
| Replay differences with no departure | 3 |
| Findings | 7 (3 material, 4 minor), 1 needing you |
| Remediated in R1 | 6 (AF-1, AF-2, AF-4 to AF-7); AF-3 in R2 (question 2) |
| Held items for A4b after R2 | H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K8 |

**Compared with the earlier audits:** planning had 1 miss in 75, with 5 conditions lost. The review's material losses both sit in "adds nothing" catalogue groups.

## Owner answers

Recorded by the Execute orchestrator on 2026-11-09 at design D5's stop. The
owner's words are quoted verbatim; question 1 was settled over three
messages, quoted in order, and the wording the owner approved is quoted
after them.

1. **Item 29 (and task granularity).**
   - Owner, first reply: "I don’t review the tasks . Could we simply add this to the review step in change.write and to plan.review ? Shoukd this be a later chnage ?"
   - Owner, second reply: "So one of the things about the tasks is we want to make sure that we've decomposed not only that the tasks are faithful to the design, but that we've decomposed them into the right level of granularity so that they can be Worked on and delegated by the execution agent as appropriate. Where is that considered and reviewed?"
   - Owner, third reply: "Approve", to the orchestrator's proposal below.
   - **Approved proposal.** Do it in this change, not a later one:
     - **`review.planning` › `plan-faithful` (draft now).** Replace the
       sentence that rests on the owner reading the preview with: "Each
       task is a bounded unit that one worker can carry out and prove
       alone from repository-local sources, sized for one worker session,
       with its inputs, dependencies and proof stated. Tasks that can run
       independently are marked so, and dependent ones are in order. Small
       related tasks may be grouped. Where a task settles something the
       design leaves open (the split, the order, the proof), the choice
       follows the design and the research and changes no meaning."
     - **Held items for A4b** (in `openspec-kit2/framework.md`, which this
       change does not edit): `change.write`'s `write-plan` writes the
       tasks to that standard, and its purpose line stops handing
       decomposition to the executor; its self-check
       `review-plan-fidelity` checks the same; the sizing criterion is
       stated once beside `work.delegation`, so `change.write`,
       `review.planning` and `change.execute` › `next-tasks` cite one rule
       rather than repeat it.
   - The owner rejected the sheet's recommendation (a) for this question.
   - Applied: the approved sentences replace the distiller's "writer's choices" sentence at `review.planning` › `plan-faithful`, which now also cites `work.delegation`; G8 and the mapping record the decision and the pending mark is cleared; the writer's side is held for A4b as H-K6 (`change.write` Purpose and `write-plan`), H-K7 (`review-plan-fidelity`) and H-K8 (the sizing criterion once, beside `work.delegation`); R117b and R371 carry the decision (`drafts/review.md`, `drafts/review.mapping.md`, `conversion/review/distillation.md`, `conversion/review/ledger.md`, `e6f65317`)
2. **Round count (AF-3).** Owner: "approve a"
   - Applied: H-R1 now says the first review of a complete delivery starts a new count at round 1 and a plan review entered for a delivery finding carries that delivery count; the change-ledger review and review-disposition templates and the disposition example name the delivery's count; AF-3 marked remediated; R547, R771b, R772c carry the decision (`drafts/review.mapping.md`, `conversion/review/distillation.md` G36, `drafts/templates/change-ledger/`, `drafts/templates/examples/change-ledger/review-disposition.md`, `conversion/review/audit.md`, `conversion/review/ledger.md`, `af27343f`)
3. **Disposition entry's name.** Owner: "approve a"
   - Applied: no change needed (drafted as `review disposition` in both ledgers); the decision is recorded on R66c, R67c, R285b, R779 and the mapping's Q1 reads as decided (`conversion/review/ledger.md`, `drafts/review.mapping.md`, `ecea0efe`)
4. **Where "effectively new" is asked.** Owner: "approve"
   - Applied: no change needed (drafted so: `review.dispose` proposes, the proposing action's stop asks; H-K1 stands); the decision is recorded on R53c, R146j, R608b and the mapping's Q2 reads as decided (`conversion/review/ledger.md`, `drafts/review.mapping.md`, `ecea0efe`)
