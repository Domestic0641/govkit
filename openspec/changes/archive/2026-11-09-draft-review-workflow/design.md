# Design: draft-review-workflow

## Context

Roadmap A1a drafts the review workflow's four actions with the full mapping
method in its compressed shape: three sittings plus remediation. The owner
confirmed the meaning (proposal, Origin) and asked that the sittings run
without the owner's intervention, dispatched by the Execute orchestrator.
This design fixes the models, how the sittings are launched and checked,
what each may write, and where the owner still decides.

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder.

## Goals and non-goals

- **Goals:**
  - drafts of the four review actions, with their catalogue items, rule
    citations, templates and mapping, that check clean;
  - HANDOFF §c items 7, 11, 14 (review part), 29, 30 and 43 (a) settled,
    and the documentation-family criterion roadmap A4a places in A1a;
  - every sitting launched, checked and recorded by the orchestrator, with
    no owner step except the stops in D5.
- **Non-goals:**
  - adoption into `framework.md` or the K templates (A4b): nothing under
    `openspec-kit2/` changes;
  - routing (A6), execute (A1b) and complete (A1c) drafting;
  - the other ledgers' drift since `64424a6f` (A4b);
  - parser, checker or renderer code (C1).

## Decisions

### D1. Models and sessions

All slugs were checked against `paseo provider models pi` at planning time.
The `claude-bridge/` routes are the ones the kit's role files and every
earlier conversion change use. No substitute or fallback model is ever used.
Sonnet and DeepSeek are never used.

| Session | Model and thinking | How it starts |
| --- | --- | --- |
| Planner, presiding Stage 2 of both reviews | `claude-bridge/claude-opus-5-5`, high | this session; `planner` role |
| Plan Review Stage 1 | `claude-bridge/claude-opus-5-5`, medium | helper, `plan-reviewer` role |
| Execute orchestrator (`osgk-change-execute`) | `claude-bridge/claude-opus-5-5`, high | helper, `worker` role |
| S1: passes 0 to 2a (converter) | `claude-bridge/claude-opus-5-5`, medium | work launch, `C/sittings/s1-converter.md` |
| S2: passes 2b, 3, 4a, 4b (distiller) | `claude-bridge/claude-fable-5-1`, high | work launch, `C/sittings/s2-distiller.md` |
| S3: audit 5a and sheet 5b (fresh, fixes nothing) | `claude-bridge/claude-opus-5-5`, high | work launch, `C/sittings/s3-audit.md` |
| R1: audit remediation (only if the audit lists a material finding) | Fable 5.1 high if any material finding is labelled judgment by S3; otherwise Opus 5.5 medium | work launch, `C/sittings/r1-audit-remediation.md` |
| R2: owner answers (only if D5's stop needs it) | Opus 5.5 medium if every answer picks one of the sheet's listed options without new wording; otherwise Fable 5.1 high | work launch, `C/sittings/r2-owner-answers.md` |
| Change Review Stage 1 | `claude-bridge/claude-opus-5-5`, high | helper, `planner` role (`stage-1-change-review`) |
| Change Complete | `claude-bridge/claude-opus-5-5`, medium | helper, `completer` role |

`C/model-roles.yaml` replaces the host file's tiers. The host file names
Sonnet for the planner's first-line tier and for the worker, so the overlay
sets every named tier to Opus. It gives the worker role only
`osgk-change-execute` and adds a `completer` role for
`osgk-change-complete`, so Execute runs at high and Complete at medium. It
also sets `live-check` to Opus, though no live check is planned. The
helper's `profile` preview at planning time resolved each entry as the
table says.

Expected sessions: this planner, Plan Review Stage 1, the Execute
orchestrator, S1, S2, S3, zero to two remediation sessions, Change Review
Stage 1 and Change Complete. Each extra review round adds one reviewer
session on the same model.

### D2. Dispatch: launch, wait, check

The approved plan approves the sittings. Plan Review's stable return
presents the five task files in `C/sittings/` (`s1-converter.md`,
`s2-distiller.md`, `s3-audit.md`, `r1-audit-remediation.md`,
`r2-owner-answers.md`) at the reviewed commit, with the pairs in D1. The
owner's yes to execute approves those files verbatim and those pairs; that
yes and the commit are recorded in `plan-review.md`. After that approval,
the orchestrator never edits a task file. A needed change goes back
through Change Update and Plan Review.

The kit's rule that work-launch task text is approved verbatim before
launch (`governed-work` spec, "Work transitions launch with owner-approved
task text") is therefore met by that yes, and `evidence.md` records it as
passed, citing the commit and the files. The owner waived the separate
ask before each launch, model pair included: "If I pre-approve it in the
plan, I shouldn't have to approve it again." `evidence.md` records that
ask as waived, not passed. The orchestrator asks no further yes.

Each task file is complete as written:

- **Its frame.** It states the frame the session establishes: GOVERNED,
  this change, entry `osgk-change-execute`, with this plan's approval as
  provenance.
- **Its limits.** It states what the session may write and that it does
  not run Execute's own lifecycle.
- **No launch prompts.** The brief's §13 practice is that each sitting
  writes the next one's launch prompt. Here no sitting writes one, because
  the approved prompts are the fixed files. Each sitting writes its handoff
  note in `W/conversion/review/progress.md`, and the next task tells its
  session to read that note.

For each sitting, in order, the orchestrator does this:

1. **Before.** Confirm the worktree is clean on `change/draft-review-workflow`
   and record its tip `B`. Run the checkers the sitting's task names as its
   start state.
2. **Launch once** with the kit helper, with a Bash time limit of at least
   660 s:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --work \
     --task-file openspec/changes/draft-review-workflow/sittings/<file> \
     --model <D1 model> --thinking <D1 level> \
     --approval-source plan-confirmation \
     --owner-words "<the execution approval words recorded in plan-review.md>, approving the task files at <reviewed commit>; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again." \
     --handoff "openspec/changes/draft-review-workflow/design.md#d2-dispatch-launch-wait-check"
   ```

   Never run `start` again for the same sitting. The one exception is the
   kit's: once after `handoff-authority-or-identity-missing` or
   `model-choice-required`, with the missing arguments supplied from this
   plan. Any other result than `launched` stops the run (D5). Never use
   `paseo send`, and never start a sitting by a direct `paseo run`.
3. **Record** the exact command, the helper's JSON result (status, session
   id, requested pair) and the observed model from
   `paseo inspect <id> --json` in `evidence.md`. A requested or observed
   model that differs from D1 stops the run.
4. **Wait** read-only: repeat `paseo wait <id> --timeout 600 --json` until
   the session is idle. A sitting not idle after 8 hours stops the run;
   the orchestrator reports it and leaves the session as it is. The
   orchestrator never edits the worktree while a sitting runs.
5. **Check completion.** The sitting is done only when all of these hold:
   - its final commit, with the message its task names, is on the branch
     after `B`;
   - its `progress.md` row and handoff note are written;
   - the worktree is clean;
   - `git diff --name-only B HEAD` lists only paths its task permits;
   - the checkers its task names report their expected counts, normal and
     strict, as the task says;
   - the K checks, run by the orchestrator from K: `git diff --quiet
     9fd9aedd -- openspec-kit2/` exits 0, `check-framework.mjs` exits 0
     with 41 `ok` lines, and `check-server.mjs` reports 0 problems.

   An idle session that fails any check has failed. Leave it as it is,
   send it nothing, and stop the run.
6. **Leave** the finished session idle. Do not stop, archive or message it.

### D3. Sources at the item's base

The review ledger reads its sources at this change's base, `9fd9aedd`. The
roadmap item says pass 0 reads at the item's base. The other ledgers'
locators stay at `64424a6f`. Of the review set's six files (the plan-review
and change-review skills; the plan-review, change-review and governed-review
specs; `review-and-response.md`), only `review-and-response.md` changed in
that range: one hunk at line 327, the one-retry rule for `start`. S1
records the review ledger's commit in its `sources.txt` header and the
STATUS checkpoint line. On any row that reuses a `carry:` reading from a
ledger read at `64424a6f`, S1 checks the reading against that hunk.

Seven entries in A0's drift register (`W/conversion/drift/register.md`)
name A1a's pass 0. Three are held for A1a, A1b or A1c; four are absorbed
into a ledger and list edits to the review skills or specs in their reason.
Most of what they touched is in the six review files. Two entries name
sources that are in no source set:

- `2026-10-29-recoverable-session-handoff-interruption`: the
  `agent-action-runtime` spec's rule that a native Bash timeout is not an
  owner interruption;
- `2026-10-31-check-integration-before-archive`: the `agent-action-runtime`
  spec's requirement that Change Review and Change Execute may enter an
  archived change on its own branch.

S1 adds each of these requirement headings to `sources.txt` with a comment
naming its entry, or, where a heading is plainly another workflow's alone,
names that workflow in the entry's Note. S1 adds one Note to each of the
seven, naming the review rows that took it, or "nothing for review" with
the reason (for example `2026-10-28-restore-execute-task-progress-reporting`,
which is A1b's). That is the register's only edit.

### D4. Where each addition goes

- **The four review actions** are drafted whole in `W/drafts/review.md`,
  starting from `framework.md`'s thin cards, as the change workflow drafted
  `change.write`.
- **New catalogue items** are drafted in `W/drafts/review.md` in
  `framework.md`'s catalogue format, `Status: draft`. Expected:
  - the `execution-stop` command (item 30);
  - any command, fact or profile the groups need that no catalogue
    declares.
- **Items already in `framework.md`** are not edited and not copied whole.
  These include the shared rules (`review.rigor`, `review.isolation`,
  `review.correction-routing` and others), the producing actions'
  self-check review steps, the `change-ledger` and `idea-ledger` items
  (including the new disposition entry), the preamble topics, the
  `reviewer-dispatch` command and the `reviewer` profile. Each addition to
  one of them is a named held item in `W/drafts/review.mapping.md`, giving
  the item, the exact text, where it goes and its groups and rows, for A4b
  to adopt. This is conversion-process adjustment 3. No owner leave for
  addenda is recorded, and Notes alone never carry an addition.

  One exception: an adopted Information item that a drafted step, record
  or route must resolve against (a new entry or property, such as the
  disposition entry) is drafted whole in `W/drafts/review.md` under its
  own id, with the addition merged in place. Without it, the checker's
  `check()` reports the record as "not an entry in the catalogue". The
  change workflow's drafts did the same with the `change` item, and the
  server shows a drafted item beside the `framework.md` item of the same
  id. Its new entry carries no Template field while the template is
  drafted under `W/drafts/templates/`, since `/api/drafts` reports a
  template path outside `openspec-kit2/` as not found. The mapping's held
  item names exactly what differs from `framework.md`, and the Template
  field A4b adds when it moves the template into K.
- **Templates** (items 7, 11, 14, 30) are drafted, never edited in K.
  Mapping brief §12 forbids sittings modifying the kit, and the adopted
  `change-ledger` and `idea-ledger` items would contradict edited
  templates until A4b. Each changed or new template is written whole under
  `W/drafts/templates/<record>/<entry>.md`; the server reads only
  top-level `drafts/*.md`, so these are not parsed as actions.
  - Both review templates, `change-ledger/review.md` and
    `idea-ledger/review.md`, get item 11's sentence fix and item 7's `of:`
    line. `review.dispose` writes to both ledgers, and both carry the same
    sentence.
  - The disposition record (items 14 and 30) is decided per layer: where
    `review.dispose`'s disposition is written in each ledger and what the
    entry is called. `idea-ledger` already has a `disposition` entry for an
    idea's outcome (withdrawn, became, absorbed, realized), so S2 does not
    model on it or reuse its name for a different meaning in that ledger.
    A choice that needs the owner goes to the for-owner sheet.
  - The disposition template names what it disposes: the review entry
    numbers and lines and, for a blocker `review.dispose` decides, the
    blocker (item 7's finding-and-disposition pair). The mapping names
    item 7's other pairs and who takes them: the execute blocker and its
    decision (A1b), acceptance reading evidence per done item (A1c), and
    report supersession with the grouped view (C2).
  - Replacement examples go under `W/drafts/templates/examples/` only where
    a K example would contradict a drafted template.

  Each drafted template, and each Properties, Write-rule or Entries
  addition the adopted ledger items need for it, is a named held item in
  the mapping, with its rows, for A4b.
- **The documentation-family criterion.** `review.delivery` carries the
  review comparison of delivered documents with the plan's documentation
  treatment, where a checked task, a present link or a passing test is not
  proof. The mapping records which step meets each of the packet's four
  regression scenarios (`improvements/archive/2026-10-28-documentation-family-authoring-in-planning/improvement.md`,
  recommendation part 5); S3 walks each scenario through the draft.
- **Rows held for another workflow** (`change.execute`, `change.complete`,
  `idea.*`) name an existing step of that action. Where none fits, the row
  is `out-of-scope:<workflow> set`, with the proposed action and step in its
  Note. It is also listed as a held item for that workflow, so the review
  checker reaches 0 in strict mode without losing the duty.
- **Other ledgers' rows** are not edited. Where the review draft renames a
  step that another ledger's rows cite, the mapping records the rename as a
  held item. Another ledger's problem count must not rise (Automated
  Evidence 2).
- **Pending owner topics** are marked `review:` and go to the for-owner
  sheet, not decided by the sitting. Item 29 is one of them: the distiller
  recommends, and the owner decides at D5's stop.

### D5. Stops and who decides

The orchestrator stops the run and reports to the owner, with the evidence
and nothing retried, when any of these happens:

- a D1 model is unavailable, or a launch or observed pair differs from D1;
- a sitting fails (D2 step 5) or the helper's result is not `launched`;
- a checker differs from what its sitting expects: for `review`, any
  problem, normal or strict; for planning, frame and change, any problem
  count other than D6's; for K, any change under `openspec-kit2/`, a
  `check-framework.mjs` result other than exit 0 with 41 `ok`, or a
  `check-server.mjs` problem;
- a finding needs an owner decision outside the stop below;
- remediation would need a third session.

The owner stops kept by the confirmed meaning:

- **Conflicts and for-owner questions.** After S3 and any R1, if
  `W/conversion/review/for-owner.md` holds a conflict or an open question
  (item 29 at least, unless the owner already decided it), the
  orchestrator stops and asks the owner, with each recommendation. It
  appends the owner's answers verbatim under "Owner answers" in
  `for-owner.md` and commits them. R2 then runs, unless every answer
  accepts a recommendation that the drafts already carry, as the sheet
  says; in that case R2 is recorded as not needed.
- **The owner's read of the drafts** is Human Acceptance 1, after Change
  Review.

Roles stay separate. The converter never designs, invents ids or resolves
conflicts. The distiller recommends and the owner decides. S3 fixes
nothing. Sittings never launch agents, start services (the orchestrator
runs `check-server.mjs`), publish, modify the kit's normative text, or
write anything under `openspec-kit2/`.

### D6. Recorded base counts (`9fd9aedd`)

From W, `2>&1`:

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 3 problems, 36 warnings | 4 problems, 36 warnings |
| change | 0 problems, 20 warnings | 23 problems, 20 warnings |
| review | no ledger | no ledger |

The planning problems are seven source headings added since `64424a6f` in
`osgk-roadmap-develop` and `roadmap-development`. The frame problems are
three `governed-work` requirements added since then, plus R475b in strict
mode. The change strict problems are the 23 held `change.execute` rows
(A1b). From K, `check-framework.mjs` exits 0 with 41 `ok` lines, and
`check-server.mjs` reports 0 problems (`/api/data` 13 actions, 0 problems;
`/api/drafts` 0 actions, 0 problems).

### D7. Order of work

1. Base counts.
2. S1, then S2, then S3, each after the previous one passes D2's checks.
3. R1 if S3 lists a material finding.
4. D5's owner stop and R2 if needed.
5. The orchestrator's records and verification.

Change Review follows the `execute:` checkpoint.

## Risks and trade-offs

- **A long sitting may stall or compact.** The task files make each pass
  commit before the next, so a failure leaves committed passes, and the
  stop reports which pass is next. A restart is the owner's call.
- **Fable's judgments may be wrong in substance.** Two checks catch that:
  the fresh S3 audit, which replays a real request, and Change Review at
  Opus high. Human Acceptance 1 then reads the drafts.
- **Held items instead of edits.** Additions to adopted items wait for A4b
  as exact text. The audit checks each one against its rows.
- **The checker may not resolve a draft id against another workflow's
  drafts.** The sittings record any such tooling limit under Tooling in
  `for-owner.md`, as the change workflow did. A limit that raises a
  problem count stops the run.
- **Task approval through the plan.** The owner's execution yes covers the
  fixed task texts at the reviewed commit, which Plan Review presents and
  reads as part of the plan. Only the separate ask before each launch is
  waived.

## Effect envelope

Everything runs on this VPS, in this worktree, on the change branch. No
remote hosts, installs, host-file edits or settings changes. No publication
beyond the `balanced` policy's required checkpoints.

| Effect | Targets and purpose | Limits | Recovery | Stops |
| --- | --- | --- | --- | --- |
| Paid model calls: Pi work sessions launched by the kit helper | S1, S2, S3 and zero to two remediation sessions (R1, R2), on the D1 pairs, to do the mapping passes | At most five sessions; one `start` per sitting; 8 hours of wall clock per sitting | One corrected retry of `start` only after `handoff-authority-or-identity-missing` or `model-choice-required` (D2 step 2). No other relaunch. A restart after a failure is the owner's decision | D5 |
| Read-only session observation | `paseo inspect` and `paseo wait` on those sessions, to record the model and wait for completion | Read-only; no `paseo send`, stop or archive | Repeat `wait` freely; it has no effect | A sitting not idle after 8 hours |
| Local checkers | `check-mapping.mjs`, `check-framework.mjs`, `openspec validate`, the whitespace check | Read-only | Rerun freely | A non-zero count where D6 or a task expects zero or the base count |
| Local loopback server | `check-server.mjs` starts `framework-server.mjs` on loopback for seconds and stops it, to check `/api/drafts` | Run by the orchestrator only, never by a sitting; loopback only; not left running | Rerun freely | A server left running, or a non-zero problem count |

Recovery for the sittings follows each task's rule: every pass commits
before the next starts, so a failed sitting leaves its committed passes and
names the next pass in `progress.md`.

## Documentation Plan

| ID | Target | Change | Draft locator |
| --- | --- | --- | --- |
| DP-1 | `W/drafts/review.md` (new) | The four review actions and new catalogue items | S2 pass 4a and 4b |
| DP-2 | `W/drafts/review.mapping.md` (new) | Element tables, held items, departures, questions | S2 pass 4b |
| DP-3 | `W/drafts/templates/` (new): both ledgers' review templates, the disposition template or templates, replacement examples | Items 7, 11, 14, 30; held for A4b | S2 pass 4a |
| DP-4 | `W/conversion/review/*` (new) | Source set, ledger, distillation, additions, progress, audit, for-owner sheet | S1 to S3, R1, R2 |
| DP-5 | `W/STATUS.md`, `W/HANDOFF.md`, `W/conversion/drift/register.md` | Review row and next step, checkpoint line, A1a section; §c marks; register Notes | sittings (row, next step, checkpoint line, Notes); orchestrator (A1a section, §c marks) |
| DP-6 | C `evidence.md` | Automated Evidence 1 to 7, Human Acceptance 1 | proposal, Evidence and Acceptance Plan |
