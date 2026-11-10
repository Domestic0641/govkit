# S2: complete workflow, passes 2b, 3, 4a and 4b (distiller)

You are the **distiller** for the OSGK action mapping. This session is the
second of three sittings for the complete workflow's one action,
`change.complete`. The converter's S1 wrote the source set and the
classified ledger.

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
- **Owner decisions.** You recommend; the owner decides. Put every
  conflict and open question in `for-owner.md` with your recommendation,
  and go on with the rest. Do not ask.
- **Owner wording is exact.** Wherever a draft carries text the owner
  approved (a decision in STATUS's decision log, a HANDOFF §c item the
  owner worded, a recorded owner answer), copy it word for word. Optional
  words such as "may" stay optional; nothing is dropped, made firm or
  added inside an approved sentence. Your own wording beside it is marked
  in the mapping as draft agent wording, or goes to `for-owner.md` as a
  question.
- **Committing.** Commit only on branch `change/draft-complete-workflow`.
  Do not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-complete-workflow/`. Run W's scripts
  from W. The kit is this worktree at base `d359e0e3`, read-only.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9, "The compressed shape" and its
     four adjustments, then §13 errata last;
  2. `W/STATUS.md`, including the decision log of 2026-10-25 on
     `sequence-status` and derived status;
  3. `K/schema/action-schema.md`;
  4. `K/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D4 and D5;
  6. `W/conversion/complete/progress.md`, above all the converter's
     handoff note;
  7. `roadmaps/action-framework-conversion/conversion-process.md`,
     "The adjustments" (the fifth is the consistency cross-check).
- **Then read:**
  - `K/framework.md`'s `change.complete` card, the rules it cites, the
    `planner` profile, the `sequence.item-status` fact, the
    `sequence-status` command, the section on derived status, and the
    `blocked-route` preamble topic;
  - `W/drafts/review.md` (above all `review.delivery`, `review.dispose`
    and the whole-drafted `change-ledger` and `idea-ledger` items) and
    `W/drafts/review.mapping.md` (above all G32's held rows, item 7's pair
    "acceptance reading evidence per done item", and departure D5);
  - `W/drafts/execute.md` and `W/drafts/execute.mapping.md` (above all the
    rows held for A1c, departure D4 and question Q6), and
    `W/conversion/execute/for-owner.md` assumption A2;
  - `W/conversion/review/for-owner.md` assumption A3;
  - `K/templates/change-ledger/`, `K/templates/idea-ledger/`,
    `K/templates/examples/`, and the drafted copies under
    `W/drafts/templates/` (a drafted copy supersedes K's);
  - `W/HANDOFF.md` §c items 32 and 34;
  - KM-11 in `W/history/adopted-drafts/change.mapping.md`.
- **Models for format and depth:**
  - `W/drafts/execute.md` and `W/drafts/execute.mapping.md`;
  - `W/conversion/execute/distillation.md`, `audit.md` and `for-owner.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Rows other ledgers hold that you must cite or absorb

The other distillations hold these rows for `change.complete` (design D4;
53 rows at base). Pass 3 cites or absorbs each one and says which
(adjustment 1), on a line that names its ledger. The checker warns about
any held row that the complete distillation does not cite.

- **planning** (2 rows, `W/conversion/planning/distillation.md`):
  - G38 (1): R1017 (`owner-acceptance`);
  - G39 (1): R565b (`owner-acceptance`);
- **frame** (17 rows, `W/conversion/frame/distillation.md`), G5:
  - `owner-acceptance` (4): R498, R1774c, R1807, R1996;
  - `archived` (5): R1481, R1611, R1672, R1711, R1712;
  - `change-ledger.completion` (8): R1557, R1558, R1559, R1561, R1694,
    R1695, R1697, R1698;
- **change** (9 rows, no group; held in KM-11 of
  `W/history/adopted-drafts/change.mapping.md`):
  - `archived` (4): R436, R438, R439b, R444;
  - `blocked` (5): R440, R441a, R441c, R442, R446;
- **review** (16 rows, `W/conversion/review/distillation.md`), G32, all
  `owner-acceptance`: R169c, R170, R171, R172a, R179b, R297, R319, R321,
  R322, R323, R324, R354, R355a, R452c, R485, R743b;
- **execute** (9 rows, `W/conversion/execute/distillation.md`), G16:
  - `archived` (4): R247, R249, R250b, R255;
  - `blocked` (5): R251, R252a, R252c, R253, R257.

**Questions the other drafts leave pending A1c** (design D4). Cite these
rows too, on a line naming their ledger, and settle each question in the
draft or put it in `for-owner.md` with your recommendation:

- **the archived-change recovery:** execute mapping Q6 and departure D4
  with execute for-owner assumption A2; review mapping departure D5 with
  review for-owner assumption A3 (review rows R96 to R104, R396, R774);
- **the archived own-branch admission:** execute rows R17, R20a, R21, R22,
  R23, R24, R188a and R435 (`command:admission`, held for A1c in the
  execute mapping);
- **item 7's acceptance pair:** `change.complete › owner-acceptance` reads
  the `outcome-evidenced` line's `of` (review mapping).

A settlement that changes `W/drafts/review.md` or `W/drafts/execute.md` is
a named held item in your mapping, with the exact sentences to change or
remove; you never edit those drafts.

The shared rules (`owner.*`, `verification.*`, `evidence.*`,
`records.privacy`) are adopted in `K/framework.md`, and the `change-ledger`
and `idea-ledger` items are drafted whole in `W/drafts/review.md`. A
complete row that adds to one of them becomes a named held item (design
D4), not an edit.

## The sitting

**Finish and commit each part before you start the next.** In passes 3 and
4b, read the rows, not your own earlier text. A fresh auditor will check
both.

### Part 1. Pass 2b (classify the rest)

As brief §9 states it:

- **Settle every `review:` row.** Declare each new id in
  `W/conversion/complete/catalogue-additions.md`: id, one-paragraph
  definition, and the rows it comes from. Expected: any helper, fact or
  run record the rows need that no catalogue declares.
- **Label every `step:*` row** of this ledger with a step you will draft,
  or a step of another action that exists in `K/framework.md`,
  `W/drafts/review.md` or `W/drafts/execute.md`.
- **Conflicts.** Raise a conflict `C<n>` in
  `W/conversion/complete/for-owner.md` only where two kit statements
  contradict each other, or a kit duty has no home in the owner's design.
- **The sample.** Draw a seeded random sample of about one row in twenty
  of the converter's unmarked rows, excluding split parents and heading
  rows. Read each row against the kit, and record the seed, the row ids
  and every correction in `progress.md`. Also check every judgment call
  the converter named.

Checker: `node bin/check-mapping.mjs complete` must report 0 problems.
Commit `draft-complete-workflow: S2 pass 2b`.

### Part 2. Pass 3 (distil)

Write `W/conversion/complete/distillation.md` under brief §8, in the
execute distillation's format:

- every row with an action, rule, fact, information, command, profile or
  preamble destination is in exactly one group;
- rows held for other workflows (`review.*`, `change.execute`, `idea.*`,
  `change.write`, `routing-layer:`) are grouped as held;
- a group that adds to an item already in `K/framework.md`,
  `W/drafts/review.md` or `W/drafts/execute.md` names that item and states
  only what the item does not already say, as a held item (adjustment 3);
- a part cites or absorbs the 53 rows above, and the pending questions'
  rows, by ledger;
- every cut goes in the group's **Cut** line.

Checker 0 problems. Commit `draft-complete-workflow: S2 pass 3`.

### Part 3. Pass 4a (catalogue drafts, templates and examples)

- **Catalogue items.** Write `W/drafts/complete.md` with the new catalogue
  items the groups call for, in `K/framework.md`'s catalogue format:
  - every field filled, `Kit source` naming the groups, `Status: draft`;
  - the surviving statements' wording, shortened only by cutting;
  - every condition kept.

  Agent-read fields (Purpose, steps, routes, definitions) carry no dates,
  attributions, draft tags, ids of rows or history; those go in Notes and
  Kit source.
- **Templates and examples are drafted, never edited in K** (design D4).
  Write each changed or new file whole under `W/drafts/templates/`, at the
  K path, starting from the newest copy (the drafted copy under W where it
  exists, otherwise K's):
  - **`change-ledger/acceptance.md`**: the owner's observation per done
    item marked for them, the completion approval, and for the last item
    of a sequence not dropped the realized answer (realized, or what
    remains), as the drafted entry needs them;
  - **`change-ledger/completion.md`**: the success measures that need real
    use marked pending, as the drafted entry needs them;
  - **`idea-ledger/disposition.md`**, only if the realized disposition
    needs a change;
  - **examples:** bring every example that would otherwise contradict a
    drafted template into line: `examples/change-ledger/acceptance.md`,
    `examples/change-ledger/completion.md`,
    `examples/idea-ledger/disposition.md`, and the drafted
    `examples/change-ledger-run.md`, `examples/idea-ledger-run.md` and
    `examples/timeline.md`. Renumber nothing that another example cites
    without recording it.
- **Held items.** Each drafted template and example, and each addition to
  the `change-ledger` or `idea-ledger` item that it needs (for example a
  pending mark on the completion entry, or the realized answer on the
  acceptance entry), is a named held item with its exact text, for A4b.
- **Whole-drafted items** (design D4). Where a drafted step, record or
  route must resolve against a new entry or property of an adopted
  Information item, draft that item whole in `W/drafts/complete.md` under
  its own id. Start from `W/drafts/review.md`'s whole draft of that item
  where one exists, otherwise from `K/framework.md`, and merge the
  addition in place. An execute held item that changes the same item is
  named in your held item, not merged. Give a new entry no Template field:
  name in the held item the Template field A4b adds. The held item names
  every difference from its sources. Add nothing else to the copy.

Check that nothing under `openspec-kit2/` changed:
`git diff --quiet d359e0e3 -- openspec-kit2/` must exit 0.
Commit `draft-complete-workflow: S2 pass 4a`.

### Part 4. Pass 4b (action draft, held rows, mapping and cross-check)

- **The action.** Write `change.complete` in `W/drafts/complete.md` in
  `K/framework.md`'s action format (schema §10 is the worked example),
  starting from the card: every step, field, record and route. Do not edit
  `K/framework.md`. Keep every label another ledger's rows cite: step
  `owner-acceptance`, route `archived`, record `change-ledger.completion`,
  and the preamble's `blocked` route. A rename or a drop is a departure
  and a held item naming every row that cites it, and must not raise
  another ledger's problem count. The draft must carry:
  - **item 32:** `owner-acceptance` is the action's one stop, after
    independent review: it presents the delivery review's evidence per
    done item, asks the owner to observe the items marked for them and to
    approve completion, in one ask; `record-completion` marks each success
    measure that needs real use as pending;
  - **the realized question:** for the last item of a sequence not
    dropped, the same ask carries it, read against the derived statuses;
  - **item 34's A1c part:** the derived statuses are read only through
    `sequence-status`, and that helper is a condition, not an option:
    without it the derivation is not accepted. Copy the owner's 2026-10-25
    wording where the draft carries it; building the helper is C2's;
  - **the pre-integration gate:** the declared pre-integration check on
    the `archived` and `blocked` routes, as KM-11 and execute G16 hold it;
  - **the pending questions above**, each settled or on the sheet.
- **The held rows' cells** (design D4). In the planning, frame, change,
  review and execute ledgers, change only the destination and Note cells
  of the 53 rows above, and only to point a row at a renamed label
  (recorded as a departure and a held item) or to add
  `A1c: <element>, <reason>` to its Note where its duty lands somewhere its
  destination does not show. Change nothing else in those ledgers: no
  other row, and no other cell of these rows. The diff may be empty. If a
  row's label cannot be kept or renamed, leave it, name it in the handoff
  note and in `for-owner.md`, and go on; the orchestrator stops the run on
  it.
- **Departures.** Check each departure from the card against the schema
  rules it touches (§6b's re-entry, §5's records) and record the knock-on
  (adjustment 2).
- **The mapping.** Write `W/drafts/complete.mapping.md`:
  - for the action, a table from every step, field, record and route to
    its groups and rows;
  - the same for each catalogue item and each drafted template and
    example;
  - **held items:** each addition to an adopted item or to the review and
    execute drafts, with the item, the exact text, where it goes, and its
    groups and rows;
  - **renames:** each rename of a label that another ledger's rows cite,
    recorded as a held item;
  - the 53 rows and the element each now names;
  - the pending-question table: each question above, its rows, and where
    it is settled or that it is on the sheet;
  - every departure from the kit, with its reason;
  - each passage of draft agent wording beside owner-approved text;
  - the open questions.
- **Rows held for other workflows.** Each must name an existing step of
  that action in `K/framework.md`, `W/drafts/review.md` or
  `W/drafts/execute.md`. Where none fits, make it
  `out-of-scope:<workflow> set` (for example `out-of-scope:review set`),
  with the proposed action and step in its Note. List each such row in the
  mapping's held items for that workflow and in `for-owner.md`. Rows about
  helpers or code that no catalogue names stay
  `review:command:<proposed-id>` only until you declare the id or hold it;
  the inventory itself is A1d's.
- **Consistency cross-check** (design D4; adjustment 5). Check every
  drafted template and example against each other, against the drafted
  actions (yours, `W/drafts/review.md`'s and `W/drafts/execute.md`'s) and
  against the ledger Write rules: the vocabularies, the entry kinds, the
  reach lists, the route names and the summaries. Fix any contradiction in
  your own drafts. Record each contradiction you cannot fix as a held item
  or a question. Record the check and its result in `progress.md`.
- **Checker.** `node bin/check-mapping.mjs complete --strict` and
  non-strict must both report 0 problems. Run `planning`, `frame`,
  `change`, `review` and `execute`, normal and strict: each must report
  design D6's problem count (planning 7, frame 16, change 0, review 0,
  execute 0). If one does not, fix the complete draft or the 53 rows'
  cells, not another ledger. Name each warning count that changed from D6
  and the complete element that changed it.
  `git diff --quiet d359e0e3 -- openspec-kit2/` must exit 0.

Commit `draft-complete-workflow: S2 pass 4b`.

## Finish

- **progress.md.** One status line per pass, each "done (distiller,
  Claude Fable 5.2 medium)", with its counts, in time order. Add the
  sample record and the cross-check record. Write a **handoff note for
  the auditor**:
  - the departures;
  - the open questions and your recommendations;
  - the 53 rows: cited or absorbed, and any cell changed;
  - the pending questions: settled where, or on the sheet;
  - the groups you found hardest;
  - anything you shortened or would have checked in another sitting.

  Do not write a launch prompt: the audit's task is fixed in
  `C/sittings/`.
- **STATUS.** Update the complete row of `W/STATUS.md` and its "Next step"
  (S3, the audit).
- **Commit** `draft-complete-workflow: S2 done, passes 2b-4b`, and reply
  with the checker's counts (strict and non-strict, all six ledgers), the
  conflicts, the sample result, the cross-check result, the items and
  action drafted, and the handoff note, in one fenced block.

You may modify only:

- `W/conversion/complete/`;
- `W/drafts/complete.md` and `W/drafts/complete.mapping.md` (new);
- `W/drafts/templates/`: new files, and the drafted examples that must
  change to match the drafted templates;
- the destination and Note cells of the 53 held rows in the planning,
  frame, change, review and execute ledgers;
- the complete row and next step of `W/STATUS.md`;
- a §13 erratum in `W/docs/mapping-brief.md`, only if the method itself
  needed a change, saying why.

Do not modify anything under `openspec-kit2/` (`K/framework.md`,
`K/schema/`, `K/templates/`, `K/bin/`), `W/bin/`, `W/drafts/review.md`,
`W/drafts/review.mapping.md`, `W/drafts/execute.md`,
`W/drafts/execute.mapping.md`, the drafted templates A1a and A1b wrote
other than the examples above, `W/history/`, or any other file of another
workflow's folder.
