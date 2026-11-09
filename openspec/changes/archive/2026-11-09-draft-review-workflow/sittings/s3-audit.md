# S3: review workflow, audit 5a and owner sheet 5b (converter, fresh)

You are the **converter**, running the **audit** of the review workflow's
drafts. This is the third of three sittings. You have not seen the
drafting sittings, and you must stay independent of them: **you fix
nothing.**

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-review-workflow` (roadmap `action-framework-conversion`, item A1a).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-review-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved this
  change's plan and its execution at Plan Review
  (`openspec/changes/draft-review-workflow/plan-review.md`). That approval
  covers this task text verbatim, as committed in this change at the
  checkpoint Plan Review presented, and its model pair. The owner waived a
  separate ask before each launch.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text, or
  anything under `openspec-kit2/`.
- **Owner decisions.** Record any you find in the sheet. Do not ask.
- **Committing.** Commit only on branch `change/draft-review-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-review-workflow/`. Run W's scripts from W.
  The kit is this worktree at base `9fd9aedd`, read-only.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9, "The compressed shape", then
     §13 errata last;
  2. `W/STATUS.md`;
  3. `K/schema/action-schema.md`;
  4. `W/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`;
  6. `W/conversion/review/progress.md`, including both handoff notes.
- **The work to audit:**
  - `W/conversion/review/ledger.md`, `distillation.md`,
    `catalogue-additions.md` and `for-owner.md`;
  - `W/drafts/review.md` and `W/drafts/review.mapping.md`;
  - the drafted templates under `W/drafts/templates/`, against their K
    originals where those exist (`diff -r openspec-kit2/templates
    roadmaps/action-framework-conversion/workspace/drafts/templates`
    reports them; files only in K are expected).
- **Also read:** `improvements/archive/2026-10-28-documentation-family-authoring-in-planning/improvement.md`,
  the recommendation's part 5 and its four regression scenarios.
- **Use as models:** `W/conversion/change/audit.md` and
  `W/conversion/planning/audit.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Part 1. Audit (pass 5a)

Write `W/conversion/review/audit.md`, in this order:

1. **Coverage, rows to drafts.** Take a seeded random sample of one row in
   ten from the rows whose destination is an action, rule, fact,
   information, command, profile or preamble element. Name the seed and the
   row ids. For each row, judge:
   - does the statement carry the duty;
   - is the destination where that work happens;
   - does the surviving statement of its group keep the duty.

   Report each miss as: row, kit words, draft words, what is lost.
2. **Coverage, drafts to rows.** For every step, field, record and route of
   the four actions, and every catalogue item, drafted template and held
   item, judge:
   - does the mapping name groups and rows that exist and point at it;
   - does any text go beyond them;
   - for each Information item drafted whole (design D4), does it differ
     from `K/framework.md` only where its held item says.
3. **Dedup (brief §8 rule 4).** For each group, list the conditions,
   exceptions, limits and reasons in its rows that the draft drops. A cut
   recorded in the **Cut** line or the departures is not a loss unless you
   judge it material; say so.
4. **Cross-ledger check.** Every held group the S2 task listed is cited or
   absorbed, and every held row of the planning, frame and change ledgers
   that points at a review action is cited in the distillation. Every
   rename of a step that another ledger cites is a held item.
5. **The compressed shape's adjustments.** Check each one held:
   - held groups cited;
   - departures checked against the schema rules;
   - every cross-workflow addition placed as a held item, not in Notes;
   - this cross-ledger check.
6. **The A1a items.** For items 7, 11, 14 (review part), 29, 30 and 43 (a),
   give the locator where each is settled or put to the owner, and judge
   whether it is settled as HANDOFF §c states it. Also judge:
   - item 11's fix in both drafted review templates (change and idea
     ledger);
   - the disposition record for each layer `review.dispose` writes, and
     that its name does not collide with `idea-ledger` › disposition;
   - that the disposition template names what it disposes (item 7), and
     the mapping names the item 7 pairs left to A1b, A1c and C2;
   - the documentation-family criterion: walk each of the four regression
     scenarios through the drafted `review.delivery` and say whether it
     fails or passes as the scenario requires.
   Check that `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0.
7. **Replay a real request.** Walk the review history of the archived change
   `openspec/changes/archive/2026-11-03-adopt-planning-frame-change-drafts/`
   (`plan-review.md`, `findings.md`, and `tasks.md` where a finding reached
   it) through the drafted chain. Cover:
   - Plan Review round 1, isolated, and round 2, context-integrated;
   - the Change Review rounds;
   - the Change Review correction routed back to the plan, with its new
     Plan Review count and the practice archive;
   - the owner's feedback after round 2;
   - the owner's blocker correction.

   At each point say three things: what the agent would do under the
   drafts (which action, step, route, record and command, including
   `execution-stop`, `overtaken` and the round limit where they apply);
   what the kit had it do; and every difference. Check that each recorded
   departure behaves as its reason says. A difference with no departure is
   a finding.
8. **Counts.**
   - `node bin/check-mapping.mjs review` and `--strict`;
   - `planning`, `frame` and `change`, both modes, against design D6;
   - rows sampled, misses by kind, elements checked, elements without
     support, conditions lost.

   Compare the rates with the change and planning audits.

Then give a **remediation list**. For each finding give:

- its id `AF-<n>`;
- its weight: material or minor;
- its kind: **judgment** (needs a drafting or classification decision) or
  **mechanical** (a rule-bound correction);
- the fix and where it goes (ledger, distillation, draft, drafted
  template, mapping);
- whether it needs an owner decision.

Do not write a launch prompt: remediation's task is fixed in `C/sittings/`.

## Part 2. Owner sheet (pass 5b)

Rewrite `W/conversion/review/for-owner.md` as the one-page sheet, as
`W/conversion/change/for-owner.md` is:

- conflicts with their recommendations;
- material drops and superseded rows the owner might want back;
- departures;
- assumptions;
- open questions, with **item 29** first: the weak point, the options and
  the distiller's recommendation;
- tooling defects;
- counts;
- whether remediation is needed first.

Keep every conflict and question the distiller raised, in brief, with its
row ids. Put each question needing an owner answer under a heading
**Questions for the owner**, numbered, each with its recommendation. Leave
an empty heading **Owner answers** at the end.

## Finish

- **The checks.** `node bin/check-mapping.mjs review --strict` must report
  what it reported before you started.
- **progress.md.** Record passes 5a and 5b (converter, Claude Opus 5.5
  high, fresh), the seeds, the counts and the remediation list's totals.
  Write a handoff note for the remediation session if there are material
  findings; otherwise write one for the owner's answers.
- **STATUS.** Update the review row and its next step.
- **Commit** `draft-review-workflow: S3 audit and owner sheet`, and reply
  with the checker's counts, your counts, the three heaviest findings, the
  remediation list, the questions for the owner and the handoff note, in
  one fenced block.

You may modify only:

- `W/conversion/review/audit.md`, `for-owner.md` and `progress.md`;
- the review row and next step of `W/STATUS.md`.

Edit nothing else: no ledger, distillation, draft, mapping, template or
catalogue additions.
