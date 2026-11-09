# S2: review workflow, passes 2b, 3, 4a and 4b (distiller)

You are the **distiller** for the OSGK action mapping. This session is the
second of three sittings for the review workflow's four actions:
`review.planning`, `review.delivery`, `review.worker` and `review.dispose`.
The converter's S1 wrote the source set and the classified ledger.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`draft-review-workflow` (roadmap `action-framework-conversion`, item A1a).
Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target `draft-review-workflow`,
  authorized entry `osgk-change-execute`. Provenance: the owner approved this
  change's plan and its execution at Plan Review
  (`openspec/changes/draft-review-workflow/plan-review.md`). That approval
  covers this task text and its model pair. The owner waived a separate
  verbatim approval of the text.
- **Do only this task.** Do not run the Execute workflow's own lifecycle:
  do not tick `tasks.md`, write the change's `evidence.md` or hand off to
  Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Never modify the kit's normative text.
- **Owner decisions.** You recommend; the owner decides. Put every conflict
  and open question in `for-owner.md` with your recommendation, and go on
  with the rest. Do not ask.
- **Committing.** Commit only on branch `change/draft-review-workflow`. Do
  not amend, rebase or reset.

## Paths and reading

- Work from the worktree root. W is
  `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
  and C is `openspec/changes/draft-review-workflow/`. Run W's scripts from W.
  The kit is this worktree at base `9fd9aedd`, read-only.
- **Read first,** in this order:
  1. `W/docs/mapping-brief.md` in full: §9, "The compressed shape" and its
     four adjustments, then §13 errata last;
  2. `W/STATUS.md`;
  3. `K/schema/action-schema.md`;
  4. `W/docs/principles.md`;
  5. `C/proposal.md` and `C/design.md`, above all D4 and D5;
  6. `W/conversion/review/progress.md`, above all the converter's handoff
     note.
- **Then read:**
  - `K/framework.md`'s four review action cards, the producing actions'
    self-check review steps, the shared `review.*` rules, the
    `change-ledger` and `idea-ledger` items, the `reviewer` profile and the
    `reviewer-dispatch` command;
  - `K/templates/change-ledger/` and `K/templates/idea-ledger/disposition.md`;
  - `W/HANDOFF.md` §c items 7, 11, 14, 29, 30 and 43;
  - KM-11 in `W/history/adopted-drafts/change.mapping.md`.
- **Models for format and depth:**
  - `W/history/adopted-drafts/change.md` and `change.mapping.md`;
  - `W/conversion/change/distillation.md`, `audit.md` and `for-owner.md`.
- **Do not read** `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

## Held groups you must cite or absorb

The earlier distillations hold these groups for the review actions. Pass 3
cites or absorbs each one and says which (adjustment 1). The checker warns
about any held row that the review distillation does not cite.

- **planning** (18 rows, `W/conversion/planning/distillation.md`):
  - G37 (7): R45f, R525b, R530b, R538b, R802a, R802b, R835;
  - G28 (7): R68c, R72, R78b, R804, R834, R837, R851;
  - G35 (1): R146d;
  - G92+G37 (1): R601d;
  - G38 (2): R602b, R697;
- **frame** (81 rows, `W/conversion/frame/distillation.md`):
  - G62 (8): R623, R732, R1730a, R1730b, R1774b, R1833, R1834, R1874a;
  - G63 (71): R725b, R1258, R1284, R1285, R1286, R1287, R1289a, R1299, R1300, R1301, R1302, R1306, R1307, R1308, R1309, R1310, R1311, R1312, R1313, R1314, R1315, R1316, R1317, R1318, R1319, R1320, R1321, R1322, R1323, R1324, R1325, R1326, R1327, R1330, R1332, R1333, R1334, R1335, R1336, R1337, R1338, R1340, R1341, R1342, R1343, R1344, R1345, R1346, R1350, R1351, R1352, R1353, R1354, R1359, R1360, R1361, R1362, R1363, R1365, R1366, R1374, R1378, R1382, R1389, R1395, R1400, R1401, R1402, R1806a, R1836, R1980;
  - G63+G61 (2): R1835a, R1835b;
- **change** (36 rows, `W/conversion/change/distillation.md`):
  - G15 (18): R4b, R9a, R40d, R59b, R79c, R84a, R86a, R88a, R89a, R91c, R96c, R98b, R99c, R104c, R116a, R118b, R120a, R129b;
  - G16 (16): R28e, R52, R53b, R53d, R59c, R73b, R100a, R108c, R119b, R120b, R120c, R125, R131c, R136a, R139c, R329;
  - G14 (1): R322b;
  - no group (1): R439c. It is held in KM-11 of `W/history/adopted-drafts/change.mapping.md`.

The shared rules' groups (planning G34, G51, G52; frame G26 to G29; change
G27, G31) are already adopted in `K/framework.md`. A review row that adds
to one of them becomes a named held item (design D4), not an edit.

## The sitting

**Finish and commit each part before you start the next.** In passes 3 and
4b, read the rows, not your own earlier text. A fresh auditor will check
both.

### Part 1. Pass 2b (classify the rest)

As brief §9 states it:

- **Settle every `review:` row.** Declare each new id in
  `W/conversion/review/catalogue-additions.md`: id, one-paragraph
  definition, and the rows it comes from. Expected: `command:execution-stop`
  (item 30), and any helper or fact the rows need that no catalogue
  declares.
- **Conflicts.** Raise a conflict `C<n>` in `W/conversion/review/for-owner.md`
  only where two kit statements contradict each other, or a kit duty has no
  home in the owner's design.
- **The sample.** Draw a seeded random sample of about one row in twenty of
  the converter's unmarked rows, excluding split parents and heading rows.
  Read each row against the kit, and record the seed, the row ids and every
  correction in `progress.md`. Also check every judgment call the converter
  named.

Checker: `node bin/check-mapping.mjs review` must report 0 problems.
Commit `draft-review-workflow: S2 pass 2b`.

### Part 2. Pass 3 (distil)

Write `W/conversion/review/distillation.md` under brief §8, in the change
distillation's format:

- every row with an action, rule, fact, information, command, profile or
  preamble destination is in exactly one group;
- rows held for other workflows (`change.execute`, `change.complete`,
  `idea.*`, `routing-layer:`) are grouped as held;
- a group that adds to an item already in `K/framework.md` names that item
  and states only what the item does not already say, as a held item
  (adjustment 3);
- every cut goes in the group's **Cut** line.

Checker 0 problems. Commit `draft-review-workflow: S2 pass 3`.

### Part 3. Pass 4a (catalogue drafts and templates)

- **Catalogue items.** Write `W/drafts/review.md` with the new catalogue
  items the groups call for, in `K/framework.md`'s catalogue format:
  - every field filled, `Kit source` naming the groups, `Status: draft`;
  - the surviving statements' wording, shortened only by cutting;
  - every condition kept.

  Agent-read fields (Purpose, steps, routes, definitions) carry no dates,
  attributions, draft tags, ids of rows or history; those go in Notes and
  Kit source.
- **Templates.**
  - **Item 11:** rewrite the one sentence at
    `K/templates/change-ledger/review.md` line 33 so it no longer reads as
    an edit to a committed line. The disposition is written in
    `review.dispose`'s own entry.
  - **Item 7:** add the `of:` line, which names what the review reviewed
    (entry numbers, or the artifact entry and version).
  - **Items 14 and 30:** write `K/templates/change-ledger/disposition.md`,
    modelled on `K/templates/idea-ledger/disposition.md`, for
    `review.dispose`'s disposition entry.
  - **Examples:** change the matching files under
    `K/templates/examples/change-ledger/` only where they would otherwise
    contradict the templates.
- **Held items.** The disposition entry itself is an entry of the adopted
  `change-ledger` item. Write it as a named held item, with its exact text,
  for A4b to adopt.

Commit `draft-review-workflow: S2 pass 4a`.

### Part 4. Pass 4b (action drafts and mapping)

- **The actions.** Write the four review actions in `W/drafts/review.md`
  in `K/framework.md`'s action format (schema §10 is the worked example),
  starting from the cards: every step, field, record and route. Do not
  edit `K/framework.md`. `review.dispose` must carry item 30:
  - one route to the earliest reach;
  - the `overtaken` resolution;
  - the round limit;
  - the coverage set on correction routes;
  - the disposition entry;
  - `command:execution-stop` on the routes that reach the plan or earlier.

  It must also carry item 43 (a): one sentence that it routes an owner
  need to the earliest action whose stop can ask it, and where the
  resolution of a line routed to `idea.propose-sequence`'s single change
  path is recorded. Leave the routing side to A6.
- **Item 29.** Decide nothing. In `for-owner.md`, state the weak point:
  `change.write`'s task decomposition, order and proof are choices no
  owner approves. Give the options (covered by `review.planning`'s
  judgments as they stand; a named judgment added to `review.planning`;
  the design fixes them in advance), and your recommendation with its
  reason. Where `review.planning`'s draft depends on the answer, draft your
  recommendation and mark the step in the mapping as pending the owner.
- **Departures.** Check each departure from a card against the schema rules
  it touches (§6b's re-entry, §5's records) and record the knock-on
  (adjustment 2).
- **The mapping.** Write `W/drafts/review.mapping.md`:
  - for each action, a table from every step, field, record and route to
    its groups and rows;
  - the same for each catalogue item and each template change;
  - **held items:** each addition to an adopted item, with the item, the
    exact text, where it goes, and its groups and rows;
  - **renames:** each rename of a step that another ledger's rows cite,
    recorded as a held item;
  - every departure from the kit, with its reason;
  - the open questions.
- **Rows held for other workflows.** Each must name an existing step of
  that action in `K/framework.md`. Where none fits, make it
  `out-of-scope:<workflow> set` (for example `out-of-scope:execute set`),
  with the proposed action and step in its Note. List each such row in the
  mapping's held items for that workflow and in `for-owner.md`.
- **Checker.** `node bin/check-mapping.mjs review --strict` and non-strict
  must both report 0 problems. Run `planning`, `frame` and `change`, normal and strict:
  each must report design D6's problem counts. If one does not, fix the
  review draft, not the other ledger.

Commit `draft-review-workflow: S2 pass 4b`.

## Finish

- **progress.md.** One status line per pass, each "done (distiller,
  Claude Fable 5.1 high)", with its counts in time order. Add the sample
  record. Write a **handoff note for the auditor**:
  - the departures;
  - the open questions and item 29's recommendation;
  - the groups you found hardest;
  - anything you shortened or would have checked in another sitting.

  Do not write a launch prompt: the audit's task is fixed in `C/sittings/`.
- **STATUS.** Update the review row of `W/STATUS.md` and its "Next step"
  (S3, the audit).
- **Commit** `draft-review-workflow: S2 done, passes 2b-4b`, and reply
  with the checker's counts (strict and non-strict), the conflicts, the
  sample result, the items and actions drafted, and the handoff note, in
  one fenced block.

You may modify only:

- `W/conversion/review/`;
- `W/drafts/review.md` and `W/drafts/review.mapping.md` (new);
- `K/templates/change-ledger/review.md`;
- `K/templates/change-ledger/disposition.md` (new);
- `K/templates/examples/change-ledger/` (as above);
- the review row and next step of `W/STATUS.md`;
- a §13 erratum in `W/docs/mapping-brief.md`, only if the method itself
  needed a change, saying why.

Do not modify `K/framework.md`, `K/schema/`, `K/bin/`, `W/bin/`, another
workflow's folder or `W/history/`.
