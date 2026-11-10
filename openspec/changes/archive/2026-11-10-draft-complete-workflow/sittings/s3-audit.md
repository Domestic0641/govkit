# S3: complete workflow, audit 5a and owner sheet 5b (converter, fresh)

You are the **converter**, running the **audit** of the complete workflow's
drafts. This is the third of three sittings. You have not seen the
drafting sittings, and you must stay independent of them: **you fix
nothing.**

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-complete-workflow` (roadmap `action-framework-conversion`, item A1c).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-complete-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved
  this change's plan and its execution at Plan Review
  (`openspec/changes/draft-complete-workflow/plan-review.md`). That
  approval covers this task text verbatim, as committed in this change at
  the checkpoint Plan Review presented, and its model pair. The owner
  waived a separate ask before each launch.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text, or
  anything under `openspec-kit2/`.
- **Owner decisions.** Record any you find in the sheet. Do not ask.
- **Committing.** Commit only on branch `change/draft-complete-workflow`.
  Do not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-complete-workflow/`. Run W's scripts
  from W. The kit is this worktree at base `d359e0e3`, read-only.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9, "The compressed shape", then
     §13 errata last;
  2. `W/STATUS.md`, including the decision log of 2026-10-25 on
     `sequence-status` and derived status;
  3. `K/schema/action-schema.md`;
  4. `K/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D4 and D7;
  6. `W/conversion/complete/progress.md`, including both handoff notes.
- **The work to audit:**
  - `W/conversion/complete/ledger.md`, `distillation.md`,
    `catalogue-additions.md` and `for-owner.md`;
  - `W/drafts/complete.md` and `W/drafts/complete.mapping.md`;
  - the held rows' cells in the five other ledgers: `git diff d359e0e3 --
    roadmaps/action-framework-conversion/workspace/conversion/{planning,frame,change,review,execute}/ledger.md`
    shows any change;
  - the templates and examples S2 drafted or changed under
    `W/drafts/templates/`: `git diff --stat d359e0e3 --
    roadmaps/action-framework-conversion/workspace/drafts/templates` lists
    them. Compare each with its source (the drafted copy at `d359e0e3`
    where one exists, otherwise K's).
- **Also read:**
  - `K/framework.md`'s `change.complete` card, the `sequence.item-status`
    fact, the `sequence-status` command and the section on derived status;
  - `W/drafts/review.md` and `W/drafts/review.mapping.md` (the
    `change-ledger` and `idea-ledger` items, G32, item 7's acceptance
    pair, departure D5);
  - `W/drafts/execute.md` and `W/drafts/execute.mapping.md` (the rows held
    for A1c, departure D4, question Q6);
  - `W/HANDOFF.md` §c items 32 and 34;
  - KM-11 in `W/history/adopted-drafts/change.mapping.md`.
- **Use as models:** `W/conversion/execute/audit.md` and
  `W/conversion/review/audit.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Part 1. Audit (pass 5a)

Write `W/conversion/complete/audit.md`, in this order:

1. **Coverage, rows to drafts.** Take a seeded random sample of one row in
   ten from the rows whose destination is an action, rule, fact,
   information, command, profile or preamble element. Name the seed and
   the row ids. For each row, judge:
   - does the statement carry the duty;
   - is the destination where that work happens;
   - does the surviving statement of its group keep the duty.

   Report each miss as: row, kit words, draft words, what is lost.
2. **Coverage, drafts to rows.** For every step, field, record and route
   of `change.complete`, and every catalogue item, drafted template,
   example and held item, judge:
   - does the mapping name groups and rows that exist and point at it;
   - does any text go beyond them;
   - for each Information item drafted whole (design D4), does it differ
     from its sources only where its held item says.
3. **Dedup (brief §8 rule 4).** For each group, list the conditions,
   exceptions, limits and reasons in its rows that the draft drops. A cut
   recorded in the **Cut** line or the departures is not a loss unless you
   judge it material; say so.
4. **The 53 held rows.** For each, judge whether the element it names, or
   the element its A1c Note names, does its work, and that only its
   destination and Note cells changed, if anything.
5. **Cross-ledger check.** Every row design D4 lists (53) is cited or
   absorbed, and every held row of the other ledgers that points at
   `change.complete` is cited in the distillation. Every rename of a label
   that another ledger cites is a held item, and no other ledger's problem
   count rose (design D6).
6. **The compressed shape's adjustments.** Check each one held:
   - held rows cited;
   - departures checked against the schema rules;
   - every cross-workflow addition placed as a held item, not in Notes;
   - this cross-ledger check;
   - the distiller's consistency cross-check recorded.
7. **The A1c items.** For each item the proposal lists under "What the
   drafts must settle", give the locator where it is settled or put to the
   owner, and judge whether it is settled as HANDOFF §c or the owner's
   decision states it. Also judge:
   - item 32: `owner-acceptance` is the one stop, after independent
     review, in one ask; the completion entry marks success measures that
     need real use as pending, and the drafted templates and examples
     agree;
   - item 34's A1c part: the realized question reads the derived statuses
     only through `sequence-status`, stated as a condition, and the draft
     asks for no status write;
   - the pending questions: the archived-change recovery, the archived
     own-branch admission rows and item 7's acceptance pair, each settled
     with a locator or on the sheet; every change to the review or execute
     drafts is a held item with its exact sentences.

   Check that `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0.
8. **Owner wording and consistency.**
   - **Wording:** for every sentence the drafts carry from owner-approved
     text, compare it with the source by exact match. Report each changed,
     dropped or added word, and any optional word made firm. Check that
     draft agent wording beside it is marked in the mapping.
   - **Consistency:** repeat S2's consistency cross-check independently:
     templates, examples, `change.complete`, the review and execute
     drafts' actions and the ledger Write rules. Report each
     contradiction.
9. **Replay a real completion** (design D7). Walk A1b's real Change
   Complete run through the drafted `change.complete`, from the acceptance
   stop to the archive and integration. The sources are the archived
   change `openspec/changes/archive/2026-11-09-draft-execute-workflow/`
   (`findings.md`, "Human Acceptance 1 and completion approval
   (2026-11-09)", and `evidence.md`, "Change Complete") and the commits
   `9d08efe8` (archive) and `27b297db` (integration) on `main`. Cover:
   - the acceptance stop: Human Acceptance 1 and the completion approval
     in one owner message. A1b is not the last item of its sequence; say
     whether the drafted ask carries the realized question and why, from
     `sequence-status`'s derivation;
   - the completion guards before the archive;
   - the roadmap's Done status edit, against the drafted derived status
     (item 34);
   - the practice archive and the pre-integration check on the integrated
     tree: the gate on the `archived` and `blocked` routes (KM-11);
   - the archive, the spec sync, the integration and publication under
     the `balanced` policy, and the retained workspace.

   At each point say three things: what the agent would do under the
   drafts (which step, route, record and command); what the kit had it
   do; and every difference. Check that each recorded departure behaves as
   its reason says. A difference with no departure is a finding. The cost
   record in that run was the plan's duty, not the kit's: say so, and do
   not treat it as a finding.
10. **Counts.**
    - `node bin/check-mapping.mjs complete` and `--strict`;
    - `planning`, `frame`, `change`, `review` and `execute`, both modes,
      against design D6's problem counts;
    - rows sampled, misses by kind, elements checked, elements without
      support, conditions lost, wording differences, contradictions.

    Compare the rates with the execute and review audits.

Then give a **remediation list**. For each finding give:

- its id `AF-<n>`;
- its weight: material or minor;
- its kind: **judgment** (needs a drafting or classification decision) or
  **mechanical** (a rule-bound correction);
- the fix and where it goes (ledger, distillation, draft, drafted template
  or example, mapping, or a held row's cells);
- whether it needs an owner decision.

A changed owner-approved word is always material. Do not write a launch
prompt: remediation's task is fixed in `C/sittings/`.

## Part 2. Owner sheet (pass 5b)

Rewrite `W/conversion/complete/for-owner.md` as the one-page sheet, as
`W/conversion/execute/for-owner.md` is:

- conflicts with their recommendations;
- material drops and superseded rows the owner might want back;
- departures;
- assumptions;
- open questions, with the distiller's recommendations;
- the pending questions from the review and execute drafts, each with
  where it is settled or its recommendation;
- tooling defects;
- counts;
- whether remediation is needed first.

Keep every conflict and question the distiller raised, in brief, with its
row ids. Put each question needing an owner answer under a heading
**Questions for the owner**, numbered, each with its recommendation. Leave
an empty heading **Owner answers** at the end.

## Finish

- **The checks.** `node bin/check-mapping.mjs complete --strict` must
  report what it reported before you started.
- **progress.md.** Record passes 5a and 5b (converter, Claude Opus 5.5
  high, fresh), the seeds, the counts and the remediation list's totals.
  Write a handoff note for the remediation session if there are material
  findings; otherwise write one for the owner's answers.
- **STATUS.** Update the complete row and its next step.
- **Commit** `draft-complete-workflow: S3 audit and owner sheet`, and
  reply with the checker's counts, your counts, the three heaviest
  findings, the remediation list, the questions for the owner and the
  handoff note, in one fenced block.

You may modify only:

- `W/conversion/complete/audit.md`, `for-owner.md` and `progress.md`;
- the complete row and next step of `W/STATUS.md`.

Edit nothing else: no ledger, distillation, draft, mapping, template,
example or catalogue additions.
