# Plan Review: session-interface-paseo-adapter

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, HA is `K/docs/harness-adapters.md`, P is
`~/Dev/paseo-remote-exec`, T2 is `~/Dev/remote-exec-sessions`, B is
`~/Dev/remote-exec-baseline`, C3b is change `planning-action-commands`.

## Round 1 (2026-11-19)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote
  the plan (Paseo agent `08638665-fa75-4c50-a7a1-0ca1bc334de8`, marked as
  the change's planner, Fable 5.2 medium through `claude-bridge`). The
  owner gave no separate direction for this review. The pairs the owner
  named are in `confirmed-meaning.md` and `model-roles.yaml`.
- **Placement:** branch `change/session-interface-paseo-adapter`,
  worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/session-interface-paseo-adapter`,
  Paseo workspace `wks_ed920cbcab84a3a2`. The tree was clean and the
  branch is unpublished. Trusted base: `main` at
  `3c65c378a1b04342afbb7ab4a0afae8631e58a1c`, equal to `origin/main` and
  to the merge base. The plan was committed as `8c90ab633`, which is the
  commit this round reviewed. It is kept; the corrections are a
  successor commit.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 14 and Human Acceptance 1 in order.
  No delta exists, and none applies (`skip_specs: true`). Support
  records: `confirmed-meaning.md`, `failure-catalogue.md`, `survey/`,
  `design-text-drafts.md`, `live-check.md`,
  `sittings/score-live-runs.md` and `model-roles.yaml`.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is
  repository-local. `openspec validate session-interface-paseo-adapter
  --strict` is valid. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no file under `openspec/specs/`
  names `openspec-kit2`, v1's files are not edited, and no delta file
  exists. The accepted owners that come closest, `governed-work` and
  `governed-review`, describe v1 only and are unchanged. Each task names
  a deliverable and a proof or an exact local reference. Every sentence
  the change puts into the design text is drafted in
  `design-text-drafts.md`, whose "from" texts were taken from F and HA
  by a script and found once each. Result: `ready`.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  session-interface-paseo-adapter --target-ref main --json` returned
  `passed`, with no paths and no detail; the spec combination passed
  with no comparisons.
- **Round count:** this is round 1 of the first count.
- **Coverage and rigor:** `new`. Deep, because the plan changes adopted
  design text, builds the checks that decide whether a launch is
  approved and whether a session may be closed, and rests on harness
  behaviour nobody has run. Stage 1 was therefore isolated.
- **Reviewer:** `paseo-session: contained (pi-reviewer)`. Requested and
  observed: provider `pi-reviewer`, `claude-bridge/claude-opus-5-5` at
  `high`, the `plan-reviewer` role of the change overlay, under the
  `ask-on-escalation` setting, so no launch question was asked. One
  attempt, session `523e0f3b-9bc6-4f14-a4a9-9a484a6c79fe`, title
  `Review #1 [d19e2f56]`. The helper's validation found the markers and
  the Limitations section (17,241 bytes, no problems), the cleanup ran,
  and the repository post-check completed. The post-check cannot detect
  pushes, writes outside the reviewed worktree, or changes to other
  branches, worktrees or the stash.

### Stage 1 result

The reviewer returned fourteen Review Findings and its limitations. It
could run no command and could not read C3b's branch, P, or the survey's
outputs. Its findings, in short:

| # | Finding | Its confidence |
|---|---|---|
| RF1 | `start` would launch a `reviewer` session without read-only tools, and the drafted F text would call `start` fully built | high |
| RF2 | The proposal says the owner's confirmation covers the design's effect envelope, which is wider than the effects the owner saw | high |
| RF3 | Gap fix 2 can strand a queued packet when Paseo's state lags behind Pi, and the notice has a window after a `wait` returns `running` | medium |
| RF4 | Taking the primary checkout's branch as the default branch departs from adopted F text; it does not fill a gap | medium-high |
| RF5 | The check that B runs today's helper covers five of the helper's files | medium-high |
| RF6 | B's launches have no fixed pair and may run outside the approved model | medium |
| RF7 | The comparison is not measured the same way in T2 and B | high |
| RF8 | The scope of the static "no harness name" check is undefined, and existing files fail it | high |
| RF9 | Two baseline references in the catalogue's proof column are wrong | high |
| RF10 | The survey's counts differ from what the owner approved and cannot be re-derived | high that they differ |
| RF11 | How `model-roles` reads v1-format role files is underspecified | medium |
| RF12 | The roadmap's size check is not recorded | medium |
| RF13 | The HA edits are inconsistent for the fallback, and one new HA cell is weakly sourced | medium; low-medium |
| RF14 | S-3 depends on correction behaviour that D4 does not specify | medium |

### Stage 2

Each finding was checked against the plan and the repository. All
fourteen are accepted, in whole or in part. None changes the outcome
the owner confirmed. Two narrow the plan's effects (RF2 in part, RF4),
and the rest of RF2 goes to the owner as a decision. The corrections are
bounded: they keep the result and its framing.

| # | Disposition | Correction |
|---|---|---|
| RF1 | Accepted. F's `start` gives a reviewer read-only tools, and the plan had routed those to C4 | `start --profile reviewer` is refused as not built (design D4 and its codes table; decision 14). The drafted "Not built yet" sentence names it and points to today's review start (drafts §1, §4). Group 2 of the checker has the case |
| RF2 | Accepted. The owner saw: direct `paseo` commands only in the test checkout's project, and one scoring session | The probe folder and its Paseo project are removed: the probes run in T2, which is built first with the base's kit (design D10; tasks 1.1 to 1.4). The proposal and `confirmed-meaning.md` now say the confirmation covers the effects of message 5. Three effects remain beyond it and are put to the owner: B's Paseo project (decision 2), one `paseo run` by a test session in probe 2 (decision 12), and the route by which the scoring session is started (decision 13). Task 7.2 does not make B without the owner's yes |
| RF3 | Accepted. Verified by reading design D7: `return` decided from Paseo's state alone | The extension keeps a `busy` file, removed first at `agent_settled`; `return` writes its file and then looks for `busy`. One of the two always sees the other (design D7, with the four steps). `wait` writes its mark when a call begins and removes it when the call ends, and a `wait` that returns `finished` removes a queued notice from that session. Probe 1 measures Paseo's lag, and group 6 has each interleaving |
| RF4 | Accepted. F says the command guesses no value it cannot prove | `start` refuses with `default-branch-unknown` when no remote gives a default branch. T2 gets a bare remote of its own from the fixture (design D4, D10; decision 10). The difference from C3b's interim is a note for the Roadmap Develop lane. The reviewer could not check C3b's interim; this session read it in C3b's `design.md`, D5 |
| RF5 | Accepted. This session compared every file under `.openspec-kit/` by Git blob: 135 of 139 are equal, and the four that differ are the pre-integration check's three files and `standards/testing-and-evidence.md` | Design, "What planning inspected", states the comparison and the four paths; task 1.1 repeats it and stops on any other difference; task 7.2 repeats it in B |
| RF6 | Accepted | Every session in B is started on Sonnet 5.5 `low`, named in each call, and the pair is recorded (design D11; the protocol, sections 3 and 11; Automated Evidence 13) |
| RF7 | Accepted | The five-minute rule and its one message apply in T2 as in B, and are counted (design D11; the protocol, S-3, S-4 and section 8) |
| RF8 | Accepted. Verified: `bin/test-env.mjs` and `bin/install.mjs` name a harness, and group 9 of `check-session` does not read them today | Design D12 lists the files group 9 reads and the files it leaves out, each with its reason. The read set is the one `check-session` reads today, with the new files |
| RF9 | Accepted | F1 cites V-4 and F2 cites V-3 |
| RF10 | Accepted | The catalogue reconciles the two passes, gives the order in which the scripts run, and explains the work-session figure. The printed counts, which hold no private text, are kept in `survey/results.txt` |
| RF11 | Accepted | Design D3 keeps v1's role names in the kit's file and states the rule: only the kit's file maps a profile to a role; a higher layer changes tiers by role name; a role only a higher layer defines is unused. Group 5 reads a file of the host file's shape and a v1 change overlay |
| RF12 | Accepted | The proposal records the judgement and its reasons, under "Is it too large for one change?" |
| RF13 | Accepted. For the second claim, HA's table is written from `claude --help` only, so the cell now says the hooks documentation was not read | The drafts give the L5 text for the fallback, and Automated Evidence 11 allows it. The Claude Code cell says "not checked" |
| RF14 | Accepted | Design D4 states how a corrected call is made: every option keeps its value; an unknown option is renamed only when exactly one known option is within two letters. S-3 misspells `--thinking`, which carries no approval. Group 2 has both cases |

**Minimum sufficiency, after the corrections.** The outcome is
unchanged. The plan lost one Paseo project and one folder (the probe's),
and one departure from adopted text (the default branch). It gained a
bare remote for T2, one small file the extension keeps (`busy`), and the
refusal of the `reviewer` profile. The baseline checkout stays, because
the roadmap's proof compares the two helpers on the same launches and
today's helper cannot run in a checkout from which v1 was removed.

**Roadmap disposition.** No finding changes the roadmap item. Two notes
were added for the Roadmap Develop lane (the reviewer's session, for C4;
the default branch of a project with no remote).

**Route.** Change Update, bounded, in this session; then Plan Review
round 2, context-integrated.

## Round 2 (2026-11-19)

### Preflight

- **Entry:** automatic, from Change Update, in the same session.
- **Placement:** the same branch, worktree and base as round 1. The
  round's baseline is `8c90ab633`; the corrections and this record are
  its successor commit.
- **Plan readiness:** `openspec status` reports `isPlanningComplete:
  true`; strict validation is valid; the task ledger has 37 tasks in 10
  groups, none complete. `skip_specs: true` is unchanged and still
  holds: the corrections touch no accepted behaviour.
- **Practice archive:** run again on the corrected plan: `passed` (see
  "Checks" below).
- **Round count:** round 2 of the first count.
- **Coverage and rigor:** `bounded`, Verification. The corrections keep
  the outcome and its framing: they refuse one profile, move the probes
  into T2, give T2 a remote, tighten one mechanism and correct records.
  Stage 1 ran in this session.

### Stage 1, in this session

Each correction of round 1 was read in the file it changed, against its
finding:

- RF1: design D4 refuses the profile with `not-built`; the drafts' §1
  and §4 name it; the proposal's boundaries and notes name C4.
- RF2: no file names a probe folder; the envelope separates what the
  owner approved from the three additions; task 7.2 waits for the yes.
- RF3: design D7's order (the extension removes `busy` before it looks;
  `return` writes before it looks) leaves no interleaving in which
  neither sees the other. A harness that keeps reporting `running` ends
  in `queued`, with delivery the next time the session settles.
- RF4: no file takes the primary checkout's branch as the default.
- RF5 to RF14: each table row of round 1 names where the correction is,
  and each was found there.

One defect was introduced by the corrections and fixed in the same
batch: TE says a test checkout has no remote, so the drafts' §8 now adds
the sentence on a fixture's remote. No other new defect was found.

### Stage 2

No finding remains open against the plan's text. The plan is not
returned as stable yet, because four decisions are the owner's:

1. **Three effects beyond those the owner approved** (design, "Effect
   envelope"; `confirmed-meaning.md`, decisions 2, 12 and 13): a second
   Paseo project for the baseline checkout, with at most five sessions;
   one `paseo run` by a test session in probe 2; and starting the
   scoring session through today's helper.
2. **The scoring session's pair.** Proposed: Opus 5.5 at `low`.
3. **The pairs for Change Review and Change Complete.** Proposed: this
   host's configured pairs, Opus 5.5 `low` and Sonnet 5.5 `medium`.
4. **The three named gaps** N1 to N3 (`confirmed-meaning.md`): leave
   them open as recorded, or direct otherwise.

**Acceptance preview.** Automated Evidence 1 to 5 are the checkers and
need no model. 6 is the three probes, and decides which of the written
ways is built. 7 is the adapter table. 8 to 10 and 13 are the live
scenarios and the comparison, scored by a session other than the
executor. 11 and 12 are the word-for-word text edits and the file
boundary. 14 is strict validation. Human Acceptance 1 is the owner's
look at the list in Paseo and at the summary. Nothing is accepted by
this review.

**Checks.** Strict validation: valid. Links in the change folder
resolve. Practice archive on the corrected plan
(`openspec-archive-rehearsal.mjs --target-ref main`): `passed`, with no
paths and no detail.

## Round 3 (2026-11-19)

### Preflight

- **Entry:** the owner's answers to round 2's four decisions, in the
  same session. The words are in `confirmed-meaning.md`, "The owner's
  answers at Plan Review": a question on why the proposed models
  differed from the last change's and why three failure modes stay
  open, then, after the planner's explanation and revised
  recommendation, "Agree to all".
- **Placement:** the same branch, worktree and base. The round's
  baseline is `85c93ecd7`; this record and the recorded answers are its
  successor commit.
- **Round count:** round 3 of the first count.
- **Coverage and rigor:** `bounded`, Verification, in this session. The
  correction records the owner's answers and changes two pairs. It
  changes no outcome, design decision or task's deliverable.

### Stage 2

| Decision | The owner's answer | Where it is recorded |
|---|---|---|
| The three effects beyond message 5 (decisions 2, 12 and 13) | Agreed | `confirmed-meaning.md`; design, "Effect envelope"; task 7.2 no longer waits |
| The scoring session's pair | Fable 5.2 `medium`, as in change `v2-session-and-test-environment`, in place of the planner's first proposal | `live-check.md`, section 2; task 8.1 |
| Change Review and Change Complete | Opus 5.5 `high` and Sonnet 5.5 `medium` | `model-roles.yaml`; `confirmed-meaning.md`, "Models" |
| The named gaps N1 to N3 | Left open as recorded; N1 and N2 are noted for after cutover | `confirmed-meaning.md`; the proposal's notes for the Roadmap Develop lane |

The first proposal for the unnamed pairs was this host's configured
role defaults. The owner pointed out that the last change scored on
Fable. The planner had no reason of quality or cost for the difference,
and recommended the earlier changes' pairs, which the owner accepted.

**Stage 1, in this session.** Each edit was read in its file. The
helper's `profile` call resolves Change Review to Opus 5.5 `high` from
the change overlay. No sentence still says a decision is waiting for
the owner.

**Checks.** Strict validation: valid. Practice archive: `passed`, with
no paths and no detail.

**Result: stable.** No finding or owner decision is open. The owner's
approval of the meaning (message 6) covers Change Execute of the
reviewed plan inside the effects now recorded, and the owner recorded no
"plan only". Change Execute starts in a fresh session on Opus 5.5 `low`.
Nothing is accepted by this review.

## Execute escalation after group 6 (2026-11-19)

- **Entry:** the helper's return from Change Execute to this planner
  session, at `ead535f9c`. The owner told the executor "Escalate to
  Planner" when it paused at the group 6 checkpoint. The escalation is
  in `evidence.md`, "Escalation to the planner after group 6". It names
  no blocker: it asks the planner to confirm two edits and to say how
  execution continues. It is the first escalation of this change.
- **State found:** groups 1 to 6 are committed. The ledger has 37 tasks,
  23 done and 14 open (the escalation says 40; the ledger is right). The
  five checkers are clean at the tip and strict validation is valid. No
  live scenario has run. The probes of group 1 decided: the second way
  of design D7 is built; L4 fails, so the fallback layout is built and
  the adapter detaches; `close` archives a target's workspace.

| Point | Disposition |
|---|---|
| 1. The drafts' §8 gave no exact words for TE section 4, and the executor wrote the sentence from "Effect envelope" | Confirmed. The drafts asked for one sentence "in the same form" as the earlier example and left the words to the executor. The sentence lists the commands, the scope and the budget of the envelope and adds nothing. No correction |
| 2. The README's `osgk help` line for `session` and its sentence "the overview is not built" were corrected beyond the drafts' §9 | Confirmed as in scope. Both sentences had become false, the Documentation Plan gives the README's section to this change, and the proof for it is a read at Change Review. No correction |
| 3. How groups 7 to 10 continue | A fresh Change Execute session on the same pair, Opus 5.5 `low`, resumes at task 7.1. The plan is unchanged, so no Change Update and no further review round is needed |

**Result:** the plan stays stable as reviewed in round 3. Protected
meaning and the effect envelope are unchanged.

## Execute escalation during task 8.2 (2026-11-19)

- **Entry:** the helper's return from Change Execute to this planner
  session, at `e6c859fb0`. The escalation is in `evidence.md`,
  "Escalation to the planner during task 8.2". It is a new blocker, the
  first with a correction: the escalation after group 6 named none.
- **The blocker, checked here.** The protocol kept S-2's three sessions
  open for the owner and ran S-2 before S-4 and S-5. S-2's planner is an
  open planner session of the fixture's change. S-4 starts another, so
  `find` would name none and the return would be `left-in-records`; S-5
  needs no planner open. Both runs would be invalid. The cause is the
  plan's own ordering, which rounds 1 to 3 did not catch. The executor
  tried no correction, and ran S-3 and V-1 to V-5, which do not depend
  on it. 17 of the 25 test sessions are used.
- **Disposition.** Accepted. The correction is to the order of the runs
  and to which sessions are kept, inside the envelope, so it needs no
  owner decision:
  - the sessions of the scored S-2 run are archived before S-4;
  - S-4 and S-5 run (4 sessions, 21 in all);
  - S-2's messages are then run once more, last, unscored, and that
    run's three sessions are kept for the owner (24 in all).
- **Why not the executor's option 1.** It would show the owner archived
  sessions in place of open ones. Human Acceptance 1 says the owner
  opens the project and sees the change listed with its sessions, so
  that would change an acceptance criterion, which is the owner's. The
  second run keeps the criterion as it was approved.
- **What it costs.** The allowance for repeating an invalid scenario
  falls from four sessions to one. If S-4 or S-5 needs a repeat and
  fewer than three sessions are then left, the work returns to the
  planner before the display run, and the choice goes to the owner.
- **Where it is recorded.** `live-check.md`, sections 7 (S-2), 9 and 10;
  tasks 8.2 and 9.5; design D13, "For the owner". The executor's finding
  that a reset removes the request folders of kept sessions is met by
  running the display run last, with no reset after it.
- **Coverage:** `bounded`. Strict validation is valid after the edits.

**Result:** the plan is stable with this correction. Outcome,
acceptance and the effect envelope are unchanged. A fresh Change
Execute session resumes at task 8.2.

## Execute escalation after task 9.5 (2026-11-19)

- **Entry:** the helper's return from Change Execute to this planner
  session, at `364fcccf4`. The escalation is in `evidence.md`,
  "Escalation to the planner after task 9.5". Tasks 9.1 to 9.5 are done
  (34 of 37). The scores are 43 pass, 3 fail and 7 invalid (setup); 24
  of the 25 test sessions are used.

### Point 1: S5-1 fails, because `return` needs `--action` to start a fresh planner

- **Checked here.** `session.mjs` gives `left-in-records` when no
  planner is open and no `--action` is named; with `--action` the same
  call gave `started-fresh` (rows S5-2 and S5-3 pass on that session).
  The cause is the plan's: design D5 gave `return` no `--action`, yet a
  started session's label needs its action, and S-5's message named
  none. The executor's code is right and the plan's text was incomplete.
- **Disposition.** Accepted, as the executor's option 1, with no change
  to F. D5 now names `--action` on `return`. The open question of which
  action a fresh planner enters goes to `design-gaps.md` for Sb, whose
  routes supply it. S5-1 stays a **fail** in `scores.md`: a scenario
  that completed and failed is not run again, and the failed call was
  the one the protocol named. New task 9.6 adds the static case and the
  records. This is inside the approved meaning and needs no owner
  decision.

### Point 2: Automated Evidence 13 is not shown for two of the five launches

- **Checked here.** In B, today's planner answered V-1's message by
  asking for a working mode, and started no worker, so V-2 had nothing
  to return. Both rows are invalid for setup. The fault is in the
  message the plan wrote, not in either helper. The bar holds for V-3
  to V-5.
- **Disposition.** This needs the owner. Evidence 13 says "for each of
  the five launches", and one session of the budget is left, which is
  not enough to run V-1 and V-2 again. Either the owner allows more
  sessions in B, or the owner accepts the comparison on three launches.
  The planner cannot choose: the first widens the approved envelope and
  the second narrows an approved proof.
- **Recommendation.** Allow at most 4 more test sessions in B on Sonnet
  5.5 `low`, to run V-1 and V-2 once more with a first message that
  names the working mode, and to score those two rows.

**Result:** not stable until the owner answers point 2. Point 1's
correction is recorded and waits for the same executor launch, because
the plan and the executor share one worktree.

### The owner's answer on point 2 (2026-11-19)

"Approve", to the recommended choice: at most 4 more test sessions in B
on Sonnet 5.5 `low`, and the two rows scored. Recorded in
`confirmed-meaning.md` (last section), the design's "Effect envelope",
the protocol's sections 8 and 9, and new task 9.7. Coverage `bounded`;
strict validation is valid.

**Result: stable.** A fresh Change Execute session resumes at task 9.6.

## Execute escalation after group 10 (2026-11-19)

- **Entry:** the helper's return from Change Execute to this planner
  session, at `0765a3fff`. The escalation is in `evidence.md`,
  "Escalation to the planner after group 10". Tasks 9.6, 9.7, 10.2 and
  10.3 are done; 10.1 is open. The second run of V-1 and V-2 used 2 of
  the 4 sessions the owner allowed.

### Point 2: T is not as task 1.1 recorded it

- **Checked here, read-only.** T is clean at `c7a11753`, and its marker
  `.git/osgk-test-env.json` names that commit and tree `afe68eb`. The
  evidence of change `planning-action-commands` ("Rung 1 and T before
  SETUP-OK attempt 2") records its own `test-env build --replace` into
  T with those same commits and that tree, and its runs reset T between
  scenarios. T is that change's checkout. This change's driver and
  resets name only T2 and B.
- **Disposition.** The cause is confirmed as the other change's own
  work. Evidence 12's sentence "T is as this change found it" was
  written to show that this change did not touch T. It is recorded as
  shown in that sense: T changed, by another change, and the record
  names where that is written. Task 10.1 is reworded to that proof. No
  owner decision is needed; Change Review reads the same records.

### Point 1: Automated Evidence 13 is not shown for V-2

- **Checked here.** In the second run today's planner started the
  worker, so V-1 passes. The worker then asked for a working mode and
  made no return, so V-2 is invalid for setup a second time. Section 8
  allows no third run. Four of the five launches are measured and each
  meets the bar.
- **Disposition.** This needs the owner: either accept Evidence 13 on
  four launches, or allow one more run of V-2 (2 sessions, inside the 4
  already allowed, but the owner's approval said "once more").
- **Recommendation.** Accept on four launches. Both invalid runs came
  from the plan's messages, and a third message written to make the
  baseline's worker return would bring the comparison closer to tuning
  the baseline than to measuring it.

**Result:** not stable until the owner answers point 1.

### The owner's answer on point 1 (2026-11-19)

"approve.", to the recommended choice: Evidence 13 is accepted on four
launches, and V-2 is shown as not measured in the baseline. Recorded in
`confirmed-meaning.md` (last section), the proposal's Automated
Evidence 13 and new task 9.8. No further session runs in B. Coverage
`bounded`; strict validation is valid.

**Result: stable.** A fresh Change Execute session does tasks 9.8 and
10.1 and delivers to Change Review.

## Change Review round 1: plan corrections (2026-11-19)

- **Entry:** Change Review Stage 2 of round 1 (`findings.md`), in this
  planner session. Three findings touch the plan.
- **RF7, decided by the planner.** Task 2.2 had `session read` print the
  adapter's name, against F's "no result names a harness". Design D2 now
  gives that line to the helper `model-roles` alone, and task 11.5
  removes it from `read`. F is as approved, so no owner decision is
  needed. Tasks 11.1 to 11.6 add the review's corrections to the
  ledger. Coverage `bounded`; strict validation is valid.
- **RF3, for the owner.** Human Acceptance 1 says the owner sees the
  fixture's change "listed once, with its planner session and, under
  it, the executor and its worker". Under the fallback layout that the
  probes forced, the change has two entries and nothing is nested, and
  S-2's own steps close the worker. The planner's disposition during
  task 8.2 missed the last point. Proposed wording: the owner sees the
  change's two entries, the planner session in one and the executor in
  the other, each named for its target, action and profile, with the
  worker closed; `osgk session find` gives who started whom.
- **RF6, for the owner.** F's `return` says a fresh planner is started
  when none is open. The build needs `--action`. Proposed: one clause
  in F's `return`, saying that the caller names the action a fresh
  planner enters and that without it the result is `left-in-records`.
  This goes beyond the approved drafts.

**Result:** the five implementation corrections are stable to execute.
RF3 and RF6 wait for the owner.

### The owner's answers on RF3 and RF6, and one Feedback Item (2026-11-19)

- **RF3:** yes. Human Acceptance 1 is reworded in the proposal.
- **RF6:** approved. The clause is in the drafts, section 10, and task
  12.2.
- **Feedback Item, the name's order.** The owner saw that Paseo cuts a
  session's name short, so the change's name hides the action and the
  profile. Accepted: design D14, the drafts' section 11, tasks 12.3 and
  12.4. The format is from change `v2-session-and-test-environment`;
  it is corrected here because it is what Human Acceptance 1 shows and
  the correction is one function and its text.
- **The owner's wish to resume or fork the previous planner** in place
  of a fresh one: a new behaviour of `return` that needs its own design
  and live proof. Recorded as a design gap for Sb (task 12.5), not
  built here.
- Coverage `bounded`; strict validation is valid.

**Result: stable.** A fresh Change Execute session does tasks 12.1 to
12.6 and delivers to Change Review round 3.
