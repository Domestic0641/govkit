# Design: draft-complete-workflow

## Context

Roadmap A1c drafts the complete workflow's one action, `change.complete`,
with the full mapping method in its compressed shape: three sittings plus
remediation. The owner confirmed the meaning, the model table and the
session rules (proposal, Origin). The sittings run without the owner's
intervention, dispatched by the Execute orchestrator, as in A1a and A1b.
This design fixes the models, how the sittings are launched, waited on,
checked and closed, what each may write, where the owner still decides,
and how the cost of the run is recorded.

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. The model for this plan is
archived change `2026-11-09-draft-execute-workflow` (A1b). Its design is
kept where it worked, and changed where the owner or the subject asked.
The base is `d359e0e3` (`main`; proposal, factual corrections).

## Goals and non-goals

- **Goals:**
  - a draft of `change.complete`, with its catalogue items, rule
    citations, templates and mapping, that checks clean;
  - the 53 held rows cited or absorbed, and the items the proposal lists
    settled or put to the owner;
  - every sitting launched, waited on, checked and recorded by the
    orchestrator, with no owner step except the stops in D5;
  - the cost of every Pi session recorded, so it can be compared with
    A1a's and A1b's.
- **Non-goals:**
  - adoption into `framework.md` or the K templates (A4b): nothing under
    `openspec-kit2/` changes;
  - the helper and code inventory (A1d), routing (A6) and the
    `sequence-status` helper itself (C2);
  - the other ledgers' drift since `64424a6f` (A4b), including frame's 16
    "not in ledger" problems;
  - parser, checker or renderer code (C1).

## Decisions

### D1. Models and sessions

The owner approved this table exactly on 2026-11-10. Each slug was checked
against `paseo provider models pi` at planning time; `claude-bridge/` is
the route every earlier conversion change used. No substitute or fallback
model is ever used. Fable 5.2 is new (released 2026-11-09) and untested in
this pipeline; the cost record (D8) measures the result.

| Session | Model and thinking | How it starts |
| --- | --- | --- |
| Planner, presiding Stage 2 of both reviews | `claude-bridge/claude-opus-5-5`, high | this session; `planner` role |
| Plan Review Stage 1 | `claude-bridge/claude-opus-5-5`, medium | helper, `plan-reviewer` role |
| Execute orchestrator (`osgk-change-execute`) | `claude-bridge/claude-opus-5-5`, medium | helper, `worker` role |
| S1: passes 0, 1 and 2a (converter) | `claude-bridge/claude-opus-5-5`, medium | work launch, `C/sittings/s1-converter.md` |
| S2: passes 2b, 3, 4a and 4b (distiller) | `claude-bridge/claude-fable-5-2`, medium | work launch, `C/sittings/s2-distiller.md` |
| S3: audit 5a and sheet 5b (fresh session; fixes nothing) | `claude-bridge/claude-opus-5-5`, high | work launch, `C/sittings/s3-audit.md` |
| R1: fixing audit findings (only if the audit lists a material finding) | `claude-bridge/claude-fable-5-2`, medium | work launch, `C/sittings/r1-audit-remediation.md` |
| R2: applying owner answers already given (only if D5's stop needs it) | `claude-bridge/claude-fable-5-2`, low | work launch, `C/sittings/r2-owner-answers.md` |
| R3: restructuring `archive-change` on the owner's feedback FB1 (layout only; D4) | `claude-bridge/claude-fable-5-2`, medium | work launch, `C/sittings/r3-step-density.md` |
| Change Review Stage 1 | `claude-bridge/claude-opus-5-5`, high | helper, `planner` role (`--kind change`) |
| Change Complete | `claude-bridge/claude-opus-5-5`, medium | helper, `completer` role |

`C/model-roles.yaml` replaces the host file's tiers, as A1b's overlay did.
The host file names Sonnet for the planner's first-line tier and for the
worker, so the overlay sets every named tier to Opus. It gives the worker
role only `osgk-change-execute` and adds a `completer` role for
`osgk-change-complete`; both run at medium. At planning time, the helper's
`profile` preview resolved, from the change layer:

- `osgk-change-execute` to `worker`, Opus medium;
- `osgk-change-complete` to `completer`, Opus medium;
- `--kind plan` to `plan-reviewer`, Opus medium;
- `--kind change`, `osgk-plan-review` and `osgk-change-review` to
  `planner`, Opus high.

`launch-approval` is `ask-on-escalation` (host layer).

Expected sessions:
- this planner;
- Plan Review Stage 1;
- the Execute orchestrator;
- S1, S2 and S3;
- zero to two remediation sessions, and R3 for the owner's feedback FB1;
- Change Review Stage 1;
- Change Complete.

Each extra review round adds one reviewer session on the same model.

### D2. Dispatch: approve, launch, wait, check, close

**The owner's session rules** (confirmed 2026-11-10):

- every session starts through `.openspec-kit/bin/session-handoff.mjs
  start`: lifecycle handoffs for Plan Review, Execute and Change Review;
  `--work` for the sittings;
- execution results return to the idle planner through the helper's
  return route;
- the planner does not monitor: after launching Execute it ends its turn
  and stays idle;
- the orchestrator makes one blocking `paseo wait --timeout 3300` per
  sitting, with no loops, sleep scripts or log tailing, and checks each
  sitting from commits and files, not transcripts;
- finished sessions are closed with the helper's `close-source`; for the
  sittings, which it cannot close, the owner chose archiving by the
  orchestrator (Plan Review round 1, RF1, "OK 2").

**How the lifecycle runs under them.** This planner runs
`session-handoff.mjs mark-planner` once before the `initiate:` checkpoint,
so the helper's return routes find it. After Plan Review returns stable
and the owner approves execution, the planner launches the orchestrator
with `start --entry osgk-change-execute --approval "<owner words>"` and
ends its turn. When delivery is checkpointed, the orchestrator runs
`start --entry osgk-change-review`. The helper finds the idle labelled
planner and sends it the packet (`returned`); it starts no new planner.
If the planner is busy or not found, the helper's own fallback applies
(`harness-workspaces.md`, "Return to the planner") and the orchestrator
reports it.

**Closing sessions.** The helper's `close-source` closes only an idle,
non-archived planner or executor of this change in this worktree, and a
receiver runs it only on the agents its packet's "Source session close"
section lists (`harness-workspaces.md`, "Host memory admission"). So:

- each receiver closes every session its packet lists, as the kit
  requires, and records the result;
- isolated Stage 1 reviewers are ended by the helper's review start
  itself;
- work sessions carry no change label, so `close-source` cannot close the
  sittings; Change Complete closes no session; the latest planner and
  executor stay open by kit rule.

For the sittings the owner chose the second option of Plan Review round
1, RF1 ("OK 2"): the orchestrator archives each finished sitting itself
(step 6). Its limits:

- only a sitting or remediation session this orchestrator launched in this
  run, by the full session id the helper returned;
- only after step 5 has passed for that sitting, and while `paseo ls`
  shows it idle;
- only `paseo archive <id> --json`, never `--force`, `paseo stop` or
  `paseo delete`;
- never any other session.

A sitting that fails step 5 is left as it is (D5). The orchestrator never
stops, archives or messages a session in any other way. It records each
archive in `evidence.md`, and lists any finished session still open, with
its id and the reason, for the owner.

**Approval.** The approved plan approves the sittings. Plan Review's
stable return presents the five task files in `C/sittings/` at the
reviewed commit, with the pairs in D1:
- `s1-converter.md`;
- `s2-distiller.md`;
- `s3-audit.md`;
- `r1-audit-remediation.md`;
- `r2-owner-answers.md`.

The owner's yes to execute approves those files verbatim and those pairs.
R3's task file, `r3-step-density.md`, came later, with the correction for
the owner's feedback FB1 (`plan-review.md`). The owner's yes to executing
that correction approves it verbatim, with its D1 pair, at the commit Plan
Review presents.
That yes and the commit are recorded in `plan-review.md`. After the
approval, the orchestrator never edits a task file. A needed change goes
back through Change Update and Plan Review.

The kit's rule that work-launch task text is approved verbatim before
launch is met by that yes. `evidence.md` records it as passed, citing the
commit and the files. The separate ask before each launch, model pair
included, stays waived as in A1a and A1b ("If I pre-approve it in the
plan, I shouldn't have to approve it again."). `evidence.md` records that
ask as waived, not passed. The orchestrator asks no further yes.

Each task file is complete as written:

- **Its frame.** It states the frame the session establishes: GOVERNED,
  this change, entry `osgk-change-execute`, with this plan's approval as
  provenance.
- **Its limits.** It states what the session may write and that it does
  not run Execute's own lifecycle: it never ticks tasks, writes
  `evidence.md`, launches agents, pushes or publishes.
- **No launch prompts.** No sitting writes the next one's launch prompt,
  because the approved prompts are the fixed files. Each sitting writes
  its handoff note in `W/conversion/complete/progress.md`, and the next
  task tells its session to read that note.

For each sitting, in order, the orchestrator does this:

1. **Before.** Commit the orchestrator's own records so far
   (`C/tasks.md`, `C/evidence.md` and `C/evidence/` only). Then confirm the
   worktree is clean on `change/draft-complete-workflow`, and take its tip
   as `B`. Run the checkers the sitting's task names as its start state.
2. **Launch** with the kit helper's current work-launch form, with a Bash
   time limit of at least 660 s:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --work \
     --task-file openspec/changes/draft-complete-workflow/sittings/<file> \
     --model <D1 model> --thinking <D1 level> --task-source owner \
     --approval "<the execution approval words recorded in plan-review.md>, approving the task files at <reviewed commit>; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
   ```

   `--workspace` and `--work-id` are omitted, so the session starts in the
   orchestrator's own workspace, this worktree, and the orchestrator
   observes it with `paseo wait` (step 4) rather than a return.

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
   - after `host-memory-insufficient`, if a sitting of this run passed
     step 5 and is still open (for example after a resume), archive it
     under step 6's limits and run the launch again, within the same 3
     calls. With no such sitting, the refusal stops the run (D5);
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
   - **One blocking wait per sitting:** `paseo wait <id> --timeout 3300
     --json`, in one Bash call with a time limit of 3400 s. Each A1b
     sitting finished within one such wait.
   - **A timeout is not a result.** If the wait times out with the
     sitting still running, run the same single wait again. Each is one
     blocking call; nothing runs between them.
   - **Nothing between waits:** no `sleep`, loop script, `paseo logs`,
     `paseo inspect`, `git log` or short-timeout check.
   - **Inspect twice per sitting:** once after launch (step 3), and once
     after the sitting is idle, for step 5.
   - A sitting not idle after 8 hours stops the run. The orchestrator
     reports it and leaves the session as it is. It never edits the
     worktree while a sitting runs.
   - The number of wait calls per sitting is recorded in `evidence.md`
     with step 5.
5. **Check completion** from commits and files, never from the sitting's
   transcript. The sitting is done only when all of these hold:
   - its final commit, with the message its task names, is on the branch
     after `B`;
   - its `progress.md` row and handoff note are written;
   - the worktree is clean;
   - `git diff --name-only B HEAD` lists only paths its task permits,
     leaving out any orchestrator record commit that touches only
     `C/tasks.md`, `C/evidence.md` or `C/evidence/` (as after a stop and
     resume);
   - where its task permits only some rows or cells of a file
     (`W/STATUS.md`, `W/conversion/drift/register.md`, and the planning,
     frame, change, review and execute ledgers), `git diff B HEAD` on that
     file touches only those;
   - the checkers its task names report their expected counts, normal and
     strict, as the task says;
   - the K checks, run by the orchestrator from K: `git diff --quiet
     d359e0e3 -- openspec-kit2/` exits 0, `check-framework.mjs` exits 0
     with 41 `ok` lines, and `check-server.mjs` reports 0 problems.

   An idle session that fails any check has failed. Leave it as it is,
   send it nothing, and stop the run.
6. **Archive** the finished sitting, under the limits in "Closing
   sessions" above: confirm with `paseo ls` that it is idle, run `paseo
   archive <id> --json` once, and confirm with `paseo ls --all --json`
   that it is archived. Send it nothing. Record the command, the result
   and the confirmation in `evidence.md` with step 5's record. If the
   archive fails, record the failure and list the session for the owner;
   the run continues.

**Interrupted sittings.** If a sitting goes idle or reports an error
without its final commit, it has failed under step 5, and the run stops
(D5). The orchestrator reports the sitting's committed passes and the next
pass named in `progress.md`, and sends the sitting nothing. A resume or
relaunch is the owner's decision. If the owner resumes the sitting from
outside the run, the orchestrator, or a fresh Execute session, resumes at
that sitting's wait (step 4) and check (step 5). It records the
interruption and the resume in `evidence.md`.

**Whitespace normalization** (Plan Review, escalation E1, W1). A sitting
may leave a whitespace defect in its own files, such as a blank line at
end of file, and no sitting is due to remove it. Before Automated
Evidence 7 (task 7.7), the orchestrator runs `git diff --check` against
the merge base. It removes only blank lines at end of file and trailing
whitespace in files under `W/conversion/complete/` and `W/drafts/`, and
proves the edit is whitespace-only: `git diff --ignore-all-space
--ignore-blank-lines` between the commits before and after is empty. It
commits the edit as `draft-complete-workflow: whitespace normalization`
and records each finding, the fix and the proof in `evidence.md`. Any
other finding, or one in another path, stops the run (D5). This, the
Change Review round 1 corrections (`plan-review.md`, "Change Review round
1 findings"), the FB1 corrections (`corrections/fb1-cr/`, task 10.1) and
the FB2 paragraph layout (`corrections/fb2/`, task 11.1) and the FB3
paragraph lines (`corrections/fb3/`, task 12.1), each applied verbatim, are the orchestrator's only edits to
sitting-written files. Each comes after the sittings before it, outside
every sitting's step 5 range. After R3 the normalization may run once
more, under the same limits (task 9.3).

**The pre-integration check's log** stays out of the repository. The
orchestrator writes it under the system temporary directory, for example
`$TMPDIR/draft-complete-workflow-pre-integration.log`. `evidence.md`
records the status, the tree checked, the command, the exit code and the
duration, so the recorded tree matches the checkpoint.

### D3. Sources at the item's base

The complete ledger reads its sources at this change's base, `d359e0e3`.
The roadmap item says pass 0 reads at the item's base. The other ledgers'
locators stay at `64424a6f`. Brief §5's complete row is the set:

- `.agents/skills/osgk-change-complete/SKILL.md`;
- `openspec/specs/change-completion/spec.md`;
- `openspec/specs/default-branch-integration/spec.md`;
- `openspec/specs/live-behaviour-checks/spec.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`, its publication
  parts.

**Publication parts.** The frame set holds `operations-and-handoffs.md`
and `harness-workspaces.md` whole. The complete set takes the sections of
`operations-and-handoffs.md` whose duties complete performs: "Publish,
integrate, and close deliberately" with its subsections, "Apply bounded
completion whitespace checks" and "Verify delta archive applicability".
S1 leaves out a subsection that is plainly another workflow's alone (for
example "Publish reviewed roadmap-only work") with the reason in a
comment. The skeleton's `carry:` pointers show each frame reading.

The complete skill also cites sections the frame and execute sets already
hold, for example "Checkpoint one governed workflow run",
`harness-workspaces.md`'s "Completion and retained workspaces" and
`testing-and-evidence.md`'s "Run the project's declared pre-integration
check". Their duties reach complete through those ledgers' held rows
(D4). S1 adds one of them to the set only where it states a duty that
Change Complete alone performs and no held row carries, with the reason
in a comment.

**Drift since `64424a6f`.** Two files of the set changed between
`64424a6f` and `d359e0e3`:

- `operations-and-handoffs.md`: three hunks in "Integrate approved work
  directly" and "Assess and clean integrated residue" (caller branch
  prefixes);
- `default-branch-integration/spec.md`: the declared-prefix scenarios and
  two new requirements, "Integration compares paths literally and accepts
  brackets" and "Integrate passes declared prefixes to its cleanup".

A `carry:` reading of a changed paragraph is not taken over unread: S1
reads it at `d359e0e3` and says so in the Note. The skill, the
`change-completion` spec and the `live-behaviour-checks` spec are
unchanged since `64424a6f`.

**Earlier sets' comments.** The change set's comment left "the running of
live checks" to the execute and complete sets; the execute set took
`testing-and-evidence.md` whole, and the complete set has the
`live-behaviour-checks` spec. Complete takes no section of
`testing-and-evidence.md` except under the rule above; its pre-integration
rows reach complete as the held rows in D4.

**Register entries.** Three entries in A0's drift register
(`W/conversion/drift/register.md`) name A1c's pass 0:

| Entry | What it names for A1c |
| --- | --- |
| `2026-10-28-enforce-whitespace-at-checkpoint` | the checkpoint whitespace check in the complete skill, and the `change-completion` requirement "Completion corrects only proven meaning-preserving formatting" |
| `2026-10-30-project-declared-pre-integration-check` | Complete's gate on its `archived` and `blocked` routes (change mapping KM-11) |
| `2026-10-31-check-integration-before-archive` | the gate position, which workflow gates and confirms, failure, routing, rerun and recovery (change R436 to R446 in KM-11); the `agent-action-runtime` requirement on entering an archived change on its own branch |

All the named sources are in the set except one: the `agent-action-runtime`
requirement "Local archive restrictions preserve independent receiving
admission", which the review and execute sets added (review R774). It
names Change Complete beside Change Execute and Change Review. S1 adds the
heading to `sources.txt` with a comment naming its entry, or, if it holds
no duty of Change Complete's, names the workflows that take it in the
entry's Note.

S1 adds one Note to each of the three entries, naming the complete rows
that took it, or "nothing for complete" with the reason. That is the
register's only edit.

### D4. Where each addition goes

- **The action** is drafted whole in `W/drafts/complete.md`, starting
  from `framework.md`'s card: steps `owner-acceptance` and
  `record-completion`, records `change-ledger › acceptance` and
  `change-ledger › completion`, routes `archived` and `not accepted`.
- **Labels other ledgers cite.** The checker looks a label up in
  `drafts/complete.md` before `framework.md`. Once the draft exists, every
  row of another ledger that cites a `change.complete` label is checked
  against it. The draft keeps every label those rows cite: step
  `owner-acceptance`, route `archived`, record `change-ledger.completion`,
  and the preamble's `blocked` route. A rename or a drop needs a recorded
  departure and a held item naming every row that cites it, and must not
  raise any other ledger's problem count (Automated Evidence 2).
- **Rows the other ledgers hold for `change.complete`** (53 at base).
  Pass 3 cites or absorbs each one and says which (conversion-process
  adjustment 1). The checker warns about any that the complete
  distillation does not cite on a line naming its ledger.

  | Ledger | Group | Rows |
  | --- | --- | --- |
  | planning | G38 | R1017 (`owner-acceptance`) |
  | planning | G39 | R565b (`owner-acceptance`) |
  | frame | G5 | R498, R1774c, R1807, R1996 (`owner-acceptance`); R1481, R1611, R1672, R1711, R1712 (`archived`); R1557, R1558, R1559, R1561, R1694, R1695, R1697, R1698 (`change-ledger.completion`) |
  | change | none; held in KM-11 of `W/history/adopted-drafts/change.mapping.md` | R436, R438, R439b, R444 (`archived`); R440, R441a, R441c, R442, R446 (`blocked`) |
  | review | G32 | R169c, R170, R171, R172a, R179b, R297, R319, R321, R322, R323, R324, R354, R355a, R452c, R485, R743b (`owner-acceptance`) |
  | execute | G16 | R247, R249, R250b, R255 (`archived`); R251, R252a, R252c, R253, R257 (`blocked`) |

- **The held rows' cells.** A sitting may change only the destination and
  Note cells of these 53 rows, and only to:
  - point a row at a renamed label, recorded as a departure and a held
    item; or
  - add `A1c: <element>, <reason>` to the Note where the row's duty lands
    somewhere its destination does not show.

  No other cell or row of those five ledgers changes, and the diff may be
  empty.
- **Questions the other drafts leave pending A1c.** S2 settles each in
  the draft, or puts it to the owner in `for-owner.md` with a
  recommendation. A settlement that changes the review or execute drafts
  is a held item, not an edit:
  - **the archived-change recovery:** execute mapping Q6 and departure D4,
    execute for-owner assumption A2; review mapping departure D5, review
    for-owner assumption A3 (review rows R96 to R104, R396, R774). If
    completion keeps recovering an archived change on its own branch,
    those conditions stay; if not, the held item names the sentences that
    go;
  - **the archived own-branch admission rows** the execute mapping holds
    for A1c: execute R17, R20a, R21, R22, R23, R24, R188a and R435
    (`command:admission`, KM-11);
  - **item 7's acceptance pair:** `change.complete › owner-acceptance`
    reads the `outcome-evidenced` line's `of` (review mapping, "acceptance
    reading evidence per done item").

  The distillation cites each of these rows on a line naming its ledger.
- **Items 32 and 34.**
  - `owner-acceptance` is the action's one stop, after independent
    review. It presents the delivery review's evidence per done item, asks
    the owner to observe the items marked for them and to approve
    completion, in one ask (STATUS decision log 2026-10-25).
  - For the last item of a sequence not dropped, the same ask carries the
    realized question. It reads the derived statuses through
    `sequence-status`, and that helper is a condition: without it the
    derivation is not accepted (STATUS decision log 2026-10-25, "Condition:
    a very easy projection of the latest statuses"). The draft cites the
    `sequence-status` command; building it is C2's.
  - `record-completion` marks each success measure that needs real use as
    pending in the completion entry.
- **New catalogue items** are drafted in `W/drafts/complete.md` in
  `framework.md`'s catalogue format, `Status: draft`: any command, fact or
  profile the groups need that no catalogue declares.
- **Items already in `framework.md` or in the review and execute drafts**
  are not edited and not copied whole. These include the shared rules
  (`owner.authority`, `verification.observable-completion` and others),
  the `change-ledger` and `idea-ledger` items, the `sequence-status`,
  `integration-check` and archive-rehearsal commands, `review.dispose`,
  and the held items of A1a and A1b. Each addition to one of them is a
  named held item in `W/drafts/complete.mapping.md`. It gives the item,
  the exact text, where it goes, and its groups and rows, for A4b. This
  is conversion-process adjustment 3, and Notes alone never carry an
  addition.

  One exception, as in A1a and A1b: when a drafted step, record or route
  must resolve against a new entry or property of an adopted Information
  item (for example a pending mark on the completion entry), that item is
  drafted whole in `W/drafts/complete.md` under its own id, with the
  addition merged in place. It starts from `W/drafts/review.md`'s whole
  draft of that item where one exists, otherwise from `framework.md`. An
  execute held item that changes the same item is named in the complete
  held item, not merged. The held item names every difference from its
  sources and the Template field A4b adds.
- **Templates and examples** are drafted, never edited in K. Each changed
  or new file is written whole under `W/drafts/templates/`, at the K path,
  starting from the newest copy (the drafted copy under W where one
  exists, otherwise K's):
  - `change-ledger/acceptance.md` and `change-ledger/completion.md`: the
    realized answer and the pending success measures, if the drafted
    entries need them;
  - `idea-ledger/disposition.md`, if the realized disposition needs a
    change;
  - the examples that would otherwise contradict a drafted template:
    `examples/change-ledger/acceptance.md`, `completion.md`,
    `examples/idea-ledger/disposition.md`, and the drafted
    `examples/change-ledger-run.md`, `examples/idea-ledger-run.md` and
    `examples/timeline.md`.

  Each drafted template and example, and each addition the adopted items
  need for it, is a named held item in the mapping, with its rows, for
  A4b.
- **Rows held for another workflow** (`review.*`, `change.execute`,
  `idea.*`) name an existing step of that action, in `framework.md` or the
  review or execute drafts. Where none fits, the row is
  `out-of-scope:<workflow> set` with the proposed action and step in its
  Note. It is also listed as a held item for that workflow, so the
  complete checker reaches 0 in strict mode without losing the duty.
  Rows about helpers or code that no catalogue names stay
  `review:command:<proposed-id>` until S2 declares the id or holds it;
  the inventory itself is A1d's.
- **Pending owner topics** are marked `review:` and go to the for-owner
  sheet, not decided by a sitting.

**Exact owner wording.** Wherever a draft carries text the owner approved,
the sitting copies it word for word. That includes optional words such as
"may", which are not made firm or dropped. Nothing is added inside an
approved sentence. Agent wording beside it is marked as draft agent wording
in the mapping, or goes to the sheet as a question. This holds for S2, R1
and R2. S3 checks it, and the orchestrator checks it again after R2
(Automated Evidence 8).

**Consistency cross-check.** Before S2's final commit, pass 4b checks
every drafted template and example against each other, against the
drafted actions (complete, review and execute) and against the ledger
Write rules. It checks the vocabularies, entry kinds, reach lists, route
names and summaries, and records the result in `progress.md`. S3 checks it
again.

**Restructure on owner feedback (R3).** Added for the owner's feedback
FB1 (2026-11-10; `plan-review.md`, "Owner feedback FB1"). The owner agreed
to split `archive-change` and to move the mechanical-merge and
spec-restore text into rules, on two conditions: nothing may diverge from
the kit's behaviour, and no helper work is done here (a separate roadmap
item compares the drafts with existing helpers). R3
(`C/sittings/r3-step-density.md`) does it:

- **Steps.** `archive-change` becomes three act steps:
  `resolve-before-archive`, `archive-change` (label kept) and
  `links-and-integration-check`. The other steps, the Records, the
  Information and Commands items and the templates do not change. The
  routes change only in "Decided by".
- **Rules.** Two new rule items are drafted in `W/drafts/complete.md`,
  with `Applies: pasted`: `recovery.mechanical-resolution` and
  `recovery.spec-restoration`. This extends "New catalogue items" above to
  these two rules only. Each Statement is the moved text, and each Intent
  restates it.
- **Labels other ledgers cite** stay: no other ledger's destination
  names `archive-change`. Held rows' Notes name it: change R438, R444
  and R446, execute R249, R255 and R257, and frame R1481, R1611, R1672,
  R1711 and R1712. Where a Note names it for a duty that moved (the
  pre-integration check, or the archived-change scope condition), R3
  replaces only that label, as "The held rows' cells" permits. The frame
  rows name it for the archive transaction, which stays, so they do not
  change.
- **Complete ledger.** Only the destination cells of the 34 rows at
  `step:archive-change`, `…/blocked` and `…/mutates` at `ca511dbf` change,
  and, in any row, a step label in its Note under the same rule. The row
  count stays 534.
- **Conservation check** (Automated Evidence 10), run by the orchestrator
  after R3's step 5 check:
  1. Take `change.complete`'s text, from its heading to `# Information`,
     at `ca511dbf` (old), and the same at R3's final commit together with
     the two rules' sections (new).
  2. Split each into clauses. Per line, drop a leading list number or
     dash and a field label (`Ref:`, `Mutates:`, `Blocked if:`,
     `Produces:`, `Options:`, `Stop:`, `Ask:`, `Kind:`, `Command:`,
     `Information:`, `Decided by:`). Split at `; `, and at a `.` or `:`
     followed by a space and a capital letter, backtick, `*` or `(`.
     Collapse whitespace and trim trailing `.;:,`.
  3. Compare the two as multisets: old clauses missing from the new text,
     and new clauses missing from the old.
  4. The check passes when both lists equal the entries of
     `W/conversion/complete/restructure.md`, each with a counterpart and
     class a, b or c (R3's task). Any difference in `owner-acceptance`,
     `ready-to-archive`, `record-completion` or the Records fails it.

  The script and its output are kept under `C/evidence/r3/`. The check
  shows where every difference is. Change Review judges whether each
  listed difference keeps the meaning.
- **Words per step** before and after are recorded as an observation, not
  a pass condition.

### D5. Stops and who decides

The orchestrator stops the run and reports to the owner, with the evidence
and nothing retried beyond D2's launch recovery, when any of these
happens:

- a D1 model is unavailable, or a launch or observed pair differs from D1;
- a sitting fails D2 step 5, or the helper's result is not `launched`
  within D2's recovery, including a host-memory refusal that step 2's
  archive-and-retry does not clear;
- a checker differs from what its sitting expects:
  - `complete`: any problem, normal or strict, once its sitting expects 0;
  - planning, frame, change, review and execute: a problem count other
    than D6's;
  - K: any change under `openspec-kit2/`, a `check-framework.mjs` result
    other than exit 0 with 41 `ok` lines, or a `check-server.mjs` problem;
- a held row's cited label cannot be kept or recorded as a renamed held
  item;
- a finding needs an owner decision outside the stop below;
- remediation would need a session beyond R1, R2 and R3;
- R3's conservation check (Automated Evidence 10) fails.

The owner stops kept by the confirmed meaning:

- **Conflicts and for-owner questions.** After S3 and any R1, if
  `W/conversion/complete/for-owner.md` holds a conflict or an open
  question, the orchestrator stops and asks the owner, with each
  recommendation. It appends the owner's answers verbatim under "Owner
  answers" in `for-owner.md` and commits them. R2 then runs, unless every
  answer accepts a recommendation that the drafts already carry, as the
  sheet says. In that case R2 is recorded as not needed. R2 also brings
  `for-owner.md` up to date, so that no pre-answer position remains as
  current.
- **The owner's read of the drafts** is Human Acceptance 1, after Change
  Review.

Roles stay separate. The converter never designs, invents ids or resolves
conflicts. The distiller recommends and the owner decides. S3 fixes
nothing. R3 changes layout only (D4). The orchestrator writes no draft wording of its own. Its one
exceptions are applying, verbatim, the Change Review round 1 corrections
that Plan Review wrote and the owner chose (option 1, "i choose 1"), and
the FB1 corrections FB1-CR1 and FB1-CR2 that Change Update wrote as
scripts under `corrections/fb1-cr/` and the owner chose (revised option 1,
"approve 1"). For the FB1 corrections, a failed assertion in a script, or
a file whose blob differs from `corrections/fb1-cr/expected-blobs.txt`,
stops the run; the orchestrator never adapts the text. They need no
further session. The same holds for the FB2 paragraph layout that Change
Update wrote as scripts under `corrections/fb2/` on the owner's feedback
of 2026-11-10 (option 2, "apporve."): line breaks, list markers and bold
lead phrases only, checked against `corrections/fb2/expected-blobs.txt`.
The same holds for FB3 (`corrections/fb3/`, the owner's feedback of
2026-11-10 that the paragraph bullets looked like the steps' parts): list
markers removed and Markdown line breaks added only, checked against
`corrections/fb3/expected-blobs.txt`. Sittings never launch agents, start services (the orchestrator
runs `check-server.mjs`), publish, modify the kit's normative text, or
write anything under `openspec-kit2/`.

### D6. Recorded base counts (`d359e0e3`)

From W, `2>&1`:

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 16 problems, 42 warnings | 16 problems, 42 warnings |
| change | 0 problems, 32 warnings | 0 problems, 32 warnings |
| review | 0 problems, 9 warnings | 0 problems, 9 warnings |
| execute | 0 problems, 0 warnings | 0 problems, 0 warnings |
| complete | no ledger | no ledger |

- **Planning:** the problems are seven source headings added since
  `64424a6f`.
- **Frame:** the 16 problems are sources added since `64424a6f`: three
  `harness-workspaces.md` headings and thirteen `governed-work`
  requirements. A4b's drift sweep takes them.
- **Change:** the warnings are one preamble topic (R6a), 19 rows held in
  KM-11 that no distillation group lists (the 9 `change.complete` rows
  among them), and 12 execute and review rows that the change
  distillation does not cite.
- **Review:** the warnings are 9 execute rows that the review
  distillation does not cite.
- **K:** `check-framework.mjs` exits 0 with 41 `ok` lines.
  `check-server.mjs` reports 0 problems (`/api/data` 13 actions,
  `/api/drafts` 6 actions, 0 problems each).

Expected after S2: complete 0 and 0; the other five ledgers' problems as
above; `/api/drafts` lists 7 actions with 0 problems. A changed warning
count in another ledger is named and explained.

### D7. The audit's replay

S3 replays A1b's real Change Complete run through the drafted
`change.complete`, from the acceptance stop to the archive and
integration. The sources:

- the archived change `openspec/changes/archive/2026-11-09-draft-execute-workflow/`:
  `findings.md`, "Human Acceptance 1 and completion approval
  (2026-11-09)", and `evidence.md`, "Change Complete" (completion guards,
  the cost record, the origin item status, the practice archive and
  pre-integration check, the archive, and the strategy reconciliation);
- the archive commit `9d08efe8` and the integration merge `27b297db` on
  `main`.

S3 covers:

- **The acceptance stop.** Human Acceptance 1 and the completion approval
  in one owner message. A1b is not the last item of its sequence, so S3
  states whether the drafted ask carries the realized question and why,
  from `sequence-status`'s derivation.
- **The completion guards** before the archive.
- **The roadmap's Done status edit** against the drafted derived status
  (item 34).
- **The practice archive and the pre-integration check** on the
  integrated tree: the gate on the `archived` and `blocked` routes
  (KM-11).
- **The archive, the spec sync, and the integration and publication**
  under the `balanced` policy, and the retained workspace.

At each point S3 states what the agent would do under the drafts, what the
kit had it do, and every difference. A difference with no recorded
departure is a finding. The cost record is this plan's duty, not the
kit's; S3 says so and does not treat it as a finding.

### D8. The cost record

The owner asked for it. Change Complete records it in `evidence.md` before
the real archive, as Automated Evidence 9. The method:

- **Sessions:** every Pi session of this change through Change Review:
  - the source session `01a1c2a9-4c1a-71d0-b181-e8345624ad41`, counted
    only from the owner's message "Start a1c" (entry `dacbc3ee`,
    2026-11-10T13:36:57Z). Its earlier entries are A1b's Change Complete
    and roadmap work, and are left out. Its file is in the
    `draft-execute-workflow` worktree's session directory and is found by
    its id;
  - this planner: every file in
    `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-draft-complete-workflow--/`
    that belongs to it (two at planning time, `01a1c5f1` and `01a1c618`,
    before and after a restart);
  - Plan Review and Change Review Stage 1;
  - the Execute orchestrator;
  - each sitting, remediation and correction session.

  Any session of this change outside that directory is found by its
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
  session and in total, compared with A1a's whole-item total of about
  26.75M and A1b's of about 36.60M. Weighted tokens are the comparison
  unit; they do not price Fable 5.2's higher per-token rate, which the
  record notes beside the S2, R1 and R2 rows.
- **Polling:** the orchestrator's turn count and its wait calls per
  sitting (D2 step 4), beside A1b's 5 waits and 157 turns.

The figures are a cost reading, not a pass condition. The item passes when
the table is complete and every session is accounted for.

### D9. Order of work and the review gates

1. Base counts.
2. S1, then S2, then S3, each after the previous one passes D2's checks.
3. R1 if S3 lists a material finding.
4. D5's owner stop, and R2 if needed.
5. The orchestrator's records and verification, including the
   pre-integration check (D2) and Automated Evidence 8.
6. After Change Review round 2 and the owner's feedback FB1: R3, the
   conservation check and the proofs again (tasks section 9).

Change Review follows the `execute:` checkpoint. Two lessons apply at the
gates:

- **Plan Review depth.** Plan Review is where review effort pays off most
  (A2's lesson in `conversion-process.md`). Stage 1 reads the five task
  files in full against this design.
- **Change Review's launch.** The Stage 1 launch passes
  `--baseline <approved-plan commit>`. Without it, the helper refuses with
  `review-identity-missing`.

## Risks and trade-offs

- **A long sitting may stall, compact or hit a rate limit.** Each pass
  commits before the next starts, so a failure leaves committed passes,
  and the stop reports the next pass. A restart is the owner's decision.
- **Fable 5.2 is untested here.** Its judgments may be wrong in substance,
  and medium or low thinking may miss what A1b's Fable 5.1 high caught.
  The fresh S3 audit on Opus high, which replays a real completion, and
  Change Review at Opus high check them. Human Acceptance 1 then reads the
  drafts, and the cost record measures the result.
- **R2 at low** may apply a new-wording answer less carefully. The
  exact-wording rule and Automated Evidence 8 catch a wording drift.
- **Drafting `change.complete` changes how other ledgers' rows resolve.**
  D4's label rule and D5's count stop catch a draft that drops a cited
  label.
- **Pending questions may need the owner.** The archived-change recovery
  touches the review and execute drafts. D4 keeps any change to them as a
  held item, and D5's owner stop takes the question.
- **Held items instead of edits.** Additions to adopted items and to the
  review and execute drafts wait for A4b as exact text. The audit checks
  each one against its rows.
- **Closing the sittings outside the helper.** `close-source` cannot close
  work sessions, so the orchestrator archives its own finished sittings
  with `paseo archive` (D2 step 6, the owner's choice). The limits keep it
  to sessions this run launched, idle and checked, by full id, without
  `--force`. An archived session is soft-deleted and still listed by
  `paseo ls --all`. Other projects' sessions share the host's memory, so a
  launch may still be refused; D2 step 2 retries once a finished sitting
  is archived, and otherwise D5 stops the run.
- **The restructure may change meaning by moving text.** A clause moved
  to another step can change when it applies. The conservation check
  lists every difference, the unchanged steps must show none, and Change
  Review reads each listed difference. The owner then reads the result at
  Human Acceptance 1.
- **Task approval through the plan.** The owner's execution yes covers the
  fixed task texts at the reviewed commit, which Plan Review reads in
  full. Only the separate ask before each launch is waived.

## Effect envelope

Everything runs on this VPS, in this worktree, on the change branch. No
remote hosts, installs, host-file edits or settings changes. No publication
beyond the `balanced` policy's required checkpoints.

Lifecycle launches and returns (Plan Review, Execute, Change Review, Change
Complete) and the receivers' `close-source` calls are not envelope
effects: D1, D2 and the owner's confirmed launch authority govern them.

| Effect | Targets and purpose | Limits | Recovery | Stops |
| --- | --- | --- | --- | --- |
| Paid model calls: Pi work sessions launched by the kit helper | S1, S2, S3, zero to two remediation sessions (R1, R2) and R3 (the owner's feedback FB1), on the D1 pairs, to do the mapping passes | At most six sessions; one launched session per sitting; 8 hours of wall clock per sitting | D2 step 2's helper recovery only (up to 3 calls when nothing launched). No other relaunch. A restart after a failure is the owner's decision | D5 |
| Read-only session observation | `paseo wait`, `paseo inspect` and `paseo ls` on the sittings, to wait for completion, record the model and confirm state | Read-only; one blocking `wait` per sitting, repeated only after a timeout, and nothing between waits; two `inspect` calls per sitting; no `paseo send` or stop | Repeat the same `wait`; it has no effect | A sitting not idle after 8 hours |
| Archiving finished sittings (owner's choice, Plan Review round 1, RF1) | `paseo archive <id> --json` on each sitting or remediation session this run launched, to free host memory | Only after D2 step 5 passes and `paseo ls` shows it idle; full session id; once per sitting, plus D2 step 2's host-memory retry; never `--force`, stop, delete or another session | A failed archive is recorded and the session listed for the owner; not retried | none (the run continues) |
| Local checkers | `check-mapping.mjs`, `check-framework.mjs`, `openspec validate`, the whitespace check, the declared pre-integration check | Read-only, except the pre-integration log under the temporary directory | Rerun freely | A count other than D6's or the task's |
| Local loopback server | `check-server.mjs` starts `framework-server.mjs` on loopback for seconds and stops it, to check `/api/drafts` | Run by the orchestrator only, never by a sitting; loopback only; not left running | Rerun freely | A server left running, or a non-zero problem count |
| Reading Pi session files | the cost record (D8), at Change Complete | Read-only; no session content is copied, only the counts | Rerun freely | none |

## Documentation Plan

| ID | Target | Change | Draft locator |
| --- | --- | --- | --- |
| DP-1 | `W/drafts/complete.md` (new) | `change.complete`, any whole-drafted Information item and new catalogue items | S2 passes 4a and 4b; R3 (restructure, two rules) |
| DP-2 | `W/drafts/complete.mapping.md` (new) | Element tables, held items, departures, questions | S2 pass 4b; R3 |
| DP-3 | `W/drafts/templates/`: the acceptance and completion templates, the disposition template, their examples, and the run and timeline examples, where they change | Items 32 and 34; held for A4b | S2 pass 4a |
| DP-4 | `W/conversion/complete/*` (new) | Source set, ledger, distillation, additions, progress, audit, for-owner sheet; R3's restructure table | S1 to S3, R1 to R3 |
| DP-5 | the planning, frame, change, review and execute ledgers | Destination and Note cells of the 53 held rows, only as D4 permits | S2 pass 4b; R3 (Notes of execute R249, R255, R257) |
| DP-6 | `W/STATUS.md`, `W/HANDOFF.md`, `W/conversion/drift/register.md` | Complete row and next step, checkpoint line, A1c section; §c marks; register Notes | sittings (row, next step, checkpoint line, Notes); orchestrator (A1c section, §c marks) |
| DP-7 | C `evidence.md` | Automated Evidence 1 to 9, Human Acceptance 1 | proposal, Evidence and Acceptance Plan |
