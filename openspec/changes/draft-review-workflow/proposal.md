# Draft the review workflow

## Why

Roadmap `action-framework-conversion` item A1a drafts the review workflow.
Its four actions gate every later workflow, but `openspec-kit2/framework.md`
has only thin cards for them, written before the kit's review sources were
mapped. Runtime item C2 also waits on the `of:` shape of review lines that
this item settles. The planning, frame and change workflows have been
mapped and adopted; review is next.

## What Changes

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`. The mapping method is `W/docs/mapping-brief.md` §9 in its
compressed shape, with the four adjustments of
`roadmaps/action-framework-conversion/conversion-process.md`.

- **The review ledger and drafts.** A new mapping workflow, `review`, under
  `W/conversion/review/`: the source set, the ledger, the distillation, the
  catalogue additions, the progress record, the audit and the for-owner
  sheet. It produces `W/drafts/review.md` and `W/drafts/review.mapping.md`.
  They hold `review.planning`, `review.delivery`, `review.worker` and
  `review.dispose` to the standard of the planning and change drafts:
  - steps, routes and records;
  - cited rules;
  - catalogue items;
  - a mapping from every element to its groups and rows.
- **What the drafts must settle** (HANDOFF §c item numbers):
  - item 7: `of:` on review lines, so each line names what it reviewed;
  - item 11: the one-sentence fix to `K/templates/change-ledger/review.md`
    line 33, which reads as an edit to a committed line;
  - item 29: a decision on the `change.write` weak point (task
    decomposition, order and proof are choices no owner approves). The
    owner makes it from the distiller's recommendation;
  - item 30: `review.dispose`'s single route to the earliest reach, the
    `overtaken` resolution, the round limit, the coverage set on correction
    routes, the disposition entry with its template, and the
    `execution-stop` command on routes that reach the plan or earlier;
  - item 14, the review part: declare `review.dispose`'s disposition
    entry, which has no template;
  - item 43 (a): one sentence on the `review.dispose` card about routing an
    owner need to the earliest action whose stop can ask it, and where a
    line resolved on `idea.propose-sequence`'s single change path is
    recorded. A6 takes the routing side.
- **Templates.** `K/templates/change-ledger/review.md` gets the item 11
  sentence and the item 7 `of:` line. A new
  `K/templates/change-ledger/disposition.md` holds the disposition entry.
  The matching examples under `K/templates/examples/change-ledger/` change
  only where the templates would otherwise contradict them.
- **Sittings dispatched without the owner.** The Execute orchestrator runs
  three sittings and up to two remediation sessions in order, each
  launched through `session-handoff.mjs start --work` from a fixed task
  file in this change's `sittings/` folder (design D1, D2). The owner's
  approval of this plan approves those task files and their model pairs.
  The owner waived the separate word-for-word approval of each task
  (design D2).
- **Records.** Each sitting records its commits in
  `W/conversion/review/progress.md`. The orchestrator records each exact
  launch command and model in this change's `evidence.md`. HANDOFF §c and
  STATUS get A1a's marks and a short section.

No adoption into `framework.md`: that is A4b. Additions to items already in
`framework.md` are named held items with their exact text (design D4).

## Origin

Roadmap `action-framework-conversion` item A1a, "Draft the review
workflow", Proposed. Its dependency A3 is Done (archived change
`2026-11-03-answer-conversion-open-questions`). The item's primary
real-use proof is the source of the evidence below: "The checker is at
zero for the workflow, in normal and strict modes. The independent audit
replays a real request through the drafted chain and finds no unrecorded
difference from the kit. The owner reads the drafts." The owner confirmed the protected
meaning with "Okay, I approve." in planner source session `01a1bd4b`
(Paseo agent `4e372366`). That meaning covers the outcome, the sittings and
their models, the change overlay, the evidence and the boundaries. The
owner also approved this planner's launch. In this session the owner
waived the word-for-word approval of each sitting's task: "If I pre-approve
it in the plan, I shouldn't have to approve it again." That is recorded as
waived, not passed.

**Constraints and predecessors:**

- A0 (`2026-11-02-move-conversion-kit-checkpoint`) registered seven drift
  entries for A1a's pass 0 in `W/conversion/drift/register.md`.
- A4a (`2026-11-03-adopt-planning-frame-change-drafts`) adopted the
  planning, frame and change drafts and left item 43 (a) to A1a.
- The other ledgers' locators refer to kit `main@64424a6f`. This item reads
  the review sources at its base, `9fd9aedd` (design D3).

**Packet scan.** The seven active packets under `improvements/bugs/` and
`improvements/features/` were checked by title and scope. None is used,
and none is changed. The nearest, `bugs/persist-isolated-review-results`,
concerns the current kit's review helper, not the design drafts.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. `openspec-kit2/` and the conversion workspace are
non-normative and govern nothing, so every accepted behaviour contract is
preserved and no delta files are created.

## Boundaries and non-goals

- Write only:
  - `W/conversion/review/` (new);
  - `W/drafts/review.md` and `W/drafts/review.mapping.md` (new);
  - the Notes of the seven A1a entries in `W/conversion/drift/register.md`;
  - `W/STATUS.md` (the review row, next step, the checkpoint line and an
    A1a section) and `W/HANDOFF.md` (the §c marks);
  - `K/templates/change-ledger/review.md`,
    `K/templates/change-ledger/disposition.md` (new) and their examples;
  - this change folder.
- Do not touch:
  - `K/framework.md` or `K/schema/` (A4b);
  - `K/bin/`, `W/bin/` or `W/docs/` (except a §13 erratum of the brief by
    the distiller, if the method needs one);
  - another workflow's folder under `W/conversion/`;
  - the roadmap files;
  - the host model file;
  - the distributed kit (`.openspec-kit/`, `.agents/`);
  - any Windows host.
- Out of scope: A6 (routing), A1b (execute), A1c (complete), and the drift of
  the other ledgers since `64424a6f` (A4b's sweep).

## Impact

Only `openspec-kit2/templates/`, the conversion workspace and this change
folder change. No agent behaviour changes, because no installed agent reads
these files. The framework site's `/drafts` view shows the review draft
after integration.

The zero-count proof applies to the review workflow. The other ledgers do
not report zero at base:

- planning and frame: requirements added to their sources after `64424a6f`
  have no rows (planning 7 problems; frame 3, and 4 strict). A4b's drift
  sweep takes them.
- change, strict: 23 problems, the rows held for `change.execute` (A1b).

This change leaves those counts as they are.

## Evidence and Acceptance Plan

Results go in `evidence.md` and command outputs under `evidence/`. Base
counts are in design D6. No live agent-behaviour check is planned.

### Automated Evidence

#### Automated Evidence 1: The review mapping checks clean

- **Check:** from W, `node bin/check-mapping.mjs review` and `--strict`.
- **Expected result:** 0 problems in both. Every warning is read and named
  in `evidence.md`.

#### Automated Evidence 2: The other mappings are no worse

- **Check:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame and change, after the last sitting.
- **Expected result:** each problem count equals design D6. Each changed
  warning count is named and explained by a review draft element.

#### Automated Evidence 3: The framework and its front end check clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`.
- **Expected result:** `check-framework.mjs` exits 0 with every line `ok`
  (41 at base); `check-server.mjs` reports 0 problems, and its
  `/api/drafts` line lists the four review actions with 0 problems (0
  actions at base).

#### Automated Evidence 4: The audit replays a real request

- **Check:** `W/conversion/review/audit.md` from the fresh audit sitting.
  It replays the review history of archived change
  `2026-11-03-adopt-planning-frame-change-drafts` through the drafted chain:
  Plan Review rounds, Change Review rounds, the correction routed back to
  the plan, and the owner's blocker correction. It also covers the
  coverage sample, drafts-to-rows and the cross-ledger check.
- **Expected result:** after remediation, no difference from the kit is
  unrecorded. Each one is a recorded departure, a finding marked
  remediated, or a minor finding left with its reason. The review checker
  is still at 0.

#### Automated Evidence 5: The A1a items landed

- **Check:** for items 7, 11, 14 (review part), 29, 30 and 43 (a), the
  locator in the drafts, templates or for-owner sheet where each is
  settled. Use `grep` for the `of:` line and the replaced item 11 sentence
  in the review template; the disposition template file; the
  `execution-stop` command; `overtaken`; the round limit; the item 43 (a)
  sentence. For item 29, the owner's recorded decision.
- **Expected result:** each item has a locator, and the old item 11
  sentence returns 0.

#### Automated Evidence 6: Each sitting is recorded

- **Check:** for each sitting and remediation session run, its row in
  `W/conversion/review/progress.md` and its record in `evidence.md`.
- **Expected result:**
  - `progress.md` names the sitting's commits;
  - `evidence.md` names the exact launch command, the requested pair, the
    helper's result and session id, and the observed model;
  - every requested pair matches design D1;
  - no sitting edited a path outside its permission.

#### Automated Evidence 7: Boundaries held and validation passes

- **Check:** `git diff --name-only $(git merge-base HEAD main)`;
  `openspec validate draft-review-workflow --strict`; the staged
  whitespace check against the merge-base.
- **Expected result:** only the Boundaries paths appear, validation passes,
  and the whitespace check exits 0.

### Human Acceptance

#### Human Acceptance 1: The owner reads the drafts

- **Observation or decision:** read `W/drafts/review.md`,
  `W/drafts/review.mapping.md`, the two templates and
  `W/conversion/review/for-owner.md`, and decide that the drafts say what
  the kit and your decisions say.
- **Expected result:** the owner accepts, or names corrections.
- **Timing:** After independent review.

### Pending real-use proof

The drafts are first used when A4b adopts them and C1's renderer and C2's
grouped view read them. Both are recorded as pending.
