# Draft the complete workflow

## Why

Roadmap `action-framework-conversion` item A1c drafts `change.complete`,
the complete workflow's one action and the last of the thirteen actions
without a draft. Its card in `openspec-kit2/framework.md` is thin, while
the other five ledgers hold 53 rows for it. HANDOFF §c items 32 (the
complete workflow) and 34 (`sequence-status` as a condition) wait on this
draft, and the review and execute drafts leave questions for it.

## What Changes

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. The mapping method is
`W/docs/mapping-brief.md` §9 in its compressed shape, with the
adjustments in `roadmaps/action-framework-conversion/conversion-process.md`
(five since 2026-11-09; the fifth is the distiller's consistency
cross-check).

- **The complete ledger and drafts.** A new mapping workflow, `complete`,
  under `W/conversion/complete/`: the source set, the ledger, the
  distillation, the catalogue additions, the progress record, the audit
  and the for-owner sheet. It produces `W/drafts/complete.md`,
  `W/drafts/complete.mapping.md` and any drafted templates and examples
  under `W/drafts/templates/`. They hold `change.complete` to the standard
  of the review and execute drafts:
  - steps, routes and records;
  - cited rules;
  - catalogue items;
  - templates;
  - a mapping from every element to its groups and rows.
- **What the drafts must settle** (HANDOFF §c item numbers):
  - **item 32:** acceptance as the one stop; the realized question read
    against derived statuses; success measures that need real use
    recorded pending;
  - **item 34, A1c's part:** the realized question reads the derived
    statuses only through `sequence-status`, as a condition, not an
    option. The helper itself stays C2's;
  - **other ledgers' held rows:** pass 3 cites or absorbs every row that
    the planning, frame, change, review and execute ledgers hold for
    `change.complete`. Counted at base, these are 53 rows, listed by group
    in design D4;
  - **questions the other drafts leave pending A1c** (design D4): whether
    the archived-change recovery remains (execute mapping Q6 and
    assumption A2, departure D4; review assumption A3, departure D5);
    item 7's pair "acceptance reading evidence per done item" (review
    mapping); and the archived own-branch admission rows the execute
    mapping holds for A1c. Each is settled in the drafts or put to the
    owner;
  - **drift register:** the first sitting adds Notes to the register
    entries named for A1c's pass 0. Counted at base, three entries name
    A1c (design D3).
- **Templates, drafted.** Each changed or new template or example is
  written whole under `W/drafts/templates/`, and each is a held item for
  A4b. Nothing under `openspec-kit2/` changes.
- **Sittings dispatched without the owner.** The Execute orchestrator runs
  three sittings and up to two remediation sessions in order, then, on
  the owner's feedback FB1 after Change Review, the restructure session R3
  (layout only, design D4). Each is launched
  through `session-handoff.mjs start --work` from a fixed task file in
  this change's `sittings/` folder (design D1, D2). The owner's execution
  approval of this plan approves those task files verbatim, as Plan Review
  presents them at the reviewed commit, and their model pairs. The
  separate ask before each launch stays waived. The orchestrator waits
  under the owner's session rules (design D2 step 4), and archives each
  sitting once it passes its check (design D2 step 6, the owner's choice
  at Plan Review).
- **Records.** Each sitting records its commits in
  `W/conversion/complete/progress.md`. The orchestrator records each exact
  launch command and model in this change's `evidence.md`. HANDOFF §c and
  STATUS get A1c's marks and a short section.

No adoption into `framework.md` or the K templates: that is A4b. Additions
to items already in `framework.md`, and to the review and execute drafts,
are named held items with their exact text (design D4). The inventory of
helpers and code is A1d's, not this item's.

## Origin

Roadmap `action-framework-conversion` item A1c, "Draft the complete
workflow", Proposed. Its dependency A1b is Done (archived change
`2026-11-09-draft-execute-workflow`).

The owner asked "Start a1c" in source session
`01a1c2a9-4c1a-71d0-b181-e8345624ad41` (Paseo agent `bba6eb26`, the A1b
Change Complete session, in the `draft-execute-workflow` worktree). The
planner there presented the planning meaning. The owner then asked to
review the model choices and the session rules: "I want to approve exactly
which models are chosen", and "ensure that the agents are using the OSGK
helper to automatically orchestrate the sessions that are needed, and that
we don't have sessions that are continuously polling". The planner
answered with the model table and session rules in design D1 and D2. The
owner confirmed both with "Approve" on 2026-11-10. That confirmation
covers:

- the outcome and the items above;
- the shape: A1b's plan, with the Execute orchestrator dispatching S1, S2
  and S3, and R1 and R2 only if needed; an owner stop for the sheet's
  questions; the sitting task files approved verbatim with the plan;
- the proof: the `complete` checker at 0 problems, the other ledgers no
  worse, the K checks, the audit's replay of the real A1b Change Complete
  run, the cost record, and the owner's read of the drafts;
- the boundaries below;
- the sizing: the draft alone for items 32 and 34 was the smallest outcome
  considered; the held rows and drift entries are kept because they are
  assigned to A1c; a single sitting was rejected because the audit must be
  independent; a second replay case was removed; the cost record was
  kept;
- the model table and the session rules (design D1 and D2).

The source session ran the creation check (clear) and the bootstrap
preflight (ready, OpenSpec 1.14.1), and created this workspace from `main`
at `5dde84e5`. It launched this planner with the owner's "Approve".

**Factual corrections since the confirmation.** None changes the confirmed
meaning. Each was measured at base while writing this plan:

- **The base is `d359e0e3`, not `5dde84e5`.** While this plan was being
  written, the change branch was fast-forwarded to `main` at `d359e0e3`,
  which integrates the archived change
  `limit-governance-reminder-to-owner-messages`. That change touches no
  file of the complete source set, nothing under W or K, and no mapping
  count. The owner accepted the new base ("i fixed a bug in osgk please
  continue", 2026-11-10).
- **53 held rows, not 9, 46, 14, 26 and 10.** The launch named mention
  counts per ledger. The rows are planning 2, frame 17, change 9, review
  16 and execute 9.
- **Three register entries, not two.** Besides the two entries the launch
  named, `2026-10-28-enforce-whitespace-at-checkpoint` registers for A1c
  the complete skill's whitespace check and the `change-completion`
  requirement "Completion corrects only proven meaning-preserving
  formatting".
- **The frame checker reports 16 problems at base, not A1b's 11.** The
  five new ones are `harness-workspaces.md` and `governed-work` headings
  added since A1b; they belong to A4b's drift sweep.

**Owner decision since the confirmation (Plan Review round 1, RF1).** The
confirmed session rules said "Finished sessions are closed with the
helper's `close-source`". The helper closes only an idle planner or
executor of this change that a packet lists. Work sessions carry no
change label, so it cannot close the sittings, and Change Complete closes
no session (`harness-workspaces.md`, "Host memory admission" and "Work
sessions"). Plan Review put three options to the owner. The owner chose
the second ("OK 2", 2026-11-10): the orchestrator archives its own
finished sittings with `paseo archive`, within the limits of design D2
("Closing sessions" and step 6). `close-source` stays the route for labelled planners and
executors. The record is in `plan-review.md`, round 1.

**Constraints and predecessors:**

- A0 (`2026-11-02-move-conversion-kit-checkpoint`) registered the drift
  entries for A1c's pass 0 in `W/conversion/drift/register.md`.
- A1a (`2026-11-09-draft-review-workflow`) left G32 (16 review rows) and
  item 7's acceptance pair to A1c, and drafted the `change-ledger` and
  `idea-ledger` items whole.
- A1b (`2026-11-09-draft-execute-workflow`) left G16 (9 execute rows),
  question Q6 and the archived own-branch admission rows to A1c.
- The change mapping's KM-11 (`W/history/adopted-drafts/change.mapping.md`)
  holds the change ledger's 9 rows for A1c.
- The other ledgers' locators refer to kit `main@64424a6f`. This item
  reads the complete sources at its base, `d359e0e3` (design D3).

**Packet scan.** None of the active improvement packets under
`improvements/bugs/` and `improvements/features/` is used or changed. They
concern the current kit, not the design drafts:
`persist-isolated-review-results`, `add-bounded-cheap-classifier`,
`area-based-test-selection`, `cross-platform-line-endings`,
`domain-packs`, `guard-bulk-rewrite-commands`, `live-check-design-lessons`
and `optimize-harness-context-compaction`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. `openspec-kit2/` and the conversion workspace are
non-normative and govern nothing, so every accepted behaviour contract is
preserved and no delta files are created.

## Boundaries and non-goals

- Write only:
  - `W/conversion/complete/` (new);
  - `W/drafts/complete.md` and `W/drafts/complete.mapping.md` (new);
  - drafted templates and examples under `W/drafts/templates/`;
  - the destination and Note cells of the 53 held rows in the planning,
    frame, change, review and execute ledgers, only as design D4 permits;
  - the Notes of the three A1c entries in `W/conversion/drift/register.md`;
  - `W/STATUS.md` and `W/HANDOFF.md` §c;
  - this change folder.
- Do not touch:
  - anything under `openspec-kit2/`: adoption is A4b's;
  - `W/bin/` or `W/docs/`, except a §13 erratum of the brief by the
    distiller if the method needs one;
  - `W/drafts/review.md`, `W/drafts/review.mapping.md`,
    `W/drafts/execute.md` and `W/drafts/execute.mapping.md`: additions to
    them become held items;
  - any other row of another workflow's ledger, or any other file in
    another workflow's folder under `W/conversion/`;
  - the roadmap files;
  - the host model file;
  - the distributed kit (`.openspec-kit/`, `.agents/`);
  - any Windows host.
- Out of scope: A1d (the helper and code inventory), A6 (routing), and the
  planning and frame drift since `64424a6f` (A4b's sweep).

## Impact

Only the conversion workspace and this change folder change. No agent
behaviour changes, because no installed agent reads these files. The
framework site's `/drafts` view shows the complete draft after
integration.

The zero-count proof applies to the complete workflow. The other ledgers
stay as they are at base (design D6):

- planning: 7 problems in both modes, from source headings added since
  `64424a6f`;
- frame: 16 problems in both modes, from sources added since `64424a6f`,
  which A4b's drift sweep takes;
- change, review and execute: 0 problems in both modes.

## Evidence and Acceptance Plan

Results go in `evidence.md`, and command outputs go under `evidence/`. The
pre-integration check's log is the exception: it stays outside the
repository (design D2). Base counts are in design D6. No live
agent-behaviour check is planned.

### Automated Evidence

#### Automated Evidence 1: The complete mapping checks clean

- **Check:** from W, `node bin/check-mapping.mjs complete` and `--strict`.
- **Expected result:** 0 problems in both. Every warning is read and named
  in `evidence.md`.

#### Automated Evidence 2: The held rows are absorbed and the other mappings are no worse

- **Check:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame, change, review and execute, after the last sitting.
  `git diff d359e0e3 -- W/conversion/{planning,frame,change,review,execute}/ledger.md`
  lists the changed rows.
- **Expected result:**
  - planning: 7 problems in both modes;
  - frame: 16 problems in both modes;
  - change, review and execute: 0 problems in both modes.

  The ledger diff touches only the destination and Note cells of the 53
  held rows, as design D4 permits, and may be empty. Each changed warning
  count is named and explained by a complete draft element.

#### Automated Evidence 3: The framework and its front end check clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`.
- **Expected result:**
  - `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  - `check-framework.mjs` exits 0 with every line `ok` (41, as at base);
  - `check-server.mjs` reports 0 problems. Its `/api/drafts` line lists
    the review, execute and complete actions, 7 in all, with 0 problems
    (6 at base).

  The orchestrator also runs these after each sitting (design D2 step 5).

#### Automated Evidence 4: The audit replays a real completion

- **Check:** `W/conversion/complete/audit.md` from the fresh audit sitting.
  It replays A1b's real Change Complete run (design D7) through the drafted
  `change.complete`, from the acceptance stop to the archive and
  integration. The audit also covers the coverage sample, drafts-to-rows
  and the cross-ledger check.
- **Expected result:** after remediation, no difference from the kit is
  unrecorded. Each one is a recorded departure, a finding marked
  remediated, or a minor finding left with its reason. The complete
  checker is still at 0.

#### Automated Evidence 5: The A1c items landed

- **Check:** for each item listed under "What the drafts must settle", the
  locator where it is settled: in the drafts, the drafted templates and
  examples, the mapping or the for-owner sheet.
- **Expected result:** each item has a locator. In particular:
  - `owner-acceptance` is the action's one stop, and its ask carries the
    realized question for the last item of a sequence not dropped;
  - that question reads the derived statuses through `sequence-status`,
    stated as a condition;
  - the completion record marks each success measure that needs real use
    as pending;
  - each of the 53 held rows is cited or absorbed in the complete
    distillation;
  - each question pending A1c is settled, with its locator, or is on the
    for-owner sheet;
  - each of the three register entries has its A1c Note.

#### Automated Evidence 6: Each sitting is recorded

- **Check:** for each sitting and remediation session run, its row in
  `W/conversion/complete/progress.md` and its record in `evidence.md`.
- **Expected result:**
  - `progress.md` names the sitting's commits;
  - `evidence.md` names the exact launch command, the requested pair, the
    helper's result and session id, the observed model, and the number of
    wait calls;
  - every requested pair matches design D1;
  - each sitting that passed its check is archived by id, with the
    command, its result and `paseo ls --all` showing it archived (design
    D2 step 6);
  - no sitting edited a path outside its permission, and where its task
    permits only some rows or cells of a file (`W/STATUS.md`, the drift
    register, the five other ledgers), it changed only those.

#### Automated Evidence 7: Boundaries held and validation passes

- **Check:** `git diff --name-only $(git merge-base HEAD main)`;
  `openspec validate draft-complete-workflow --strict`; the staged
  whitespace check against the merge-base.
- **Expected result:** only the Boundaries paths appear, validation passes,
  and the whitespace check exits 0.

#### Automated Evidence 8: Owner wording, consistency and the sheet

- **Check:** after R2, or after S3 or R1 when R2 is not needed, the
  orchestrator compares each owner-approved sentence the drafts carry
  with the owner's recorded words, by exact match. The sources are the
  owner answers in `W/conversion/complete/for-owner.md` and any earlier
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

  The table also gives the total and its comparison with A1a's
  whole-item weighted total of about 26.75M and A1b's of about 36.60M,
  and names every session left out. This item is recorded after Change
  Review by design. Change Review reads it as planned, not missing.

#### Automated Evidence 10: The step restructure changes layout only

- **Check:** after R3, the orchestrator runs design D4's conservation
  check on `change.complete` at `ca511dbf` against `change.complete` and
  the two drafted rules at R3's final commit. It also diffs the complete
  ledger and the execute ledger from R3's start.
- **Expected result:**
  - every clause the check reports missing or new is listed in
    `W/conversion/complete/restructure.md` with its counterpart and class
    a, b or c, and nothing else differs;
  - `owner-acceptance`, `ready-to-archive`, `record-completion` and the
    Records show no difference;
  - in the complete ledger only the 34 rows' destination cells and step
    labels in Notes changed, and it still has 534 rows; in the other
    ledgers only step labels in the Notes of change R438, R444 and R446
    and execute R249, R255 and R257 changed;
  - complete at 0 problems, normal and strict, and the other ledgers at
    design D6's counts;
  - no new command or helper is cited.

  Whether each listed difference keeps the meaning is Change Review's
  judgment, and then the owner's at Human Acceptance 1.

  Automated Evidence 10 holds at the FB1 correction commit (task 10.2).
  The FB2 paragraph layout deliberately changes `owner-acceptance` and
  `ready-to-archive`, so Automated Evidence 10 is not rerun after it;
  Automated Evidence 11 proves that the layout changes nothing else.

#### Automated Evidence 11: The paragraph layout changes layout only

- **Check:** after task 11.1, the orchestrator runs
  `corrections/fb2/layout-check.mjs` from the FB1 correction commit to the
  FB2 commit on `W/drafts/complete.md`.
- **Expected result:**
  - after it removes exactly the listed lead phrases and list markers, and
    unbolds the five leads the text already had, the file is identical to
    the earlier one once runs of whitespace are single spaces;
  - every action field, record, route and step part, and every catalogue
    field but the three rules' Statements, parses identically;
  - Automated Evidence 8 still passes;
  - complete at 0 problems, normal and strict, and the other ledgers at
    design D6's counts, with no ledger file changed.

  Automated Evidence 11 holds at the FB2 commit (task 11.2). FB3 removes
  FB2's list markers, so Automated Evidence 11 is not rerun after it;
  Automated Evidence 12 proves that FB3 changes nothing else.

#### Automated Evidence 12: The paragraph lines change layout only

- **Check:** after task 12.1, the orchestrator runs
  `corrections/fb3/layout-check.mjs` from the FB2 review commit to the
  FB3 commit on `W/drafts/complete.md`.
- **Expected result:**
  - after it removes the backslash line breaks and restores the 24 list
    markers, the file is byte for byte identical to the earlier one;
  - every action field, record, route and step part, and every catalogue
    item, parses identically, and each step's text differs only by the
    breaks and markers;
  - Automated Evidence 8 still passes;
  - complete at 0 problems, normal and strict, and the other ledgers at
    design D6's counts, with no ledger file changed.

### Human Acceptance

#### Human Acceptance 1: The owner reads the drafts

- **Observation or decision:** read `W/drafts/complete.md`,
  `W/drafts/complete.mapping.md`, the drafted templates and examples under
  `W/drafts/templates/` that A1c wrote or changed, and
  `W/conversion/complete/for-owner.md`. Decide whether the drafts say what
  the kit and your decisions say. Three points are named for you:
  - acceptance as the one stop, with the realized question read through
    `sequence-status`;
  - pending success measures in the completion record;
  - the answers to the questions the review and execute drafts left
    pending A1c, above all the archived-change recovery.
- **Expected result:** the owner accepts, or names corrections.
- **Timing:** After independent review.

### Pending real-use proof

The drafts are first used when A4b adopts them, and when C1's renderer and
C2's grouped view and `sequence-status` helper read them. Both are recorded
as pending.
