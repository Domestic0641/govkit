# Design: design the planner session, launches and new sessions (A6b)

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. The protected meaning is
[`confirmed-meaning.md`](confirmed-meaning.md). This design realizes it and
adds nothing to it.

## Context

A6a drafted routing, follow-ups and focus, and left the session side to this
change. Its mapping (`W/drafts/routing.mapping.md`) holds eight items for
A6b and the cleanup item H-L1, and its `W/conversion/routing/held-rows.md`
places 34 launch and session rows with the note "design: A6b".

On 2026-11-16 the owner set three directions, recorded in the roadmap's
Source direction: the whole roadmap designs the kit after cutover; the kit
does not use Paseo after cutover and has a harness-neutral session
interface; and the default pattern of routes, profiles and models is never
a fixed one. (Corrected by the owner after the audit: Paseo stays as
one adapter of that interface, and no rule depends on it; D5, "The
owner's condition on N2", point 5.)

The method and the session pattern follow the archived A6a change
(`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`),
reduced to the sittings the owner confirmed.

Four words are used throughout:

- A **planner session** is the one session of a target that the owner
  speaks to.
- A **worker session** is any other session started for a target: an
  executor, a reviewer, a researcher or a sitting.
- The **session interface** is the set of `osgk` operations that cover
  everything that depends on the harness.
- An **adapter** is the harness-specific part behind the interface. Pi's is
  the first.

## Goals and non-goals

**Goals:** the eight outcome parts and the eight decisions of the confirmed
meaning, as the owner corrected them at the early read (D5), drafted in
the schema's shape; a home for each of the 34 rows and for each drift
statement; replacement text, held for A4b, for every adopted or drafted
passage that names Paseo or `session-launch`, and for the passages that
ask for a separate execution approval; and the adapter table.

**Non-goals:** any build or live run; an inbox, session graph or stored
session index; a Claude Code adapter; any edit to the kit, `AGENTS.md`, K,
A6a's drafts and files, the ledgers, the drift register, the roadmap or the
improvement packets; a new engine, store or state machine.

## Decisions

### D1. Sittings, models and sessions

The owner approved this sequence and these models with the protected
meaning (decision 8). Every Claude model uses the `claude-bridge` provider,
never `anthropic/` unless the owner names it.

| Sitting | Who | Model, thinking | Task file |
|---|---|---|---|
| 0. Collection | Execute orchestrator, script | none | `C/bin/collect-session-inputs.mjs` |
| S1. Drafting, with the plain-language pass | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/s1-drafting.md` |
| The owner's early read | the planner, with the owner | (the planner's) | D6 |
| F1. Owner's answers and corrections (only if an answer changes the text; it does: D5, D6) | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/f1-owner-answers.md` |
| S2. Audit and paper replays | fresh work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s2-audit.md` |
| F2. Fix of the audit's list (only if it has an item; D8) | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/f2-audit-fixes.md` |
| F3. The owner's answers after the audit (added on 2026-11-16; runs only on the owner's yes to a fifth work session; D5, D8) | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/f3-owner-decisions.md` |
| F4. The corrections after Change Review round 1 (added on 2026-11-16, on the owner's "approve" to a sixth work session; D5, D8) | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/f4-review-fixes.md` |

Lifecycle sessions use `C/model-roles.yaml`, which the helper reads for
this change:

| Session | Role | Model, thinking |
|---|---|---|
| Planner: Change Initiate, Plan Review Stage 2, Change Update, Change Review Stage 2 | `planner` | Fable 5.2, high |
| Plan Review Stage 1, isolated | `plan-reviewer` | Opus 5.5, high |
| Change Review Stage 1, isolated | `change-reviewer` | Opus 5.5, high |
| Execute orchestrator | `worker` | Opus 5.5, medium |
| Change Complete | `completer` | Opus 5.5, medium |

The kit's defaults map `stage-1-change-review` to the planner role. The
overlay gives it its own role, so that the isolated reviewer is a
different model from the planner. `session-handoff.mjs profile` resolved
all five rows to these pairs at planning.

A model that is unavailable stops the run and is never substituted (D8).

### D2. Dispatch: launch, wait, check, close

The procedure is the one the owner confirmed on 2026-11-10 and A6a used
(archived A1c design D2, in
`openspec/changes/archive/2026-11-10-draft-complete-workflow/design.md`).
It is restated here in full, so that the orchestrator needs no other
source.

**Approval.** The owner's confirmation of the protected meaning names the
sittings and their models, and approves execution once Plan Review returns
the plan stable (`C/confirmed-meaning.md`, "What 'approve' starts"). The
planner wrote the four task files in `C/sittings/` from that confirmation,
and a fifth, for F3, from the owner's answers after the audit (D5), and
a sixth, for F4, from the findings of Change Review round 1 and the
owner's answers to them (D5).
They are part of the plan that Plan Review reviews, and each launch
declares them as agent-written (`--task-source agent`). No separate
question is asked before a launch: the launch setting is
`ask-on-escalation`, and the confirmed plan names every launch.
`C/evidence.md` records that no per-launch question was asked, and why.
The orchestrator never edits a task file. A needed change goes through
Change Update and Plan Review.

For each sitting the orchestrator does this, in order:

1. **Before.** Commit its own records so far (`C/tasks.md`,
   `C/evidence.md` and `C/evidence/` only). Confirm the worktree is clean
   on `change/design-planner-session-and-launches`, and take its tip as
   `B`.
2. **Launch** with the helper's work-launch form, with a Bash time limit
   of at least 660 s:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --work \
     --task-file openspec/changes/design-planner-session-and-launches/sittings/<file> \
     --model <D1 model> --thinking <D1 level> --task-source agent \
     --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at <reviewed commit>"
   ```

   `--workspace` and `--work-id` are omitted, so the session starts in
   this worktree and the orchestrator observes it with `paseo wait`.
   Recovery follows the helper's rule
   (`.openspec-kit/standards/harness-workspaces.md`, "Owner-approved
   session launch"):
   - a refusal with `attempts: []` launched nothing. Correct the call from
     its `correctedCommand` and run it again, up to 3 calls in total. A
     correction never changes the model, thinking, task file or approval
     meaning;
   - after `ambiguous`, `launch-outcome-unknown` or unreadable output, wait
     at least 60 s and run `paseo ls --all --json` once, looking for the
     reported marker. If a session carries it, use that session and do not
     rerun. Only when none exists, rerun, which counts as the next call;
   - after `host-memory-insufficient`, archive a sitting of this run that
     has passed step 5 and is still open, if there is one, and run the
     launch again within the same 3 calls;
   - any other result than `launched`, or 3 calls without one, is a stop
     (D8).

   Never use `paseo send`, and never start a sitting with `paseo run`.
3. **Note** the command, the helper's JSON result (status, session id,
   requested pair) and the observed model from one `paseo inspect <id>
   --json`, under the system temporary directory. A requested or observed
   pair that differs from D1 is a stop (D8). The launch record goes into
   `C/evidence.md` only after step 5, so the worktree stays untouched
   while the sitting runs.
4. **Wait** with one blocking call: `paseo wait <id> --timeout 3300
   --json`, in one Bash call with a time limit of 3400 s. A timeout is not
   a result: run the same wait again. Run nothing between waits: no
   `sleep`, loop, `paseo logs` or `git log`. Never edit the worktree while
   a sitting runs. A sitting that is not idle 8 hours after its first
   launch is a stop (D8).
5. **Check** from commits and files, never from the transcript. The
   sitting is done only when all of these hold:
   - its final commit, with the message its task names, is on the branch
     after `B`;
   - its row and handoff note are in `W/conversion/sessions/progress.md`;
   - the worktree is clean;
   - `git diff --name-only B HEAD` lists only the paths its task permits;
   - the checks its task in `C/tasks.md` names give their expected result.
6. **Close.** Confirm with `paseo ls` that the sitting is idle, run `paseo
   archive <id> --json` once, and confirm that it is archived. Only a
   sitting this run launched is archived, by the full id the helper
   returned, and only after step 5 passed. Never use `--force`, `paseo
   stop` or `paseo delete`. Record the launch, the check and the archive
   in `C/evidence.md`. A failed archive is recorded and listed for the
   owner, and the run continues.

**An interrupted sitting** is one that goes idle, or reports an error,
without its final commit. It has failed step 5. The orchestrator may
launch it once more with the same task file and pair, when it can name
the cause (for example the harness stopped the session, or the host ran
out of memory) and has checked that the cause is gone. Each task file
tells its session to resume from the commits already made. A second
interruption, or a cause the orchestrator cannot name, is a stop (D8).
The 8 hours of step 4 cover the first launch and the relaunch together.

**Whitespace.** A sitting may leave a blank line at the end of a file or
trailing whitespace. Before the delivery checks, the orchestrator runs the
checkpoint whitespace check, removes only those two kinds of defect in
files under `W/conversion/sessions/`, in the two draft files and in
`W/STATUS.md`, proves
the edit is whitespace-only (`git diff --ignore-all-space
--ignore-blank-lines` between the two commits is empty), and commits it as
`design-planner-session-and-launches: whitespace normalization`. Any other
finding is a stop (D8).

### D3. Sitting 0: the collection script

`C/bin/collect-session-inputs.mjs` (Node, no dependencies) is run once by
the orchestrator from the worktree root. It reads only, except for the
four files it writes into `W/conversion/sessions/`:

- **`rows.md`:** the 34 rows of `W/conversion/routing/held-rows.md` whose
  locator says "design: A6b", with their source, statement, note and A6a
  placement, and empty **Home** and **Locator** columns. A second, empty
  table takes the drift rows that S1 adds.
- **`mentions.md`:** one row for each line that names Paseo,
  `session-launch` or `session-handoff`, with empty **Disposition** and
  **Locator or reason** columns, in two tables:
  - adopted and drafted text: `K/framework.md` and every file of
    `W/drafts/`;
  - background documents: `K/README.md`, `K/runtime.md`, `K/docs/` and
    `K/schema/`.
- **`sources.md`:** the 37 launch, session and cleanup source files of D4,
  each with its change between `64424a6f` and the base, its change since
  A6a's base `2a15af7a`, whether A6a's drift notes name it, and how many
  of the 34 rows cite it; any changed kit file outside the list that D4's
  scan finds (none at planning); and the list of changes archived in the
  range.
- **`README.md`:** the base, the commit and command of the collection, the
  counts, the two vocabularies of D5, and the number of ledger rows whose
  Destination names a command this design redefines.

It refuses to run when any of the four files exists, so it cannot
overwrite a sitting's work.

Counts at planning, from `--dry-run` at the base:

| What | Count |
|---|---|
| Rows | 34: frame 21, planning 2, drift 9 (`DR2` to `DR10`), drift register 2 (`REG1`, `REG2`) |
| Mentions | 31: 9 in adopted and drafted text (`K/framework.md` 7, `W/drafts/review.md` 1, `W/drafts/review.mapping.md` 1); 22 in background documents (`infrastructure-requirements.md` 9, `kit-map.md` 4, `rule-mechanics.md` 9) |
| Lines of `K/framework.md` that name Paseo | 4: `branch-cleanup` (line 2411), `session-launch` (2684), `worktree` (2718 and 2721) |
| Source files | 37, of which 30 changed since `64424a6f` and 12 since `2a15af7a`. A6a's drift notes name 25 of the 30 |
| Changed kit files outside the list (D4's scan) | 0 |
| Changes archived in the range | 26 |
| Ledger rows with Destination `command:session-launch` | 85 (frame 58, review 15, execute 5, change 3, complete 3, planning 1) |
| Ledger rows with Destination `command:worktree` | 57 |
| Ledger rows with Destination `command:branch-cleanup` | 39 |

A count that differs when the orchestrator runs the script is recorded
with the difference. Only an unreadable input is a stop.

The same script has two read-only modes that the audit and the
orchestrator use:

- `--check` reports five sections and exits 1 when any has a failure:
  - `rows`: every collected row and every drift row has a Home from the
    vocabulary and a Locator;
  - `mentions`: every collected line has a Disposition from the
    vocabulary and a locator or reason, and a line that names Paseo or
    `session-launch` in adopted or drafted text is `replaced`;
  - `neutral`: in `W/drafts/sessions.md`, no line names Paseo, Pi or
    Claude Code outside the `# Harness adapters` section, the Kit source
    fields and the opening note. The opening note is the text between
    the title and the first `# ` section heading. An item heading (`## `)
    inside it is a failure, so no rule can sit where the check does not
    look;
  - `drift`: every changed source file is named in
    `W/conversion/sessions/drift.md`, and D4's scan finds no changed kit
    file outside the list;
  - `scope`: every path changed since the branch left `main`, committed
    or not, is inside the Effect envelope's paths.
- `--drafts-problems` starts the front end on a free local port, prints
  what `/api/drafts` reports, and stops it. At base it prints 8 actions
  and 5 problems, all from A6a's drafts.

The script was run at planning in a scratch clone, on empty and on filled
files, and both modes behaved as described. After Plan Review round 1 the
changed checks were run there again on made-up files, and each failed
where it should.

### D4. Drift

The roadmap's drift rule applies to the launch, session and cleanup
sources this change reads, from the frame ledger's recorded commit
`64424a6f` to the base `137ebaa3`.

**What is in the source list.** The list is fixed in the script. It holds:

1. every source that one of the 34 rows cites;
2. the cleanup helpers; and
3. every kit file that changed in the range and whose diff names a
   launch, session or cleanup word.

For the third group, the kit files are the non-test files under
`.openspec-kit/`, `.agents/skills/`, `openspec/specs/` and `.pi/`, and
`AGENTS.md`. The words are `paseo`, `session-handoff`, `planner session`,
`work session`, `launch`, `review-poll`, `branch-cleanup`, `close-source`,
`mark-planner` and `worktree`. The script repeats this scan each time it
runs and reports any matching file that is not in the list. It reports
none at the base.

A kit file that did not change in the range has no drift. The ledgers
already read it at `64424a6f`, so its statements are in the 34 rows or
already carried. The `change-execution`, `plan-review`, `change-review`,
`toolkit-installation` and `toolkit-upgrade` specifications are such
files.

The 37 files are:

- the standards `harness-workspaces.md`, `operations-and-handoffs.md`,
  `isolated-agent-profiles.md` and `review-and-response.md`; the template
  `agents-block.md`; root `AGENTS.md`; and
  `.openspec-kit/docs/governance-confirmation.md`;
- the configuration files `model-roles.yaml` and `session-admission.yaml`;
- the helpers `session-handoff.mjs` with its seven library files,
  `paseo-workspace.mjs` with `governed-workspace.mjs`, `branch-cleanup.mjs`
  with its library file and `local-residue.mjs`, and `integrate.mjs`;
- the Pi extension `index.ts` and its README;
- the specifications `governed-work`, `governed-review`,
  `roadmap-development`, `default-branch-integration`,
  `change-completion` and `agent-action-runtime`;
- the skills `osgk-change-initiate`, `osgk-roadmap-develop`,
  `osgk-change-complete`, `osgk-change-execute`, `osgk-plan-review` and
  `osgk-change-review`.

S1 reads `git diff 64424a6f 137ebaa3 -- <file>` for each of the 30
changed files and writes `W/conversion/sessions/drift.md`:

- for each changed file, each change that adds, changes or removes a
  launch, session or cleanup statement, and its effect on any of the 34
  rows (a row whose cited text changed is marked stale, with the current
  text as the baseline);
- for each changed file with no such change, one line saying so.

A6a's `W/conversion/routing/drift.md` already describes many of these
changes up to `2a15af7a`, and added the rows `DR2` to `DR10` for them. S1
uses it as an index and may cite an entry of it in place of restating the
change. It still reads each diff, because A6a's notes were written for
routing.

A new launch, session or cleanup statement that no existing row carries
becomes a drift row in `rows.md` (`SD1`, `SD2` and so on, Kind `drift`,
with its source and statement) and is placed like any other row.
`W/conversion/drift/register.md`, the ledgers and A6a's files are not
edited.

### D5. What S1 drafts and where

All drafting is in W, in the shape of `K/schema/action-schema.md`, in the
style of the existing drafts. S1 writes rule text; the reasons, the
sources and the notes about what the design is not go in the mapping.

#### The settled design

These points are settled by the confirmed meaning and the roadmap item.
S1 drafts them and does not reopen them. Each names the held item it
settles. The owner corrected points 3, 5 and 6 at the early read, and
added to others: see "Owner corrections at the early read" below, which
prevails.

1. **One planner session per target.** Every action with Profile
   `planner` and Context `same` runs in the target's planner session. The
   schema's `same` is reworded to mean "the session of this action's
   profile for this target", not "the invoking session". An idea's planner
   session gets a label, as a change's does. Settles H-A6b-4 and
   design-review item 2.
2. **Three route kinds.** Every route says one of: continue here; start a
   fresh session, which returns to its caller; or return to the target's
   planner session. (Corrected: C2, item 8.)
3. **Questions come through the planner.** A worker or executor that
   needs the owner returns blocked, with its exact question, and does not
   wait. The planner quotes the question at a stop and names the session
   that asked. The owner's answer reaches the next worker in the owner's
   words, from the records. (Corrected: C1 and C2.) Settles H-A6b-5 and
   design-review item 7. The
   older "no relay agent" line is set aside until after cutover, and the
   inbox is item 5 of the owner-configured-models roadmap (H-A6b-6,
   design-review item 8).
4. **Launches without manual owner steps,** with the model the plan or the
   agreed orchestration names, under `launch-approval`, through the
   session interface. They match or beat today's handoffs and work
   sessions, which the 34 rows and the sources of D4 describe.
5. **A new planner session from a follow-up.** One step turns a follow-up
   taken "now" into a fresh planner session for its destination. That
   session is found later from the idea's commits and their trailers. A
   fork that carries the conversation is added only if a real case shows
   that the conversation was the needed input. (Corrected: C2, items 4
   and 9.) Settles H-A6b-1.
6. **The session interface.** One interface in the `osgk` helper covers
   what depends on the harness: start a session with its profile, model
   and label; send a return; wait for or read a result; find a target's
   sessions; read or write the label; and close. No operation names a
   harness. There is no stored session index: sessions are found from
   commits and their trailers. (Added to: C2, item 10, and A8.)
7. **The footer (decision 1).** The agent writes no state line in each
   reply. The session's label is stored with the session and shown as its
   name in the harness's own session list. A written line is added only if
   A4b's live test shows that the agent loses track without one. Settles
   H-A6b-2 and H-A6b-7. The label write also shows the label it replaces,
   which H-A4b-4 asks of this design.
8. **Waiting (decision 5).** For a short session, such as a review or
   research, the planner waits in its turn. For a long one, such as
   execution, the planner ends its turn and the result is committed to the
   records. The planner picks it up when the harness delivers the return,
   or at the owner's next message. The design works without live delivery.
9. **Flexible orchestration (decision 4).** The routes, profiles and
   models are a default pattern. The owner may prescribe a sequence, in
   any detail, or ask the agent to design one. Four limits apply:
   - the owner approves an agent-designed sequence before it is used;
   - it is recorded with the target;
   - a departure from it returns to the owner;
   - it changes who does the work and with which model, never which
     records, approvals and reviews apply.

   When the owner prescribes something in chat, their words are the
   approval. A model that is unavailable stops the work and is never
   substituted. The plan-named model, the model tiers and the
   executor-level rule are parts of the default pattern.
10. **Cleanup at every integration (decision 2).** Every route that
    integrates a branch into the default branch, whatever its target, ends
    with cleanup. It starts from today's `osgk branch-cleanup` and its
    release rules.
    - **Removed without asking:** the integrated branch, local and remote;
      its worktree; the operation's own scratch folders; and its own
      finished worker sessions.
    - **Listed with a recommendation, and removed only on the owner's
      answer:** other branches already merged; worktrees whose branch is
      gone or merged; open sessions of closed targets; orphaned
      follow-ups; and proposed ideas whose origin has closed and that
      nothing took up.
    - **Never removed:** unmerged branches, which are listed only; session
      files, because closing a session stops it and marks it closed;
      untracked files; and anything outside this repository.

    This cleanup is a third moment for `osgk follow-up list --orphaned`,
    so it amends A6a's rule that lists orphaned follow-ups at two moments
    only. Settles H-L1.
11. **A session in another repository (decision 3).** It starts only after
    the owner's yes, in a qualified checkout of that repository on this
    host, under that repository's own rules, with sensitive detail
    removed. It is a planner session there, so nothing returns here. With
    no qualified checkout, the owner gets a sanitized handoff to carry
    themselves. Settles H-A6b-8.

#### Owner corrections at the early read (2026-11-16)

The owner read S1's walk-through and changed the design in four places.
The owner's words, the planner's sorting of them (A1 to A12) and the
confirmation are in `C/plan-review.md`, "Execute escalation: owner's read
(design D6)". The points below are settled. F1 drafts them and does not
reopen them. Where one differs from points 1 to 11 above, it replaces
them.

**C1. Questions come through the planner, in the planner's words**
(replaces the second and third sentences of point 3).

1. A worker or executor never asks the owner. It writes its exact
   question into the records with what it returns.
2. **The planner may settle the question itself, without the owner.**
   The owner calls this a key pathway. The planner does so when the
   answer lies inside what the owner has already approved and inside the
   planner's own authority. It records its answer, and that the planner
   gave it.
3. A question that needs the owner's authority goes to the owner: an
   approval, a change of meaning, an effect outside the approved
   envelope, or a choice that is the owner's to make.
4. The planner brings such a question in its own words. It adds the
   context and perspective that the worker may lack: what is being asked,
   what it implies and what it means in practice. It may recommend. It
   may correct an assumption of the worker's, and says that it does.
5. The planner never changes the core issue or the facts. It presents
   them in the most complete, clear, accurate and actionable way.
6. The owner's exact answer is recorded in the owner's words. The planner
   may brief the worker in its own words, and the recorded answer stays
   the authority.

Items 2 and 3 are the planner's reading of where the line lies. The
owner's sheet says so.

**C2. One shared rule for the session context** (replaces "does not
wait" and "the next worker" in point 3, and the last sentence of
point 5).

1. **Where it applies.** At every route between actions where the
   session context could be reset: whether the target action runs in a
   session that already holds the work's context, or in a new one. It is
   not only for the moment after a question.
2. **Resume is the default.** The work continues in the session that
   already holds its context. For a planner action that is the target's
   planner session (point 1). For work that goes back to an executor or
   a worker, it is that session, when it is still open.
3. **A reset needs a technical constraint or an issue.** The shared list:
   - the target action needs another profile or other permissions, as a
     read-only reviewer does;
   - the action must be independent of the earlier conversation, as an
     isolated review is;
   - another model is named for it;
   - the session is closed or cannot be reached, or the harness cannot
     deliver into it;
   - its context is spent;
   - it was off track;
   - several units run at once.

   The list is the planner's reading of "a technical constraint or
   issue". The owner's sheet says so.
4. **Two ways to reset.**
   - *Fresh:* a new session starts from the records alone. This is the
     usual reset.
   - *Branch:* a new session starts from a copy of the idle session's
     conversation, and the original is left as it was. It is for the
     case where the conversation itself is needed and the same session
     cannot continue, for example because another model is named. A
     branch carries the work on. It is not a way to turn one session into
     several that do the same work.
5. **The record.** When the choice is not the default, the session that
   makes it records the choice and its reason in one line.
6. **Considerations for each action.** Each action whose incoming routes
   carry this choice adds its own short considerations to the shared
   rule. F1 finds these actions from the route table of the mapping. For
   an adopted or already drafted action, the considerations are held
   text for A4b.
7. **Earlier decisions stay.** Two contexts are already fixed by the
   owner, and the rule gives their reasons without reopening them:
   execution runs in its own session (owner, 2026-11-09: another profile
   and its own model), and an isolated review is fresh (independence).
8. **The three route kinds stay** (point 2). The second kind is reworded
   from "start a fresh session" to "hand the work to another session,
   which returns to its caller". This rule settles whether that session
   is resumed, branched or fresh.
9. **Changing the model partway.** A branch on another model makes it
   possible to carry one conversation on with a different model. This
   change designs the mechanism only. Which model runs which step stays
   with the default pattern and the agreed orchestration (point 9).
10. **The interface gains two things** (adds to point 6): sending a
    message to a session that its caller started, and starting a session
    as a branch of another. Each has a Pi entry and a Claude Code entry
    in the adapter tables.
11. **Limits.** Resuming an idle session and branching one are
    documented for Pi (`cli.md`, "Sessions": `--session`, `--fork`, with
    `--model` at start; `sessions.md`, "Choose how to branch") and are
    not proven here. When neither can be done, a fresh session reads the
    records. The design must work with that fallback alone.

This reverses the roadmap's line that a fork is added "only if a real
case shows" the need. The mapping records it as a departure.

**C3. Execution follows the approval of the meaning** (a new point).

1. The owner's approval of a change's meaning also approves its
   execution, inside the approved effects. Execution starts by itself
   once the plan passes review, when every review finding was fixed
   inside the approved meaning.
2. The owner can say "plan only" at the approval. The reviewed plan is
   then held until the owner starts it.
3. A finding that needs a change of meaning comes back to the owner. The
   owner's approval of that correction again covers execution.
4. This is today's kit behaviour. The adopted text of the new framework
   asks for a separate execution approval, so F1 writes held replacement
   text, each with its clause table, for:
   - `change.propose`, step 5 (`K/framework.md`): "execution is approved
     separately once the plan passes";
   - `review.planning`, step 8 `execute-now-or-hold`, and the routes
     "plan passed" and "hold" that it decides (`K/framework.md`);
   - the same step as drafted in `W/drafts/review.md`, with its
     acceptance preview, which stays;
   - the rule paragraph "Permission to act is not permission to
     continue" (`K/framework.md`), for its sentence that a passed plan
     stops before execution;
   - the sentence "One request for a spanning correction"
     (`K/framework.md`), which names the execution approval;
   - the row "The approved plan, or the execution approval" of the launch
     table in `sessions.launches`, which F1 edits in the draft itself.
5. F1 searches the adopted and drafted text for any other passage that
   depends on a separate execution approval, and lists each one it finds
   with a held item or a reason.

This lies outside the roadmap's A6b item. The mapping records it as a
departure.

**Q1. The executor has its own profile** (adds to point 4). The answer
is yes: held item H-S21 stays. A profile says what a session is for and
what it may do. It never fixes a model. The model comes from the plan,
an agreed orchestration or the owner's words, and from the profile's
role only when none of them names one. F1 adds that sentence to the
launch rule and to the executor profile's held text.

**Text changes** (inside the confirmed meaning):

- **A3, status of a long execution** (adds to point 8). When the owner
  writes while an executor is running, the planner session reports its
  progress from what the executor has committed: the tasks done and
  open in the task ledger, and the last commit. There is no live feed.
- **A8, no overlapping sessions** (adds to points 4 and 6). Before a
  session starts, the start operation looks for an open session with
  the same target, action and profile. It starts no second one, and
  names the one it found. Units that a plan or an agreed orchestration
  runs in parallel are the exception.
- **A10, closing other sessions** (adds to points 1 and 10). A session
  closes without asking only its own finished worker sessions. Taking
  over from another planner session, or replacing an older planner
  session, needs the owner's explicit yes that names it. Until then the
  work is not started here.
- **A11, the always-on rule** (adds to point 1). Only the parts of the
  planner rule that apply outside any action stay in the text every
  session carries. The rest is shown with the actions that need it. F1
  splits the rule and keeps the always-on part as short as it can.
- **Q2, Q3, Q4, Q6, D3 and D4** stand as S1 drafted them.

**Not part of this change:** the owner's future idea that the planner
assigns a model from how much judgment and detail a task needs (A4).
The mapping lists it under "Held for others".

#### Owner's answers after the audit (2026-11-16)

F2 fixed eleven of the audit's twelve items. It left one for the owner:
where a change's planner session works once execution has started
(audit item SA-4, question N2 on the owner's sheet). The owner answered
it, with a condition, and also answered the sheet's other open question
(N1). The owner's words and the planner's reading are in
`C/plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)".
The points below are settled. F3 drafts them and does not reopen them.

**N2. The planner session stays in the main checkout.**

1. A change's planner session is the session in which the owner
   discussed the idea. It stays in the project's main checkout for the
   whole life of the change. It does not move, and no second planner
   session starts for the worktree.
2. Once the change's worktree exists, the planner session runs each
   command that reads or writes the change inside that worktree. The
   change's records are still written only there.
3. The placement check looks at where a write lands, not at where the
   session sits. A write to the change that would land in the main
   checkout is still refused.
4. The integration and the final cleanup run from the main checkout. So
   removing the worktree stops no planner session's work.
5. Every other session of a change runs in the change's worktree, as
   drafted. The cleanup says what becomes of such a session when its
   worktree is removed: the operation's own finished worker sessions are
   closed, as drafted, and the guard keeps a worktree that a running
   session still uses, and reports it.
6. The affected texts are `sessions.planner-session` › "Where planner
   actions run"; `sessions.launches` › "Where a session runs";
   `sessions.cleanup`; and held item H-S7, if the adopted sentence needs
   a word on a session that works from another checkout.

**The owner's condition on N2.** In the owner's words: "as long we can
visually see wich changes/ideas a given session relates to. and its not
just a huge list of items in main checkout." The owner then described
the ideal in three further messages (`C/plan-review.md`, "Owner's
further direction" and "Owner's third message on the panel"): one list
of the ideas and changes underway, each with its status and its agent's
latest state; a click into the one to work in; the sessions underneath
on request; organized by repository, then target, then planner session;
and provided by "a paseo plugin or something". Later messages said
that the owner cannot work without such a surface, and settled what
part Paseo plays (point 5). The planner reads all of it as the five points below. They are a reading: the owner's sheet
shows them as one, and the owner may change them at acceptance.

1. **The name says what a session is for.** Every session's name in the
   harness's own list starts with its target, then the action and the
   profile, as S1 drafted (command `session`, `label`). F3 checks three
   things and fixes what fails: the name is set at an idea's first step;
   it follows when an idea becomes a change; and two planner sessions in
   the main checkout are told apart by the name alone.
2. **The main checkout's list stays short.** Only planner sessions sit
   there, one for each open idea or change. When a target is finished,
   the completion's question on leftovers names the target's planner
   session and proposes to close it. On the owner's yes it is marked
   closed. No planner session is closed without that yes (A10).
3. **One overview, by idea and change.** `osgk session find` with no
   target returns one entry for each idea or change underway in the
   repository. Each entry gives: the repository; the target's name and
   kind; its current status, which is the step it has reached, read from
   its records; and its planner session's name, state and last reply,
   with the reference that opens it. With a target, `find` returns the
   sessions underneath, as S1 drafted. The overview reads labels,
   commits and records, and keeps no list of its own. It adds no
   operation: it is composed from what `find` and `read` already return.
   Under the Paseo adapter the owner sees the same thing as Paseo's
   list of workspaces (point 5). Under another adapter it is a list as
   text, and a session is opened from the harness's own list by its
   name. For each
   adapter, the draft says what the harness's own list can show (search,
   sorting, named sessions only), and marks what is documented and not
   proven.
4. **Said plainly where it falls short.** If a harness's own list cannot
   meet the condition, the owner's sheet says so and names what is
   missing.
5. **Paseo runs the owner's sessions, as one adapter, and each target
   is a workspace.** The owner first asked for Paseo as a layer on top
   of the engine, then asked whether it is better to keep Paseo as the
   engine, and chose that (`C/plan-review.md`, "Owner's question: keep
   Paseo as the engine?" and "Owner's choice: A, with a requirement").
   The owner relies on Paseo as the development environment: the live
   view, approvals, voice, and the relay that the remote Windows
   commands use. The owner's requirement, word for word: "each
   idea/change is listed in a workspace and i can click and see the
   planning agent and its underlying sessions/subagents, to track
   everyhting happening." So:
   - **The engine stays one interface with adapters.** No rule and no
     command text names a harness. Paseo is a third adapter beside Pi
     and Claude Code, and the one the owner's installation uses. Which
     adapter an installation uses is a setting. The Pi and Claude Code
     tables stay, so the kit can run without Paseo.
   - **The record is never in Paseo.** What a session did is found from
     the commits and the change's records. Paseo's titles and labels
     mirror the session's label, and nothing reads them as the source.
   - **The layout,** as a requirement on the owner's display, in words
     that name no harness: each idea and each change is listed once;
     its entry holds its planner session for the target's whole life;
     and every other session of the target is shown under the session
     that started it. F3 writes it in `sessions.launches` › "Where a
     session runs".
   - **How Paseo meets it.** One workspace for each idea and each
     change, in the project of its repository, titled with the target.
     The planner session is in it and works from the main checkout
     (N2). Every other session of the target is started in that same
     workspace, as a child of the session that started it, with the
     change's worktree as its folder (N2, item 5).
   - **F3 adds the table "Paseo" to the adapters section.** It has one
     line for each operation of the interface and for each part of the
     layout, from the commands today's kit runs
     (`.openspec-kit/lib/session-handoff/paseo.mjs`) and from Paseo's
     help text. Each line is marked as proven by today's kit,
     documented, read in Paseo's code, or a gap. Two gaps are named
     whatever F3 finds: `branch`, a copy of a conversation as a new
     session; and placing a session in a workspace other than its
     folder's, which the planner read in Paseo's code and nobody has
     run.
   - **The fallback for the second gap** is said in the table and on
     the owner's sheet: the target's other sessions show in the
     change's worktree workspace, as today, and the planner's workspace
     names it.
   - **Rows placed again.** F3 places again every row whose home is
     `retired`, and every clause it dropped, only because Paseo was to
     go. The nine lines of adopted text that name Paseo stay replaced:
     the rules name no harness either way.
   - **Not done here:** nothing is built, and the full control panel is
     not designed. Paseo's list of workspaces is the owner's list until
     that item.
   - **For the roadmap:** the mapping's "Held for others" records the
     owner's messages on the panel and on Paseo, word for word, with
     three notes. First, "After cutover the kit does not use Paseo"
     becomes "no rule depends on Paseo; it is one adapter". Second, the
     runtime builds the Paseo adapter first, from today's helper, and
     proves the two gaps. Third, the owner finds today's orchestration
     through Paseo "clunky and error prone", so the runtime carries
     today's recovery rules and says what it improves. The mapping's
     "Departures" gains this one, beside the earlier ones.

   This corrects one line of the confirmed meaning. *Before:* "After
   cutover you open sessions from the harness's own list, by label.
   There is no multi-session panel until the after-cutover item."
   *After:* after cutover the owner sees and works in the sessions in
   Paseo, one workspace for each idea and each change. Paseo is one
   adapter of the engine, and no rule depends on it.

   Paseo is named only in the adapters section, in the held note and
   the departure, and on the owner's sheet.

The owner also remarked that this is a big change from the Paseo
system. The sheet says the difference plainly: today a change's
sessions are grouped under the change's worktree; in the design, the
planner sessions sit in the main checkout and are told apart by name.

**N1. The approval of the meaning covers the plan's choice of model for
each task.** Plan Review checks the marks, and the preview at the start
of execution shows them. A stronger model than the one the meaning
names still needs the owner's approval. The draft already follows this.
F3 moves N1 to the answered questions, and corrects any passage that
says otherwise.

#### After Change Review round 1 (2026-11-16)

The isolated review of the delivery made four findings (`C/findings.md`,
"Round 1"). The planner put four lettered points to the owner, and the
owner answered "approve." (`C/plan-review.md`, "Change Review round 1:
possible plan change"). The points below are settled. F4 drafts them
and does not reopen them.

**A. The meaning as corrected after the audit is confirmed by the
owner,** as "Owner's answers after the audit" above gives it, in four
parts: where the planner session works; Paseo as one adapter; the
layout; and the models for tasks. The layout was the planner's reading.
It is now the owner's confirmed meaning, and the sheet says so.

**B. The fifth work session (F3) is confirmed by the owner,** after it
ran. The planner had taken it from the owner's choice of A without
"hold".

**C. The main checkout after an integration.**

1. When the integration and the cleanup run from the primary checkout,
   the cleanup brings that checkout's default branch up to date itself,
   if the checkout is clean and on the default branch.
2. If the checkout is not clean, or is on another branch, it is kept as
   it is. The closing message says so, and says what is left to do.
3. This rewords one adopted clause. Today `branch-cleanup` fast-forwards
   a clean primary checkout only when that checkout is not the caller
   (held item H-S10; clause 2 of its table, which F3 kept word for
   word). F4 rewords it in H-S10 and marks clause 2 as reworded, with
   the reason. Every other guard of the cleanup stays.
4. F4 brings into line `sessions.cleanup` ("From where" and "Report"),
   the mapping's "Held for others" row on the local default branch,
   which is now decided, and the owner's sheet ("One consequence to
   know").

**D. What F4 writes besides C.**

1. **A held item for A4b on sessions that share the primary checkout.**
   The adopted framework already has the planning actions write a
   change's records on the default branch, in the primary checkout,
   until execution starts (`K/framework.md`, `change.propose`, step 6).
   The owner's answer on N2 adds the integration and the cleanup there.
   The held item names two cases and what the adopted text gives for
   each: two sessions that stage or commit there at once; and an
   integration or a cleanup that finds another session's unsaved work.
   It says what is left to decide, and does not decide it.
2. **The owner's sheet.** "What the design still asks of you" names
   every step the sheet leaves to the owner elsewhere and that still
   holds after C: archiving a finished workspace by hand until that is
   proven; the change's folder being kept if the fallback for the
   layout holds; and bringing the main checkout up to date when the
   cleanup had to leave it. The line "No question is open" stays only
   if it is true. The sheet records the owner's confirmations of A and
   B, and no longer calls the layout a reading.
3. **The route for the roadmaps,** in the held note: a Roadmap Develop
   update, which the owner starts, for this roadmap, the runtime
   roadmap, and item 7 of the owner-configured models roadmap. This
   change edits no roadmap.
4. **Two small stale lines:** the sentence in `progress.md` that says
   S1's second check run differed in `changedPaths`
   (`C/evidence.md`, section 2.2, says what is wrong with it), corrected
   by a dated note beside it and not by rewriting S1's record; and the
   "Next." line of the A6b section of `W/STATUS.md`.

#### Left to drafting

S1 decides these, inside the settled design, and records each choice with
its reason in the mapping. F1 does the same for the owner's corrections:
the id and wording of the context rule, which actions carry their own
considerations, and what the two new interface operations take and
return.

- the ids, titles and wording of the rules and commands, checked against
  the ids already in `K/framework.md` and the drafts;
- how each route gets its kind from the target action's Context and
  Profile;
- where an agreed orchestration is recorded, using the target's existing
  records and no new store;
- how the planner session and the worker sessions of a target are found
  from commits and trailers (the runtime's B3 spike,
  `openspec/changes/archive/2026-10-28-runtime-git-pi-spike/`, is the
  evidence);
- what each interface operation takes and returns;
- how each operation maps to Pi and to Claude Code.

A question that only the owner can decide goes to
`W/conversion/sessions/for-owner.md` with a recommendation. S1 drafts the
recommendation and says so.

#### The files

1. **`W/drafts/sessions.md`.** It starts with a one-paragraph note of its
   origin and holds, in this order:
   - the rules for points 1 to 5 and 8 to 11, and, after F1, the rule
     for the session context (C2);
   - one new command: the session interface, with its operations (points
     6 and 7). Commands that `K/framework.md` already has
     (`session-launch`, `worktree`, `branch-cleanup` and `model-roles`)
     are not redrafted in this file. Their replacement text is held in
     the mapping;
   - a section `# Harness adapters`, with one table per harness. The Pi
     table gives, for each operation, what Pi provides and the file and
     heading in Pi's installed documentation
     (`~/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/docs/`,
     Pi 1.5.2), and marks it "documented, not proven here" unless the B3
     spike proved it. The Claude Code table gives what that adapter would
     need for the same operation, from `claude --help` (2.1.321) or its
     documentation, and is marked "not built".

   Every rule and command sits under a `# ` section heading (`# Rules`,
   `# Commands`), as in the other drafts. Harness names appear only in
   the `# Harness adapters` section, in Kit source fields and in the
   opening note. No action card is drafted in full: a change to an
   adopted or drafted action is a held item.
2. **`W/drafts/sessions.mapping.md`.** It holds:
   - each drafted item with the rows, held items and decisions it carries;
   - **held items `H-S<n>`**, each with its exact target locator and the
     text A4b adopts. They cover at least:
     - the reworded `same` in `K/schema/action-schema.md` §6a;
     - the replacement Definition and Effects of `session-launch`,
       `worktree` and `branch-cleanup` in `K/framework.md`, and for
       `session-launch` also its heading and its Kit source line;
     - the sentence of `model-roles` that names `session-launch`;
     - `session-label` › "Where it is kept" and
       `routing.follow-up-outcomes` › "Cleanup" in `W/drafts/routing.md`,
       and its adapter item A7;
     - the two mentions of `session-launch` in `W/drafts/review.md` and
       `W/drafts/review.mapping.md`;
     - after F1: the passages of C3, item 4; the considerations of each
       adopted or drafted action that faces the context choice (C2,
       item 6); and any change that the context rule needs in
       `K/schema/action-schema.md` §6a.

     Every line that names Paseo or `session-launch` in adopted or
     drafted text is covered by one of these items (9 lines at
     planning). When a passage stays correct word for word, because the
     name it uses survives, its held item gives the passage as it stands
     after adoption and says what the name now refers to;
   - **a clause table for each replaced Definition or Effects**: every
     clause as it stands, marked kept, reworded, moved or retired, with
     its place in the replacement or the reason it is retired. A clause
     that exists only because of Paseo is retired by the owner's
     2026-11-16 direction; every other condition is kept. (Corrected
     after the audit: such a clause is placed in the Paseo table of the
     adapters section, and F3 places again the ones already retired;
     "The owner's condition on N2", point 5.) No replacement text names
     Paseo, and none names another harness;
   - **the route table**: every route of the adopted actions in
     `K/framework.md` and of the drafted actions in `W/drafts/`, with its
     kind (point 2);
   - the settlement of H-A6b-1 to H-A6b-8, H-L1 and design-review items
     2, 7 and 8, each with a locator;
   - departures from the roadmap text or the confirmed meaning, if any,
     each also on the for-owner sheet;
   - items held for A1d, A4b or the runtime, with the owner and reason.
3. **`W/conversion/sessions/rows.md`: a Home and a Locator for every
   row.** The homes are:
   - `drafted`: carried by an item of `W/drafts/sessions.md`;
   - `held-text`: carried by an `H-S<n>` item;
   - `carried`: already carried by adopted or drafted text that stays as
     it is;
   - `retired`: not carried after cutover, with the reason and the owner
     direction;
   - `after-cutover`: belongs to a later item, with its owner.
4. **`W/conversion/sessions/mentions.md`: a Disposition for every line.**
   - `replaced`: an `H-S<n>` item holds the replacement;
   - `kept`: still correct under this design, with the reason. It is never
     used for a line that names Paseo or `session-launch` in adopted or
     drafted text;
   - `background`: a non-normative document outside adoption, with what it
     describes and who owns any later edit. Background documents are not
     redrafted.
5. **`W/conversion/sessions/drift.md`** (D4).
6. **`W/conversion/sessions/for-owner.md`** (D6), and
   **`W/conversion/sessions/progress.md`**: each step's state, the sources
   read, and a handoff note per sitting.
7. **`W/STATUS.md`:** one new section for A6b, with a sitting table and
   the state after S1. Nothing else in the file changes.

#### The plain-language pass

The pass is S1's last drafting step. It comes after the owner's sheet and
the STATUS section are written, so that it covers them. S1 re-reads:

- every rule and command text of `W/drafts/sessions.md`;
- every held replacement text;
- the prose of `W/drafts/sessions.mapping.md` (its tables of ids and
  locators are not prose);
- `W/conversion/sessions/for-owner.md`; and
- the A6b section of `W/STATUS.md`.

It removes design, planning and review notes that leaked into rule,
command and held text, and rewrites what is hard to follow, without
changing meaning. It records a table "Rewrite coverage" in `progress.md`:
each target, whether it was simplified or kept as written, and the reason
when it was kept. A6a's check found 16 leaked notes in 88 passages, which
is why the pass is planned.

F1, F2, F3 and F4 re-read every passage they change in any of these targets,
and add their rows to the same table. S2 re-reads part 10 of its audit and
the questions it adds to the owner's sheet, and adds a row for each. The
orchestrator records the
reconciliation in `C/evidence.md` (task 6.2). This is the same-context
rewrite that Change Execute requires for new durable writing.

### D6. The owner's early read

The owner reads a short walk-through after drafting and before the audit,
and their answers are applied first (decision 7).

**What S1 writes.** `W/conversion/sessions/for-owner.md` has four parts:

1. **How it works for you:** at most eight short scenarios, each starting
   where the owner starts and saying what the owner does, what the agent
   does and what the owner sees. They cover: opening a target's planner
   session; a worker's question reaching the owner; a fresh review; a
   follow-up taken now; waiting for a long execution; an orchestration the
   owner prescribes or asks for; cleanup at an integration; and a session
   in another repository.
2. **What you no longer do by hand,** and anything the design still asks
   of the owner.
3. **Questions for the owner,** each with a recommendation, and any
   conflict with the confirmed meaning.
4. **Owner answers,** empty.

**How the read reaches the owner.** Change Execute never returns a
decision to the owner directly, so the read goes through the planner, as
the design itself says a worker's question should. It uses the kit's
existing rules and adds none:

1. **Execute escalates.** After S1 passes its check, the next tasks need
   the owner's answers. The confirmed plan requires them before the
   audit, and Change Execute may not ask for them. That is a missing
   prerequisite under Change Execute's stopping rule, and no independent
   work remains, because the audit follows the read. The orchestrator
   records the escalation in `C/evidence.md` under the heading "Execute
   escalation: owner's read (design D6)", with the unmet condition, the
   sheet's path and its commit. It checkpoints and starts
   `session-handoff.mjs start --entry osgk-plan-review` with the note
   "Execute escalation: owner's read (design D6)". The helper returns the
   packet to this change's planner. That ends the Execute session.
2. **Plan Review asks the owner.** The planner handles the packet as an
   Execute escalation under Plan Review Stage 2. It adds a section
   "Execute escalation: owner's read (design D6)" to `C/plan-review.md`,
   with its Preflight. It presents parts 1 to 3 of the sheet to the
   owner. That is the one exact owner decision Plan Review returns. It
   records the owner's answers in the section, word for word.
3. **Plan Review sorts each answer** in that section:
   - **no change:** the answer accepts what is drafted;
   - **text change:** the answer changes drafted text inside the confirmed
     meaning and this plan;
   - **meaning change:** the answer changes one of the eight decisions, an
     outcome part, a boundary or this plan.
4. **Plan Review records its result and restarts Execute.**
   - With no meaning change, the result is "prerequisite supplied; plan
     unchanged and stable at `<commit>`". Plan Review then launches a
     fresh Change Execute session under its own "Stop and return" rule,
     on the execution authority the plan already has.
   - A meaning change first goes through the protected-planning
     confirmation, Change Update and Plan Review. Execute is launched
     only after that Plan Review returns the plan stable.
5. **Execute resumes.** Its orchestrator copies the answers word for word
   from `C/plan-review.md` into "Owner answers" of `for-owner.md` and
   commits them. It launches F1 when any answer is a text change or a
   confirmed meaning change, and otherwise records "F1 not needed".

The kit already keeps an Execute escalation section outside Plan Review's
round count. The escalation uses no correction cycle, because the plan is
not corrected.

F1 applies the answers and nothing else. It also brings the walk-through
and the questions up to date, so that no position from before the answers
remains as current. An answer that F1 finds in conflict with the confirmed
meaning as corrected is not applied: F1 says so in its handoff note, and
the orchestrator escalates it (D8).

**What happened at the read (2026-11-16).** The owner answered in three
messages. Three answers changed the confirmed meaning (C1, C2 and C3),
and the owner confirmed the correction with "approve". Change Update
wrote it into D5, "Owner corrections at the early read", and Plan Review
returned the corrected plan stable (`C/plan-review.md`). F1 therefore
applies the text changes and the corrections together, from D5. The
orchestrator copies all three of the owner's messages into "Owner
answers".

The read is input to the drafts. It is not acceptance: Human Acceptance 1
comes after Change Review.

### D7. Sitting 2: audit and paper replays

S2 is a fresh session that has not seen S1 or F1. It fixes nothing. It
audits the text as F1 left it, against the confirmed meaning as the owner
corrected it (D5). It writes `W/conversion/sessions/audit.md` in ten
parts:

1. **Rows, mechanical.** The `rows` section of the script's `--check`, and
   every Locator opened: it resolves to an item of the drafts, an `H-S<n>`
   item, a named adopted or drafted passage, or a named later owner.
2. **Rows, judged.** All 34 rows and every drift row: is the home right
   for the statement and the confirmed meaning?
3. **Drift.** The `drift` section of `--check`, which also repeats D4's
   scan for changed kit files outside the source list. The diffs of
   `openspec/specs/governed-work/spec.md` and of two other changed files
   chosen by a named seed are read again, and every launch, session or
   cleanup statement they add or change is looked for in `drift.md`.
4. **Paper replays** on real cases. Each step cites the rule or operation
   used, and anything the design does not cover is a gap:
   - **(a) A question through the planner.** A6a's Execute escalation E2
     (`plan-review.md`, "Execute escalation E2", and `evidence.md` §10.2,
     §10.3 and §11, in the archived A6a change): the executor returns
     blocked, with its exact question in the records; the planner decides
     that the question needs the owner, and brings it in its own words
     without changing the issue or the facts; the owner's decision A is
     recorded in the owner's words; and the context rule settles whether
     the executor resumes or a new one starts, with the reason. The same
     replay takes A6a's escalation E1 (`plan-review.md`, "Execute
     escalation E1") as the case that the planner settled itself,
     without the owner.
   - **(b) A fresh review.** A6a's isolated Change Review Stage 1 of round
     3 (`evidence/2026-11-16-cr3-stage1-opus-high.md` in the archived A6a
     change): it launches with no manual step, with the model the plan
     names, and its result returns to the planner session, which waits in
     its turn. The context rule gives the reason that the review is
     fresh.
   - **(c) A follow-up taken now.** This change's own start (`C/proposal.md`,
     "Session trace"): the owner's "ok start a6b." in A6a's planner
     session becomes, in one step, a fresh planner session for the new
     target, with its label, and that session is found later from the
     target's commits. The replay names each step that today needed and
     the design removes. It also says what the context rule chooses for
     the continuation planner, which today read the source session's
     conversation: fresh or a branch, and why.
   - **(d) An orchestrated sequence.** A6a's 14 sittings (the table in
     design D1 of the archived A6a change, and their launch records in its
     `evidence.md`): the sequence is written as an agreed orchestration
     under the four limits, and each sitting is traced through the
     interface's operations, from start to close, with nothing missing.
     For A6a's escalations E1 and E2, the replay says whether each was a
     departure from the agreed sequence, which returns to the owner, or
     a question the planner could settle.
   - **(e) Cleanup.** Against A6a's completion (`evidence.md` §17 in the
     archived A6a change, and the Git history of its integration) and
     against the roadmap publication of 2026-11-16
     (`roadmaps/action-framework-conversion/review.md`, the two entries
     dated 2026-11-16, with commits `72f6e637`, `9e6ea729`, `9730d374` and
     merge `137ebaa3`). The replay uses the repository's real state, read
     with `git branch -a --merged main`, `git branch -a --no-merged main`,
     `git worktree list` and `paseo ls --all --json`, and sorts each
     leftover it finds into the three classes of D5 point 10. No follow-up
     list exists yet, so the replay uses one constructed orphaned
     follow-up and says that it is constructed. S2 removes nothing. It
     records only the sessions whose working directory is this
     repository or one of its worktrees. For any other session it gives
     a count only, with no title, path or id.
   - **(f) Execution follows the approval of the meaning.** This change's
     own path (`C/plan-review.md`, round 3, "Execution authority", and the
     launch that followed) against the held text of C3: the meaning
     approval, the reviewed plan, and execution starting with no second
     question. Then one constructed case where the owner says "plan
     only", and one where a finding needs a change of meaning. The
     replay says that both are constructed.
   - **(g) The context choice across a lifecycle.** The routes of A6a's
     lifecycle after its plan passed, taken from the archived A6a
     `plan-review.md` and `evidence.md`: its escalations, its Change
     Review rounds and the Execute sessions that followed them, up to its
     completion. For each route where the session context could be
     reset, the replay gives what the rule chooses (resume, branch or
     fresh), the reason, and the action's own considerations.
5. **Confirmed meaning, as corrected.** Each of the eight outcome parts,
   each of the eight decisions and each boundary against the drafts,
   read with the owner's corrections of D5: present as confirmed, absent,
   or departed. Then each item of C1, C2 and C3, Q1, and each text
   change (A3, A8, A10 and A11): present as settled, absent, or
   departed.
6. **Replacements.** The `mentions` section of `--check`. Every clause
   table is checked against the Definition or Effects it replaces: no
   clause is missing, no kept condition is lost in the replacement, and no
   replacement text names a harness. This includes the passages of C3.
   The audit also searches the adopted and drafted text for a passage
   that still depends on a separate execution approval and has no held
   item. For
   each replaced command, a seeded sample of one in ten of the ledger
   rows whose Destination names it is read: `command:session-launch` (85
   rows), `command:worktree` (57) and `command:branch-cleanup` (39). Each
   row's statement is found in the replacement text or in a retired
   clause with its reason.
7. **Interface and adapters.** The `neutral` section of `--check`. Each
   operation is judged for anything only one harness has. Each Pi entry's
   documentation locator is opened in the installed documentation, and
   the Pi version found is recorded. Each operation has a Claude Code
   entry.
8. **Held items.** H-A6b-1 to H-A6b-8, H-L1 and design-review items 2, 7
   and 8: settled with a locator, or recorded with an owner and reason.
   The route table: every route of `change.execute`, `review.delivery`
   and `idea.intent` has one kind, and so does a seeded sample of one in
   five of the others. For each of those routes where the session
   context could be reset, the target action has its considerations for
   the context rule, in the draft or as held text.
9. **Scope and the owner's answers.** The `scope` section of `--check`.
   Each of the owner's points A1 to A12 (`C/plan-review.md`, "Sorting of
   the answers", with the owner's two later messages) is found applied
   in the drafts as D5 settles it, and the walk-through agrees with the
   drafts. The always-on part of the planner rule is judged: does it
   hold only what applies outside any action?
10. **List of items.** Each item is labelled material or minor, and by
    kind. A leaked note or an unexplained term in rule text is a minor
    item.

S2 adds owner questions to `for-owner.md`, and changes no other file
except `progress.md`. Before it commits, it re-reads part 10 and the
questions it added, for plain wording. In `progress.md` it adds one row
for each of the two to the "Rewrite coverage" table, and one handoff
note.

### D8. Stops and fixes

- **F2.** If the audit's list has any item, material or minor, F2 fixes
  the list once, within S1's paths. An item that needs an owner decision
  goes to `for-owner.md` with the reason, and is not guessed. The audit
  does not run again: the orchestrator repeats the script's `--check` and
  the front-end checks on F2's text, and Change Review checks the final
  text.
- **F3.** The owner's answers after the audit (D5) are applied once, by
  F3, within S1's paths. F3 runs only on the owner's yes to a fifth work
  session, which the Effect envelope needs. F3 fixes only what those
  answers name. The audit does not run again after it: the orchestrator
  repeats the script's `--check` and the front-end checks on F3's text,
  and Change Review checks the final text. If F3 reports an answer as
  not applied, or a check fails on its text, that goes to the planner,
  which takes it to the owner, and no further sitting runs.
- **F4.** The corrections after Change Review round 1 (D5) are applied
  once, by F4, within S1's paths, on the owner's "approve" to a sixth
  work session. F4 writes only what D5 names for it. No audit runs
  after it: the orchestrator repeats the script's `--check` and the
  front-end checks on F4's text, and Change Review round 2 checks the
  changed text in the planner session. If F4 reports a point as not
  applied, or a check fails on its text, that goes to the planner, which
  takes it to the owner, and no further sitting runs.
- **A second material failure comes back to the owner.** After F2, any of
  these goes to the planner, which takes it to the owner, and no further
  sitting runs in this change without the owner's decision: a material
  item that F2 reports as not fixed; a `--check` failure on F2's text; or
  a front-end check that fails.
- **Stops.** Each of these stops the affected work and is escalated to
  the planner through `session-handoff.mjs start --entry osgk-plan-review`,
  under Change Execute's own rule: an unreadable input to the script; a
  model or pair that is missing or differs from D1; a launch that does
  not succeed within D2's recovery; a sitting that writes outside its
  paths; a sitting that fails its check or is interrupted a second time;
  a sitting not idle after 8 hours; a whitespace finding D2 does not
  cover; a writing target changed after its last recorded plain-language
  pass (task 6.2); an owner's read whose section in `C/plan-review.md` is
  missing,
  has no result, or leaves a meaning change open, when execution resumes;
  and an owner answer that conflicts with the confirmed meaning as
  corrected.
- **Owner decisions** found by a sitting are written to `for-owner.md`.
  Sittings never ask.
- **Roles stay separate.** The orchestrator writes no draft wording. S2
  fixes nothing. F1 applies only the owner's answers and corrections,
  F2 only the audit's list, F3 only the owner's answers after the
  audit, and F4 only the corrections after Change Review round 1.

## Specification impact

`skip_specs: true`. The outcome is draft text in the conversion workspace.
No accepted requirement or scenario in `openspec/specs/` describes those
drafts or anything under K, and no kit behaviour changes. Accepted owners
checked: none is affected. The launch, session and cleanup requirements of
`governed-work`, `roadmap-development`, `default-branch-integration` and
`change-completion` are read as sources and stay unchanged-compatible,
because v1 is untouched until cutover.

## Agent-behaviour surfaces

No instruction surface that an agent reads changes. The drafts and the
held text are not loaded by any agent, and the kit, `AGENTS.md` and the Pi
extension are not edited. The change-local task files instruct only this
change's own sittings. No behaviour change is expected, and no live check
is planned. The live proof of the adopted rule set is A4b's, and of the
interface the runtime's.

## Effect envelope

All effects are on this VPS. No Windows host is used.

- **Local delivery** inside the approved paths: `W/conversion/sessions/**`,
  `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, `W/STATUS.md`
  (the A6b section) and `C/**`.
- **Paid model calls: the sittings.** Up to six work sessions in this
  worktree, on D1's pairs: S1, S2, F1 and F2 when needed, F3 and F4.
  The owner approved four with the protected meaning. The fifth, F3,
  was added after the audit; the owner confirmed it after it ran. The
  sixth, F4, was added after Change Review round 1, on the owner's
  "approve" (`C/plan-review.md`, "Execute escalation: SA-4 not fixed"
  and "Change Review round 1: possible plan change").
  - *Purpose:* drafting, the owner's answers, the audit and its fixes.
  - *Limits:* each sitting writes only the paths its task file names. It
    launches, messages or stops no other agent, starts no server, and
    never pushes or publishes. No token budget is set. The spend is
    bounded by the number of sittings (six, each with at most one
    relaunch) and by the time limit below.
  - *Recovery:* each sitting holds its task file and its pair fixed. The
    helper's launch recovery allows 3 calls. An interrupted sitting may be
    launched once more for a named and checked cause (D2). The allowance
    is one relaunch, not the default two, because a sitting on Fable at
    high is costly. The time limit is 8 hours from a sitting's first
    launch, relaunch included.
  - *Stop conditions:* D8.
- **Local read-only runs:** the script's modes; `check-framework.mjs`;
  `check-server.mjs` and the script's `--drafts-problems`, which each
  start the read-only front end on a free local port and stop it; and, in
  S2, the listing commands of D7 part 4(e). Nothing is removed, and the
  host service that runs the front end is not touched.
- **Publication:** nothing is pushed beyond what the balanced policy
  requires for lifecycle checkpoints.

The lifecycle sessions the kit routes are not envelope effects: Plan
Review and its isolated Stage 1, the two Change Execute sessions (before
and after the owner's read), Change Review and its isolated Stage 1, and
Change Complete.

## Documentation Plan

| Document | Audience and need | Owner and location | Action | Proof |
|---|---|---|---|---|
| The session design | A4b's adopter and the runtime's builder: the rules, the interface and the adapters | New `W/drafts/sessions.md`, the one complete statement of the design | Write (S1); correct (F1, F2) | Automated Evidence 4 to 6 |
| The mapping | Reviewers and A4b: where each row, held item and replaced clause went, and why | New `W/drafts/sessions.mapping.md` | Write (S1); correct (F1, F2) | Automated Evidence 1, 3 and 6 |
| Working records | The sittings, the audit and Change Review | New `W/conversion/sessions/{README,rows,mentions,sources,drift,progress,audit}.md` | Write (script, S1, S2) | Automated Evidence 1 to 3 and 8 |
| The owner's sheet | The owner: how the design works for them, and what they are asked | New `W/conversion/sessions/for-owner.md` | Write (S1); answers copied in by the orchestrator; kept current (F1, F2) | The owner's read (D6); Human Acceptance 1 |
| Workspace status | Anyone opening the workspace: where A6b stands | `W/STATUS.md`, one new section | Add (S1); keep true (F1, F2); sitting table completed by the orchestrator | Task 6.1 |
| Consumers of the design | `K/framework.md`, `K/schema/action-schema.md` and A6a's drafts | Not edited here | NONE: each needed change is an `H-S<n>` item that A4b adopts | Automated Evidence 3 |
| The roadmap item A6b | Readers of the roadmap | `roadmaps/action-framework-conversion/roadmap.md` | NONE here: reconciled at Change Complete, in the roadmap's own lane | — |

The design is stated once, in `W/drafts/sessions.md`. The mapping, the
owner's sheet and the status section point to it and do not restate its
rules. The documentation requirements apply to the two draft files, the
owner's sheet and the A6b section of `W/STATUS.md`. The plain-language
pass (D5) is their rewrite: S1 runs it last, over all of them; F1, F2,
F3 and F4 re-read the passages they change; and tasks 6.2 and 7.2
record the reconciliation.
The other working records are tables and notes for the sittings and the
reviewers. They get no separate pass, except part 10 of the audit, which
S2 re-reads.

## Risks and trade-offs

- **Pi beyond session creation is unproven.** The adapter table rests on
  Pi's documentation, and the audit opens every locator. The runtime
  proves the operations live. A gap found then comes back as a correction
  to adopted text.
- **Waking an idle planner session from outside is unproven in Pi.** The
  waiting rule therefore must work without it, and the audit's replays (b)
  and (d) check that it does.
- **The owner's read splits execution into two Execute sessions.** That
  costs one more orchestrator launch. The read travels as an ordinary
  Execute escalation, which keeps the kit's rule that Execute does not
  return decisions to the owner. It is also the pattern this change
  designs.
- **F1 carries more than a fix.** The owner's corrections add a rule,
  two interface operations and held text for several actions. F1 runs on
  the drafting model, commits in steps and can be relaunched once from
  its commits (D2). The audit checks all of it.
- **Resuming and branching a session are unproven in Pi.** The context
  rule must work with a fresh session alone, and the audit's replays (a)
  and (g) check that it does.
- **C3 changes text of the planning actions, outside the A6b item.** It
  is held text only. A4b adopts it with the rest, and its live test
  covers it.
- **One sitting holds the whole design.** The rows are few (34), but the
  design work is new. S1 commits after each step and can be relaunched
  once from its commits (D2).
- **No second audit.** The text of F2, F3 and F4 is checked mechanically
  and by Change Review, not replayed again. Change Review round 1 read
  F2's and F3's text in an isolated session and found what F4 corrects. The owner chose this, and a second material
  failure comes back to them.
- **The owner's installation keeps depending on Paseo.** The owner
  chose it, for what Paseo gives them. The rules name no harness, the
  record is never in Paseo, and the Pi and Claude Code tables stay, so
  the dependence is one adapter and not the design. Two parts of the
  Paseo table are not proven: a branch, and a session shown in a
  workspace other than its folder's. The second has a named fallback
  (D5, "The owner's condition on N2", point 5).
- **The Paseo table is written after the audit.** No audit replays it.
  It maps to commands that today's kit runs daily, and Change Review
  checks it.
