# Draft the execute workflow

## Why

Roadmap `action-framework-conversion` item A1b drafts the execute workflow.
`openspec-kit2/framework.md` has only thin cards for `change.execute` and
`execute.worker`, and two other ledgers hold 24 rows waiting for those
cards' steps: change rows R225 to R248 except R236 (23 rows) and frame row
R475b. They are the change ledger's 23 strict problems and the frame
ledger's one extra strict problem. The A3 fold answer, item 9 (verify, not
redo) and item 31 (re-entry with a revised plan) also wait on this item.
The review workflow (A1a) is drafted; execute is next.

## What Changes

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. The mapping method is
`W/docs/mapping-brief.md` §9 in its compressed shape, with the four
adjustments of `roadmaps/action-framework-conversion/conversion-process.md`.

- **The execute ledger and drafts.** A new mapping workflow, `execute`,
  under `W/conversion/execute/`: the source set, the ledger, the
  distillation, the catalogue additions, the progress record, the audit
  and the for-owner sheet. It produces `W/drafts/execute.md`,
  `W/drafts/execute.mapping.md` and drafted templates and examples under
  `W/drafts/templates/`. They hold `change.execute` and `execute.worker` to
  the standard of the review drafts:
  - steps, routes and records;
  - cited rules;
  - catalogue items;
  - templates;
  - a mapping from every element to its groups and rows.
- **What the drafts must settle** (HANDOFF §c item numbers):
  - **the 24 held rows.** Each row's `step:*` gets a drafted step label.
    This is the only edit to the change and frame ledgers: the destination
    and Note of those 24 rows. Change strict goes from 23 to 0, and frame
    strict drops by one;
  - **item 8:** `task` as a property on evidence;
  - **item 9:** on re-entry, work for a task with drafted evidence and no
    passing verification is verified, not redone;
  - **item 31:** re-entry with a revised plan (what stays and what is
    reverted, under the tasks entry's two writers), and the kit's rows on
    stopping a run checked against `execution-stop`;
  - **the A3 fold answer (6):** the `verify-units` result is the evidence
    entry's Verification section, in the same run and commit. The example
    evidence entry for task 2 and timeline entry 11 are brought into line
    with it;
  - **item 14, execute part:** the evidence result vocabulary is declared;
  - **item 43 (b):** template lines for the evidence result vocabulary, and
    a tasks template with a Documentation section, shared with the
    runtime's C1;
  - **item 7, execute pair:** the blocker entry (A1a's held item H-K3)
    names what it blocks, and its disposition names the blocker;
  - **the documentation-family criteria assigned to execution** (archived
    packet `2026-10-28-documentation-family-authoring-in-planning`, parts 3
    and 5): a draft is carried through to delivery, and each referring
    document is checked against its planned treatment. The mapping records
    which step meets each of the packet's four regression scenarios, or
    why one belongs to another action;
  - **other ledgers' held rows:** pass 3 cites or absorbs every row that
    the planning, frame, change and review ledgers hold for
    `change.execute` and `execute.worker`. Counted at base, these are 59
    rows, listed by group in design D4. The planning meaning estimated
    "about 70" from the review ledger; the review ledger's share is 4, and
    the count above is the exact one;
  - **drift register:** the first sitting adds Notes to the register
    entries named for A1b's pass 0, as A1a did. Counted at base, five entries name A1b; the
    planning meaning said four (design D3).
- **Templates, drafted.** Each changed or new template or example is
  written whole under `W/drafts/templates/`, and each is a held item for
  A4b. Nothing under `openspec-kit2/` changes.
- **Sittings dispatched without the owner.** The Execute orchestrator runs
  three sittings and up to two remediation sessions in order, each launched
  through `session-handoff.mjs start --work` from a fixed task file in
  this change's `sittings/` folder (design D1, D2). The owner's execution
  approval of this plan approves those task files verbatim, as Plan Review
  presents them at the reviewed commit, and their model pairs. The
  separate ask before each launch stays waived. The orchestrator waits
  under the owner's polling rule (design D2 step 4).
- **Records.** Each sitting records its commits in
  `W/conversion/execute/progress.md`. The orchestrator records each exact
  launch command and model in this change's `evidence.md`. HANDOFF §c and
  STATUS get A1b's marks and a short section.

No adoption into `framework.md` or the K templates: that is A4b. Additions
to items already in `framework.md`, and to the review drafts, are named
held items with their exact text (design D4).

## Origin

Roadmap `action-framework-conversion` item A1b, "Draft the execute
workflow", Proposed. Its dependency A1a is Done (archived change
`2026-11-09-draft-review-workflow`).

The owner launched the planner with: "Owner-approved session launch
(owner: "can you proceed with both the test and the new change in new
sessions?", Paseo session 860e6c8d, which showed the owner this prompt).
Requested: pi, claude-bridge/claude-opus-5-5 / high." That launch message
set the sitting models, the cost record and six A1a lessons. The planner
(source session `01a1c121-4e80-7459-b9d2-8eddc4005b0b`, main checkout)
presented the planning meaning with three points to confirm. The owner
then added: "and when orchestrating these agent sessions can you make sure
that we are not repeatedly polling unncessarily?" The planner answered
with the waiting rule in design D2 step 4. The owner confirmed the whole
with "approve." That confirmation covers:

- the outcome and the items above;
- the sittings and their models;
- the six lessons;
- the evidence, including the cost record;
- the boundaries;
- the waiting rule;
- the three points as recommended:
  - Change Complete records the cost record before archiving;
  - the pre-integration check log is kept out of the repository;
  - a constructed case, labelled as such, is acceptable for item 31's
    revised-plan re-entry.

**Factual corrections since the confirmation.** Neither changes the
confirmed meaning. Both counts were measured at base while writing this
plan:

- five register entries name A1b's pass 0, not four;
- the other ledgers hold 59 rows for the execute actions, not about 70.

**Constraints and predecessors:**

- A0 (`2026-11-02-move-conversion-kit-checkpoint`) registered the drift
  entries for A1b's pass 0 in `W/conversion/drift/register.md`.
- A3 (`2026-11-03-answer-conversion-open-questions`) gave answer (6), the
  `verify-units` fold.
- A4a (`2026-11-03-adopt-planning-frame-change-drafts`) left item 43 (b)
  to A1b and placed the documentation-family criteria in A1a and A1b.
- A1a (`2026-11-09-draft-review-workflow`) left H-K3 (the blocker entry)
  and item 7's execute pair to A1b, and decided the task standard
  (`work.delegation`, held item H-K8) that `next-tasks` cites.
- The other ledgers' locators refer to kit `main@64424a6f`. This item
  reads the execute sources at its base, `d4fadebb` (design D3).

**Packet scan.** None of the active improvement packets under
`improvements/bugs/` and `improvements/features/` is used or changed. They
concern the current kit, not the design drafts. The archived packet
`2026-10-28-documentation-family-authoring-in-planning` is read as a source
for the documentation-family criteria. It was dispositioned when it was
archived, and it stays unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. `openspec-kit2/` and the conversion workspace are
non-normative and govern nothing, so every accepted behaviour contract is
preserved and no delta files are created.

## Boundaries and non-goals

- Write only:
  - `W/conversion/execute/` (new);
  - `W/drafts/execute.md` and `W/drafts/execute.mapping.md` (new);
  - drafted templates and examples under `W/drafts/templates/`;
  - the destination and Note of the 24 held rows in
    `W/conversion/change/ledger.md` and `W/conversion/frame/ledger.md`;
  - the Notes of the five A1b entries in `W/conversion/drift/register.md`;
  - `W/STATUS.md` and `W/HANDOFF.md` §c;
  - this change folder.
- Do not touch:
  - anything under `openspec-kit2/`: adoption is A4b's;
  - `W/bin/` or `W/docs/`, except a §13 erratum of the brief by the
    distiller if the method needs one;
  - `W/drafts/review.md` and `W/drafts/review.mapping.md`: additions to
    them become held items;
  - any other row of another workflow's ledger, or any other file in
    another workflow's folder under `W/conversion/`;
  - the roadmap files;
  - the host model file;
  - the distributed kit (`.openspec-kit/`, `.agents/`);
  - any Windows host.
- Out of scope: A1c (complete), A6 (routing), and the planning and frame
  drift since `64424a6f` (A4b's sweep).

## Impact

Only the conversion workspace and this change folder change. No agent
behaviour changes, because no installed agent reads these files. The
framework site's `/drafts` view shows the execute draft after integration.

The zero-count proof applies to the execute workflow. After it, change
strict is 0 and frame strict is 11. The other counts stay as they are:

- planning: 7 problems in both modes, from source headings added since
  `64424a6f`;
- frame: 11 problems from sources added since `64424a6f`, which A4b's
  drift sweep takes.

## Evidence and Acceptance Plan

Results go in `evidence.md`, and command outputs go under `evidence/`. The
pre-integration check's log is the exception: it stays outside the
repository (design D2). Base counts are in design D6. No live
agent-behaviour check is planned.

### Automated Evidence

#### Automated Evidence 1: The execute mapping checks clean

- **Check:** from W, `node bin/check-mapping.mjs execute` and `--strict`.
- **Expected result:** 0 problems in both. Every warning is read and named
  in `evidence.md`.

#### Automated Evidence 2: The held rows are absorbed and the other mappings are no worse

- **Check:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame, change and review, after the last sitting.
  `git diff d4fadebb -- W/conversion/change/ledger.md
  W/conversion/frame/ledger.md` lists the changed rows.
- **Expected result:**
  - change: 0 problems, normal and strict (strict 23 at base);
  - frame: 11 problems, normal and strict (strict 12 at base);
  - planning: 7 problems in both modes;
  - review: 0 problems in both modes.

  The ledger diff touches only the 24 rows' destination and Note cells.
  Each changed warning count is named and explained by an execute draft
  element.

#### Automated Evidence 3: The framework and its front end check clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`.
- **Expected result:**
  - `git diff --quiet d4fadebb -- openspec-kit2/` exits 0;
  - `check-framework.mjs` exits 0 with every line `ok` (41, as at base);
  - `check-server.mjs` reports 0 problems. Its `/api/drafts` line lists
    the four review actions and the two execute actions, with 0 problems
    (4 actions at base).

  The orchestrator also runs these after each sitting (design D2 step 5).

#### Automated Evidence 4: The audit replays real execution

- **Check:** `W/conversion/execute/audit.md` from the fresh audit sitting.
  It replays A1a's own Execute run (archived change
  `2026-11-09-draft-review-workflow`) through the drafted chain:
  - S2 and S3 stopped and resumed;
  - the orchestrator stopped at task 4.2, and a fresh Execute session
    resumed. This tests item 9;
  - the Change Review round 1 correction re-entered Execute.

  No real revised-plan re-entry exists in A1a, so item 31 is walked on a
  constructed case, labelled as constructed. The audit also covers the
  coverage sample, drafts-to-rows and the cross-ledger check.
- **Expected result:** after remediation, no difference from the kit is
  unrecorded. Each one is a recorded departure, a finding marked
  remediated, or a minor finding left with its reason. The execute checker
  is still at 0.

#### Automated Evidence 5: The A1b items landed

- **Check:** for each item listed under "What the drafts must settle", the
  locator where it is settled: in the drafts, the drafted templates and
  examples, the mapping or the for-owner sheet.
- **Expected result:** each item has a locator. In particular:
  - each of the 24 rows names a step that exists in `W/drafts/execute.md`;
  - the drafted task 2 evidence entry and timeline entry 11 carry the
    `verify-units` result as the evidence entry's Verification section,
    and no separate `verify-units` review entry remains in them;
  - the drafted evidence template declares the result vocabulary and the
    `task` property;
  - a drafted tasks template has a Documentation section;
  - the mapping names the step meeting each documentation-family
    regression scenario;
  - each of the 59 held rows is cited or absorbed in the execute
    distillation.

#### Automated Evidence 6: Each sitting is recorded

- **Check:** for each sitting and remediation session run, its row in
  `W/conversion/execute/progress.md` and its record in `evidence.md`.
- **Expected result:**
  - `progress.md` names the sitting's commits;
  - `evidence.md` names the exact launch command, the requested pair, the
    helper's result and session id, the observed model, and the number of
    wait calls;
  - every requested pair matches design D1;
  - no sitting edited a path outside its permission, and where its task
    permits only some rows or cells of a file (`W/STATUS.md`, the drift
    register, the change and frame ledgers), it changed only those.

#### Automated Evidence 7: Boundaries held and validation passes

- **Check:** `git diff --name-only $(git merge-base HEAD main)`;
  `openspec validate draft-execute-workflow --strict`; the staged
  whitespace check against the merge-base.
- **Expected result:** only the Boundaries paths appear, validation passes,
  and the whitespace check exits 0.

#### Automated Evidence 8: Owner wording, consistency and the sheet

- **Check:** after R2, or after S3 or R1 when R2 is not needed, the
  orchestrator compares each owner-approved sentence the drafts carry
  with the owner's recorded words, by exact match. The sources are the
  owner answers in `W/conversion/execute/for-owner.md` and any earlier
  owner decision the drafts restate. It also reads S2's consistency
  cross-check in `progress.md`, S3's re-check in `audit.md`, and the
  current `for-owner.md`.
- **Expected result:**
  - every owner-approved sentence is carried word for word, with no
    optional word made firm or dropped and nothing added to it;
  - any agent wording beside it is marked as draft agent wording;
  - the cross-check reports no contradiction between the drafted
    templates, examples, actions and ledger Write rules;
  - `for-owner.md` keeps no pre-answer position as current.

#### Automated Evidence 9: Cost record

- **Check:** at Change Complete, before the real archive, from each Pi
  session file of this change (design D8).
- **Expected result:** a table in `evidence.md` with, for each Pi session
  through Change Review:
  - turns, cacheRead, cacheWrite, output, peak context and compaction
    count;
  - the weighted cost, cacheRead×0.1 + cacheWrite×1.25 + output×5.

  The table also gives the total and its comparison with A1a's whole-item
  weighted total of about 26.75M, and names every session left out. This
  item is recorded after Change Review by design. Change Review reads it
  as planned, not missing.

### Human Acceptance

#### Human Acceptance 1: The owner reads the drafts

- **Observation or decision:** read `W/drafts/execute.md`,
  `W/drafts/execute.mapping.md`, the drafted templates and examples under
  `W/drafts/templates/` that A1b wrote or changed, and
  `W/conversion/execute/for-owner.md`. Decide whether the drafts say what
  the kit and your decisions say. Three points are named for you:
  - the re-entry rules: item 9's verify-not-redo, and item 31's
    revised-plan re-entry with the constructed case;
  - the `verify-units` fold in the evidence template and examples;
  - the documentation-family criteria in `change.execute`.
- **Expected result:** the owner accepts, or names corrections.
- **Timing:** After independent review.

### Pending real-use proof

The drafts are first used when A4b adopts them, and when C1's renderer and
C2's grouped view read them. Both are recorded as pending.
