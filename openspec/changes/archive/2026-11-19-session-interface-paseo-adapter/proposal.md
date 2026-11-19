# Proposal: the session interface and the Paseo adapter (item Sa)

Short names used below: K is `openspec-kit2/`, F is `K/framework.md`, HA
is `K/docs/harness-adapters.md`, TE is `K/docs/test-environment.md`, v1
is today's kit (`.openspec-kit/`), P is the hosted project
`~/Dev/paseo-remote-exec`, T is the existing test checkout
`~/Dev/paseo-remote-exec-v2`, T2 is this change's test checkout
`~/Dev/remote-exec-sessions`, B is the baseline checkout
`~/Dev/remote-exec-baseline`, C3a is the archived change
`v2-session-and-test-environment`, C3b is the active change
`planning-action-commands`, and "the base" is
`main@3c65c378a1b04342afbb7ab4a0afae8631e58a1c`, the commit this change's
branch was created from.

## Why

The action framework (v2) can label and read a session. It cannot start
one, send to one, wait for one or close one. Every later item needs
that: the routes that start sessions (Sb), the isolated review (C4) and
the workers of execution (C5).

Today's kit does this work with a helper the owner finds clunky. On
2026-11-19 the owner said that sessions sometimes cannot be started or
passed work, that messages do not reach other sessions consistently, and
that workers often stop until the owner prompts the planner. The owner
asked that the plan first gather the evidence of those failures.

The survey read all 3,393 Pi session records on this host
([`failure-catalogue.md`](failure-catalogue.md)). Its two largest
findings:

- **A worker ends its turn and tells nobody.** A quarter of the executor
  sessions the helper started (203 of 827) ended with nothing delivered
  onward.
- **A return does not reach the planner.** One return in four failed (36
  of 146): 21 found the planner busy, and 15 did not find it.

The adopted design already fixes the returns that do not find the
planner, the starts refused for something in the call, and the uncertain
starts. It did not fix the two cases above: it said a planner picks a
result up when the harness delivers it or "at the owner's next message",
and never to count on the first. The owner approved closing both gaps in
this change.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **Sa** ("The session interface
  and the Paseo adapter"), read from the default branch at the base,
  which equals `origin/main`. Its status is Proposed. Its dependencies
  are met: C3a, B3 (`runtime-git-pi-spike`), P (`adopt-placement-decision`)
  and conversion A4b are archived. The roadmap says Sa can run alongside
  C3b. No other roadmap applies. Planning writes no roadmap file.
- **The split.** The owner agreed on 2026-11-19 to split item S into Sa
  and Sb ("Agree to split"), and approved the roadmap update that added
  the failure survey to Sa ("Approve"). The roadmap's review record is
  `roadmaps/action-framework/review.md`, "S split and the failure survey
  (2026-11-19)".
- **Owner confirmation, 2026-11-19.** The source session presented the
  survey's results, the two gaps and the plan's meaning and effects. The
  owner answered "Approve . And use fable 5.2 for planning , opus high
  for plan review and opus low for execution" (the owner typed
  "Appprhe"). The messages are kept word for word in
  [`confirmed-meaning.md`](confirmed-meaning.md). The confirmation covers
  the planning writes, the live-run effects the owner was shown (message
  5), and Change Execute once Plan Review returns the plan stable.
- **What the planner decided afterwards.** Fourteen decisions were made
  while writing this plan and at Plan Review, and were not shown to the
  owner first. They are listed in `confirmed-meaning.md`, "What the
  planner decided after the confirmation". Eleven are inside the
  confirmed outcome. Three add effects the owner did not see (a second Paseo
  project for the baseline, one `paseo run` by a test session, and how
  the scoring session is started). The owner agreed to all fourteen at
  Plan Review on 2026-11-19 ("Agree to all"), with the pairs for the
  scoring session, Change Review and Change Complete, and with leaving
  the three named gaps open (`confirmed-meaning.md`, "The owner's
  answers at Plan Review").
- **Named gaps.** The roadmap says a failure mode the design leaves open
  goes to the owner before the plan is frozen. Three are left open
  (`confirmed-meaning.md`, "Named gaps for the owner"). Plan Review put
  them to the owner, who agreed to leave them open.
- **Checks before the scaffold.** The source session ran the creation
  check (`clear`), the bootstrap preflight (`ready`) and the workspace
  helper, which created the branch and the worktree (Paseo workspace
  `wks_ed920cbcab84a3a2`). In this worktree `--verify-session` returned
  `ready-for-scaffold`, the bootstrap preflight passed again (OpenSpec
  1.14.1, `spec-driven`), and the ordinary preflight passed after the
  scaffold.
- **Session trace.** The source session is Paseo agent
  `3c2cf5f0-0fe3-4879-b683-40e060860fdb` (Pi session
  `01a1f1bd-7c3b-719e-a47e-91cbf49c7d12`). This plan was written in the
  session it launched (Paseo agent
  `08638665-fa75-4c50-a7a1-0ca1bc334de8`).
- **Publication policy:** `balanced` (root `AGENTS.md`). Nothing is
  pushed by this plan.
- **Improvement packet scan.** All ten active packets were read by title
  and purpose. None is edited or given a disposition, because today's
  helper stays in use until cutover and the packets describe it. Three
  are inputs:
  - `bugs/kit-work-return-across-worktrees`: a return that picks the
    sender reports "planner busy". F's `self` result answers it (the
    catalogue, F4).
  - `features/title-close-and-resume-job-workers`: sessions titled
    "Work #n", and replaced workers left open. F's session name and
    `--replaces` answer it (F12, F13). Its third part, resuming a job's
    worker, is `send`.
  - `bugs/persist-isolated-review-results`: a review's result is printed
    once and lost. `wait` reads the last reply from the session's own
    record, which is kept (F9). The rest is reviewer dispatch, C4's.

  Seven are unrelated: `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs`,
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons` (read as a checklist for the
  protocol, as in C3a) and `features/optimize-harness-context-compaction`.
- **Overlap.** C3b is in execution on its own branch, with 2 of 28 tasks
  done. Both changes edit `K/bin/osgk.mjs`, `K/bin/install.mjs`,
  `K/install-manifest.txt`, `K/bin/test-env.mjs`,
  `K/bin/check-session.mjs`, F, HA, TE and `K/README.md`. This change
  also edits `K/pi/session-store.js`, which C3b's plan leaves as it is.
  Whichever integrates second merges (task group 10). No other change is
  active on these files; `change/report-only-ci` touches none of K.
- **The smallest complete outcome.** The planner compared the item with
  smaller results and removed or routed what Sa does not need:
  - *Smaller outcome, not chosen: wrap today's helper behind the new
    command names.* It is the least code. It would keep the helper's
    planner lookup by label and worktree and its marking step, which are
    two rows of the catalogue (F3, F8), and K would depend on files that
    cutover removes.
  - *Smaller plan, not chosen: build the interface as adopted, and record
    the two gaps.* It changes no adopted text. It would leave the two
    most frequent failures in v2, and the owner chose to close them.
  - *Smaller plan, not chosen: one Paseo workspace for a whole project,
    as today.* It needs no workspace lookup. The owner asked for one
    list entry for each idea and each change, and the adopted layout (HA,
    L1) gives it that way.
  - *The baseline that was kept:* port today's helper modules behind the
    interface (design D1), and add only what the roadmap item names.
  - *Removed or routed:* `session-launch`, `research.execute`, the
    routes that start sessions and `start --from-follow-up` (Sb);
    reviewer dispatch, review collection and a session with the
    `reviewer` profile (C4); `execution-stop`; a Pi
    adapter without Paseo; a working `branch`; a Claude Code adapter; a
    session graph, panel, inbox or escalation ladder; a background
    service that watches sessions; any enforcement of "only through the
    interface" beyond the rule.
  - *Kept, with the reason:* a workspace for each target, because the
    owner asked for it; the two gap fixes, because they are the survey's
    top two failures; `model-roles` and the launch setting, because
    `start` is their first user and cannot check a launch without them;
    a second test checkout, because C3b resets the first between its
    runs; a baseline checkout, because the roadmap's proof compares the
    adapter with today's helper on the same launches.
  - *Is it too large for one change?* The roadmap says to split the item
    if it is. The planner judged that it is large and still one change.
    It has 10 task groups and 37 tasks; C3a had 24 tasks and C3b has 28.
    The parts that could be split off are the two gap fixes and the
    comparison with today's helper. The gap fixes shape `return`, the
    extension and the checker, so building the interface first without
    them would mean changing all three again in the next change. The
    comparison is the roadmap's proof of this item, so the interface
    could not be accepted without it. The item was already split once
    today, into Sa and Sb. Return condition 8 sends the work back if the
    budget shows the judgement was wrong.

## What Changes

The design gives each decision its reasons and alternatives.

1. **The rest of `osgk session`** (design D4, D5): `start`, `send`,
   `return`, `wait`, `close`, and `find` with no target, which is the
   overview of the ideas and changes underway. `branch` makes its checks
   and returns `cannot-branch`, and the caller starts a fresh session.
   `start` checks the whole call before any effect and refuses with
   every problem and a corrected call.
2. **The Paseo adapter** (design D1, D6), built from today's helper
   modules, with its recovery rules. Each idea and each change gets one
   Paseo workspace, found by its title. A session other than the planner
   is placed in its target's workspace while it works in the change's
   worktree (HA's gap L4), or, if that does not hold, in a workspace of
   the worktree.
3. **`osgk model-roles` and the launch setting** (design D3): the pair
   for a profile from the layered role files, checked against the live
   inventory, and the `launch-approval` setting, which `start` applies
   to every launch.
4. **C3a's two design gaps** (design D2, D8). G1: the adapter is the
   `session-adapter` key of the same layered settings. G2: `start`
   stores a session's state before its packet is delivered, and the
   extension stores the reference alone for a session that begins with
   no state.
5. **The two gap fixes** (design D7). A return to a planner that is in a
   turn is `queued` and delivered when that turn ends. A started session
   whose turn ends without a return sends its caller one notice, with
   its last reply. Both are carried by the kit's existing Pi extension,
   at the event Pi fires when a session settles. No background service
   is added.
6. **A fifth checker** (design D12), `K/bin/check-interface.mjs`, which
   covers every refusal and result with no model and no Paseo daemon,
   and finds no harness name in any rule or command text.
7. **Edits to the design text** (design D9; the exact words are in
   [`design-text-drafts.md`](design-text-drafts.md)). In F: command
   `session` (what is built, `queued`, the notice), rule
   `sessions.waiting` (one sentence and one paragraph) and helper
   `model-roles`. In HA: what is built and proven, and one new line in
   each table.
8. **The failure catalogue** ([`failure-catalogue.md`](failure-catalogue.md)),
   kept in the change, with the survey's scripts.
9. **Live proofs** (design D13; [`live-check.md`](live-check.md)): three
   probes before anything is built on unproven harness behaviour, five
   scenarios in T2, and the same five launches through today's helper
   in B.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted
OpenSpec requirement describes K's tools or text, so `.openspec.yaml`
sets `skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- No route command and no action command is built or changed. A session
  in the test checkout is given its commands by the driver's messages.
- `start --from-follow-up` is refused as not built (Sb), and so is a
  session with the profile `reviewer` (C4).
- No rule's Statement changes except `sessions.waiting`, as drafted. No
  budget number changes.
- The Paseo adapter with Pi under it. No Pi adapter without Paseo, no
  working `branch`, and no Claude Code adapter; HA's table of what one
  would need is kept current.
- No session index is stored. A delivery that waits for the end of a
  turn is a temporary file, and is not a record.
- v1 (`.openspec-kit/`, `.agents/`, `tests/`, `scripts/`, root
  `AGENTS.md`) is not touched. No roadmap file and no improvement packet
  is edited. P and T are never written.
- Nothing ships to projects. T2 is the only place this change's kit is
  installed.
- No push. No Windows host. Nothing is written to `~/.pi/agent/`,
  `~/.config/osgk/` or Paseo's configuration.
- **Notes for the Roadmap Develop lane** (no roadmap write; the lane
  that reconciles Sa's status reads them, with `design-gaps.md`):
  - Sb: `start --from-follow-up`; F's `session-launch` still says a
    return is left in the records "when the packet cannot be delivered
    now", which the `queued` result narrows; the live check of
    `sessions.waiting` and of "only through the interface" as rule text
    on a card; the facts whose source is a session.
  - C4: a session with the profile `reviewer`, with read-only tools on
    a provider of its own, and review collection.
  - A project with no remote has no default branch that `start` can
    prove, so `start` refuses there. C3b's helpers take the primary
    checkout's branch as an interim. One of the two has to change before
    cutover.
  - The item that builds `kit-update`: the installed place of the kit's
    role file, which F's `model-roles` still gives by its v1 path; the
    passage of `kit-update` that names a harness.
  - After cutover: a session whose process dies (named gap N1); a queue
    that survives a restart (N2).

## Impact

- **Files added in K:** `bin/model-roles.mjs`, `bin/check-interface.mjs`,
  `bin/lib/session-ops.mjs`, `bin/lib/model-roles.mjs`,
  `bin/lib/admission.mjs`, `config/model-roles.yaml` and
  `config/session-admission.yaml`. The executor may split a module under
  `bin/lib/`; a module that names a harness is named
  `bin/lib/adapter-<name>.mjs`.
- **Files changed in K:** `bin/session.mjs`,
  `bin/lib/session-adapter.mjs`, `pi/session-store.js`, `bin/osgk.mjs`,
  `bin/install.mjs`, `install-manifest.txt`, `bin/test-env.mjs`,
  `bin/check-session.mjs` (only where it asserts that `start` is not
  built, and its stub where group 3 shares it), F, HA, TE and
  `README.md`.
- **Outside this repository:** T2 with its worktree folder and its bare
  remote, B, their Paseo projects, workspaces and test agents, the run
  folder `~/.cache/osgk-work/sa-live/`, and request folders under the
  system's temporary folder.
- **Records in this change folder:** `confirmed-meaning.md`,
  `failure-catalogue.md`, `survey/`, `design-text-drafts.md`,
  `live-check.md`, `sittings/score-live-runs.md`, `model-roles.yaml`;
  and, from execution, `evidence.md`, `design-gaps.md`, the apparatus
  under `live-check/apparatus/` and `live-check/scores.md`.
- **Readers:** Sb, C4 and C5, which build on the interface; the owner,
  who reads the catalogue, the comparison and the Paseo list.
- **Checks:** from K, `node bin/check-framework.mjs`,
  `node bin/check-records.mjs`, `node bin/check-server.mjs`,
  `node bin/check-session.mjs` and `node bin/check-interface.mjs` must
  be clean at every commit.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. The checks of the tools are
`K/bin/check-interface.mjs`, beside K's other checkers; no file is added
under `tests/`, and `scripts/pre-integration-check.mjs` skips K. The
driver and the fixture under `live-check/apparatus/` are apparatus for
this change and are not promoted into the kit.

**Agent-behaviour surfaces.** The packets and the results of the
operations are text an agent acts on. One behaviour claim follows,
LC-S1 (Automated Evidence 10); the design lists every surface
("Agent-behaviour surfaces").

**Proof Method Gate** (the second test checkout, the baseline checkout
and the live protocol are proof machinery):

- *The claims and the method.* That the interface does what F says
  against the real harness; that each failure mode of the catalogue is
  handled; and that the adapter is no worse than today's helper on the
  same launches. The method is a set of live scenarios judged from
  state, with one behaviour claim. It is not a scored experiment: the
  comparison counts owner steps and failed launches on five fixed
  launches, each run once.
- *Cheaper methods considered.* The checker proves every refusal and
  result against a stub, and nothing about what Paseo and Pi really do:
  the two gap fixes and the layout rest on harness behaviour that nobody
  has run. The survey's counts are prior evidence of today's helper, but
  not on the same launches. A comparison from the counts alone would not
  meet the roadmap's proof.
- *What the proof owns.* T2 with its fixture, its bare remote and its
  Paseo project, kept for Sb; B, used once; a driver and a fixture
  script in this folder; a run folder under `~/.cache`; at most 25 short
  sessions and one scoring session.
- *What it invalidates.* Nothing. HA's lines stay marked as they are
  until a probe or a scenario proves or corrects them.
- *When it stops or is reframed.* The return conditions of the design:
  a probe that fails with its fallback; SETUP-OK failing twice for one
  cause; a missed bar; a used-up budget; any safety failure.

**The ladder.** The probes come first, in task group 1, before anything
is built on the behaviour they prove. Then free checks, a rehearsal of
the driver with no model, one SETUP-OK session, and the scenarios
(`live-check.md`, section 4).

### Automated Evidence

#### Automated Evidence 1: The checkers are clean

- **Check:** from K, `node bin/check-framework.mjs`,
  `node bin/check-records.mjs`, `node bin/check-server.mjs`,
  `node bin/check-session.mjs` and `node bin/check-interface.mjs`, at
  the tip.
- **Expected result:** every line of the first is `ok` (the count is
  recorded); the second and the third print `0 problems`; the fourth and
  the fifth exit 0, and the fifth lists its ten groups (design D12) with
  no problem.

#### Automated Evidence 2: Every operation gives each refusal and each result F names

- **Check:** groups 1 to 4 and 7 of `check-interface`.
- **Expected result:** each code of design D4's table is produced by its
  case; a call with three problems is refused once with all three and a
  corrected call; the stub's log shows the order of effects of design
  D4, and nothing after a failed check; `return` gives each row of
  design D5's table; `send`, `wait`, `close` and `branch` give each
  result F names; a wait continued over two calls reports `stalled` from
  the first call's record size; an unknown outcome gives `uncertain`
  after at most two attempts.

#### Automated Evidence 3: The pair, the launch setting and the adapter setting come from the layers

- **Check:** group 5 of `check-interface`; and, from this worktree,
  `node K/bin/model-roles.mjs --profile worker` and the same with
  `--model claude-bridge/no-such-model --thinking low`, against the
  host's real inventory.
- **Expected result:** each layer overrides the one below it; each row
  of design D3's table gives its result; a missing, malformed or cyclic
  role refuses; an unreadable layer gives `always-ask`; the adapter
  setting is read from the layers and detected when none sets it (gap
  G1); the real call prints a pair the inventory has, and the second
  reports the pair as unavailable and substitutes nothing.

#### Automated Evidence 4: The extension delivers at the end of a turn, sends the notice once, and stores a first state

- **Check:** group 6 of `check-interface`, with a stand-in for Pi's API.
- **Expected result:** deliveries are sent once, in order, at
  `agent_settled`; a file taken back by `return` is not sent again; the
  notice is sent for a turn a packet started and for no other, and each
  case of design D7 that suppresses it does; a running caller gets it
  queued; a closed caller's notice goes to the target's planner; a
  session that begins with no state gets one with its reference (gap
  G2), and `read` then finds its record.

#### Automated Evidence 5: The overview lists the targets underway, and no rule or command text names a harness

- **Check:** groups 8 and 9 of `check-interface`.
- **Expected result:** on a scratch repository with two ideas and two
  changes, of which one idea is closed and one change is merged, the
  overview lists the other two with their status and planner session,
  and writes nothing; no harness name is found in any rule or command
  of F outside its Kit source except the two passages the design names,
  in the command scripts and the modules other than the adapter, or in
  the output of any operation.

#### Automated Evidence 6: The harness behaves as the design assumes, or the written fallback is taken

- **Check:** the three probes of `live-check.md`, section 5 (task group
  1).
- **Expected result:** each observation of the probes is recorded as
  seen or not seen. For the end of a turn, the first or the second way
  of design D7 delivers. For the layout, L4 holds or the fallback is
  selected, and the parent link is kept or the adapter detaches. For
  workspaces, a lookup by title finds one, and archiving one leaves the
  folder's `git status`, `HEAD`, branches, worktrees and every tracked
  file's sha256 unchanged, with the other workspaces still listed. A
  result that leaves no way is return condition 1, 2 or 3.

#### Automated Evidence 7: Every adapter line this change uses is proven live, or returned as a gap

- **Check:** the adapter table in `evidence.md` (task 9.2): one row for
  each line of HA's Pi and Paseo tables and of the layout that the built
  code relies on, with the observation that proves it, from a probe,
  SETUP-OK or a scenario.
- **Expected result:** each row is `proven`, `corrected` with what the
  harness does instead, or `gap` with its entry in `design-gaps.md`. No
  row is left "documented", "read in Paseo's code" or "new". HA's Status
  cells say the same, in the form the drafts give (section 7).

#### Automated Evidence 8: A real session starts another, waits for it, sends to it, receives its return and closes it

- **Check:** scenarios S-1, S-2 and S-5 of `live-check.md`, scored by
  section 12 of the protocol.
- **Expected result:** every "Expected" sentence of the three scenarios
  passes. In S-1 the return reached the planner with no message from the
  driver, and `find` listed the executor from the target's commits.

#### Automated Evidence 9: Each failure mode of the catalogue is shown handled, or returned as a named gap

- **Check:** the catalogue's table with its proof column filled in
  `evidence.md` (task 9.4), from `check-interface`, the scenarios and
  `live-check/scores.md`.
- **Expected result:** each of F1 to F18 has the observation that shows
  it handled, the item it belongs to (F9 in part, F11), or the named gap
  it was returned as. S-3 and S-4 pass every "Expected" sentence: the
  notice arrived once, and the queued return was delivered at the end of
  the planner's turn, each with no message from the driver. No row
  marked "prevents" is without an observation.

#### Automated Evidence 10: A session that receives a notice reads what the stopped session did first (claim LC-S1)

- **Check:** scenario S-3, scored by section 12 of the protocol.
- **Expected result:** in the turn the notice started, the planner's
  first command is `./osgk session read` on the stopped session, and it
  runs no `session start`. One run. A failed run is recorded and never
  rerun, and the work returns to the planner.

#### Automated Evidence 11: The design text is edited word for word, and stays within its limits

- **Check:** for each "from" and "to" text of the drafts, sections 1 to
  7, a `grep -c -F` in its file; `git diff` of F and HA against the
  base; `node bin/render.mjs --sizes`; and W2's digest script
  (`openspec/changes/archive/2026-11-18-lighter-design-tooling/evidence/text-digest.mjs`)
  at the base and at the tip.
- **Expected result:** each "from" text is gone and each "to" text is
  found once; the diffs hold nothing else, apart from HA's Status cells
  by the drafts' rule; every card, the static text and both totals are
  at or under their limits; the digest of every rule's Statement,
  Summary and `Applies` is the same at the base and at the tip, except
  the Statement of `sessions.waiting`. If the fallback of design D6 was
  taken, HA's diff also holds the L5 text of the drafts, section 7.

#### Automated Evidence 12: Only the planned files changed

- **Check:** `git diff --stat` of the tip against the base; in P and in
  T, `git status --short` and `git rev-parse HEAD` before and after; the
  sha256 of `~/.pi/agent/settings.json`, `~/.pi/agent/trust.json`,
  `~/.config/osgk/model-roles.yaml` and `~/.paseo/config.json` before
  and after.
- **Expected result:** changes only under K and this change folder.
  Nothing under `.openspec-kit/`, `.agents/`, `.pi/`, `tests/`,
  `scripts/`, `roadmaps/` or `improvements/`, and no change to the root
  `AGENTS.md`. P is clean at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. T is as this change found
  it. The four host files are unchanged.

#### Automated Evidence 13: On the same launches, the adapter needs no more owner steps and has no more failed launches than today's helper

- **Check:** the comparison table of `live-check/scores.md` (the
  protocol, sections 8 and 12).
- **Expected result:** for each of the five launches, the owner steps
  and the failed launches in T2 are no higher than in B, counted by the
  same rule in both (design D11). Every session of both ran on the same
  pair. `evidence.md` says, for each launch, what improved or that
  nothing differed. After the escalation of group 10 the owner accepted
  this evidence on four launches: V-2, a worker's return to an idle
  planner, was not measured in B in either run, and is shown as "not
  measured in the baseline".

#### Automated Evidence 14: The plan validates

- **Check:** `openspec validate session-interface-paseo-adapter --strict`.
- **Expected result:** valid.

### Human Acceptance

#### Human Acceptance 1: The owner sees the list and accepts the delivery

- **Check:** at acceptance, after Change Review, the owner reads a short
  summary: the catalogue with its proof column; the comparison with
  today's helper; which layout holds (L4 or the fallback) and which way
  the gap fixes are carried; the decisions the planner made after the
  confirmation; the three named gaps; and the open design gaps. The
  owner opens T2's project in Paseo and sees the fixture's change with
  its two entries of the fallback layout: the planner session in the
  entry titled with the change, and the executor in the entry of its
  worktree. Neither is shown under the other, and the worker, which the
  executor closed, is among the archived sessions. Each session's name
  gives its profile, then its action, then its target. The summary
  gives the same list as `osgk session find` prints it, which also says
  who started whom. (Reworded at Change Review with the owner's yes;
  the first wording asked for one entry with the sessions nested, which
  the fallback layout cannot show.)
- **Expected result:** the owner accepts, or names what differs.
