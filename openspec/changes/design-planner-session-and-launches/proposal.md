# Proposal: design the planner session, launches and new sessions (A6b)

Short names used below: W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`, and
C is this change folder.

## Why

The action framework (v2) cannot cut over until it has one agreed design for
sessions. Three things are open:

- **A6a left work for A6b.** It placed 34 launch and session rows with the
  note "design: A6b", and it held eight items for this change (H-A6b-1 to
  H-A6b-8) plus the cleanup item H-L1. They are in
  `W/drafts/routing.mapping.md`.
- **Adopted text still names Paseo.** `K/framework.md` names it in three
  commands (`session-launch`, `worktree` and `branch-cleanup`). The owner
  wants no Paseo after cutover. (Corrected after the audit: the owner
  wants no rule to depend on Paseo, and keeps it as one adapter of the
  session interface. See "Answers after the audit".)
- **The sources have moved.** The ledgers read the kit at `64424a6f`. The
  launch, session and cleanup rules have changed since, across 26 archived
  changes.

## Origin and roadmap trace

- **Roadmap:** `action-framework-conversion`, item **A6b**, read from the
  published default tree at `main@137ebaa3`. Its review record is stable
  (`roadmaps/action-framework-conversion/review.md`, "The kit after cutover:
  harness-neutral sessions and flexible orchestration (2026-11-16)" and
  "Cleanup at every integration in A6b (2026-11-16)"). Its one dependency,
  A6a, is done: `openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`.
  No other roadmap applies. `origin/main` has since moved to `b6a4ecc3`
  through a roadmap publication for `test-suite-standards`, which touches
  none of this change's inputs.
- **Owner direction, 2026-11-16.** "ok start a6b." and "This all sounds good"
  (to the change name and a fresh Fable 5.2 high planner session), in A6a's
  planner session. Then "approve" to that launch.
- **Owner confirmation.** "approve", 2026-11-16, to the protected planning
  meaning with its eight decisions. The message the owner approved is kept
  word for word in [`confirmed-meaning.md`](confirmed-meaning.md). It is this
  change's protected planning meaning. The approval covers the planning
  writes, the effect envelope in the design, and Change Execute once Plan
  Review returns the plan stable. The owner did not say "plan only".
- **Session trace.** These are the sessions that started this change. They
  are also the real case for one of the audit's replays (design D7).

  | Session | Paseo agent | Pi session | What happened there |
  |---|---|---|---|
  | A6a's planner | `68704f27-80a4-4d44-a77a-41be40022670` | `01a1e513-bf72-7104-8fea-302db791015d` | The owner said "ok start a6b." and approved the launch of a new planner session |
  | A6b's planner, on `main` | `5b70f847-3f75-4b55-9fe3-2be665b91555` | `01a1e563-3b23-7106-aabc-ef1482bb4d17` | Discovery; the owner's "approve"; the name check (clear); the bootstrap preflight (ready); the branch and worktree; the launch of the continuation |
  | A6b's planner, in the change worktree | `d31c2ea8-54f0-4eb8-8a3c-50cf4444836e` | `01a1e570-dfe3-75ef-b993-0471ca684c38` | This plan |

- **Improvement packet scan.** All ten active packets were read by name and
  purpose. None is edited, adopted or given a disposition.
  - Read as inputs, as the roadmap item names them, and left in place:
    `features/title-close-and-resume-job-workers` (labels, closing and
    resuming worker sessions), `bugs/kit-work-return-across-worktrees` (a
    return must reach a planner in another worktree) and
    `features/optimize-harness-context-compaction` (the planner session is
    long-lived).
  - Cited only: `bugs/persist-isolated-review-results` (a result that is
    read must survive the session that produced it).
  - Unrelated: `features/add-bounded-cheap-classifier`,
    `features/area-based-test-selection`,
    `features/cross-platform-line-endings`, `features/domain-packs`,
    `features/guard-bulk-rewrite-commands` and
    `features/live-check-design-lessons`.

## Correction to the confirmed meaning (owner, 2026-11-16)

At the early read the owner changed the confirmed meaning in three
places and answered the open question. The owner's words, the planner's
sorting and the owner's "approve" are in
[`plan-review.md`](plan-review.md), "Execute escalation: owner's read
(design D6)". `confirmed-meaning.md` keeps the first confirmation word
for word. The full corrected text is design D5, "Owner corrections at
the early read".

- **C1. Questions come through the planner, in the planner's words.**
  The planner may settle a worker's question itself. When a question
  goes to the owner, the planner presents it in its own words, with
  context and a recommendation, and never changes the core issue or the
  facts. This replaces "questions quoted through the planner".
- **C2. One shared rule for the session context.** At every route
  between actions where the context could be reset, resume is the
  default. A reset needs a technical constraint or an issue, and is
  fresh or a branch. Each action that faces the choice adds its own
  considerations. This replaces "the worker that asked never resumes",
  and reverses the roadmap's line that a fork is added only if a real
  case shows the need.
- **C3. Execution follows the approval of the meaning,** as in today's
  kit. This adds held replacement text for the planning actions, which
  lies outside the roadmap's A6b item.
- **Q1.** The executor has its own profile, and a profile never fixes a
  model.

The approval also covers execution of the corrected plan. The owner did
not withhold it. The two roadmap departures are recorded in the mapping
and reconciled at Change Complete, in the roadmap's own lane.

### Answers after the audit (owner, 2026-11-16)

The audit left one material item for the owner, and the owner's sheet
held one more open question. The owner answered both
(`C/plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)").

- **Before:** the design did not say where a change's planner session
  works once the change's worktree exists.
  **After:** it stays in the project's main checkout and runs the
  change's commands inside the worktree. The owner's condition: a
  session's name shows which idea or change it is for, and the main
  checkout does not end up with one long list. The owner's ideal is a
  control panel, organized by repository, then target, then planner
  session. After weighing a Paseo layer on top of the engine, the
  owner chose to keep Paseo running the sessions, as one adapter of
  the session interface beside Pi and Claude Code. The owner's
  requirement: each idea and each change is listed in a workspace, and
  a click shows its planning session and the sessions under it. No
  rule names a harness, and the record is never in Paseo. One line of
  the confirmed meaning is corrected ("After cutover you open sessions
  from the harness's own list, by label"), and the roadmap needs its
  own update. Design D5 gives the planner's reading in five points.
- **Before:** it was open what covers the plan's choice of model for
  each task, now that there is no separate execution approval.
  **After:** the approval of the meaning covers it.
- **One more fix sitting, F3,** applies the two answers. The owner
  approved up to four work sessions; F3 is the fifth, and it runs only
  on the owner's yes to it.

### After Change Review round 1 (owner, 2026-11-16)

The isolated review of the delivery made four findings (`C/findings.md`).
The owner answered "approve." to four points (`C/plan-review.md`, "Change
Review round 1: possible plan change"):

- **Confirmed:** the meaning as corrected after the audit, including the
  layout that had been the planner's reading; and the fifth work
  session, after it ran.
- **Before:** after an integration run from the main checkout, that
  checkout's default branch stayed behind until someone updated it.
  **After:** the cleanup brings it up to date itself when the checkout
  is clean and on the default branch; otherwise it is kept, and the
  closing message says so.
- **One more fix sitting, F4,** the sixth work session, writes that and
  corrects the owner's sheet. Change Review round 2 then checks it.

## What Changes

Design text only, in the conversion workspace, in the action schema's shape.
No kit behaviour changes. A4b adopts the text into `K/framework.md` later.

1. **A new draft, `W/drafts/sessions.md`, with its mapping file
   `W/drafts/sessions.mapping.md`.** It covers the eight parts of the
   roadmap's A6b item:
   - one planner session per target;
   - the three route kinds;
   - questions through the planner (as corrected: C1);
   - launches with no manual steps;
   - a new planner session from a follow-up in one step;
   - the harness-neutral session interface, with Pi as its first adapter;
   - flexible orchestration;
   - cleanup at every integration.
2. **A home for each of the 34 rows,** and for every launch, session or
   cleanup statement that the source changes add. Homes are recorded in
   `W/conversion/sessions/rows.md` and the mapping. The ledgers and A6a's
   files are not edited.
3. **Replacement text for every adopted or drafted passage that names Paseo
   or `session-launch`.** It is held for A4b, with a clause-by-clause table
   so that no condition is lost. Nothing already adopted or accepted is
   edited.
4. **An adapter table.** For each interface operation it gives what Pi
   provides, with the place in Pi's documentation, and what a Claude Code
   adapter would need. (Added after the audit: tables for Paseo, the
   adapter the owner's installation uses, from the commands today's kit
   runs.)
5. **The owner's eight decisions** of 2026-11-16, drafted as decided
   (design D5): the footer, what cleanup covers, a session in another
   repository, the four orchestration limits, waiting for a result, one
   change, the early read, and the models.
6. **A shared rule for the session context** (C2), with two additions to
   the interface: a message to a session its caller started, and a start
   as a branch of another session.
7. **Held replacement text so that execution follows the approval of the
   meaning** (C3), for the passages of the planning actions that ask for
   a separate execution approval.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No accepted OpenSpec requirement changes, so `.openspec.yaml` sets
`skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- No build and no live runs. The live proofs of the interface are the
  runtime roadmap's, which builds it.
- No inbox, session graph or stored session index.
- No Claude Code adapter. The table says what one would need.
- No edits to the kit (`.openspec-kit/`, `.agents/`), `AGENTS.md`,
  `K/framework.md` or anything else under K, A6a's drafts and its
  `W/conversion/routing/` files, the ledgers, the drift register, the
  roadmap or the improvement packets.
- No new engine, store or state machine.

## Impact

- **Writes:** `W/conversion/sessions/` (new), `W/drafts/sessions.md` and
  `W/drafts/sessions.mapping.md` (new), `W/STATUS.md` (one new section), and
  this change folder.
- **Sessions:** up to six work sessions on the models of design D1 (four
  approved with the meaning; the fifth, F3, confirmed by the owner after
  it ran; the sixth, F4, on the owner's "approve" after Change Review
  round 1), and the lifecycle sessions the kit routes.
- **Publication policy:** `balanced` (root `AGENTS.md`). Nothing is pushed
  beyond that policy's checkpoints. No Windows host is used.
- **Runtime items:** none is built from this text yet. The runtime roadmap's
  item R builds the interface after A4b adopts it. Its own roadmap update is
  listed in `roadmaps/action-framework-conversion/review.md` and is not part
  of this change.
- **Other roadmaps.** Keeping Paseo as an adapter changes what three
  roadmaps say: this one ("After cutover the kit does not use Paseo",
  and the A6b item's adapter lines), the runtime roadmap (its check that
  no launch uses Paseo), and item 7 of the owner-configured models
  roadmap (the control panel). This change edits none of them. The
  route is a Roadmap Develop update, which the owner starts. The planner
  recommends it right after this change, before the runtime builds its
  session work.

## Minimum sufficiency

- **Outcome baseline:** the A6b item as published. The confirmed outcome
  adds two things to it. A clause-by-clause table for each replaced passage
  is there because 85 ledger rows point at today's `session-launch`
  definition and must stay covered. Documentation locators in the adapter
  table are there because Pi beyond session creation is unproven.
- **Plan baseline:** one drafting sitting and one audit.
- **Kept beyond it:**
  - a collection script, which is cheaper and more exact than a session
    and lets the audit repeat the mechanical checks;
  - the owner's early read, because all three A6a redesigns followed the
    owner's first read of delivered drafts;
  - two fix sittings, each run only if needed: one after the read and one
    after the audit.
- **Dropped:** a separate plain-language sitting (the pass is inside
  drafting), any live check (the runtime's), a converter sitting, and a
  second audit (Change Review checks the final text).
- **Added at the early read** (owner, 2026-11-16): the context rule with
  its two interface additions, and the held text of C3. Both are the
  owner's direction. They are done here because F1 runs in any case and
  the audit checks them with the rest. A separate change for C3 would
  cost a second lifecycle and would leave this draft's launch rules
  disagreeing with the planning actions. No sitting is added. The
  owner's future idea of assigning models by judgment and detail is
  routed elsewhere and not designed here.
- **Simpler alternatives the owner declined.** Splitting into two changes,
  as the roadmap allows, costs a second full lifecycle and leaves routes
  that point at an undesigned interface. Skipping the early read is simpler
  but risks repeating A6a's redesigns.

## Facts refined at planning

- **Changed source files.** The confirmed meaning says 13 launch and
  session source files have changed since the ledgers were written. That
  count used a list of eleven paths. The plan's list covers every source
  that the 34 rows cite, the cleanup helpers, and every kit file that
  changed in the range and whose diff names a launch, session or cleanup
  word (design D4). It has 37 files, of which 30 changed between
  `64424a6f` and the base. A6a's drift notes name 25 of the 30, for the
  range up to its base `2a15af7a`, and 12 files changed after that. The
  intent is unchanged: drift for every source A6b reads. The 26 archived
  changes are confirmed.
- **Mentions.** `K/framework.md` names Paseo on 4 lines, in three commands,
  as confirmed. Counting `session-launch` and `session-handoff` too, the
  script finds 9 lines in adopted and drafted text and 22 in K's background
  documents (design D3). All 9 name Paseo or `session-launch`, so each
  gets replacement text. The background documents are listed and given a
  disposition, and are not redrafted.

- **The front end's check.** The confirmed meaning says the front end's
  check reports 0 problems. That is `check-server.mjs`, which does so at
  base. The front end also lists the problems of each draft file. At base
  it lists 5, all in A6a's drafts, which this change may not edit. The
  plan therefore expects `check-server.mjs` to report 0 problems and the
  draft list to gain none (Automated Evidence 7).

## Outcome and burden

The confirmed outcome is the design text above, complete enough for A4b to
adopt and for the runtime to build from. A finished sitting does not prove
it: the audit's replays and the mechanical checks do, and Change Review
checks the final text.

The design is about how the owner works after cutover, so the burden it
must not shift back is written down and checked early:

- **Where the owner starts:** in a target's planner session, opened from
  the harness's own session list by its label. (Corrected after the
  audit: in Paseo, in the workspace of the idea or the change.)
- **What the system does:** starts, labels, finds, waits for and closes
  every other session; carries a worker's question to the planner, which
  settles it or brings it to the owner in its own words; and cleans up
  at each integration.
- **What needs the owner:** approvals, answers to the questions the
  planner brings, and the cleanup answers for the leftovers the design
  lists for them.
- **What must not come back to the owner:** copying packets, finding
  session ids, and removing branches, worktrees or sessions by hand.
  (After Change Review round 1: three steps can still fall to the
  owner, and the sheet lists them. They are archiving a finished
  workspace until that is proven in Paseo; the change's folder being
  kept if the fallback for the layout holds; and bringing the main
  checkout up to date when the cleanup had to leave it.)

The early check is the owner's read of a short walk-through that starts
where the owner starts (design D6). It comes after drafting and before the
audit.

## Evidence and Acceptance Plan

Results go in `C/evidence.md`. Captured command outputs go under
`C/evidence/`. No durable test is added: the script is change-local
apparatus. No live agent-behaviour check is planned, because no text an
agent reads changes (design, "Agent-behaviour surfaces").

### Automated Evidence

#### Automated Evidence 1: Every row has a home

- **Check:** from the worktree root,
  `node C/bin/collect-session-inputs.mjs --check`, section `rows`, on the
  final text. It checks all 34 collected rows and every drift row (`SD<n>`)
  in `W/conversion/sessions/rows.md`. The audit also judges every home
  (design D7, parts 1 and 2).
- **Expected result:** no failure in `rows`: each row has a Home from the
  vocabulary and a Locator. The audit lists no wrong home that stays open
  after the fix sitting.

#### Automated Evidence 2: The drift is accounted for

- **Check:** the same command, section `drift`, and the audit's drift part
  (design D7, part 3).
- **Expected result:** every source file that changed between `64424a6f`
  and the base is named in `W/conversion/sessions/drift.md` (30 at
  planning), and the script's scan finds no changed kit file outside the
  source list. Each new launch, session or cleanup statement is a drift
  row with a home.

#### Automated Evidence 3: Every mention has a disposition and every replaced passage a clause table

- **Check:** the same command, section `mentions`, and the audit's
  replacement part (design D7, part 6).
- **Expected result:** no failure in `mentions`: each of the 31 collected
  lines has a disposition, and each line that names Paseo or
  `session-launch` in adopted or drafted text is `replaced` (9 at
  planning). For each replaced Definition or Effects,
  the mapping's clause table marks every clause kept, reworded, moved or
  retired, and the audit finds none missing.

#### Automated Evidence 4: The interface is harness-neutral and the adapter table is complete

- **Check:** the same command, section `neutral`, and the audit's interface
  part (design D7, part 7).
- **Expected result:** no failure in `neutral`: outside the
  `# Harness adapters` section, the Kit source fields and the opening
  note, `W/drafts/sessions.md` names no harness. Every interface operation has a
  Pi entry whose documentation locator the audit opened, and a Claude Code
  entry saying what that adapter would need.

#### Automated Evidence 5: The design works on paper for real cases

- **Check:** the audit's replays (design D7, part 4), each step citing the
  rule or operation it uses:
  - (a) A6a's executor question reaches the owner through the planner,
    and a question that the planner settled itself;
  - (b) a real fresh review launches and returns;
  - (c) this change's own start, as a follow-up taken now;
  - (d) A6a's 14 sittings, traced through the interface;
  - (e) cleanup, against A6a's completion and the 2026-11-16 roadmap
    publication;
  - (f) execution following the approval of the meaning, on this
    change's own path and two constructed cases;
  - (g) the context choice at each route of A6a's lifecycle.
- **Expected result:** each replay completes with no step missing from the
  design. A gap is an item on the audit's list, fixed by the fix sitting or
  returned to the planner (design D8).

#### Automated Evidence 6: The confirmed meaning and the held items are covered

- **Check:** the audit's parts 5 and 8 (design D7): the eight outcome
  parts, the eight decisions and the boundaries against the drafts, read
  with the owner's corrections; each item of C1, C2, C3 and Q1 and each
  text change of the early read; and H-A6b-1 to H-A6b-8, H-L1 and
  design-review items 2, 7 and 8 against the mapping.
- **Expected result:** every part, decision and correction is present as
  settled, or recorded as a departure for the owner. Every held item is settled with a
  locator, or recorded with its owner and reason.

#### Automated Evidence 7: Scope held and the front end works

- **Check:**
  - the same command, section `scope`, which compares every path changed
    since the branch left `main`, committed or not, with the design's
    approved paths;
  - from K, `node bin/check-framework.mjs` and `node bin/check-server.mjs`;
  - `node C/bin/collect-session-inputs.mjs --drafts-problems`.
- **Expected result:**
  - no failure in `scope`: nothing changed outside the approved paths, so
    K, the kit, `AGENTS.md`, the ledgers, the drift register, A6a's files,
    the roadmap and the improvement packets are untouched;
  - `check-framework.mjs` exits 0 with 41 `ok` lines, as at base;
  - `check-server.mjs` ends with `0 problems`;
  - the drafts report 8 actions and the same 5 problems as at base. A
    problem that `W/drafts/sessions.md` adds is a defect to fix. Any
    other difference is named and explained in `C/evidence.md`.

#### Automated Evidence 8: Each sitting is recorded and the plan is valid

- **Check:** `C/evidence.md` for each sitting run, and
  `openspec validate design-planner-session-and-launches --strict`.
- **Expected result:** each record names the launch command, the requested
  and observed pair (equal to design D1), the helper's result and session
  id, the number of waits, the check's result and the archive. A sitting
  that did not run is recorded as not needed, with the reason. Validation
  passes.

### Human Acceptance

#### Human Acceptance 1: The owner accepts the session design

- **Observation or decision:** the owner decides whether the design is
  accepted for A4b to adopt, after reading:
  - `W/conversion/sessions/for-owner.md`: the walk-through as finally
    drafted, the answers given at the early read, and any open question;
  - part 10 of `W/conversion/sessions/audit.md`: the audit's numbered
    list of items, with its counts;
  - the last fix sitting's handoff note in
    `W/conversion/sessions/progress.md`, when a fix sitting ran.
- **Expected result:** the owner accepts, or names what must change.
- **Timing:** After independent review.

### Pending real-use proof

The interface is proved live by the runtime roadmap, which builds it. Until
then two limits stand, and the adapter table marks them: Pi's support
beyond session creation is documented but unproven here (the B3 spike only
created session files, on Pi 1.2.0; Pi is now 1.5.2), and waking an idle
planner session from outside is unproven in Pi. A gap found when the
runtime builds the interface comes back as a correction to the adopted
text.

Added after the audit, for the Paseo adapter: copying a conversation
into a new session (a branch) has no proven command; showing a session
in a workspace other than its folder's was read in Paseo's code and not
run; and archiving a finished workspace is in Paseo's help text and not
proven. The Paseo tables mark each, and the second has a named
fallback.
