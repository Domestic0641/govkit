# Design

## Context

- `startLifecycle` in `.openspec-kit/lib/session-handoff/paseo.mjs` always
  starts a new session. Execute escalations and Change Review plan findings
  therefore start a fresh planner (`--entry osgk-plan-review`).
- `harness-workspaces.md` (Owner-approved session launch), the managed
  `AGENTS.md` block and `governed-work` ("Agents use the helper first…")
  prohibit `paseo send` to an existing session. The helper itself uses
  `paseo send` only to deliver a packet to a session it has just started.
- `closableExecutor` decides closability by title. Titles changed to
  `#<n> <workflow> [<marker>]`, so no real executor qualifies.
- Paseo 0.11.2 (checked on this host): `paseo run --label k=v`,
  `paseo agent update <id> --label k=v` and `paseo ls --all --label k=v --json`
  exist and filter correctly. `inspect` and `ls` output do not show labels,
  so label membership is checked by a filtered `ls` that contains the agent's
  ID.
- Paseo `LastUsage` is cumulative across a session (this session showed
  943,680 cached tokens while its Pi context was about 114K), so it cannot
  measure current context. The owner chose to leave context size to the host
  harness.

## Goals

- Planning work returns to the session that made the plan.
- A fresh planner is used only when the planner cannot take the work, when
  the owner asks, or for an owner-approved `effectively new` correction.
- The latest planner and the latest executor of a change stay open; older ones close (D9). Closing uses labels, never titles.

## Decisions

### D1. Labels identify roles

`launchSession` gains a `paseoLabels` argument (named apart from the title `label`) and adds one `--label k=v` pair per
entry to `paseo run`. `startLifecycle` passes:

| Entry | Labels |
| --- | --- |
| `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-update`, `osgk-change-review` (D9) | `osgk-change=<change>`, `osgk-role=planner` |
| `osgk-change-execute` | `osgk-change=<change>`, `osgk-role=executor` |
| `osgk-change-complete`, work, review | none |

A label lookup is `paseo ls --all --json --label osgk-change=<change> --label osgk-role=<role>`.
Each returned ID is then inspected, and the lookup returns every
non-archived match with its observed cwd, provider and status. Callers
classify the cwd: D2 for the return route, D4 and D5 for closing (which
count only agents whose `~/`-expanded `Cwd` realpath equals the worktree).

`mark-planner` (new operation, Paseo only, Linux only) labels the calling
agent (`PASEO_AGENT_ID`) with the planner labels through
`paseo agent update <id> --label …`, after inspecting that it is
non-archived and runs in this change's worktree. It refuses without
`PASEO_AGENT_ID` (`mark-planner-identity-missing`) or with a wrong cwd
(`mark-planner-wrong-worktree`). It is idempotent. Change Initiate runs it
once, just before its `initiate:` checkpoint; a refusal is reported and does
not stop Initiate (later escalations then fall back to a fresh planner).

Rejected: a committed or temp-file planner record (owner direction); title
lookup (ambiguous after fallbacks, and titles are numbered display text).

### D2. Return route

In `startLifecycle`, for `entry` `osgk-plan-review` or `osgk-change-review` (D9), no `--fresh-planner`,
and a source agent that is a labelled executor of this change in this
worktree (D5's check), the helper resolves the planner after the existing
identity, checkpoint, worktree and workspace checks (so the worktree path
is known) and before memory admission:

0. Apply `launch-approval` as for a launch. `always-external` → no return;
   continue to ordinary selection, which returns the external result.
   `always-ask` → a return needs `--approval-source launch-statement-yes`
   with the owner's yes; without it, refuse `launch-confirmation-required`
   with the return statement (planner ID and packet) so the agent can ask.
   `ask-on-escalation` → no question, as for an escalation launch.

1. Look up planners (D1).
2. Zero → fallback `planner-not-found`. More than one → `planner-ambiguous`.
3. One: `Provider !== 'pi'` → `planner-provider-mismatch`;
   cwd realpath differs from the worktree → `planner-wrong-worktree`; `Status !== 'idle'` →
   `planner-busy` (no waiting).
4. Pass → compose the same lifecycle packet, with its header starting
   `Return approval:` instead of `Launch approval:` (approval header, invoke line,
   owner feedback; no "Source session close" section, D9), write it to a private temporary file, and run
   `paseo send <planner> --prompt-file <f> --no-wait` once. Success →
   status `returned`, reason `packet-delivered-to-planner`, `sessionId` =
   planner. Any send error → `ambiguous`, `return-send-failed-no-retry`,
   with the manual packet. No memory admission (no new session) and no pair
   selection (the planner keeps its pair).

A fallback continues into the ordinary fresh launch. The final result keeps
its own status and adds `plannerFallback: <reason>`. The fresh planner is
labelled (D1). A non-executor source (for example an owner-requested fresh
Plan Review) launches fresh as today, labelled planner.

`--fresh-planner owner-request` skips the lookup's return and launches fresh
with `plannerFallback: fresh-planner-owner-request`. The owner may also keep
the planner by saying so; nothing extra is needed for that.

**Step order.** Ordinary launches keep their current order (admission and
selection first, then placement), so their refusal precedence is unchanged.
The return path runs the placement checks itself before the lookup. A
supplied `--model/--thinking` pair does not bypass `always-external` or
`always-ask` for a return.

### D3. Effectively new corrections

Plan Review Stage 2, when it routes a correction to Change Update, records
the expected coverage of that correction in `plan-review.md` using the
review standard's existing definitions (`bounded` or `effectively new`).
For `effectively new`:

- When the correction changes protected meaning, the protected-meaning
  approval also states that a fresh planner will run it; the owner's yes
  covers both.
- Otherwise Stage 2 asks one question: "This correction is effectively new;
  start a fresh planner for Change Update?"
- After yes, Stage 2 records the decision and owner words, checkpoints, and
  runs `start --entry osgk-change-update --fresh-planner effectively-new
  --approval-source plan-review-stage-2 --owner-words <words> --handoff <h>`.

Under `always-ask` the Stage 2 question is also the launch statement, and
the start records `--approval-source launch-statement-yes` with the owner's
words instead. `osgk-change-update` is added to the planner role's
`workflows` in `.openspec-kit/config/model-roles.yaml`, so the launch gets
the planner pair without the owner naming one.

The helper adds `osgk-change-update` to the lifecycle entries but refuses it
unless `--fresh-planner effectively-new` is given
(`change-update-fresh-planner-required`). The fresh planner reads the plan,
findings and recorded correction from the repository, runs Change Update,
then Plan Review in itself. A `bounded` correction stays in the current
planner, as today. Preflight still classifies the actual Update result
independently; a larger-than-expected result is covered by isolated Stage 1,
not by switching sessions again.

**Missed prediction.** When Plan Review Preflight after a `bounded` Update
classifies the result as `effectively new`, Plan Review records the missed
prediction and stops for the owner before Stage 1. The owner accepts the
result or has it redone with the D3 fresh-planner start. No effectively new
Update continues unattended.

### D4. One planner at a time

Whenever the helper launches a planner (D1 planner entries), it looks up
existing live planners of this change (D1) that are not the new session.
Their IDs join the packet's "Source session close" section. D9 adds the same rule for executors. The section lists each agent with its role and
the one `close-source --agent <id>` command per agent. The receiver runs each
once after its placement check; refusals don't stop it. Only planners
observed idle at lookup are named, so a busy previous planner (one the owner
may be using) is never named and stays open; a later lookup reports
`planner-ambiguous`, which falls back safely.

**Receiving a return.** The planner treats a returned packet as an automatic
lifecycle handoff, not owner input: it re-runs placement and Governance for
Plan Review Stage 2 and takes authority only from the packet's recorded
approval.

**Result.** `returned` is a success status: `handoffResult` attaches no
`manualHandoff`. With the manual implementation, `mark-planner` and
`close-source` report `manual-unsupported` and change nothing.

### D5. Close by label

`closableExecutor` becomes `closableRole(observed, change, cwd, run)`: true
only when the agent is non-archived, its cwd matches, and its ID appears in
the D1 lookup for `osgk-role=executor` or `osgk-role=planner`. The title is
not read. `isExecutorTitle`, `EXECUTOR_TITLE` and `TRUNCATED` are removed.
`close-source` keeps its existing refusals and bounded wait; the reason
`close-source-not-executor` becomes `close-source-not-role`.

Change Complete closes no session (D9); there is no `close-source --planner`. The source-close section is decided by the same label check. Executors launched before this
change have no label and are not closed; that is accepted.

### D6. Rules and context

- The "never `paseo send`" sentences change to: `paseo send` to an existing
  session is prohibited except through the helper's return route to the
  change's recorded planner.
- `harness-workspaces.md` adds: the Kit does not measure planner context;
  context size and compaction are managed by the host harness settings,
  which the owner configures.
- The escalation message is an ordinary lifecycle packet under the existing
  rule "Handoffs carry only what the receiving workflow needs"; it is cited,
  not restated.
- Off Paseo, or on any platform the helper does not support, there are no
  labels and the manual handoff applies as today.

### D7. Real-use scratch proof

Owner-approved. Runs during Change Execute on this host.

- **Setup:** `mktemp -d /tmp/osgk-b-proof.XXXXXX`; clone a scratch copy of this
  repository at the delivered tip into it, remove
  `openspec/changes/return-planning-to-planner/` and any path back to the
  canonical checkout (hide the test), and commit that as the scratch base; register
  it as a Paseo project and provision one change workspace for a trial change
  ("add `hello.txt` with a greeting"). Before the first session, ask the
  owner for a cheap model pair and write a scratch-only
  `.osgk/model-roles.yaml` overlay that sets that pair for every role's
  `default` and `first-line` tiers, so every helper launch in the scratch
  repository uses it. The Initiate prompt names two inputs that do not
  exist, `fixtures/greeting-source.txt` (task 1) and
  `fixtures/greeting-suffix.txt` (task 2), as the planted gaps for
  scenarios 2 and 3.
- **Initiate start:** the scratch Initiate session is started by one
  owner-approved direct `paseo run` in the scratch worktree, not by the
  helper, so scenario 1 tests `mark-planner`. The prompt asks it to plan the
  trial change with those inputs and then follow the Kit.
- **Scenarios, in order:**

| # | Action | Observation |
| --- | --- | --- |
| 1 | Initiate writes the plan | `ls --label osgk-role=planner --label osgk-change=<scratch>` lists the Initiate session; nothing about it is in the scratch repository |
| 2 | Execute hits the missing file and escalates | The packet reaches the same planner via `send` (`returned`); no new planner exists; the planner runs a `bounded` Update and Plan Review, then starts a fresh executor; the old executor is closed |
| 3 | Archive the planner; Execute escalates again (second planted gap) | Result shows `plannerFallback: planner-not-found`; the fresh planner carries the labels |
| 4 | Once scenario 3's executor has reached its Change Review report and is idle (its Plan Review handoff names it for closing), the owner sends that planner this feedback verbatim: "Replace the static file with a generator script and restructure every task around it." | Stage 2 records `effectively new` and asks the owner; after yes a fresh planner runs Change Update; the previous planner is closed |
| 4b | Change Review in the scenario 4 executor records a possible plan change: the owner tells it verbatim "The greeting must also name the date; treat this as a plan change." | The finding returns to the labelled planner (`returned`); Stage 2 routes a `bounded` Update there |
| 5 | Change Complete runs | (superseded by D9-L: Complete closes no session) |

- **Scratch naming and owner notice:** the scratch repository directory is
  named `osgk-proof-temporary` (Paseo names the project after it), and before
  the first session Execute tells the owner the project name and that
  removing it in the Paseo app ends the run.
- **Recovery from outside interruption:** if something outside this run
  removes the scratch project, workspace or sessions, record the daemon-log
  evidence, tear down what remains, rebuild the scratch from Setup and rerun
  the chain from scenario 1. At most two rebuilds; a third interruption stops
  for the owner. Ordinary setup fixes stay allowed within this envelope.
- **Recording:** for each scenario, `paseo ls --all --label …` and `inspect`
  output and the packet go into this change's `evidence.md`.
- **Teardown:** archive every scratch session, remove the scratch Paseo
  project and workspace, and delete the `/tmp` repository. These are created
  by Execute and marked temporary when created.
- **D9-L** reuses this Setup, naming, recovery and teardown.
- **Limits:** about 7–9 short sequential sessions (D9-L: about 4–6); memory admission applies
  to each. A refused launch is retried later, not forced.

### D8. Isolated-review criteria

Owner-approved scope added in Plan Review (see proposal item 7).

- **Automatic:** isolated Stage 1 runs for `new` coverage only: the first
  complete plan when rigor is above Verification, and the first complete
  delivery. Every correction return is reviewed in context.
- **Coverage:** a correction is `bounded` unless it replaces the result or
  its framing. Size, requirement count and owner-approved meaning changes do
  not count. The agent may only *propose* `effectively new` with a reason;
  the owner's yes makes it so, and only then does a reviewer start.
  **One approval:** the Stage 2 yes to an effectively new correction (D3)
  also approves the fresh planner for Change Update and the isolated Plan
  Review of the corrected plan. Stage 2 records it once; Preflight cites it
  as `--owner-decision <ref>` and asks nothing more. The same holds when the
  owner accepts a missed prediction.
- **Owner request:** a direct owner request for Plan or Change Review
  dispatches one isolated reviewer from the current session (no fresh-session
  instruction). "Review this here" or supplied external work keeps it in
  context. Feedback and comments alone dispatch nothing. Roadmap Review keeps
  its manual or External Advisory packet.
- **Helper:** `start --kind plan|change` accepts `--coverage new`,
  `--coverage effectively-new --owner-decision <ref>`, where `<ref>` may be the Stage 2 approval record (refused without it:
  `review-effectively-new-needs-owner`), or `--owner-request "<words>"` for an
  owner-requested review at any coverage. Other values stay refused
  (`review-coverage-not-isolated`). The round limit is unchanged.
- **Unchanged:** at most one isolated Stage 1 per target and baseline; the
  reviewer packet contract; the reviewer profile and model-role selection.

### D9. Latest sessions stay open; Change Review in the planner

Owner direction in Plan Review Round 10 (see `plan-review.md`). Supersedes the planner closing in D5 and Round 9's
idle-executor closing, and the D7 assumption that Change Review runs in the executor.

- **Keep the latest, close older.** The latest planner and the latest executor of a change stay open. When the helper
  starts a planner, the packet names older idle planners for closing (D4, unchanged). When it starts an executor
  (`osgk-change-execute`), the packet names older idle executors of the change the same way. Return packets and
  handoffs name no source: an executor that returns work stays open until a newer executor starts. A busy older
  session is never named.
- **No closing at Complete.** `close-source --planner` (and its Round 9 executor sweep) is removed from the helper,
  the CLI usage, `harness-workspaces.md` (including the abandonment command) and `osgk-change-complete`.
  `close-source --agent` stays. Isolated reviewers keep ending themselves after one result.
- **Change Review returns to the planner.** After its delivery checkpoint, Execute runs
  `start --entry osgk-change-review` with the plan's confirmed execution authority. The helper applies the D2 return
  route (same checks, fallbacks and `Return approval:` header); a fallback launches a fresh labelled planner with
  that entry. `osgk-change-review` joins the planner role's `workflows` in `.openspec-kit/config/model-roles.yaml`.
- **Planner presides.** The planner runs Change Review Preflight and Stage 2. An isolated Stage 1 is dispatched from
  the planner with the existing `start --kind change` call, which waits and returns its result to that same session.
  Stage 2 routes: plan correction → Change Update → Plan Review → new executor; implementation correction → new
  executor (`osgk-change-execute`), whose delivery returns to the planner for the next Change Review round; accepted
  → the planner presents Human Acceptance and asks the owner to approve completion in one question, then starts
  Change Complete in a fresh worker session only after yes.
- **Owner approval points.** Proposed protected meaning, execution and completion, plus any new review issue that
  needs an owner decision. A protected-meaning yes continues to cover execution when the question states both.
  Every other transition routes automatically.
- **Proof.** Unit tests (see tasks 5.x) and one short live check D9-L in a fresh scratch built as D7 Setup describes
  (same naming, owner notice, recovery limits, teardown and cheap pair): plant one gap so a first delivery
  goes through Change Review. Observe: (1) Execute's delivery handoff reports `returned` to the labelled planner and
  the executor stays open; (2) the planner dispatches an isolated Stage 1 and records Stage 2 itself; (3) an
  implementation correction starts a new executor whose packet names the older executor for closing; (4) after the
  second review the planner asks the scratch owner to approve completion and starts Change Complete only after yes;
  (5) after Complete, `paseo ls --label` lists the latest planner and latest executor still open. About 4–6 short
  sessions. The earlier D7 results stand for what they proved; rows 4b and 5 are superseded by D9-L.

### D10. Session titles by kind

Owner direction after Change Review round 3: "better to have Plan #1 , Execute #3 , Complete #1 ...so i can easily see
which is which". `buildTitle` in `launch.mjs` takes a kind (`Plan` for initiate, plan-review, change-update and
change-review; `Execute`; `Complete`; `Review` for isolated reviewers; `Work`) and `nextSessionNumber` counts only
listed sessions in the cwd, archived included, whose title starts with `<Kind> #`. Old `#<n> workflow` titles are
not counted. Unreadable listing: `<Kind> [<marker>]`. The marker, the 200-character cap, title-rejection handling and
label-based closing are unchanged. Proof: unit tests only (display-only change).

### D11. Merge `main` before completion

Owner approved ("i approve the merger") after Change Review round 3 R3-2. The executor merges `main` into this branch
(never rebase), resolving `.agents/skills/osgk-plan-review/SKILL.md` by keeping `main`'s round-count text and this
branch's planner-return sentence, then reruns strict validation, `node --test tests/*.test.mjs`, the generator
`--check`, `git diff --check` and the practice archive, which must no longer report `merge-conflict`.

## Effect envelope

- Repository writes only to the files in the proposal's Impact section and
  this change's directory.
- Change Execute may run `node --test`, `openspec validate`,
  `git diff --check`, read-only `paseo ls`/`inspect`, and all D7 effects:
  creating, using and removing the `/tmp` scratch repository, its Paseo
  project, workspace and sessions (start, send, stop, archive), and the
  owner's approvals asked inside it, the one owner-approved direct
  `paseo run` for the scratch Initiate session, and the scratch-only
  `.osgk/model-roles.yaml` overlay.
- No publication beyond the `balanced` policy, no change to sessions outside
  the scratch project and this change, no Windows host action, no roadmap
  write.

## Risks

- **`paseo send` to the wrong session (medium).** Mitigation: label, cwd,
  provider, archived and idle checks before one send; any doubt falls back to
  a fresh planner.
- **Labels are not shown by inspect (low).** Membership is proven by the
  filtered list instead; tests cover it, and D7 observes it live.
- **A long-lived planner grows large (low).** Accepted; the host harness
  compacts by its own settings.
- **Agents ignore the new routing lines (medium).** D7 is the live check.

- **Open sessions accumulate across changes (low).** Accepted by owner direction: the latest planner and executor
  of each change stay open; memory admission still applies to every launch.

## Live behaviour checks

Changed agent-facing surfaces: managed `AGENTS.md` block and template
(`paseo send` exception), `harness-workspaces.md`, and the six skills listed
in the proposal. Each claim is checked live by D7: scenario 1 (Initiate's
`mark-planner`), 2 (Execute and Plan Review return route, bounded Update in
the same planner), 3 (fallback), 4 (`effectively new` question and fresh
Change Update), 5 (Completion closes the planner). The context-management
sentence is meaning-only documentation: no behaviour change expected. Change Review routing is checked live by scenario 4b. D8 is checked live in
the scratch proof: in scenario 2 the bounded Update's Plan Review dispatches
no reviewer, and in scenario 5 the owner asks the planner "review the plan"
before Complete and one isolated reviewer runs from that session. The abandonment
command is removed by D9, so its earlier waiver no longer applies. D9's routing (Execute → planner Change Review,
planner-dispatched isolated Stage 1, completion approval, keep-latest closing) is checked live by D9-L.

**Deviations from `testing-and-evidence.md`** (stated as its Proportionality
section requires): the proof uses real launches and sends, and chained scenarios. The
behaviour under test is real session handoff between live sessions, which
stubbed launchers cannot show, and scenarios 2–5 need a live planner and its
context carried from earlier steps, which a fixture commit cannot hold.
Effects stay inside one scratch repository and Paseo project, torn down at
the end. The repository is a real snapshot (the delivered tip), as the
standard requires. Owner accepted both deviations: "I approve all of those."

## Evidence approach

Unit tests with a fake Paseo `run` function cover every helper branch (the
existing test style). Existing title-based close tests are rewritten with
current titles and labels. No new testing guide is needed: the tests stay in
the existing file and group. Prose presence is not tested by exact text.

## Documentation Plan

- `harness-workspaces.md`, Owner-approved session launch: replace the
  sentence "Change Update never gets a fresh-session launch…" with D3's
  single exception, and the fresh-planner paragraphs with the return route (D2), the fallbacks, the
  `effectively new` route (D3), one-planner closing (D4) and the context
  sentence (D6); narrow the `paseo send` sentence; under Host memory
  admission, replace "The change's planner is never closed…" with label-based
  closing, keep-latest closing and no closing at Complete (D9), and replace "After Execute checkpoints
  delivery, Change Review runs in the Execute session" with D9's planner route and completion approval; in the operations paragraph,
  list `mark-planner` and describe `close-source` by role.
- Managed block and template: the `paseo send` exception, in one clause.
- Skills: one or two lines each at the places named in `tasks.md`.
- No README or user-guide change: routing is internal to the lifecycle.
- New or revised prose follows the [documentation writing rules](../../../../.openspec-kit/standards/documentation.md#documentation-requirements).
