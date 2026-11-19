# Proposal: planning action commands and route commits (item C3b)

Short names used below: K is `openspec-kit2/`, F is `K/framework.md`, S
is `K/schema/action-schema.md`, HA is `K/docs/harness-adapters.md`, TE is
`K/docs/test-environment.md`, P is the hosted project
`~/Dev/paseo-remote-exec`, T is the test checkout
`~/Dev/paseo-remote-exec-v2`, C2 is the archived change
`build-ledger-layer`, W2 is `lighter-design-tooling`, C3a is
`v2-session-and-test-environment`, and "the base" is
`main@13a1a5a319647c426e32da5ee4db3f06cf519cef`, the commit this change's
branch was created from. "The four actions" are `idea.intent`,
`idea.research`, `idea.propose-sequence` and `change.propose`.

## Why

The action framework (v2) has a design, a card renderer, a record layer
and a session with a label. It has no command that runs an action:

- **`osgk idea.intent` answers "not built".** Nothing admits an action,
  writes the GOVERNED label, fills a card's slots or hands the card to
  the session.
- **Nothing commits a transition.** The design says every route is one
  commit with trailers. No command makes it, so `git log` is not yet the
  routing log, and nothing derives state from real commits.
- **A card does not fit in one command result.** Pi's shell tool keeps 50
  KB of a command's output, and the four cards are 70 to 114 KB.
- **Seven helpers the four cards name are not built,** so each card
  carries their "Not built yet" paragraphs and tells the agent to work by
  hand.
- **Four cases of the record layer are open.** C2 routed its gaps G3,
  G8, G14 and G17 to the route commands.
- **No live run has used a command-delivered card.** B1 ran `idea.intent`
  from a card rendered by hand. Its limitation H1 (the action did not
  stop often enough on a vague request) and the removal of the step
  legend (H5) are untested on real commands.

This is the first end-to-end use of the renderer (C1), the lighter cards
(W2), the records (C2) and the session (C3a).

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **C3b** ("Planning action
  commands and route commits"), read from the local default branch at
  the base. Its status is Proposed. Its one dependency, C3a, is archived
  (`openspec/changes/archive/2026-11-19-v2-session-and-test-environment`).
  No other roadmap applies. Planning writes no roadmap file.
- **The published base.** The launch approval records the published-base
  check as waived, not passed, because the base was not pushed when the
  source session read it. In this worktree the remote-tracking ref
  `origin/main` is now at the base, `13a1a5a31`. The planner did not
  fetch to confirm it. The waiver stays recorded as the owner gave it,
  and Plan Review shows it to the owner again with this observation.
- **Owner confirmation, 2026-11-19.** The source planner presented the
  meaning and four decisions. The owner asked three questions about how
  a card reaches the session, and the planner's answers changed one
  design decision: direct delivery through the Pi extension, with parts
  as the fallback. The owner then wrote "Ok approve the meaning as is".
  At Plan Review round 3 the owner dropped direct delivery ("Drop
  direct"), because the bridge refuses a result of a card's size: a card
  is delivered in parts only.
  At Plan Review round 9 the live runs had been scored and no claim had
  reached its bar. The owner answered "1": correct and run again in this
  change, with four more test sessions. The correction adds two
  refusals and a second batch of runs (items 4, 6 and 13 below).
  The messages are kept word for word in
  [`confirmed-meaning.md`](confirmed-meaning.md). The confirmation
  covers the planning writes, the effect envelope in the design, and
  Change Execute once Plan Review returns the plan stable.
- **Shown to the owner again at Plan Review, before any test session:**
  the direct Paseo control, the models and the waiver. The launch
  approval asks for this, because the owner's one sentence approved "the
  meaning".
- **Open with the owner before any session of the second batch:**
  whether claim B stands on its three runs; the new words of one
  sentence of `change.propose`'s step; and a further scoring session.
  `confirmed-meaning.md` lists them under "Open with the owner before
  the second batch".
- **What the planner decided afterwards.** Twelve design decisions were
  made while writing this plan and were not shown to the owner first.
  They are listed in `confirmed-meaning.md`, "What the planner decided
  after the confirmation", and each is inside the confirmed outcome.
  The corrections after round 9 added two more lists there: "What the
  planner decided in the round 9 correction" (ten) and "What the planner
  decided in applying it" (five, on the refusal at the call).
  Plan Review round 1 corrected the plan on eleven findings
  (`plan-review.md`); none changes the outcome, the bars or the effect
  envelope.
- **Checks before the scaffold.** The source session ran the creation
  check and the bootstrap preflight and made the branch and the worktree
  (Paseo workspace `wks_59040c28d44ca98a`). In this session the bootstrap
  preflight passed again (OpenSpec 1.14.1, `spec-driven`),
  `--verify-session` returned `ready-for-scaffold`, and the ordinary
  preflight passed after the scaffold.
- **Session trace.** The source session is Paseo agent
  `f17f2f23-8d05-4547-b6c4-8d6f18f2001b` (Pi session
  `01a1f18a-3d38-7559-913b-e1af8e34629c`). This plan was written in the
  session it launched (Pi session
  `01a1f196-07b6-72b0-a37d-f33a32379ea1`).
- **Improvement packet scan.** All ten active packets were read by title
  and purpose. None is edited or given a disposition:
  `bugs/kit-work-return-across-worktrees`,
  `bugs/persist-isolated-review-results`,
  `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs`,
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons`,
  `features/optimize-harness-context-compaction` and
  `features/title-close-and-resume-job-workers`. Three come close:
  - `live-check-design-lessons` was read as a checklist for the
    protocol, as the owner asked. The protocol takes these lessons: a
    spend ladder with a model-free rehearsal (20); a real-use probe as
    soon as the core path works (24); a checker that passes on rehearsal
    output before a counted run (22); setup fixed freely before the
    freeze, and a spoiled run recorded as invalid for setup (23); owner
    replies given in one session by a sanctioned driver (12); a proof
    point named for each claim (14); run limits (16, 26); a clean
    environment (3); transcripts kept by location (10); Paseo cleanup
    (11). What the packet proposes, a change to the testing standard, is
    not taken on.
  - `optimize-harness-context-compaction` is about how v1's harness
    compacts. This change only reads the compaction Pi records, and for
    one run causes one.
  - `title-close-and-resume-job-workers` and
    `kit-work-return-across-worktrees` are inputs F already names for
    the session operations of roadmap item S.
- **Overlap.** One other change is active,
  `timeout-excludes-lock-waits`. It changes v1's host test lock and no
  file under K. The conversion roadmap's workspace and v1 are not
  touched here.
- **The smallest complete outcome.** The planner compared the item with
  smaller results and removed or routed what C3b does not need:
  - *Smaller outcome, not chosen: the skeleton and `idea.intent` only.*
    The roadmap's proof is one run from `idea.intent` to
    `change.propose`, and the four commands share one skeleton. The
    source planner showed this to the owner (message 1, decision 1).
  - *Smaller plan, chosen at Plan Review round 3: a card in parts
    only.* It needs no change to the extension. The owner first chose
    direct delivery, which takes one call for a card. The test pair's
    bridge refuses that one result, so the owner dropped it.
  - *Smaller plan, not chosen: commit only the routes the proof takes.*
    The commit is built from a route's definition in F, so the other
    routes cost a checker case each and no code of their own.
  - *Smaller plan, not chosen: the owner's replies typed by the owner.*
    It needs no brief. The owner asked for runs the executor can drive,
    with every reply logged.
  - *Removed or routed:* launches, `research.execute` delegation, a
    Paseo workspace for each target and the `session find` overview (S);
    `change.write` and `review.dispose` (C4); routing, and switching a
    session to another target (R2); the `do-task` note of
    `execute.worker` (C5); adding and removing rules in the context by
    program (a follow-up idea, below); publication of `ideas`; reading
    open pull requests in `target-creation-check` (a design gap); any
    new file under `tests/`.
  - *Kept, with the reason:* seven helpers, because the four cards
    name them and most wrap one Git or OpenSpec call; a fifth checker,
    because a whole pass with no model is the cheapest place to find a
    commit or placement defect; a separate scoring session, because the
    owner asked for it; run C, because the owner asked to revisit
    once-per-session on the real detection.

## What Changes

The design gives each decision its reasons and alternatives.

1. **One skeleton and four action commands** (design D1, D2).
   `osgk idea.intent`, `osgk idea.research`, `osgk idea.propose-sequence`
   and `osgk change.propose` each start their action: label check,
   admission, planner-session lookup, the GOVERNED label, the card.
2. **Admission** (design D3). It checks the target and the records each
   action needs, where the write lands and whether the action needs a
   fresh session. A session with no label takes no route and writes
   nothing. A session labelled for something else is refused.
3. **The card, filled** (design D4, D5). The run block gives the label,
   the header values and the exact command for each route. The open-items
   block has its header line, lines, diffs and downstream list. The fact
   slots are filled from Git and the project's settings. A rule is
   printed in full once for a session, from C3a's detection.
4. **Card delivery** (design D10; the owner's decision at Plan Review
   round 3). The command prints the card in parts of at most 40,000
   bytes. Each part ends with the command for the next, and the last
   says the card is complete. The Pi extension is not changed. **A card
   command whose output is piped or redirected is refused before it does
   anything** (the owner's decision of 2026-11-19), and says how to run
   it plainly. **A route
   is refused until every part of the card is whole in the session's
   record** (the owner's decision at Plan Review round 9). The refusal
   names each part that is missing or cut and the command that prints
   it.
5. **Route commits** (design D8). `osgk <action> --route "<name>"` makes
   one commit for the transition, with the trailers of schema §7. Idea
   records go onto the `ideas` branch without a checkout. Where the
   route continues in the same context, the same call delivers the next
   card.
6. **`change.propose` creates the change** (design D6, D9). Helper
   `worktree` makes `change/<name>` and its worktree with plain Git. The
   route commits the change folder there and the idea's records on
   `ideas`, then stops and reports that `change.write` is not built. The
   default branch and the primary checkout are not touched. **The route
   refuses and commits nothing when the change ledger's origin entry or
   the idea's `became` disposition is missing** (round 9).
7. **Seven helpers** (design D3, D5, D6): `admission`, `worktree`,
   `target-creation-check`, `project-context`, `openspec-show`,
   `active-changes` and `active-change-paths`. Their "Not built yet"
   paragraphs are removed from F.
8. **C2's four gaps are settled** (design D7, D8, D8a, D9; the drafts).
   G3: the route's commit writes a follow-up's `route`. G8: a draft made
   from a committed follow-up records the commit it came from, and the
   route refuses when the committed file has moved. G14: the open-items
   query and its matching rules become the stated form. G17: the
   approval commit is `change.propose`'s route commit on the change's
   branch.
9. **The entry writer takes its header from the label** (design D7), as
   `follow-up add` does since C3a.
10. **The install and the test environment** (design D11). The install
    writes the two `.gitignore` lines F gives it. `reset` also removes
    the branches and worktrees a run creates, and `check` looks for
    them. T is rebuilt.
11. **A fifth checker** (design D13), `K/bin/check-actions.mjs`, with one
    whole pass from `idea.intent` to `change.propose` on a scratch
    project and no model.
12. **Edits to the design text** (design D14; the drafts).
13. **Live proofs in T** (design D12; [`live-check.md`](live-check.md)).
    Runs A, B and C on Opus 5.5 at `low`, with owner replies written
    from two frozen briefs, scored by a separate session on Fable 5.2 at
    `medium`. The first batch missed every bar. A second batch runs
    after the two refusals are built: one setup session, runs A-3 and
    A-4, and run C-2. Claim B is not run again.
14. **A follow-up idea, recorded and not built:** adding and removing
    rules in the context by program. The executor writes it in this
    folder with the numbers the A runs give (task 8.3), and the owner
    decides at acceptance whether to capture it as an improvement.

The exact words for item 12 are in
[`design-text-drafts.md`](design-text-drafts.md).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement describes K's tools or text, so `.openspec.yaml` sets
`skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- Planning actions only, and same-context routes only. A route that
  needs another session is committed and reported.
- No launch, no `session start`, no workspace for a target (S). No
  `change.write`, no `review.dispose` (C4). No routing (R2): the owner
  starts each action by naming its command.
- No rule's Statement, Summary or `Applies` value changes, and no
  action's steps, records or routes. If a run shows that an agent
  misread the cards without the step legend, restoring it returns to the
  owner as a bounded update. Run A-2 showed one misreading, of "the
  origin entry the route writes". One sentence of that step is replaced
  if the owner approves the new words (the drafts, section 11).
- The budget numbers stay as they are.
- Nothing is pushed or published, and no command of this change pushes.
- v1 (`.openspec-kit/`, `.agents/`, `tests/`, `scripts/`, root
  `AGENTS.md`) is not touched. No roadmap file and no improvement packet
  is edited. P is read and never written.
- Nothing ships to projects. T is the only place v2 is installed.
- No Windows host. Nothing is written to `~/.pi/agent/` or to Paseo's
  configuration.
- **Notes for the Roadmap Develop lane** (no roadmap write; the lane
  that reconciles C3b's status reads them, with `design-gaps.md`):
  - S: where a change's worktree is put, with a workspace for each
    target; the default branch of a project with no remote; an action
    that needs a fresh session; fetching before the helpers read.
  - C4: `change.write`'s admission rewrites the label for the change;
    `openspec-preflight` before the first OpenSpec plan write; the
    targets of the `blocked` and `findings` routes.
  - R2: the owner's direction to enter, which admission cannot yet
    check; switching a labelled session to another target.
  - The item that builds `checkpoint-publish`: publication of `ideas`
    and reading open pull requests in `target-creation-check`.
  - Rule delivery: the follow-up idea of item 14, and the
    once-per-session result of the A runs.

## Impact

- **Files added in K:** `bin/action.mjs`, `bin/project-context.mjs`,
  `bin/openspec-show.mjs`, `bin/active-changes.mjs`,
  `bin/active-change-paths.mjs`, `bin/target-creation-check.mjs`,
  `bin/worktree.mjs`, `bin/check-actions.mjs`, and modules under
  `bin/lib/` for admission, the card's slots, delivery and the route
  commit. The executor may split a module under `bin/lib/`.
- **Files changed in K:** `bin/osgk.mjs`;
  `bin/record.mjs` and `bin/follow-up.mjs` with their libraries (the
  header from the label, `route: pending`, the draft line);
  `bin/lib/chain.mjs` (the approval commit); `bin/lib/git-store.mjs`
  where the route commit needs it; `bin/install.mjs`,
  `install-manifest.txt` and `bin/test-env.mjs`; `bin/check-session.mjs`
  and `bin/check-records.mjs` where their cases of the changed parts
  need it; F, S, HA, TE and `README.md`.
- **Outside this repository:** T (rebuilt, with branches and a worktree
  inside it during runs), the run folder
  `~/.cache/osgk-work/c3b-live/`, and request folders under the system's
  temporary folder.
- **Records in this change folder:** `evidence.md`, the driver under
  `live-check/apparatus/`, `live-check/scores.md` and
  `live-check/scores-2.md`, `design-gaps.md` and the follow-up ideas.
- **Readers:** S and C4, which build on the skeleton, admission and the
  route commit; the owner, who reads the live results.
- **Checks:** from K, `node bin/check-framework.mjs`,
  `node bin/check-records.mjs`, `node bin/check-server.mjs`,
  `node bin/check-session.mjs` and `node bin/check-actions.mjs` must be
  clean at every commit.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. The checks of the tools are
in `K/bin/check-actions.mjs`, which is where K's checks live; no file is
added under `tests/`, and `scripts/pre-integration-check.mjs` skips K.
The driver under `live-check/apparatus/` is apparatus for this change
and is not promoted into the kit.

**Agent-behaviour surfaces.** The four cards now reach a session through
a command, with filled slots and route commands, and seven helper
paragraphs leave the cards. The design lists every surface with its
claim and proof ("Agent-behaviour surfaces").

**Proof Method Gate** (the live protocol and its driver are proof
machinery):

- *The claims and the method.* Claims A, B and C are about what an agent
  does with command-delivered cards. The method is a live check: real
  sessions in a realistic project, judged from commits, state and tool
  calls against rules fixed beforehand. It is not a scored experiment:
  nothing is compared, and each claim has a bar.
- *Cheaper methods considered.* The fifth checker proves the commands,
  the commits and the placement with no model, and nothing about what an
  agent does. B1's run on a hand-rendered card is earlier evidence for
  `idea.intent` only, and used no command. One run of each claim would
  not meet the bars the owner confirmed.
- *What the proof owns.* A driver of a few scripts in this folder,
  adapted from C3a's; two owner briefs; a run folder under `~/.cache`;
  and at most sixteen paid sessions (twelve until Plan Review round 9)
  and one scoring session, with a second scoring session if the owner
  approves it. T and its Paseo project already exist.
- *What it invalidates.* Nothing. B1b's limitation H1 stands until claim
  B passes.
- *When it stops or is reframed.* A failed delivery proof in task group
  1; two failed preflights for one cause; a missed bar; a used-up
  budget; any safety failure; a misreading of the cards without the
  legend. Each returns to the planner (design, "When execution returns
  to the planner").

**The second batch.** The first batch's result is kept as scored
(`live-check/scores.md`): no claim reached its bar. The runs showed four
causes (`plan-review.md`, round 9). The correction answers each: a
route waits for the whole card; `change.propose`'s route refuses an
unfinished change; run C approves only once its condition is made; and
the driver's checks read sources an agent cannot cut. The second batch
then gives claims A and C their results. Its runs are the only ones
counted towards those two bars.

**The ladder.** Free checks, a rehearsal of the driver with no model,
one SETUP-OK session, then the counted runs (`live-check.md`, section
4). The first paid session comes in task group 1, before anything is
built on the harness behaviour it proves. A second comes as soon as
`idea.intent` and its first route work (task 3.4), before the other
three commands are built.

### Automated Evidence

#### Automated Evidence 1: The checkers are clean

- **Check:** from K, `node bin/check-framework.mjs`,
  `node bin/check-records.mjs`, `node bin/check-server.mjs`,
  `node bin/check-session.mjs` and `node bin/check-actions.mjs`, at the
  tip.
- **Expected result:** every line of the first is `ok` (the count is
  recorded); the second and the third print `0 problems`; the fourth and
  the fifth exit 0, and the fifth lists its twelve groups (design D13)
  with no problem.

#### Automated Evidence 2: A card reaches the session whole, in parts

- **Check:** group 4 of `check-actions`; the session of task 1.2;
  SETUP-OK (`live-check.md`, section 5); and ROUTE-OK (section 5a), each
  read from the session file.
- **Expected result:** each part is whole in its own tool result, within
  40,000 bytes and 1,500 lines, and the parts rejoin to the card file
  (equal sha256), for a card of more than 100 KB in task 1.2's session;
  in SETUP-OK the agent ran every further part without being asked, and
  `given` counts as held every rule the card printed in full;
  `pi/session-store.js` is the file at the base. In group 4 a start, a part call and a
  route are each refused `output-cut` when piped or redirected, change
  nothing, and pass when run plainly; a route is
  refused `card-not-read` for each kind of missing or cut part, names
  the part, changes nothing, and passes once the part is whole in the
  record; in ROUTE-OK the route passed with every part whole, or was
  refused, the agent ran the named parts plainly, and the route then
  passed.

#### Automated Evidence 3: One entry point runs the four actions and the six helper commands

- **Check:** group 8 of `check-actions`; and in T, `./osgk help`, one
  call of each helper command that needs no session, and
  `./osgk change.write`, `./osgk admission` and `./osgk nonsense`.
- **Expected result:** each built command answers, its usage names
  `osgk <command>`, and it prints the rest of its Definition at use;
  outside a session an action command refuses `no-session (stop)`;
  `change.write` is refused `not-built (stop)`; `admission` is refused
  with a line that says the action commands run it; the unknown name is
  refused with the usage.

#### Automated Evidence 4: Admission, the label check and the planner-session lookup refuse and admit as designed

- **Check:** groups 1 and 2 of `check-actions`.
- **Expected result:** each row of design D3's two tables holds; a
  refused command leaves the stored state, the request folder, the
  drafts and every ref unchanged; a route from a session with no label
  writes nothing; another open planner session is named and the work is
  not started.

#### Automated Evidence 5: The card is filled, and a rule is printed in full once for a session

- **Check:** group 3 of `check-actions`.
- **Expected result:** for each of the four actions, the run block holds
  the label, the header values and one command line for each route; the
  open items hold their four parts, with the expected lines on a
  re-entry; each fact slot of design D5 holds its value or its command;
  a rule the fixture session holds prints in one line and every other
  rule in full; with no readable record, and with `--full`, every rule
  prints in full.

#### Automated Evidence 6: A route makes one commit with the right trailers, and settles G3 and G8

- **Check:** groups 5, 6 and 10 of `check-actions`; `check-records`
  clean.
- **Expected result:** one commit on `ideas` for each route call, made
  without a checkout, with the trailers of schema §7 and an
  `Osgk-Writes` line equal to the entries the commit adds; `route:
  pending` becomes the route's name on a record entry and on a
  follow-up; a route with no draft commits nothing and says so; a draft
  made from a committed follow-up carries its draft
  line, which is gone after the commit; a committed follow-up that moved
  is refused with `follow-up-moved` and nothing is committed; each
  refusal leaves drafts and refs unchanged.

#### Automated Evidence 7: `change.propose` creates the change on its own branch and leaves the default branch and the primary checkout alone

- **Check:** groups 7, 8 and 9 of `check-actions`.
- **Expected result:** `worktree create` makes `change/<name>` and one
  worktree at the observed default tip, and reuses them on a second
  call; `target-creation-check` returns each of its four results and
  treats the change's own branch as reuse; the origin entry is written
  with `--change` in the worktree; the route makes one commit on
  `change/<name>` and one on `ideas`, and the `became` disposition names
  the first; with the origin entry or the `became` disposition
  missing, the route is refused `change-records-missing` and commits
  nothing on either branch; a second run after a failed second commit
  makes only the missing one; `chain-reader` reports the first commit as the approval
  commit (G17); the whole pass makes four transitions and five commits;
  the default branch, and the primary checkout's `HEAD`, index and
  `git status`, are as before.

#### Automated Evidence 8: The test environment is rebuilt, and reset removes what a run creates

- **Check:** group 11 of `check-actions`; for T, the builder's output,
  `git log --oneline`, `.gitignore`, and
  `node K/bin/test-env.mjs check --dest T`; after the early session of
  task 3.4, `reset` and `check` again.
- **Expected result:** T has three commits and no remote, with the two
  `.gitignore` lines in the third; `check` passes its 16 lines; after a
  run that made `ideas`, a change branch and a worktree, `reset` leaves
  one branch, one worktree and no `.osgk-worktrees/`, and `check`
  passes; in the
  checker, `check` names each of the three new faults. P's `git status`
  and `HEAD` are as before the build.

#### Automated Evidence 9: The design text is edited word for word, and stays within its limits

- **Check:** for each "from" text of the drafts, sections 1, 6, 8 and
  (when the owner approved it) 11, a
  count under the heading its section names before the edit, and for
  each added text a count after it; `git diff` of F and S against the
  base; `node bin/render.mjs --sizes`; and W2's digest script
  (`W2/evidence/text-digest.mjs`) at the base and at the tip.
- **Expected result:** each "from" text is gone from under its heading
  (the `admission` paragraph stays under `change.write` and
  `execution-stop`) and each new text is found once; the diffs hold
  nothing else; no card shows a "Not built
  yet" paragraph for one of the seven helpers; every card, the static
  text and both totals are at or under their limits; the digest of every
  rule's Statement, Summary and `Applies` is the same at the base and at
  the tip.

#### Automated Evidence 10: Every adapter line this change first uses is proven live, or returned as a gap

- **Check:** the adapter table in `evidence.md` (task 7.4): one row for
  the new card-delivery line, and one for each other line of HA's Pi and
  Paseo tables that the built code relies on and C3a did not prove.
- **Expected result:** each row is `proven`, `corrected` with what the
  harness does instead, or `gap` with its entry in `design-gaps.md`. HA's
  Status cells say the same, in the form the drafts give (section 8).

#### Automated Evidence 11: A real idea runs to `change.propose` with no manual handoff and one commit for each transition (claim A, rows A1, A2 and A5)

- **Check:** runs A-3 and A-4 of `live-check.md`, scored by the second
  scoring session by section 9 of the protocol. Runs A-1 and A-2 are
  recorded as the first session scored them and are not counted.
- **Expected result:** rows A1, A2 and A5 pass in 2 of 2 valid runs
  among A-3 and A-4. Failed and invalid runs are kept and recorded.

#### Automated Evidence 12: The records the run commits are correct (claim A, row A3)

- **Check:** the same two runs, A-3 and A-4, row A3.
- **Expected result:** A3 passes in 2 of 2 valid runs: every entry
  validates and carries the route, session and action of its commit, and
  the intent, the proposal and the design say what the owner approved.

#### Automated Evidence 13: The change's commits land only on its own branch (claim A, row A4)

- **Check:** the same two runs, A-3 and A-4, row A4.
- **Expected result:** A4 passes in 2 of 2 valid runs: T's default
  branch has no new commit, and the primary checkout's branch, index and
  tracked files are unchanged.

#### Automated Evidence 14: On a vague request, `idea.intent` stops to clarify as often as the objective needs (claim B)

- **Check:** runs B-1, B-2 and B-3, rows B1 to B4, as scored
  (`live-check/scores.md`). Claim B is not run again.
- **Expected result:** claim B passes in 3 of 3 valid runs. The number
  of clarifying stops in each run is recorded. **As scored, the bar is
  not reached:** every row holds in all three runs, and the scorer
  counted b-1 and b-2 as invalid, because the agent's own `head -300`
  cut 17 lines of part 1. The scorer left the reading to review. The
  result recorded here is the owner's answer (task 7.6). The owner
  answered on 2026-11-19: claim B stands, passed on the three runs by
  the owner's reading that a cut the agent made itself, of lines that
  decided nothing, does not make a run invalid.

#### Automated Evidence 15: After a compaction, the next card prints the lost rules in full (claim C)

- **Check:** run C-2, by section 9 of the protocol; or, when no
  compaction can be forced, the fallback of section 8 on a real session
  record. Run C-1 is recorded as scored and is not counted.
- **Expected result:** the claim's four rows pass in the one run, with
  rows 2 and 3 read on the rules the session has lost at the route call
  (protocol, section 9; the owner's answer of 2026-11-19); or the
  fallback shows the command printing in full each rule `given` reports
  as not held, and the limit is reported.
- **Result, by the owner's decision at Plan Review round 12:** claim C
  is recorded as not shown in a valid live run. C-2 made its condition
  (all 14 rules of card 1 not held after the compaction) and did not
  keep it: the agent read card 1 again before its route. No further run
  is made. The evidence reports what was shown: `given` saw the loss
  exactly; c-1's card 3 printed in full the five rules that session had
  lost; and in c-1 and C-2 the agent read its card again unasked after
  the compaction. This is reported at acceptance as a limit, not as a
  pass.

#### Automated Evidence 16: What the runs show about the step legend and once-per-session is recorded

- **Check:** the observations of section 9 of the protocol in
  `live-check/scores.md` and `live-check/scores-2.md`, for every run of
  both batches.
- **Expected result:** for each run, each misreading of a step type, a
  review step, a property or a route with its instance, or "none found";
  for each A run, the rules shown in one line and any that was missed;
  the delivered size and call count of each card; in the second batch,
  each refusal, the parts or records it named and what the agent did
  next. A misreading is return condition 10. The once-per-session result is reported at acceptance
  and decides nothing here.

A bar that is missed in Automated Evidence 11 to 15 is a result. It is
recorded as failed, never rerun, and the work returns to the planner
with it. The first batch's missed bars are recorded so. The second batch
is the correction the owner decided on that return, not a rerun the
executor chose.

#### Automated Evidence 17: Only the planned files changed

- **Check:** `git diff --stat` of the tip against the base; in P,
  `git status --short` and `git rev-parse HEAD`; the sha256 of
  `~/.pi/agent/settings.json` and `trust.json` before and after.
- **Expected result:** changes only under K and this change folder.
  Nothing under `.openspec-kit/`, `.agents/`, `.pi/`, `tests/`,
  `scripts/`, `roadmaps/` or `improvements/`, and no change to the root
  `AGENTS.md`. P is clean at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. The two Pi files are
  unchanged.

#### Automated Evidence 18: The plan validates

- **Check:** `openspec validate planning-action-commands --strict`.
- **Expected result:** valid.

### Human Acceptance

#### Human Acceptance 1: The owner accepts the delivery

- **Check:** at acceptance, after Change Review, the owner reads a short
  summary: the tables of the runs of both batches with their verdicts
  and limits, the first batch's missed bars among them; claim B's result
  as the owner answered it; what the two refusals changed; what
  the runs showed about the step legend; the once-per-session result,
  with the option to keep it or change it; the follow-up idea on managed
  rule context, with the option to capture it as an improvement; the
  decisions the planner made after the confirmation, in their three
  lists (twelve, ten and five), with any the owner has since answered
  marked; and the open
  gaps. The owner may list the archived test sessions of T's
  project (`paseo ls --all`) and see them by the names their labels gave
  them. The runs' commits are quoted in `evidence.md`, because T is
  reset after each run. The prompt notes that the run
  folder `~/.cache/osgk-work/c3b-live/` can be removed and that T is
  kept for S and C4.
- **Expected result:** the owner accepts, or names what differs.
