# S2: execute workflow, passes 2b, 3, 4a and 4b (distiller)

You are the **distiller** for the OSGK action mapping. This session is the
second of three sittings for the execute workflow's two actions:
`change.execute` and `execute.worker`. The converter's S1 wrote the source
set and the classified ledger.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-execute-workflow` (roadmap `action-framework-conversion`, item A1b).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-execute-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved this
  change's plan and its execution at Plan Review
  (`openspec/changes/draft-execute-workflow/plan-review.md`). That approval
  covers this task text verbatim, as committed in this change at the
  checkpoint Plan Review presented, and its model pair. The owner waived a
  separate ask before each launch.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text, or
  anything under `openspec-kit2/`.
- **Owner decisions.** You recommend; the owner decides. Put every conflict
  and open question in `for-owner.md` with your recommendation, and go on
  with the rest. Do not ask.
- **Owner wording is exact.** Wherever a draft carries text the owner
  approved (a decision in STATUS's decision log, a HANDOFF §c item the
  owner worded, a recorded owner answer), copy it word for word. Optional
  words such as "may" stay optional; nothing is dropped, made firm or added
  inside an approved sentence. Your own wording beside it is marked in the
  mapping as draft agent wording, or goes to `for-owner.md` as a question.
- **Committing.** Commit only on branch `change/draft-execute-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-execute-workflow/`. Run W's scripts from W.
  The kit is this worktree at base `d4fadebb`, read-only.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9, "The compressed shape" and its
     four adjustments, then §13 errata last;
  2. `W/STATUS.md`, including decision-log answer (6) of A3 (the
     `verify-units` fold);
  3. `K/schema/action-schema.md`;
  4. `K/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D4 and D5;
  6. `W/conversion/execute/progress.md`, above all the converter's handoff
     note.
- **Then read:**
  - `K/framework.md`'s `change.execute` and `execute.worker` cards, the
    rules they cite, the `change-ledger` item, the `worker` profile and
    the `blocked-route` preamble topic;
  - `W/drafts/review.md` (above all `review.dispose`, the `execution-stop`
    command and the drafted `change-ledger` item) and
    `W/drafts/review.mapping.md` (above all H-K3, H-K8 and the item 7
    pairs left to A1b);
  - `K/templates/change-ledger/`, `K/templates/examples/change-ledger/`,
    `K/templates/examples/timeline.md`, and A1a's drafted
    `W/drafts/templates/` (including
    `W/drafts/templates/examples/change-ledger-run.md`, which supersedes
    K's copy);
  - `W/HANDOFF.md` §c items 7, 8, 9, 14, 31 and 43;
  - `improvements/archive/2026-10-28-documentation-family-authoring-in-planning/`:
    `disposition.md` Parts 2 to 5, and the four regression scenarios in
    `improvement.md`'s recommendation, part 5; and `W/docs/upcoming-tasks.md`
    D5;
  - KM-11 in `W/history/adopted-drafts/change.mapping.md`.
- **Models for format and depth:**
  - `W/drafts/review.md` and `W/drafts/review.mapping.md`;
  - `W/conversion/review/distillation.md`, `audit.md` and `for-owner.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Rows other ledgers hold that you must cite or absorb

The other distillations hold these rows for the execute actions (design
D4; 59 rows at base). Pass 3 cites or absorbs each one and says which
(adjustment 1), on a line that names its ledger. The checker warns about
any held row that the execute distillation does not cite.

- **planning** (1 row, `W/conversion/planning/distillation.md`):
  - G30 (1): R558b (`change.execute` Notes);
- **frame** (27 rows, `W/conversion/frame/distillation.md`):
  - G3 `change.execute` (23): R1137 (purpose); R435b, R1168, R1199
    (`plan-executable`); R743a, R1240, R2011a (`are-the-tasks-done`);
    R1187, R1194, R1232 (`next-tasks`); R1171, R1192, R1205 (`tasks
    done`); R1196, R1197, R1198, R1206, R1234, R1235, R1238, R1239, R2011b
    (`blocked`); R475b (`step:*`, one of the 24 held rows);
  - G4 `execute.worker` (4): R1176, R1189, R1233 (`is-each-task-done`);
    R1203 (`return`);
- **change** (27 rows, `W/conversion/change/distillation.md`):
  - G10 `change.execute` (24): R225 to R235 and R237 to R248 (`step:*`,
    23 of the 24 held rows); R340a (`are-the-tasks-done`);
  - no group (3): R191b and R192 (`out-of-scope:execute set`, live-check
    detail), and R439a (`tasks done`, the pre-integration check, held in
    KM-11 of `W/history/adopted-drafts/change.mapping.md`);
- **review** (4 rows, `W/conversion/review/distillation.md`):
  - G34 (4): R93a, R295a, R300a, R586 (`tasks done`).

The shared rules (`verification.*`, `evidence.*`, `recovery.bounded`,
`work.delegation`, `build.coding`, `records.privacy`) are already adopted
in `K/framework.md`, and A1a's held items H-K3 and H-K8 are already
written. An execute row that adds to one of them becomes a named held item
(design D4), not an edit.

## The sitting

**Finish and commit each part before you start the next.** In passes 3 and
4b, read the rows, not your own earlier text. A fresh auditor will check
both.

### Part 1. Pass 2b (classify the rest)

As brief §9 states it:

- **Settle every `review:` row.** Declare each new id in
  `W/conversion/execute/catalogue-additions.md`: id, one-paragraph
  definition, and the rows it comes from. Expected: any helper, fact or
  run record the rows need that no catalogue declares.
- **Label every `step:*` row** of this ledger with a step you will draft,
  or a step of another action that exists in `K/framework.md` or
  `W/drafts/review.md`.
- **Conflicts.** Raise a conflict `C<n>` in
  `W/conversion/execute/for-owner.md` only where two kit statements
  contradict each other, or a kit duty has no home in the owner's design.
- **The sample.** Draw a seeded random sample of about one row in twenty of
  the converter's unmarked rows, excluding split parents and heading rows.
  Read each row against the kit, and record the seed, the row ids and every
  correction in `progress.md`. Also check every judgment call the converter
  named.

Checker: `node bin/check-mapping.mjs execute` must report 0 problems.
Commit `draft-execute-workflow: S2 pass 2b`.

### Part 2. Pass 3 (distil)

Write `W/conversion/execute/distillation.md` under brief §8, in the review
distillation's format:

- every row with an action, rule, fact, information, command, profile or
  preamble destination is in exactly one group;
- rows held for other workflows (`change.complete`, `review.*`, `idea.*`,
  `change.write`, `routing-layer:`) are grouped as held;
- a group that adds to an item already in `K/framework.md` or in
  `W/drafts/review.md` names that item and states only what the item does
  not already say, as a held item (adjustment 3);
- a part cites or absorbs the 59 rows above, by ledger;
- every cut goes in the group's **Cut** line.

Checker 0 problems. Commit `draft-execute-workflow: S2 pass 3`.

### Part 3. Pass 4a (catalogue drafts, templates and examples)

- **Catalogue items.** Write `W/drafts/execute.md` with the new catalogue
  items the groups call for, in `K/framework.md`'s catalogue format:
  - every field filled, `Kit source` naming the groups, `Status: draft`;
  - the surviving statements' wording, shortened only by cutting;
  - every condition kept.

  Agent-read fields (Purpose, steps, routes, definitions) carry no dates,
  attributions, draft tags, ids of rows or history; those go in Notes and
  Kit source.
- **Templates and examples are drafted, never edited in K** (design D4).
  Write each changed or new file whole under `W/drafts/templates/`, at the
  K path where one exists, starting from the newest copy (A1a's drafted
  copy under W where it exists, otherwise K's):
  - **`change-ledger/evidence.md`.**
    - Item 8: the `task` property.
    - Items 14 and 43 (b): the evidence result vocabulary (supported,
      contradicted, inconclusive, superseded, `waived`, "not applicable"
      apart from "not verified", and a permitted correction's change and
      reason), declared with the template lines that use it.
    - A3 answer (6): the Verification section is the `verify-units`
      result, written in the same run and commit as the entry.
  - **A tasks template with a Documentation section** (item 43 (b)), for
    the `change` item's `tasks` entry, at the path that entry's Template
    field would name. It carries `change.write`'s documentation duties
    (`plan-documentation`, `write-specs-and-tasks`) and the task standard
    of `work.delegation` as H-K8 words it. It is shared with C1's
    template work; name that in its held item.
  - **Item 7, the execute pair.** H-K3 places the blocker entry the
    `blocked` route writes; do not redecide it. Make the blocker name what
    it blocks (the task or tasks and the entry numbers), and make the
    disposition name the blocker. Draft the blocker template if one is
    needed, and say in the mapping which held item each half goes to.
  - **Examples.** Bring the examples into line with the drafted
    templates:
    - in `W/drafts/templates/examples/change-ledger-run.md` (A1a's drafted
      copy), give each evidence entry, the task 2 entry included, its
      Verification section, and fold the separate `verify-units` review
      entry into them. Renumber nothing that another example cites without
      recording it;
    - draft `W/drafts/templates/examples/timeline.md` from K's copy, with
      entry 11 describing `verify-units` as the evidence entries'
      Verification section, not a review entry;
    - draft `examples/change-ledger/evidence.md`, and any other example
      under `K/templates/examples/` that would contradict a drafted
      template.
- **Held items.** Each drafted template and example, and each addition to
  the adopted `change-ledger` item that it needs (the `task` property, the
  result vocabulary, the Write rule's reading of Verification, a blocker
  entry's properties), is a named held item with its exact text, for A4b.
- **Whole-drafted items** (design D4). Where a drafted step, record or
  route must resolve against a new entry or property of an adopted
  Information item, draft that item whole in `W/drafts/execute.md` under its
  own id. Start from `W/drafts/review.md`'s whole draft of that item where
  one exists, otherwise from `K/framework.md`, and merge the addition in
  place. Give a new entry no Template field: name in the held item the
  Template field A4b adds. The held item names every difference from both
  sources. Add nothing else to the copy.

Check that nothing under `openspec-kit2/` changed:
`git diff --quiet d4fadebb -- openspec-kit2/` must exit 0.
Commit `draft-execute-workflow: S2 pass 4a`.

### Part 4. Pass 4b (action drafts, held rows, mapping and cross-check)

- **The actions.** Write `change.execute` and `execute.worker` in
  `W/drafts/execute.md` in `K/framework.md`'s action format (schema §10 is
  the worked example), starting from the cards: every step, field, record
  and route. Do not edit `K/framework.md`. Keep every card step and route
  label that another ledger's rows cite (the list above). A rename or a
  drop is a departure and a held item naming every row that cites it, and
  must not raise another ledger's problem count. The drafts must carry:
  - **item 9:** on re-entry, work for a task with drafted evidence and no
    passing verification is verified, not redone;
  - **item 31:** re-entry with a revised plan: what stays and what is
    reverted, under the tasks entry's two writers. Check the kit's rows on
    stopping a run against `execution-stop` (`W/drafts/review.md`), and
    record in the mapping each row that `execution-stop` meets, each that
    it does not, and why;
  - **A3 answer (6):** `verify-units` writes its result as each evidence
    entry's Verification section, in the same run and commit;
  - **item 8:** `are-the-tasks-done` writes the `task` property;
  - **the documentation-family criteria:** a draft is carried through to
    delivery, and each referring document is checked against its planned
    treatment. Check the draft against the packet's four regression
    scenarios, and record in the mapping which step meets each, or why one
    belongs to another action (A1a's `review.delivery` step
    `documents-match-plan` holds the review side);
  - **R439a:** the declared pre-integration check on the `tasks done`
    route, as KM-11 holds it.
- **The 24 held rows.** In `W/conversion/change/ledger.md` (R225 to R235
  and R237 to R248) and `W/conversion/frame/ledger.md` (R475b), replace
  each row's `step:*` with the drafted step that does its work, and add to
  its Note: `A1b: <step>, <reason>`. Change nothing else in those ledgers:
  no other row, and no other cell of these rows. If a row has no fitting
  step, leave it, name it in the handoff note and in `for-owner.md`, and go
  on; the orchestrator stops the run on it.
- **Departures.** Check each departure from a card against the schema
  rules it touches (§6b's re-entry, §5's records) and record the knock-on
  (adjustment 2).
- **The mapping.** Write `W/drafts/execute.mapping.md`:
  - for each action, a table from every step, field, record and route to
    its groups and rows;
  - the same for each catalogue item and each drafted template and
    example;
  - **held items:** each addition to an adopted item or to the review
    drafts, with the item, the exact text, where it goes, and its groups
    and rows;
  - **renames:** each rename of a step that another ledger's rows cite,
    recorded as a held item;
  - the 24 rows and the step each now names;
  - the regression-scenario table and the `execution-stop` table;
  - every departure from the kit, with its reason;
  - each passage of draft agent wording beside owner-approved text;
  - the open questions.
- **Rows held for other workflows.** Each must name an existing step of
  that action in `K/framework.md` or `W/drafts/review.md`. Where none fits,
  make it `out-of-scope:<workflow> set` (for example
  `out-of-scope:complete set`), with the proposed action and step in its
  Note. List each such row in the mapping's held items for that workflow
  and in `for-owner.md`.
- **Consistency cross-check** (design D4). Check every drafted template
  and example against each other, against the drafted actions (yours and
  `W/drafts/review.md`'s) and against the ledger Write rules: the
  vocabularies, the entry kinds, the reach lists, the route names and the
  summaries. Fix any contradiction in your own drafts. Record each
  contradiction you cannot fix as a held item or a question. Record the
  check and its result in `progress.md`.
- **Checker.** `node bin/check-mapping.mjs execute --strict` and non-strict
  must both report 0 problems. Run `planning`, `frame`, `change` and
  `review`, normal and strict: change must report 0 and 0, frame 11 and
  11, and planning and review design D6's counts. If one does not, fix the
  execute draft or the 24 rows, not another ledger.
  `git diff --quiet d4fadebb -- openspec-kit2/` must exit 0.

Commit `draft-execute-workflow: S2 pass 4b`.

## Finish

- **progress.md.** One status line per pass, each "done (distiller,
  Claude Fable 5.1 high)", with its counts, in time order. Add the sample
  record and the cross-check record. Write a **handoff note for the
  auditor**:
  - the departures;
  - the open questions and your recommendations;
  - the 24 rows' steps, and any row left;
  - the groups you found hardest;
  - anything you shortened or would have checked in another sitting.

  Do not write a launch prompt: the audit's task is fixed in `C/sittings/`.
- **STATUS.** Update the execute row of `W/STATUS.md` and its "Next step"
  (S3, the audit).
- **Commit** `draft-execute-workflow: S2 done, passes 2b-4b`, and reply
  with the checker's counts (strict and non-strict, all five ledgers), the
  conflicts, the sample result, the cross-check result, the items and
  actions drafted, and the handoff note, in one fenced block.

You may modify only:

- `W/conversion/execute/`;
- `W/drafts/execute.md` and `W/drafts/execute.mapping.md` (new);
- `W/drafts/templates/`: new files, and the A1a-drafted examples that must
  change to match the drafted templates;
- the destination and Note cells of the 24 held rows in
  `W/conversion/change/ledger.md` and `W/conversion/frame/ledger.md`;
- the execute row and next step of `W/STATUS.md`;
- a §13 erratum in `W/docs/mapping-brief.md`, only if the method itself
  needed a change, saying why.

Do not modify anything under `openspec-kit2/` (`K/framework.md`,
`K/schema/`, `K/templates/`, `K/bin/`), `W/bin/`, `W/drafts/review.md`,
`W/drafts/review.mapping.md`, A1a's drafted review and review-disposition
templates, `W/history/`, or any other file of another workflow's folder.
