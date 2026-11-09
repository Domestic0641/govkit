# Design: draft-execute-workflow

## Context

Roadmap A1b drafts the execute workflow's two actions with the full mapping
method in its compressed shape: three sittings plus remediation. The owner
confirmed the meaning (proposal, Origin). The sittings run without the
owner's intervention, dispatched by the Execute orchestrator, as in A1a.
This design fixes the models, how the sittings are launched, waited on and
checked, what each may write, where the owner still decides, and how the
cost of the run is recorded.

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. The model for this plan is
archived change `2026-11-09-draft-review-workflow` (A1a). Its design is
kept where it worked, and changed where the owner or the A1a lessons asked.

## Goals and non-goals

- **Goals:**
  - drafts of `change.execute` and `execute.worker`, with their catalogue
    items, rule citations, templates and mapping, that check clean;
  - the 24 held rows absorbed, and the items the proposal lists settled;
  - every sitting launched, waited on, checked and recorded by the
    orchestrator, with no owner step except the stops in D5;
  - the cost of every Pi session recorded, so it can be compared with
    A1a's.
- **Non-goals:**
  - adoption into `framework.md` or the K templates (A4b): nothing under
    `openspec-kit2/` changes;
  - routing (A6) and complete (A1c) drafting;
  - the other ledgers' drift since `64424a6f` (A4b), including frame's 11
    "not in ledger" problems;
  - parser, checker or renderer code (C1).

## Decisions

### D1. Models and sessions

Both slugs were checked against `paseo provider models pi` at planning
time. The `claude-bridge/` routes are the ones every earlier conversion
change used. No substitute or fallback model is ever used, and Sonnet and
DeepSeek are never used. The sitting models are the owner's; R2's level is
the one change from A1a. A separate Opus-vs-Fable replay of A1a's S2 runs
outside this change. This plan does not wait for it or depend on it, and
any model change from it applies from A1c onward.

| Session | Model and thinking | How it starts |
| --- | --- | --- |
| Planner, presiding Stage 2 of both reviews | `claude-bridge/claude-opus-5-5`, high | this session; `planner` role |
| Plan Review Stage 1 | `claude-bridge/claude-opus-5-5`, medium | helper, `plan-reviewer` role |
| Execute orchestrator (`osgk-change-execute`) | `claude-bridge/claude-opus-5-5`, high | helper, `worker` role |
| S1: passes 0, 1 and 2a (converter) | `claude-bridge/claude-opus-5-5`, medium | work launch, `C/sittings/s1-converter.md` |
| S2: passes 2b, 3, 4a and 4b (distiller) | `claude-bridge/claude-fable-5-1`, high | work launch, `C/sittings/s2-distiller.md` |
| S3: audit 5a and sheet 5b (fresh session; fixes nothing) | `claude-bridge/claude-opus-5-5`, high | work launch, `C/sittings/s3-audit.md` |
| R1: fixing audit findings (only if the audit lists a material finding) | `claude-bridge/claude-fable-5-1`, high | work launch, `C/sittings/r1-audit-remediation.md` |
| R2: applying owner answers already given (only if D5's stop needs it) | `claude-bridge/claude-fable-5-1`, medium | work launch, `C/sittings/r2-owner-answers.md` |
| Change Review Stage 1 | `claude-bridge/claude-opus-5-5`, high | helper, `planner` role (`stage-1-change-review`) |
| Change Complete | `claude-bridge/claude-opus-5-5`, medium | helper, `completer` role |

`C/model-roles.yaml` replaces the host file's tiers, as A1a's overlay did.
The host file names Sonnet for the planner's first-line tier and for the
worker, so the overlay sets every named tier to Opus. It gives the worker
role only `osgk-change-execute` and adds a `completer` role for
`osgk-change-complete`, so Execute runs at high and Complete at medium. It
also sets `live-check` to Opus, though no live check is planned. At
planning time, the helper's `profile` preview resolved `osgk-change-execute`
to `worker`, `osgk-change-complete` to `completer`, Plan Review to
`plan-reviewer` at Opus medium, and the planner to Opus high.

Expected sessions:
- this planner;
- Plan Review Stage 1;
- the Execute orchestrator;
- S1, S2 and S3;
- zero to two remediation sessions;
- Change Review Stage 1;
- Change Complete.

Each extra review round adds one reviewer session on the same model.

### D2. Dispatch: approve, launch, wait, check

**Approval.** The approved plan approves the sittings. Plan Review's
stable return presents the five task files in `C/sittings/` at the
reviewed commit, with the pairs in D1:
- `s1-converter.md`;
- `s2-distiller.md`;
- `s3-audit.md`;
- `r1-audit-remediation.md`;
- `r2-owner-answers.md`.

The owner's yes to execute approves those files verbatim and those pairs.
That yes and the commit are recorded in `plan-review.md`. After the
approval, the orchestrator never edits a task file. A needed change goes
back through Change Update and Plan Review.

The kit's rule that work-launch task text is approved verbatim before
launch is met by that yes. `evidence.md` records it as passed, citing the
commit and the files. The separate ask before each launch, model pair
included, stays waived as in A1a ("If I pre-approve it in the plan, I
shouldn't have to approve it again."). `evidence.md` records that ask as
waived, not passed. The orchestrator asks no further yes.

Each task file is complete as written:

- **Its frame.** It states the frame the session establishes: GOVERNED,
  this change, entry `osgk-change-execute`, with this plan's approval as
  provenance.
- **Its limits.** It states what the session may write and that it does
  not run Execute's own lifecycle: it never ticks tasks, writes
  `evidence.md`, launches agents, pushes or publishes.
- **No launch prompts.** No sitting writes the next one's launch prompt,
  because the approved prompts are the fixed files. Each sitting writes
  its handoff note in `W/conversion/execute/progress.md`, and the next task
  tells its session to read that note.

For each sitting, in order, the orchestrator does this:

1. **Before.** Commit the orchestrator's own records so far
   (`C/tasks.md`, `C/evidence.md` and `C/evidence/` only). Then confirm the
   worktree is clean on `change/draft-execute-workflow`, and take its tip as
   `B`. Run the checkers the sitting's task names as its start state.
2. **Launch** with the kit helper's current work-launch form, with a Bash
   time limit of at least 660 s:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --work \
     --task-file openspec/changes/draft-execute-workflow/sittings/<file> \
     --model <D1 model> --thinking <D1 level> --task-source owner \
     --approval "<the execution approval words recorded in plan-review.md>, approving the task files at <reviewed commit>; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
   ```

   A1a's flags `--approval-source`, `--owner-words` and `--handoff` are
   retired in the helper and are not used. `--workspace` is omitted, so the
   session starts in the orchestrator's own workspace, this worktree.

   Recovery follows the helper's rule (`harness-workspaces.md`,
   "Owner-approved session launch"):
   - a refusal with `attempts: []` launched nothing. Correct the call from
     its `correctedCommand` and run it again under the same approval, up
     to 3 calls in total. A correction never changes the provider, model,
     thinking, workspace, task file or approval meaning;
   - after `ambiguous`, `launch-outcome-unknown` or unreadable output, do
     not rerun at once. Wait at least 60 s and run
     `paseo ls --all --json` once, looking for the reported marker. If a
     session carries it, report it and do not rerun. Only when none
     exists, rerun, which counts as the next call;
   - any other result than `launched`, or 3 calls without one, stops the
     run (D5).

   Never use `paseo send`, and never start a sitting by a direct
   `paseo run`.
3. **Note** the exact command, the helper's JSON result (status, session
   id, requested pair) and the observed model from one
   `paseo inspect <id> --json`, under the system temporary directory, not
   in the repository. A requested or observed model that differs from D1
   stops the run. The orchestrator writes this launch record into
   `evidence.md` only after step 5, with the check's result, so the
   worktree stays untouched while the sitting runs.
4. **Wait** without polling, under the owner's rule:
   - **One blocking wait per Bash call:** `paseo wait <id> --timeout 3300
     --json`, with a Bash time limit of 3400 s. A normal sitting needs one
     to three calls; even at the 8-hour stop it is at most nine.
   - **Nothing between waits:** no `sleep`, `paseo logs`, `paseo inspect`,
     `git log` or short-timeout checks. If a wait times out, run the same
     wait again.
   - **Inspect twice per sitting:** once after launch (step 3), and once
     after the sitting is idle, for step 5.
   - A sitting not idle after 8 hours stops the run. The orchestrator
     reports it and leaves the session as it is. It never edits the
     worktree while a sitting runs.
   - The number of wait calls per sitting is recorded in `evidence.md`
     with step 5.
5. **Check completion.** The sitting is done only when all of these hold:
   - its final commit, with the message its task names, is on the branch
     after `B`;
   - its `progress.md` row and handoff note are written;
   - the worktree is clean;
   - `git diff --name-only B HEAD` lists only paths its task permits,
     leaving out any orchestrator record commit that touches only
     `C/tasks.md`, `C/evidence.md` or `C/evidence/` (as after a stop and
     resume);
   - where its task permits only some rows or cells of a file
     (`W/STATUS.md`, `W/conversion/drift/register.md`, and the change and
     frame ledgers), `git diff B HEAD` on that file touches only those;
   - the checkers its task names report their expected counts, normal and
     strict, as the task says;
   - the K checks, run by the orchestrator from K: `git diff --quiet
     d4fadebb -- openspec-kit2/` exits 0, `check-framework.mjs` exits 0
     with 41 `ok` lines, and `check-server.mjs` reports 0 problems.

   An idle session that fails any check has failed. Leave it as it is,
   send it nothing, and stop the run.
6. **Leave** the finished session idle. Do not stop, archive or message it.

**Interrupted sittings.** A1a's S2 and S3 were stopped by rate limits, and
S3 was left in `error`. If a sitting goes idle or reports an error without
its final commit, it has failed under step 5, and the run stops (D5). The
orchestrator reports the sitting's committed passes and the next pass named
in `progress.md`, and sends the sitting nothing. A resume or relaunch is the
owner's decision. If the owner resumes the sitting from outside the run, as
happened twice in A1a, the orchestrator, or a fresh Execute session,
resumes at that sitting's wait (step 4) and check (step 5). It records the
interruption and the resume in `evidence.md`.

**The pre-integration check's log** stays out of the repository (A1a's
CR5). The orchestrator writes it under the system temporary directory,
for example `$TMPDIR/draft-execute-workflow-pre-integration.log`.
`evidence.md` records the status, the tree checked, the command, the exit
code and the duration, so the recorded tree matches the checkpoint.

### D3. Sources at the item's base

The execute ledger reads its sources at this change's base, `d4fadebb`.
The roadmap item says pass 0 reads at the item's base. The other ledgers'
locators stay at `64424a6f`. Brief §5's execute row is the set:

- `.agents/skills/osgk-change-execute/SKILL.md`;
- `openspec/specs/change-execution/spec.md`;
- `.openspec-kit/standards/testing-and-evidence.md`;
- `.openspec-kit/standards/recovery.md`;
- `.openspec-kit/standards/coding.md`.

`git diff --stat 64424a6f d4fadebb` over these five files is empty, so no
reading carried from a ledger read at `64424a6f` needs a drift check. The
change set already holds sections of `testing-and-evidence.md`, and the
frame set holds `recovery.md` and `coding.md` whole. Those files are still
taken whole, and the skeleton's `carry:` pointers show each earlier
reading, as A1a did with the review files.

Five entries in A0's drift register (`W/conversion/drift/register.md`)
name A1b's pass 0. The planning meaning said four; the count at base is
five:

| Entry | What it names for A1b |
| --- | --- |
| `2026-10-28-enforce-whitespace-at-checkpoint` | the checkpoint whitespace check in the execute skill (A1a to A1c) |
| `2026-10-28-restore-execute-task-progress-reporting` | held for A1b: the task start and completion lines |
| `2026-10-29-recoverable-session-handoff-interruption` | the skill wording (A1a and A1b); the `agent-action-runtime` rule that a native Bash timeout is not an owner interruption |
| `2026-10-30-project-declared-pre-integration-check` | Execute's run on its `tasks done` route (R439a, change mapping KM-11) |
| `2026-10-31-check-integration-before-archive` | the `agent-action-runtime` requirement that Change Execute and Change Review may enter an archived change on its own branch; R446's recovery route depends on it |

Two of them name sources in no execute file. The review set added both
headings (review rows R773 and R774). S1 adds each heading to
`sources.txt` with a comment naming its entry, or, where a heading is
plainly another workflow's alone, names that workflow in the entry's Note:

- `openspec/specs/agent-action-runtime/spec.md#Requirement: A native Bash timeout is not reported as an owner interruption`;
- `openspec/specs/agent-action-runtime/spec.md#Requirement: Local archive restrictions preserve independent receiving admission`.

S1 adds one Note to each of the five entries, naming the execute rows that
took it, or "nothing for execute" with the reason. That is the register's
only edit.

### D4. Where each addition goes

- **The two actions** are drafted whole in `W/drafts/execute.md`, starting
  from `framework.md`'s cards (`change.execute` with steps
  `are-the-tasks-done`, `verify-units`, `plan-executable` and `next-tasks`,
  and routes `tasks done` and `blocked`; `execute.worker` with step
  `is-each-task-done` and route `return`), as A1a drafted the review
  actions.
- **Other ledgers' rows citing a card step.** The checker looks a step up
  in `drafts/execute.md` before `framework.md`. Once the draft exists, every
  frame, change and review row that cites a card step is checked against
  it. So the draft keeps every card label those rows cite. A rename or a
  drop needs a recorded departure and a held item naming every row that
  cites it, and must not raise any other ledger's problem count
  (Automated Evidence 2).
- **The 24 held rows** (change R225 to R235 and R237 to R248, from
  `testing-and-evidence.md` §3 and §4; frame R475b, from
  `operations-and-handoffs.md`). S2 gives each row's `step:*` the drafted
  step label that does its work, and adds to the row's Note what was
  decided and where. Nothing else in the change or frame ledger changes.
  A row with no fitting step stays in the execute mapping's held items
  with the step it proposes, and the run reports it (D5); it is not left
  as `*`.
- **Rows the other ledgers hold for the execute actions** (59 at base).
  Pass 3 cites or absorbs each one and says which (conversion-process
  adjustment 1). The checker warns about any that the execute distillation
  does not cite on a line naming its ledger.

  | Ledger | Group | Rows |
  | --- | --- | --- |
  | planning | G30 | R558b (`change.execute` Notes) |
  | frame | G3 (`change.execute`) | R1137 (purpose); R435b, R1168, R1199 (`plan-executable`); R743a, R1240, R2011a (`are-the-tasks-done`); R1187, R1194, R1232 (`next-tasks`); R1171, R1192, R1205 (`tasks done`); R1196, R1197, R1198, R1206, R1234, R1235, R1238, R1239, R2011b (`blocked`); R475b (`step:*`) |
  | frame | G4 (`execute.worker`) | R1176, R1189, R1233 (`is-each-task-done`); R1203 (`return`) |
  | change | G10 (`change.execute`) | R225 to R235 and R237 to R248 (`step:*`); R340a (`are-the-tasks-done`) |
  | change | no group | R191b, R192 (`out-of-scope:execute set`, live-check detail); R439a (`tasks done`, held in change mapping KM-11) |
  | review | G34 | R93a, R295a, R300a, R586 (`tasks done`) |

  R191b and R192 keep their destinations; the distillation cites them
  where the live-check detail lands.
- **New catalogue items** are drafted in `W/drafts/execute.md` in
  `framework.md`'s catalogue format, `Status: draft`: any command, fact or
  profile the groups need that no catalogue declares, for example a run
  record for an experiment (R225).
- **Items already in `framework.md` or in the review drafts** are not
  edited and not copied whole. These include:
  - the shared rules (`verification.*`, `recovery.bounded`,
    `work.delegation`, `build.coding` and others);
  - the `change-ledger` item and its evidence entry;
  - the preamble topics;
  - the `execution-stop` command and `review.dispose`;
  - A1a's held items, such as H-K3 (the blocker entry) and H-K8
    (`work.delegation`).

  Each addition to one of them is a named held item in
  `W/drafts/execute.mapping.md`. It gives the item, the exact text, where
  it goes, and its groups and rows, for A4b to adopt. This is
  conversion-process adjustment 3, and Notes alone never carry an
  addition.

  One exception, as in A1a: when a drafted step, record or route must
  resolve against a new entry or property of an adopted Information item
  (for example `task` on the evidence entry), that item is drafted whole in
  `W/drafts/execute.md` under its own id, with the addition merged in
  place. Its held item names every difference from `framework.md` and the
  Template field A4b adds. If `W/drafts/review.md` already drafts that item
  whole, the execute copy starts from the review draft, and the held item
  names both sources.
- **Templates and examples** are drafted, never edited in K. Each changed
  or new file is written whole under `W/drafts/templates/`, at the K path
  where one exists:
  - `change-ledger/evidence.md`: the `task` property (item 8), the
    declared result vocabulary with its template lines (items 14 and
    43 (b)), and the Verification section as the `verify-units` result
    (A3 answer (6));
  - a tasks template with a Documentation section (item 43 (b)), at the
    path S2 chooses for the `change` item's `tasks` entry, shared with C1;
  - `change-ledger/blocker.md` or the blocked route's record, if item 7's
    execute pair needs one: the blocker names what it blocks, and the
    disposition names the blocker. H-K3 places the entry; A1b does not
    redecide it;
  - `examples/change-ledger-run.md`: A1a already drafted this file under
    W. A1b edits that drafted copy: the task 2 evidence entry gets its
    Verification section, and the separate `verify-units` review entry is
    folded into the evidence entries;
  - `examples/timeline.md`: drafted new from K's copy, with entry 11
    brought into line;
  - `examples/change-ledger/evidence.md`, and any other example that would
    contradict a drafted template.

  Each drafted template and example, and each addition the adopted
  `change-ledger` item needs for it, is a named held item in the mapping,
  with its rows, for A4b.
- **The documentation-family criteria.** `change.execute` carries the
  execution side of the archived packet's parts 3 and 5: a draft is carried
  through to delivery, and each referring document is checked against its
  planned treatment. The mapping records which step meets each of the
  packet's four regression scenarios, or why one belongs to another action
  (A1a's `review.delivery` step `documents-match-plan` holds the review
  side). S3 walks each scenario through the draft.
- **Rows held for another workflow** (`change.complete`, `review.*`,
  `idea.*`) name an existing step of that action, in `framework.md` or the
  review drafts. Where none fits, the row is `out-of-scope:<workflow> set`
  with the proposed action and step in its Note. It is also listed as a
  held item for that workflow, so the execute checker reaches 0 in strict
  mode without losing the duty.
- **Pending owner topics** are marked `review:` and go to the for-owner
  sheet, not decided by a sitting.

**Exact owner wording** (A1a's CR1). Wherever a draft carries text the
owner approved, the sitting copies it word for word. That includes
optional words such as "may", which are not made firm or dropped. Nothing
is added inside an approved sentence. Agent wording beside it is marked as
draft agent wording in the mapping, or goes to the sheet as a question.
This holds for S2, R1 and R2. S3 checks it, and the orchestrator checks it
again after R2 (Automated Evidence 8).

**Consistency cross-check** (A1a's CR3). Before S2's final commit, pass
4b checks every drafted template and example against each other, against
the drafted actions and against the ledger Write rules. It checks the
vocabularies, entry kinds, reach lists, route names and summaries, and
records the result in `progress.md`. S3 checks it again.

### D5. Stops and who decides

The orchestrator stops the run and reports to the owner, with the evidence
and nothing retried beyond D2's launch recovery, when any of these
happens:

- a D1 model is unavailable, or a launch or observed pair differs from D1;
- a sitting fails D2 step 5, or the helper's result is not `launched`
  within D2's recovery;
- a checker differs from what its sitting expects:
  - `execute`: any problem, normal or strict, once its sitting expects 0;
  - planning, frame, change and review: a problem count other than D6's,
    except change strict and frame strict, which S2 must take to 0 and 11;
  - K: any change under `openspec-kit2/`, a `check-framework.mjs` result
    other than exit 0 with 41 `ok` lines, or a `check-server.mjs` problem;
- one of the 24 rows cannot be given a drafted step;
- a finding needs an owner decision outside the stop below;
- remediation would need a third session.

The owner stops kept by the confirmed meaning:

- **Conflicts and for-owner questions.** After S3 and any R1, if
  `W/conversion/execute/for-owner.md` holds a conflict or an open question,
  the orchestrator stops and asks the owner, with each recommendation. It
  appends the owner's answers verbatim under "Owner answers" in
  `for-owner.md` and commits them. R2 then runs, unless every answer
  accepts a recommendation that the drafts already carry, as the sheet
  says. In that case R2 is recorded as not needed. R2 also brings
  `for-owner.md` up to date, so that no pre-answer position remains as
  current (A1a's CR4).
- **The owner's read of the drafts** is Human Acceptance 1, after Change
  Review.

Roles stay separate. The converter never designs, invents ids or resolves
conflicts. The distiller recommends and the owner decides. S3 fixes
nothing. Sittings never launch agents, start services (the orchestrator
runs `check-server.mjs`), publish, modify the kit's normative text, or
write anything under `openspec-kit2/`.

### D6. Recorded base counts (`d4fadebb`)

From W, `2>&1`:

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 11 problems, 42 warnings | 12 problems, 42 warnings |
| change | 0 problems, 25 warnings | 23 problems, 25 warnings |
| review | 0 problems | 0 problems |
| execute | no ledger | no ledger |

- **Planning:** the problems are seven source headings added since
  `64424a6f`.
- **Frame:** the 11 problems are sources added since `64424a6f`. Two
  are `harness-workspaces.md` headings, "Who approves which launch" and
  "Helper limits". Nine are `governed-work` requirements from the
  reduce-session-launch-friction work. Strict adds R475b. A4b's drift
  sweep takes the 11; A1b takes R475b.
- **Change:** the strict problems are the 23 held `change.execute` rows.
  The 25 warnings are one preamble topic (R6a), 19 rows held in change
  mapping KM-11 that no distillation group lists (R439a among them), and
  five review rows that the change distillation does not cite.
- **K:** `check-framework.mjs` exits 0 with 41 `ok` lines.
  `check-server.mjs` reports 0 problems (`/api/data` 13 actions,
  `/api/drafts` 4 actions, 0 problems each).

Expected after S2: execute 0 and 0; change 0 and 0; frame 11 and 11;
planning 7 and 7; review 0 and 0. `/api/drafts` lists 6 actions with 0
problems.

### D7. The audit's replay

S3 replays A1a's own Execute run through the drafted chain, from archived
change `2026-11-09-draft-review-workflow` (`tasks.md`, `evidence.md`,
`findings.md`, `plan-review.md`) and `W/conversion/review/progress.md`:

- **Stopped and resumed sittings.** S2 and S3 stopped on rate limits and
  resumed.
- **A stopped orchestrator.** The orchestrator stopped at task 4.2, and a
  fresh Execute session resumed. This tests item 9: work with drafted
  evidence and no passing verification is verified, not redone.
- **Correction re-entry.** The Change Review round 1 correction re-entered
  Execute.

At each point S3 states what the agent would do under the drafts, what the
kit had it do, and every difference. A difference with no recorded
departure is a finding.

No real revised-plan re-entry exists in A1a, so item 31 is walked on a
constructed case. S3 writes the case, labels it "constructed" wherever it
appears, and keeps it separate from the replay. It covers a plan revised
while some tasks are done: what stays and what is reverted under the
tasks entry's two writers, and how stopping the run meets
`execution-stop`.

### D8. The cost record

The owner asked for it. Change Complete records it in `evidence.md` before
the real archive, as Automated Evidence 9. The method:

- **Sessions:** every Pi session of this change through Change Review:
  - this planner;
  - the source planning session `01a1c121-4e80-7459-b9d2-8eddc4005b0b`,
    whose file is in the main checkout's directory and is included by its
    id;
  - Plan Review and Change Review Stage 1;
  - the Execute orchestrator;
  - each sitting and remediation session.

  Files are read from
  `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-draft-execute-workflow--/*.jsonl`,
  and any session of this change outside that directory is found by its
  recorded id. Change Complete's own session is still running then, so it
  is left out and named as left out.
- **Per session:**
  - **turns:** the number of assistant messages;
  - **cacheRead, cacheWrite and output:** `usage` summed over the assistant
    messages;
  - **peak context:** the largest `input + cacheRead + cacheWrite` on any
    one assistant message;
  - **compaction count:** the number of `type: compaction` entries.
- **Weighted cost:** cacheRead×0.1 + cacheWrite×1.25 + output×5, per
  session and in total, compared with A1a's whole-item weighted total of
  about 26.75M.
- **Polling:** the orchestrator's turn count and its wait calls per
  sitting (D2 step 4) are shown beside A1a's. A1a repeated
  `paseo wait --timeout 600` until each sitting was idle and recorded no
  count, so its figures are counted the same way from its orchestrator's
  session file where that file can be found, or named as unavailable.

The figures are a cost reading, not a pass condition. The item passes when
the table is complete and every session is accounted for.

### D9. Order of work and the review gates

1. Base counts.
2. S1, then S2, then S3, each after the previous one passes D2's checks.
3. R1 if S3 lists a material finding.
4. D5's owner stop, and R2 if needed.
5. The orchestrator's records and verification, including the
   pre-integration check (D2) and Automated Evidence 8.

Change Review follows the `execute:` checkpoint. Two lessons apply at the
gates:

- **Plan Review depth.** Plan Review is where review effort pays off most
  (A2's lesson in `conversion-process.md`). Stage 1 reads the five task
  files in full against this design.
- **Change Review's launch.** The Stage 1 launch passes
  `--baseline <approved-plan commit>`. Without it, the helper refuses with
  `review-identity-missing`.

## Risks and trade-offs

- **A long sitting may stall, compact or hit a rate limit.** A1a's S2 and
  S3 did. Each pass commits before the next starts, so a failure leaves
  committed passes, and the stop reports the next pass. A restart is the
  owner's decision.
- **Fable's judgments may be wrong in substance.** The fresh S3 audit,
  which replays real execution, and Change Review at Opus high check them.
  Human Acceptance 1 then reads the drafts.
- **R2 at medium** may apply a new-wording answer less carefully than A1a's
  Fable high. The exact-wording rule and Automated Evidence 8 catch a
  wording drift.
- **Drafting change.execute changes how other ledgers' rows resolve.**
  D4's rename rule and D5's count stop catch a draft that drops a cited
  step.
- **Held items instead of edits.** Additions to adopted items and to the
  review drafts wait for A4b as exact text. The audit checks each one
  against its rows.
- **The constructed item-31 case is not real use.** It is labelled, and
  its real-use proof stays pending until a real revised-plan re-entry.
- **Task approval through the plan.** The owner's execution yes covers the
  fixed task texts at the reviewed commit, which Plan Review reads in
  full. Only the separate ask before each launch is waived.

## Effect envelope

Everything runs on this VPS, in this worktree, on the change branch. No
remote hosts, installs, host-file edits or settings changes. No publication
beyond the `balanced` policy's required checkpoints.

| Effect | Targets and purpose | Limits | Recovery | Stops |
| --- | --- | --- | --- | --- |
| Paid model calls: Pi work sessions launched by the kit helper | S1, S2, S3 and zero to two remediation sessions (R1, R2), on the D1 pairs, to do the mapping passes | At most five sessions; one launched session per sitting; 8 hours of wall clock per sitting | D2 step 2's helper recovery only (up to 3 calls when nothing launched). No other relaunch. A restart after a failure is the owner's decision | D5 |
| Read-only session observation | `paseo wait` and `paseo inspect` on those sessions, to wait for completion and record the model | Read-only; one blocking `wait` per Bash call and nothing between waits; two `inspect` calls per sitting; no `paseo send`, stop or archive | Repeat the same `wait`; it has no effect | A sitting not idle after 8 hours |
| Local checkers | `check-mapping.mjs`, `check-framework.mjs`, `openspec validate`, the whitespace check, the declared pre-integration check | Read-only, except the pre-integration log under the temporary directory | Rerun freely | A count other than D6's or the task's |
| Local loopback server | `check-server.mjs` starts `framework-server.mjs` on loopback for seconds and stops it, to check `/api/drafts` | Run by the orchestrator only, never by a sitting; loopback only; not left running | Rerun freely | A server left running, or a non-zero problem count |
| Reading Pi session files | the cost record (D8), at Change Complete | Read-only; no session content is copied, only the counts | Rerun freely | none |

## Documentation Plan

| ID | Target | Change | Draft locator |
| --- | --- | --- | --- |
| DP-1 | `W/drafts/execute.md` (new) | The two execute actions and new catalogue items | S2 passes 4a and 4b |
| DP-2 | `W/drafts/execute.mapping.md` (new) | Element tables, held items, departures, questions | S2 pass 4b |
| DP-3 | `W/drafts/templates/`: the evidence template, the tasks template, any blocker template, the run and timeline examples | Items 7, 8, 14, 43 (b), A3 answer (6); held for A4b | S2 pass 4a |
| DP-4 | `W/conversion/execute/*` (new) | Source set, ledger, distillation, additions, progress, audit, for-owner sheet | S1 to S3, R1, R2 |
| DP-5 | `W/conversion/change/ledger.md`, `W/conversion/frame/ledger.md` | Destination and Note of the 24 held rows | S2 pass 4b |
| DP-6 | `W/STATUS.md`, `W/HANDOFF.md`, `W/conversion/drift/register.md` | Execute row and next step, checkpoint line, A1b section; §c marks; register Notes | sittings (row, next step, checkpoint line, Notes); orchestrator (A1b section, §c marks) |
| DP-7 | C `evidence.md` | Automated Evidence 1 to 9, Human Acceptance 1 | proposal, Evidence and Acceptance Plan |
