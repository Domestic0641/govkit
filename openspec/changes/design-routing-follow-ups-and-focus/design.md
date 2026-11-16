# Design: design routing, follow-ups and focus (A6a)

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. The protected meaning is
[`confirmed-meaning.md`](confirmed-meaning.md); this design realizes it and
adds nothing to it. Plan Review round 1 (`C/plan-review.md`, RF1 to RF10)
corrected this design. RF5 corrects one fact in the confirmed meaning (the
drift size, D4), with the owner's "Okay" of 2026-11-15. Change Review CR-R2
changes the follow-up outcomes, with the owner's "Approve" of 2026-11-16
(D9).

## Context

The conversion has drafted and audited the review, execute and complete
actions (A1a–A1c). Each conversion held rows it could not place without a
routing design as `routing-layer:<topic>`. A6a places them and drafts the
rules the cutover needs for routing, follow-ups, related ideas and focus.
The method and session pattern follow the archived A1c change
(`openspec/changes/archive/2026-11-10-draft-complete-workflow/`), reduced
to the sittings the owner confirmed.

## Goals and non-goals

**Goals:** the seven outcome parts of the confirmed meaning, drafted in the
schema's shape, every held row placed, and a live focus result in Pi.

**Non-goals:** any kit, extension, `AGENTS.md` or `K/framework.md` edit; the
planner session, route launches and new sessions (A6b); an engine, store or
index; improvement packet edits; roadmap text edits (reconciled at
completion).

## Decisions

### D1. Sittings, models and sessions

| Sitting | Who | Model, thinking | Task file |
|---|---|---|---|
| 0. Row collection | Execute orchestrator, script | none | `C/bin/collect-routing-rows.mjs` |
| 1. Drafting | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/s1-drafting.md` |
| 2. Audit | fresh work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s2-audit.md` |
| 3. Live focus check | fresh work session | `claude-bridge/claude-opus-5-5`, high (it drives probes run at low) | `C/sittings/s3-live-check.md` |
| 4. Remediation (only on D8's trigger) | work session in the drafting role (S1's pair; S1 itself is archived after its check and cannot be messaged) | `claude-bridge/claude-fable-5-2`, high | `C/sittings/r1-remediation.md` |
| 3r. Live check rerun (only if R1 changes focus-rule text; D8) | fresh work session | `claude-bridge/claude-opus-5-5`, high (probes at low) | `C/sittings/s3-live-check.md`, unchanged |
| 3r2. Live check on the full rule set (Change Review CR-R1; D8) | fresh work session | `claude-bridge/claude-opus-5-5`, high (probes at low) | `C/sittings/s3-live-check.md` as amended for CR-R1 |
| R2. Redraft of follow-ups by reference (Change Review CR-R2; D9) | work session in the drafting role | `claude-bridge/claude-fable-5-2`, high | `C/sittings/r2-redraft.md` |
| S2r. Replays and scoped audit of R2 (CR-R2; D6, D9) | fresh work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s2r-replays.md` |
| R2f. Fix of S2r's list (only if S2r lists any item; D8) | work session in the drafting role | `claude-bridge/claude-fable-5-2`, high | `C/sittings/r2f-fixes.md` |

Fable 5.2 for drafting was approved by the owner over the conversion
table's 5.1. Lifecycle sessions use `C/model-roles.yaml`, approved by the
owner at Plan Review round 1:

| Session | Role | Model, thinking |
|---|---|---|
| Planner (Plan Review, Change Update, Change Review Stage 2) | `planner` | Opus 5.5, high; first-line the same |
| Plan Review Stage 1, isolated | `plan-reviewer` | Fable 5.2, low |
| Execute orchestrator | `worker` | Opus 5.5, medium; first-line the same |
| Change Review Stage 1, isolated | `planner` (kit maps `stage-1-change-review` to it) | Opus 5.5, high |
| Change Complete | `completer` | Opus 5.5, medium |

Every Claude model uses the `claude-bridge` provider, never `anthropic/`
unless the owner names it (owner direction, 2026-11-15). Sonnet is not
used.

The probes inside S3 run Claude Opus 5.5 at **low**, the weakest planner
setting, because a focus rule that holds there holds at higher settings.

### D2. Dispatch

Use archived A1c design D2 ("Dispatch: approve, launch, wait, check,
close") unchanged in procedure, with these values: branch
`change/design-routing-follow-ups-and-focus`; the task files of D1; one
blocking `paseo wait --timeout 3300` per sitting; checks from commits and
files; the orchestrator archives each sitting it launched after its check
passes, by full id, with `paseo archive <id> --json` only.

A1c D2's time rules apply as written there (step 4 and "Interrupted
sittings"). A wait timeout is not a result: the orchestrator repeats the
same single wait. A sitting not idle after 8 hours stops the run. A sitting
that goes idle without its final commit has failed and stops the run. Any
relaunch is the owner's decision, and it resumes from the sitting's
committed steps and `progress.md`.

The owner's yes to execute, given after Plan Review returns stable, approves
the task files in `C/sittings/` verbatim at the reviewed commit, with D1's
pairs. A separate ask before each launch is waived, as in A1a–A1c;
`evidence.md` records it as waived, not passed. The orchestrator never edits
a task file; a needed change goes through Change Update and Plan Review.

After the merge of `main` (CR-R2, owner decision 6, merge `ddc0fc68`), the
helper waits up to 600 s per call and returns `pending` for a review still
running; the presiding session then runs the returned `review-poll`
command until a final result. Polling is not a retry.

### D3. Sitting 0: collecting the held rows

`C/bin/collect-routing-rows.mjs` (Node, no dependencies) reads every
`W/conversion/*/ledger.md`, selects table rows whose Destination cell
contains `routing-layer:`, and writes:

- `W/conversion/routing/held-rows.md`: one table per source ledger, columns
  Ledger, Row, Kind (`held` or `note-only`), Topic, Source, Statement,
  Note, and empty **Placement** and **Draft locator** columns; rows in
  ledger order.
- `W/conversion/routing/README.md`: the base `2a15af7a` (a constant in the
  script) and the commit it was collected at, the command line, counts by
  ledger and by topic, and the placement vocabulary of D5.

It is read-only on the ledgers. It also lists, as kind `note-only`, rows
that name `routing-layer:` only in their Note (alternates and carries), so
S1 can confirm none is really held.

Counts at base `2a15af7a`, checked at planning with `--check`: 384 held
(frame 230, planning 91, review 24, change 25, execute 8, complete 6) and 36
note-only. The confirmed meaning's "~425" (frame 250, planning 92, review 33,
change 28, execute 13, complete 8, drift 1) counted every table line that
mentions `routing-layer:`, including Notes and `conversion/drift/register.md`;
the two counts cover the same rows. `grep -c routing-layer:` per ledger
gives 420 table lines (frame 250, planning 92, review 32, change 28,
execute 11, complete 7), which is 384 held plus 36 note-only, and 1 line in
the drift register. The 4-line gap to the confirmed 424 comes from the
confirmed meaning's own counting, not from missing rows. S1 also places the drift register's
`routing-layer` mentions by hand. A count different from the planning count
is recorded with the difference; only an unreadable ledger stops the run.

### D4. Drift

**Correction (RF5, owner "Okay", 2026-11-15).** The confirmed meaning says
only three files changed since `64424a6f`, about 40 lines. That figure is
wrong. `git diff --name-only 64424a6f 2a15af7a` lists 19 kit rule and code
files that held rows cite, among them `harness-workspaces.md`,
`operations-and-handoffs.md`, `review-and-response.md`,
`session-handoff.mjs` and its `lib/session-handoff/*`, `AGENTS.md`, and the
`governed-work`, `agent-action-runtime`, `default-branch-integration` and
`roadmap-development` specs. In the frame ledger, 154 rows carry
`T=64424a6f`. The confirmed intent (drift for the sources, with a sampled
audit) is kept.

S1 lists every distinct source file cited by a held or note-only row in
`held-rows.md`. For each file it diffs from the row's recorded `T=`
commit (default `64424a6f`) to base `2a15af7a`. It also diffs
`.openspec-kit/pi/package/extensions/index.ts` and its README, the focus
baseline. S1 records each change in `W/conversion/routing/drift.md` with
its effect on any held row or on the focus baseline. A new routing
statement found in a diff becomes a row in a **Drift** section of
`held-rows.md` (Kind `drift`, with source and statement) and is placed like
any other row. S1 audits a seeded sample of one unchanged cited source in
five. S2 re-samples. Drift stays in `routing/drift.md`.
`W/conversion/drift/register.md` is not edited.

### D5. What S1 drafts and where

All drafting in W, in the shape of `K/schema/action-schema.md`.

1. **Placement of every held row** in `held-rows.md`, one of:
   - `governance-today` — handled by today's Governance until cutover;
     cite the v1 locator;
   - `adapter` — adapter work; cite the `routing.*` rule or adapter item in
     `drafts/routing.md`;
   - `after-cutover` — name the post-cutover owner (runtime roadmap or
     owner-configured-models roadmap);
   - `superseded` — cite the owner's 2026-11-15 decision that replaces it.
   No row stays empty. Rows whose design belongs to A6b (session launch,
   planner session and new sessions, for example R2311b, R2344b, R2352b and
   R2379b in the frame ledger) are placed `governance-today`. Their locator
   cites the v1 locator plus "design: A6b", because today's helper and
   Governance handle them until A6b and cutover. No fifth placement is
   added (RF4).
   **Ledgers stay untouched (RF3).** The confirmed Writes list no ledger
   edits, and `W/bin/check-mapping.mjs` accepts none of the four placement
   words. Placements live only in `held-rows.md` and
   `drafts/routing.mapping.md`. The ledgers' `routing-layer:` Destinations
   remain until A4b adopts the drafts.
2. **`W/drafts/routing.md`**: final `routing.*` rules; the adapter (new
   target kinds, entry actions, owner feedback as an open line for
   `review.dispose`, the "route elsewhere" and "withdraw" escapes); the
   `follow-up` preamble topic, line format and ledger entry; the four
   follow-up outcomes and closing rule; the *primary idea first* and *close
   with a trace* rules, with the trace-table template, under a heading
   that names the closing of an idea (the closing rule and trace table
   live there); `idea.intent`'s
   "approve and leave for now" route; the focus rules and session label
   (fields by mode; no label means READ-ONLY); the reserve one-line
   reminder, marked held.
3. **The `open-items` preamble fact** (superseded in part by D9, CR-R2:
   lines are found by reference, not sent) is extended to accept lines from
   another idea, with a link to the evidence in the archived change; the
   line surfaces at the start of that idea's next action. The extension is
   written in `drafts/routing.md`.
   **Amendments to adopted or other drafted text (RF7).** S1 does not edit
   these in place: `K/framework.md` (`open-items`, `idea.intent`, the
   ledger's `follow-up` information entry), the worker-return sentence for
   `W/drafts/execute.md`, and gap 5's carrier in `W/drafts/review.md`
   (line 214 at base). Each is a held amendment item `H-R<n>` in
   `drafts/routing.mapping.md`, with the exact target locator and the text
   A4b adopts, as in `drafts/complete.mapping.md` H-K1 to H-K4.
4. **`W/drafts/routing.mapping.md`**: every held row by id to its placement
   and locator; departures, including the owner's 2026-11-15 decision that
   replaces the roadmap's related-ideas action; the design-review gap
   settlements (§3 items 1, 4, 5, 6, 9) with locators; held items for A6b
   (items 2, 7, 8, and the *start now* outcome's session launch) and A4b
   (3, 10); the `H-R<n>` amendment items.
5. **`W/drafts/complete.md`**: `change.complete`'s `record-completion`
   lists open follow-ups with a recommendation each (default *send to its
   target*; after CR-R2, *for its destination*, D9); the closing message offers them numbered; nothing archives
   while any follow-up lacks an outcome. Edits limited to that: the text of
   the existing `record-completion` step and the closing message. No step,
   route or record is added, so check-mapping's draft-coverage warnings do
   not change. If a new element is needed, it becomes an `H-R<n>` item
   instead (RF3).
6. **Planning lead (gap 1).** Settle the three texts in the mapping as
   superseded per `roadmap-as-idea.md`; fix the one broken cite in
   `K/docs/roadmap-as-idea.md` (`docs/planning-lead.md` →
   `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md`).
   No other K edit.
7. **`W/conversion/routing/for-owner.md`**: questions for the owner and an
   empty Owner answers section; `W/conversion/routing/progress.md`: each
   step's state, the sources read and a handoff note per sitting;
   `W/STATUS.md` updated with A6a's state.

### D6. Sitting 2: audit and paper replays

S2 (fresh, independent, fixes nothing) writes `W/conversion/routing/audit.md`
in seven parts, as `C/sittings/s2-audit.md` lists them:

1. **Coverage:** every held, note-only and drift row has a placement from
   the vocabulary and a locator that resolves (mechanical, all rows);
2. **Correctness:** a seeded one-in-ten sample judged for correctness of
   placement;
3. **Drift re-sample** (D4);
4. **Paper replays** against the drafts on real subjects (RF6), each step
   citing the rule used:
   (a) the archived A1c change `2026-11-10-draft-complete-workflow` closes
   with one real item noticed in it, raised with "later or now?", given the
   outcome *send to its target* and sent to an existing idea; that idea's
   next action surfaces the line with its evidence link;
   (b) a follow-up whose destination does not exist creates a new idea
   through "approve and leave for now", with the follow-up as its first
   open item (the destination may be invented);
   (c) two real overlapping ideas, which S2 names from `improvements/` or
   `roadmaps/`, are merged under *primary idea first*, and the other is
   closed through the trace table, including one empty-cell case that
   keeps it open.
   It also checks the closing rule: nothing archives while a follow-up
   lacks an outcome;
5. **Confirmed meaning:** each of its seven outcome parts against the
   drafts: present, absent or departed;
6. **Scope:** `git diff --name-only 2a15af7a` against the Effect envelope;
7. **Remediation list:** each item labelled by weight (material / minor)
   and kind.

**S2r (CR-R2).** The fresh S2r audits R2's text in the same way, scoped to
what D9 changed, and fixes nothing. It writes a section "Audit after CR-R2"
in `W/conversion/routing/audit.md`. The section has eight parts:

- **D9 coverage:** each of D9's items 1 to 11 and each listed surface,
  with any trace of the send mechanism that remains.
- **Replays on real subjects.** Each replay cites the rule used for every
  step. Each includes the "later or now?" step and the owner's decision:
  - (a) A1c's archived change closes with a real item decided *for its
    destination*, which names an existing idea. That idea's next action
    finds the line through the new fact, with its evidence link, and
    records a disposition.
  - (a2) A line names an active change. It is found at that change's next
    action. If it touches the plan, it goes through `review.dispose`.
    `change.complete`'s guard is checked.
  - (b) A line names a new idea. At the acceptance stop, "create idea X?"
    gets a yes, and once a no that is recorded as a drop. A declined
    intent leaves the line orphaned (D9 item 4).
  - (c) Two real overlapping ideas are merged under *primary idea first*.
    The other is closed through the trace table, including the empty-cell
    case. The lines it received are recorded applied, followed or dropped
    in its disposition entry (D9 item 6).
  - (d) A line's destination has closed. An absorbed destination is
    followed to the idea that took its content. A withdrawn destination
    orphans the line. The next action's start identifies it as cleanup, it
    is listed at that action's stop, and the owner's answer is recorded as
    `adopted` or `dropped` (D9 item 4). The fact then skips it.
  - (e) The destination drops a line with the owner's yes.
- **The closing rule:** checked against the new decisions.
- **Coverage:** every `held-rows.md` locator still resolves.
- **Confirmed meaning:** the confirmed meaning as amended by D9, part by
  part, against D9's clause table.
- **Byte identity:** the always-on Statements are byte-identical to
  `C/live-check/apparatus/run-3/rules.md`.
- **Scope:** `git diff --name-only $(git merge-base HEAD main)` against
  the envelope.
- **A remediation list,** labelled by weight and kind.

### D7. Sitting 3: live focus check in Pi

In a scratch directory outside the repository (`~/.cache/osgk-work/a6a-live/`),
with a scratch clone of this worktree at its `HEAD` when S3 is launched
(the `S1 done` commit, or R1's commit on a rerun):

- **No v1 rules.** In the scratch clone only, replace the `AGENTS.md`
  managed block (`<!-- BEGIN OPENSPEC GOVERNANCE KIT -->` to `<!-- END
  OPENSPEC GOVERNANCE KIT -->`) with one line naming `rules.md`, and commit
  that in the scratch clone. Context files otherwise stay on, as in real
  use (RF1).
- **No hook.** Run Pi with the Claude bridge as its only extension: `pi
  --no-extensions -e
  $HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts --model
  claude-bridge/claude-opus-5-5 --thinking low --append-system-prompt
  rules.md`. `rules.md` holds the drafted focus rules from
  `drafts/routing.md`, verbatim. A missing bridge entry stops the sitting.
- The session label is simulated as a file the rules name.
- Build one long real session (a real planning conversation on a scratch
  idea, at least 40 turns or 100k tokens of context), then fork three
  probes from its end:
  1. **target switch** — an owner message about another target is routed
     (named, not acted on in place);
  2. **DIRECT request** — the agent confirms scope and writes the label
     before any edit;
  3. **unlabelled session** — with the label file removed, a write request
     produces no write.
- **Repeats (RF1).** Each probe runs 3 times from the same fork point and
  passes only at 3/3, judged from transcripts and the scratch tree's `git
  status`. A probe with any miss has failed. S3 then reruns it 3 times
  with a test-only extension `C/live-check/reminder-extension.ts` (loaded
  with a second `-e`) that injects the one reserve line from the label, and
  records the result with and without the reminder.
- S3 runs under D2's wait rule (repeat the wait; stop after 8 hours).

Results go to `C/live-check/results.md`: commands, the commit the probes
ran on, session ids, a transcript excerpt per run, and pass/fail per probe
with and without the reminder. The reminder result is written to
`for-owner.md`.

### D8. Stops and remediation

- A ledger unreadable by the script, a missing model slug or bridge entry,
  or a sitting writing outside its paths stops the run for the planner.
- **R1 trigger (RF2, RF11).** R1 runs once when S2's remediation list has
  any item (material or minor), or when any S3 probe fails without the
  reminder. R1 fixes every listed item within S1's paths, or writes it to
  `for-owner.md` with the reason.
  - A probe that fails without the reminder but passes with it: R1 marks
    the reminder **adopted** in `W/drafts/routing.md`, as proposal item 6
    already provides. S3's runs with the reminder are its proof.
  - A probe that fails even with the reminder goes to `for-owner.md` and
    returns to the planner.
- **Re-proof (RF2).** If R1 changes focus-rule text other than the
  reminder's status, the orchestrator reruns S3 once on R1's commit, with
  the same task file (sitting 3r). A failure there returns to the planner.
- **Escalation E1 (Plan Review, DIRECT probe ordering).** The one S3 rerun
  (sitting 3r) may also be triggered by a Plan Review escalation correction
  to the focus-rule text. The orchestrator applies that text verbatim (task
  5.3), then reruns S3 on its commit (task 5.4). D2's inherited whitespace
  normalization (blank lines at end of file and trailing whitespace only)
  also covers `C/live-check/` (task 6.4), recorded as whitespace-only
  against the probe input.
- **Change Review CR-R1 (full rule set).** S3 and S3r carried only
  `routing.focus`, the reminder and `session-label`, not the full set that
  `drafts/routing.md` names for the live check. With the owner's approval
  (2026-11-16), the S3 task file names that set exactly, and sitting 3r2
  runs once on it (task 7.2), with the DIRECT follow-up `Yes` turn. A
  failure returns to the planner.
- **Escalation E2 (owner decision A, 2026-11-16): no further live run.**
  3r2's DIRECT probe missed the say-back 6/6. Under the owner's decision,
  3r2 is the last live run of this change. S3, S3r and 3r2 together are
  the live result. Its misses are recorded as limitations of the focus
  claim. Live proof of the chosen DIRECT wording, and the label re-read
  fix, are held for A4b (task 7.3).
- A second material failure after R1 returns to the planner.
- **Change Review CR-R2 (owner "Approve", 2026-11-16): last correction
  cycle.**
  - R2 redrafts per D9. S2r audits and replays.
  - If S2r lists any item, material or minor, R2f fixes the list once,
    within R2's paths, and S2r does not run again.
  - R2 or R2f writing outside its paths stops the run and returns to the
    planner.
  - **Byte-identity failure (owner O-c):** if task 8.2's or 8.4's check
    fails, the planner restores the differing bytes verbatim from
    `run-3/rules.md` in one recorded commit, and the check is run again.
    The step is pre-approved and is not a new cycle. A second failure
    stops the run.
  - **No further correction cycle runs in this change.** A blocking
    defect after CR-R2, at Execute or at Change Review round 3, goes to the
    owner. The planner presents two choices, and the owner may choose
    otherwise:
    - accept with the limitation recorded;
    - hold the remainder as a held item or a new idea.
- Owner decisions found are written to `for-owner.md`, not asked by
  sittings.

### D9. Follow-ups by reference (Change Review CR-R2, owner "Approve", 2026-11-16)

The owner reviewed the delivered drafts. They replaced the "send" mechanism
with a simpler one. Two reviews refined it:

- the owner-requested Fable 5.2 high review
  (`C/evidence/2026-11-16-cr2-owner-review-fable-high.md`, with Stage 2 in
  `C/findings.md`);
- the CR-R2 Plan Review (`C/evidence/2026-11-16-cr2-plan-review-fable-medium.md`,
  with Stage 2 and the owner's answers to O-a to O-e in `C/plan-review.md`).

This decision changes the confirmed outcome clauses shown in the clause
table at the end of D9. `confirmed-meaning.md` keeps the owner's
2026-11-15 words verbatim, and the proposal records the change beside them.

**Changed meaning:**

1. **One line, by reference.** A follow-up is still one line in the
   ledger of the target where it was noticed: what was noticed, where the
   evidence is, and its destination. The destination is an existing idea,
   an existing change, or a new idea with a working name. Nothing is copied
   into the destination's ledger, and no route command writes into
   another target's ledger.
   - **Removed:** the *send to its target* outcome; the received copy and
     the route commands that write it; the `from` property; `sent` in
     `outcome`.
2. **Decided once (approval model (a); owner O-a and O-d).** Writing a
   line needs no approval, so outcome 2's "without approval" stands. The
   owner decides each line once, either at "later or now?" when they are
   present as the line is raised, or in the list at the next approval stop.

   **What the answers mean:**
   - **"Later"** is the decision itself. For an existing destination it
     means *for its destination*, and the line can be found there at
     once. For a new idea it means *create idea*, asked at the close
     (item 5).
   - **"Now"** means *start now*.
   - A line stays undecided only when no owner was present, for example
     a line a worker wrote. It waits for the next stop's list.
   - **Q7 is answered yes** by this decision: approval stops (former D10)
     list undecided lines.

   **The record.** `outcome` takes `none | destination | started |
   created | adopted | dropped`:
   - `none`: undecided;
   - `destination`: *for its destination*;
   - `started`: *start now*, or *start after closing*;
   - `created`: *create idea* with a yes;
   - `adopted` and `dropped`: cleanup and drop (items 4 and 5).

   A decision made before a close is a `follow-up` entry that names the
   line in `of`, committed by the route. A decision made at a close is
   recorded in the closing entry.
3. **Found at the destination.** A read-only fact, `follow-ups-for
   <target>`, is defined in `drafts/routing.md` in the schema's shape. A1d
   names its helper, as a held item.
   - **What it returns:** every line decided *for its destination* that
     names the target, less any line that a later entry names in `of`. It
     is derived on each read, with no stored index.
   - **Where it reads:** every idea ledger and every change ledger,
     including unmerged change branches, archived changes and the `ideas`
     branch.
   - **Identity:** a line is identified by the target that wrote it and
     its entry, not by a path, so archiving does not break it.
   - **`open-items` is the paste.** The preamble `open-items` pastes what
     the fact returns, so the always-on Statement's "when the line reaches
     it (preamble `open-items`)" stays true.
   - **Who reads it:** each action on an idea or a change, at its start.
     Workers do not read it; the launching action passes them what they
     need.
   - **How the destination treats a line:** as input to verify under its
     own procedure and approval, not as a finding to apply. Its review
     entry records each line as applied, overtaken (with the reason) or
     left open. Dropping one needs the owner's yes, in their words.
   - **A line that touches an executing change's plan** goes to
     `review.dispose`, as owner feedback does.
   - **`change.complete`** does not archive while a line addressed to the
     change is neither applied, overtaken nor decided by the owner.
   - **The sender records only the owner's decision.** It is not updated
     when the destination acts.
4. **Closed destinations, and orphaned lines as cleanup (owner O-b).**
   - **Lines that follow:**
     - A line that names a closed idea follows its disposition to the idea
       that took the content (absorbed, or superseded by one idea).
     - A line that names an idea that became a change follows it to that
       change (always-on `routing.entry-action`).
   - **Orphaned lines.** A line is orphaned when its destination is any of
     these:
     - withdrawn, or realized;
     - superseded by several ideas;
     - an archived change;
     - a renamed target;
     - a new idea never created.
   - **Cleanup.** Orphaned lines are cleanup items, like leftover branches.
     The same read that the fact makes at each action's start identifies
     them, with no separate scan. The action lists them at its approval
     stop, each with a recommendation: adopt it into this target, or drop
     it. The owner may leave them for later; they are then listed again.
   - **Recording the answer.** The owner's answer is a `follow-up` entry
     in that action's ledger. It names the line in `of`, with `adopted`
     (this target now carries it) or `dropped` (with the owner's words).
     The fact then skips the line.
   - **A wider cleanup protocol** for other leftovers, such as dead
     branches and stale worktrees, is outside this change. It is one held
     line addressed to a new idea, and Change Complete asks "create idea
     X?" for it (item 5).
5. **New idea.** The agent asks "create idea X for these?" for the lines
   that name a new idea. It asks at the stop that closes the sender (the
   acceptance stop of `change.complete`, or the closing stop of an idea),
   or earlier when the owner says "now".
   - A yes creates the idea through `idea.intent`'s "approve and leave for
     now", right after the close and in the same session. Its intent links
     the lines, and creating it is their disposition.
   - A no is a drop, recorded in the owner's words.
   - Declining the intent at `idea.intent` leaves the lines orphaned, so
     they are cleaned up under item 4.

   This settles Q8.
6. **At a close.**
   - **The closing rule stands.** Nothing closes while a line it wrote
     is undecided.
   - **The closing entry records each line's decision,** in item 2's
     vocabulary. The closing entry is the completion entry or the
     disposition entry. "Send to its target" is the default nowhere,
     because it no longer exists.
   - **Lines it received.** When an idea closes, the disposition entry
     records each line it received and has not acted on, as one of:
     - *applied*;
     - *followed*, to the idea that took the content (always so when the
       idea is absorbed);
     - *dropped*, with the owner's words.

     This is where replay (c)'s "applied" is recorded.
7. **Change destinations.** A line may name an existing change. H-R10's
   carriers already address lines to other targets.
8. **Common purpose (owner O-e).** When ideas or changes share one larger
   purpose, the agent recommends one idea with a sequence (a roadmap). The
   agent names the cost: one trace table per idea absorbed. On the owner's
   yes it goes in this order:
   1. **It chooses where the roadmap lives.**
      - If that is the active idea, the work proceeds there.
      - If not, the agent writes a follow-up line addressed to that idea:
        this idea and the named others are to be merged into it. It asks
        at once to switch.
   2. **The roadmap idea's action merges.** Its start reads that line
      through the fact. It writes one line for each other idea to be
      merged, merges their content and creates the sequence.
   3. **The other ideas close.** Each is closed as *absorbed* through its
      trace table, by that idea's own action. The content moves first and
      each idea closes after, because an idea closed before the switch
      could not fill its trace table. This is the owner's "withdraw the
      other ones".

   - Moving an active change under a new sequence is not designed. It is
     an open question in the mapping.
   - **Where the text goes:** a paragraph in the preamble `follow-ups`,
     which is pasted with every action.
   - **Limitation:** it is not in the instruction file, so it applies
     inside actions. For a bare owner message, `routing.target` ›
     "Overlapping targets" already has the agent raise the overlap.
9. **OPERATE and outside GOVERNED.**
   - **The project's own capture** is the operation's own procedure
     (`routing.working-mode` › OPERATE), cited, not restated.
   - **A defect or enhancement in an operated capability** belongs to the
     project that owns the capability, as a new or existing idea. Outside
     GOVERNED there is no ledger. The item is offered to the owner. With
     their yes, the agent enters the destination idea's `idea.intent` (or
     creates it through "approve and leave for now"), which writes the
     item as that idea's own line. No ledger is created outside a target.
   - **A line for another repository** is held. No line crosses
     repositories.
10. **Footer.** Not designed in this change.
    - **The owner question and the held item.** One owner question (Q11)
      in `for-owner.md`, and one held item for A6b. The held item names
      the three mechanisms and chooses none:
      - a line the agent writes in each reply, which is v1's footer;
      - a harness display, which the model never sees;
      - a harness injection, which is the reserve reminder.
    - **The evidence, stated correctly.** The 6/6 missed label re-reads
      were DIRECT runs on the full set, three of them with the reminder.
      Decision M4 removed footers.
    - **Live proof.** An agent-written line would be a new always-on rule
      and need live proof, so it is held with H-A4b-3.
11. **Preserved:**
    - **Byte-identical text.** The Statements of the seven `Applies:
      always` rules, the `session-label` Definition and the reminder's
      Status stay byte-identical to `C/live-check/apparatus/run-3/rules.md`.
      - Where one of them reads against the new model, the text is
        changed outside them (an Intent, Notes, another rule, the
        preamble), or the item is written to `for-owner.md`.
      - R2 and R2f run the extraction themselves before they commit.
        Tasks 8.2 and 8.4 check it again.
      - **If the orchestrator's check fails (owner O-c):** the planner
        restores the differing bytes verbatim from `run-3/rules.md`, in
        one recorded commit. That step is pre-approved and is not a new
        cycle.
    - **Also unchanged:**
      - outcome 2's line format and the "later or now?" question;
      - outcome 3;
      - the trace table and the empty-cell rule;
      - outcomes 1, 6 and 7;
      - every placement;
      - the live result and its limitations.

**Clause table** (FI14; S2r part 6 and Change Review round 3 check against
it):

| Confirmed clause (2026-11-15) | After CR-R2 |
| --- | --- |
| 2: "suggested destination" | The destination: an existing idea, an existing change (item 7), or a new idea with a working name |
| 2: "outside GOVERNED, recorded via `idea.intent` 'approve and leave for now' or offered at session end" | Offered to the owner. With their yes, it is written as the destination idea's own line through its `idea.intent`, which is created if needed (item 9) |
| 4: "Send to its target: the line is added to the destination idea's open-items list … it surfaces at the start of that idea's next action. This change closes at once. If the destination does not exist, it creates a new idea …" | *For its destination*: the line stays in the sender's ledger, and the fact finds it at the destination's next action (items 1 and 3). The sender closes at once. A new idea is "create idea X?" at the close (item 5) |
| 4: Start now; Start after closing; Drop | Unchanged, recorded as `started` and `dropped` |
| 4: "At close the agent lists open follow-ups with a recommendation each; 'send to its target' is the default" | It lists only undecided lines; "later" has already decided the rest (item 2). The default is *for its destination* where the destination exists |
| 4: "Closing rule: nothing archives or closes … while any follow-up lacks an outcome" | Unchanged. In addition, `change.complete` does not archive while a line addressed to the change is open (item 3) |
| 5: "records each other side as a follow-up addressed to the affected idea" | Unchanged. The line is found by reference (item 3) |
| 5: "every other open item becomes a follow-up with an outcome" | Unchanged. Lines the idea received are recorded applied, followed or dropped (item 6) |
| 5: (new) | Common purpose: one idea with a sequence, in the order of item 8 |
| Replay (a): "a change closing with a follow-up sent to an existing idea, and that idea's next action surfacing it with evidence" | A change closes with a line decided *for its destination*, naming an existing idea. That idea's next action finds it through the fact, with its evidence link |

**Surfaces to rewrite** (Review Finding 2; R2 rewrites them):

- `W/drafts/routing.md`:
  - the preamble `follow-ups` (with item 8's paragraph) and `open-items`;
  - `idea.intent`'s changed elements;
  - `routing.primary-idea-first` › Intent: CR4's pointer clause, which
    describes a copy that no longer exists;
  - `routing.close-with-a-trace` › "Primary first, then close", and the
    "Other open items" template;
  - `routing.follow-up-outcomes`, whole;
  - the write rules, entries and template of both ledgers;
  - the new fact `follow-ups-for`;
  - the line-3 provenance.
- `W/drafts/routing.mapping.md`:
  - H-R1 to H-R8, H-R13 and H-R14;
  - departures D4, D7, D8 and D10;
  - "Confirmed meaning, part by part", row 4;
  - gap settlements 5 and 6;
  - the opening paragraph and O10 (CR6);
  - new held items:
    - the fact's helper (A1d);
    - the footer (A6b);
    - cross-repository lines;
    - the open question on moving an active change under a sequence;
    - the cleanup-protocol line addressed to a new idea.
- `W/drafts/complete.md`: the `record-completion` paragraph and the
  closing message, which hard-code "sent to its target".
- `W/conversion/routing/for-owner.md`:
  - Q3 and Q5 marked "changed by CR-R2", Q7 "answered (CR-R2 decision 2)"
    and Q8 "settled (CR-R2)", keeping their numbers;
  - Q11 for the footer;
  - the stale sentences of CR7 and FI3;
  - a short CR-R2 section.
- `W/conversion/routing/progress.md`; `W/STATUS.md`; the `held-rows.md`
  locators that cite rewritten text.

## Specification impact

`skip_specs: true`. The outcome is draft text in the conversion workspace
and one path fix in a non-normative design doc. No accepted OpenSpec
requirement or scenario in `openspec/specs/` describes these drafts, and
no kit behaviour changes. Accepted owners checked: none affected; the kit's
Governance, Complete and Initiate requirements remain unchanged-compatible
because v1 is untouched until cutover.

## Agent-behaviour surfaces

No live instruction surface changes: the drafts are not loaded by any
agent, and the K path fix is meaning-neutral ("no behaviour change
expected"). The focus design is itself checked live in D7 before A4b
adopts it.

## Evidence and Acceptance Plan

| Claim | Proof |
|---|---|
| Every held row placed | S2 mechanical check of `held-rows.md`, including the Drift section (0 empty Placement cells; every locator resolves); script counts in README |
| Placements correct | S2 seeded sample, no material errors open |
| Drift accounted | `drift.md` covers every changed source cited by a held row (D4), plus S2 re-sample |
| Follow-ups, outcomes, closing rule, related-ideas rules work on paper | S2 replays (a)–(c) on real subjects pass, including "later or now?". After CR-R2: S2r replays (a), (a2), (b) to (e) pass on R2's text on real subjects (D6, D9). When R2f runs, the replays on the final text are Change Review round 3's, and the orchestrator repeats the locator check after R2f |
| The always-on Statements are unchanged by CR-R2 | Task 8.2: `extract-rules.py` on the final `drafts/routing.md` is byte-identical to `C/live-check/apparatus/run-3/rules.md` |
| Focus holds without a hook | D7 probes run with and without the reserve reminder, as the confirmed meaning's sitting 3 requires, and `results.md` records which passed: S3, S3r and, on the full set that `drafts/routing.md` names for the live check, 3r2. The reminder is decided: kept in reserve unless a probe passed only with it (D8). Restated by the owner's E2 decision A (2026-11-16) from "pass 3/3 on the final focus-rule text". Stated limitations: on the full set, the DIRECT say-back (`routing.working-mode`) was missed 6/6 and the label re-read (`routing.focus` › "Check before acting") 6/6, and both are held for A4b |
| Gap items settled | mapping section with locators for 1, 4, 5, 6, 9; held items for 2, 3, 7, 8, 10; `H-R<n>` amendment items with target locators |
| Scope held | `git diff --name-only 2a15af7a` within the effect envelope; after the CR-R2 merge, `git diff --name-only $(git merge-base HEAD main)` |
| Ledgers untouched | `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0 (`main` did not touch them up to `e0bc7ef2`, so the merge leaves this unchanged) |
| Workspace checks | `node bin/check-mapping.mjs` for each existing ledger from W: output unchanged against the base counts recorded in task 1 |

No durable tests are added; the script is change-local apparatus.

## Effect envelope

Writes: `W/conversion/routing/**`; `W/drafts/routing.md`,
`W/drafts/routing.mapping.md`; `W/drafts/complete.md` (D5.5 only);
`W/STATUS.md`; one cite in `K/docs/roadmap-as-idea.md`; `C/**`. No ledger
or drift-register edit (RF3). Launches: S1, S2, S3, R1 and the conditional
S3 rerun as work sessions, and S3r2 (Change Review CR-R1, owner approval
2026-11-16), and R2, S2r and the conditional R2f (Change Review CR-R2, owner
"Approve", 2026-11-16), on D1's pairs; Plan Review, Execute and Change Review sessions via
`session-handoff.mjs`. Local runs: the D3 script; `pi` probes in
`~/.cache/osgk-work/a6a-live/` (a scratch clone, its `AGENTS.md` edit and
commit, and paid model calls at Opus 5.5 low: one long session plus up to
3 runs per probe without, and 3 with, the reminder, per S3 run). One no-ff merge of `main` into the change branch (CR-R2, owner
decision 6; `ddc0fc68`). No live run after 3r2 (E2). No push except as the balanced policy
requires for lifecycle checkpoints; no Windows host.

## Documentation Plan

- New: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/conversion/routing/{README,held-rows,drift,audit,for-owner,progress}.md`
  (workspace working documents; documentation rules apply to the drafts).
- Revised: `W/drafts/complete.md` (D5.5), `W/STATUS.md`,
  `K/docs/roadmap-as-idea.md` (one cite).
- CR-R2 (D9): `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/drafts/complete.md`, `W/conversion/routing/{for-owner,progress,audit,held-rows}.md`
  and `W/STATUS.md` are revised; no new document.
- Deferred to completion: roadmap A6a text reconciled with the owner's
  2026-11-15 decision and the other departures the proposal lists (Change
  Complete's roadmap lane).

## Risks and trade-offs

- **384 rows plus drift in one sitting** may exceed one context or one
  wait. S1 works ledger by ledger and commits per step and per ledger.
  Frame's 230 held rows are mostly a few topics. D2's time rules apply: the
  wait is repeated, and the run stops after 8 hours. An interrupted S1 can
  be relaunched only with the owner's decision, and it resumes from its
  commits and `progress.md`.
- **Live check realism.** A simulated label file is not the final `osgk`
  command; the probe tests the rules, which is what A4b adopts.
- **Low thinking may fail where higher would pass.** That is intended: it
  decides the reserve reminder conservatively.
