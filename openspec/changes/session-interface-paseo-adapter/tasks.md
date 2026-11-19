# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, HA is `K/docs/harness-adapters.md`, TE is
`K/docs/test-environment.md`, C is this change folder, P is
`~/Dev/paseo-remote-exec`, T is `~/Dev/paseo-remote-exec-v2`, T2 is
`~/Dev/remote-exec-sessions`, B is `~/Dev/remote-exec-baseline`, and R
is `~/.cache/osgk-work/sa-live/`. "The drafts" is
`design-text-drafts.md`, "the protocol" is `live-check.md` and "the
catalogue" is `failure-catalogue.md`, all in C. Run every command from
this change's worktree unless a task names another place. Record results
in `C/evidence.md`, under the stable labels of the proposal. "The
checkers are clean" means that, from K, `node bin/check-framework.mjs`
prints only `ok` lines, `node bin/check-records.mjs` and
`node bin/check-server.mjs` print `0 problems`,
`node bin/check-session.mjs` exits 0 and, once it exists,
`node bin/check-interface.mjs` exits 0. The conditions under which work
stops and returns to the planner are in design, "When execution returns
to the planner". Each group ends in one commit that leaves the checkers
clean. Never write to P, to T, to `~/.pi/agent/`, to `~/.config/osgk/`
or to Paseo's configuration, never push, and never use a Windows host.
Run `paseo` directly only as design, "Effect envelope", allows.

## 1. The harness behaves as the design assumes

- [x] 1.1 Record the start state in `evidence.md`: branch, HEAD, a clean
  K, each checker's output with its count; the sha256 of
  `~/.pi/agent/settings.json`, `~/.pi/agent/trust.json`,
  `~/.config/osgk/model-roles.yaml` and `~/.paseo/config.json`; in P and
  in T, `git status --short` and `git rev-parse HEAD`; `pi --version`
  and `paseo --version`. Compare the Git blob of every file under
  `.openspec-kit/` in P at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`
  with this repository's at the base (`git ls-tree -r`), and list the
  paths that differ. Then build T2 by TE's section 3 with the kit as it
  is at the base, and make its Paseo project. Proof: the checkers are
  clean; the differing paths are the four that design, "What planning
  inspected", names, with P's `install-state.json`; `node
  K/bin/test-env.mjs check --dest T2` passes. If another path differs,
  stop: B would not run today's helper (return to the planner with the
  list).
- [x] 1.2 Run probe 1 of the protocol (section 5) in T2: write the probe
  extension, start one session on Sonnet 5.5 `low`, and record each
  observation the protocol lists. Proof: each observation is recorded as
  seen or not seen, with the file or command output that shows it. Then
  decide, by design D7: the first way when a message sent from
  `agent_settled` starts a turn that `paseo inspect` shows as running
  and `paseo wait` outlasts; otherwise the second way when it delivers;
  otherwise return condition 2. Record which way is built, and the lag
  between the end of a turn and Paseo's `idle`. Return condition 1
  applies if `agent_settled` or `before_agent_start` is not received, or
  no process can be started from there.
- [x] 1.3 Run probe 2 of the protocol (two sessions). Proof: each
  observation is recorded. Then decide, by design D6: L4 when the child
  is listed in the named workspace with the worktree as its folder;
  otherwise the fallback, after showing in the same probe that a local
  workspace on the worktree's folder can be made and a session placed in
  it; otherwise return condition 3. Decide the parent link: kept when
  the child outlives its stopped and archived parent, otherwise the
  adapter detaches. Record both decisions.
- [x] 1.4 Run probe 3 of the protocol (no session). Proof: each
  observation is recorded, with the sha256 list before and after the
  archive. Decide, by design D6, whether `close` archives a target's
  workspace. Then archive the probes' agents and workspaces, remove the
  probes' branch, worktree and files from T2 as the protocol's section 3
  says, and start `C/design-gaps.md` in the form of C3a's (passage,
  case, interim behaviour, suggested destination), with one entry for
  each observation that differs from HA. Proof: `test-env.mjs check
  --dest T2` passes again.

## 2. The settings, `model-roles` and the launch decision

- [x] 2.1 Add `K/config/model-roles.yaml` with the roles and pairs of
  design D3, and `K/config/session-admission.yaml` with v1's three
  thresholds. Write `K/bin/lib/model-roles.mjs` from
  `.openspec-kit/lib/session-handoff/profiles.mjs`: the four layers, the
  tiers, a role reference, the rule by which a profile finds its role
  (design D3), the `launch-approval` setting and the `session-adapter`
  setting (design D2), each with the layer it came from. It names no harness; the inventory is asked through the adapter.
  Proof: task 2.4's group.
- [x] 2.2 Write `K/bin/model-roles.mjs` with the call and the output of
  design D3, and add `model-roles` to `K/bin/osgk.mjs`. Add to
  `K/bin/lib/session-adapter.mjs` the inventory read (v1's
  `validatePair`) and the adapter choice of design D2, and make
  `session read` print the adapter and whether it was set or detected.
  Proof: task 2.4's group; `check-session` is still clean.
- [x] 2.3 Write the launch decision of design D3's table as one pure
  function in `K/bin/lib/session-ops.mjs`. Proof: task 2.4's group has
  one case for each row.
- [x] 2.4 Start `K/bin/check-interface.mjs` with the stub `paseo` and
  the stand-ins of design D12, and its groups 1 (for `model-roles`) and
  5. Proof: both groups pass; Automated Evidence 3's two real calls give
  the expected results.

## 3. `start`

- [x] 3.1 Write, in `K/bin/lib/session-ops.mjs`, the checks of design
  D4's table, what is derived, the place, the overlap check and the
  packet. Carry `startProblems` and the three packet composers of
  `.openspec-kit/lib/session-handoff/paseo.mjs` as design D1's table
  says; write `K/bin/lib/admission.mjs` from v1's `admission.mjs`.
  Every problem is collected before any effect, and the corrected call
  follows design D4's rule. Proof: group 2 of `check-interface` has one
  case for each code, one call with three problems, a misspelt option
  corrected with its value unchanged and one left uncorrected, the
  derived values with `origin/HEAD` unset and advertised, the refusal
  with no remote, and the packet's fields.
- [x] 3.2 Add to the adapter the project and workspace lookup of design
  D6 in the layout task 1.3 selected, the launch on the holding prompt
  with the title marker, the verification, the delivery, and the two
  attempts, carried from v1's `launch.mjs` and `paseo.mjs`. Keep or
  drop the detach as task 1.3 decided. Proof: group 2 covers the
  workspace found, made and refused when two share a title; group 3
  covers a hung, killed and noisy launch, `uncertain`, and two attempts
  at most.
- [x] 3.3 Write `start` in `K/bin/session.mjs` with the call, the order
  of effects, the results and the exit codes of design D4, with
  `--replaces`, `--unit`, `--reason`, `--ceiling` and `--wait` (which
  calls task 4.3's wait). Refuse `--from-follow-up` and the profile
  `reviewer` as not built. Proof: groups 1 to 3 pass; the stub's log shows the
  order of effects, and nothing after a failed place check except the
  close; the new session's stored state holds every field of design D4,
  step 3.

## 4. The other operations

- [x] 4.1 Write `return` as design D5's table gives it, with the
  planner found through `findSessions`, the same-repository check, the
  fresh planner session through `start`, and the marker that a return
  was made. For a `running` destination follow the four steps of design
  D7, with the thirty-second wait set from the lag task 1.2 measured if
  that was longer; if task 1.2 selected neither way, return
  `left-in-records` instead and say so in `design-gaps.md`. Proof: group
  4 of `check-interface` has one case for each row, across two
  worktrees, to the starter, and to another repository.
- [x] 4.2 Write `send` as design D5 gives it. Proof: group 7 covers
  `delivered`, each reason of `not-delivered`, and `refused` for a
  session the caller did not start.
- [x] 4.3 Write `wait` as design D5 gives it, with time passed in for
  the checker, the waiting mark of design D7 written when a call begins
  and removed when it ends, and a queued notice removed on `finished` or
  `failed`. Proof: group 7 covers the four results, two references in one call, a wait
  continued over two calls that reports `stalled` from the first call's
  record size, an error ending, and a ceiling that stops the session.
- [x] 4.4 Write `close` as design D5 gives it, from v1's `closeSource`,
  with the workspace archive only if task 1.4 allowed it. Proof: group 7
  covers each of F's four conditions, a `running` session refused,
  `--after-wait`, the caller itself, and the four results.
- [x] 4.5 Write `branch` and the overview as design D5 gives them, and
  update `K/bin/osgk.mjs`'s line for `session` and the usage. Change
  `check-session` only where it asserts that an operation is not built.
  Proof: group 7 covers `cannot-branch` after `start`'s refusals; group
  8 passes on its scratch repository; group 1 covers the usage and help
  of every operation; `check-session` is clean.

## 5. The extension, the install and the static check

- [x] 5.1 Extend `K/pi/session-store.js` as design D7 and D8 give it,
  in the way task 1.2 selected: the first state on `session_start`; on
  `before_agent_start`, the `busy` file and the packet's first line
  remembered; on `agent_settled`, `busy` removed first, then the
  deliveries, then the `settled` process. Write the
  internal operation `settled` in `K/bin/session.mjs` with the
  conditions and the notice of design D7. If task 1.2 selected neither
  way, build only the first state. Proof: group 6 of `check-interface`
  has one case for each sentence of Automated Evidence 4; the extension
  calls only `appendEntry`, `setSessionName`, `sendUserMessage`, `exec`
  and `on`.
- [x] 5.2 Add the new paths to `K/install-manifest.txt` and
  `K/bin/install.mjs`. Proof: group 10 runs `./osgk session help`,
  `./osgk model-roles --profile worker` and one refused `start` from an
  installed copy in a scratch project.
- [x] 5.3 Extend `K/bin/test-env.mjs`: `reset` also removes the request
  folders of sessions started in the checkout and returns a recorded
  fixture commit instead of the built commit when one is recorded;
  `check` accepts that commit and the fixture's recorded remote, and
  reads the settings file. Proof: group 10 covers a reset to a fixture
  commit, `check` passing there and failing one commit later, and
  `check` failing for a remote the fixture did not record.
- [x] 5.4 Write group 9 of `check-interface` as design D12 gives it,
  with the checked and the left-out files it lists.
  Proof: it passes; with a harness name added to a scratch copy of one
  rule of F it fails and names the rule.

## 6. The design text

- [x] 6.1 Apply the drafts' sections 1 to 6 to F, word for word. If task
  1.2 selected neither way, apply them as the drafts' second paragraph
  says. Proof: for each "from" and "to" text, `grep -c -F` gives 0 and
  1; `git diff` of F holds nothing else; `node bin/render.mjs --sizes`
  shows every card and both totals within their limits (return
  condition 9 otherwise); W2's digest script shows only the Statement of
  `sessions.waiting` changed.
- [x] 6.2 Apply the drafts' section 7 to HA: the three fixed sentences
  and the new line of each table, with the Status left for task 9.3;
  and the L5 text only if task 1.3 selected the fallback. Proof: `grep -c -F` for each text; `check-framework` is clean (it
  reads HA's references).
- [x] 6.3 Apply the drafts' sections 8 and 9 to TE and `K/README.md`.
  Proof: the links resolve; the README's new paragraph is at most ten
  lines.

## 7. The checkouts, the fixture and the driver

- [x] 7.1 Build T2 again with `--replace` and this change's kit, keeping
  its Paseo project. Write `C/live-check/apparatus/fixture.mjs` as
  design D10 gives it, with the bare remote, and run it on T2. Record
  the tip, T2's commit ids and the project id. Proof:
  `node K/bin/test-env.mjs check --dest T2` passes; the protocol's
  hidden-path search prints nothing; `./osgk session find` run in T2
  from a shell lists the two targets with no planner session.
- [x] 7.2 Make B as the protocol's section 3 gives it, with its Paseo
  project (the owner agreed to it at Plan Review: decision 2 of
  `confirmed-meaning.md`). Proof: task
  1.1's comparison, run in B, lists the same four paths;
  `git -C B push --dry-run` fails at the disabled URL.
- [x] 7.3 Write `C/live-check/apparatus/driver.mjs` and the messages
  under `C/live-check/apparatus/messages/` from the protocol's sections
  6 to 8 and 11. Rehearse the driver with no model against the stub
  `paseo` and a scratch checkout. Proof: the rehearsal writes every
  record of the protocol's section 11 and stops at its watchdog when the
  stub hangs; no message names a rule, a claim or a test. The messages
  are fixed from here on.

## 8. The live runs

- [x] 8.1 Record in `evidence.md` the pairs of the protocol's section 2,
  as the inventory has them. Climb the protocol's ladder, and run
  SETUP-OK. Proof: the protocol's section 6 passes; a failure
  is fixed and run again at most twice for one cause (return condition
  6).
- [x] 8.2 Run S-1 to S-5 in T2, one at a time, with the reset of the
  protocol's section 3 between them. Archive the sessions of the scored
  S-2 run before S-4. After S-5, run S-2 once more for the owner's look
  and keep its three sessions, as the protocol's section 7 says, with
  no reset after it. Proof: R holds the records of the protocol's
  section 11 for each. Do not judge the runs.
- [x] 8.3 Run V-1 to V-5 in B. Proof: R holds the same records, the
  count of messages the driver sent for each launch, and the pair of
  every session, which is Sonnet 5.5 `low`.

## 9. The results

- [x] 9.1 Start the scoring session through today's helper
  (`session-handoff.mjs start --work`) with the task file
  `C/sittings/score-live-runs.md` and the scoring pair of the protocol's
  section 2, and wait for
  its return. Proof: `C/live-check/scores.md` holds the three tables; no
  other file changed.
- [x] 9.2 Write the adapter table in `evidence.md`: one row for each
  line of HA's Pi and Paseo tables and of the layout that the built code
  relies on, with `proven`, `corrected` or `gap` and the observation.
  Add a `design-gaps.md` entry for each gap. Proof: no row is left
  "documented", "read in Paseo's code" or "new".
- [x] 9.3 Update HA's Status cells by the drafts' rule (section 7), the
  two sentences on which layout holds, and TE's section 6 with one row
  for each environment fault the runs met. Proof: each Status cell
  matches its row of task 9.2.
- [x] 9.4 Fill the catalogue's proof column in `evidence.md`, one row
  for each of F1 to F18, and the comparison of Automated Evidence 13
  with what improved for each launch. Proof: no row marked "prevents"
  is without an observation (return condition 7 otherwise).
- [x] 9.5 Archive the test agents as the protocol's section 10 says.
  Proof: `paseo ls` lists, of this change's agents, only the three of
  S-2's last run.

- [x] 9.6 Close the escalation after task 9.5 (`plan-review.md`, its
  section). Add to group 4 of `check-interface` the case of a `return`
  with no planner open and no `--action`: `left-in-records`, with the
  reason, and nothing started. Add an entry to `design-gaps.md`: F's
  `return` does not say which action a fresh planner session enters;
  the interim is `--action`; the suggested destination is Sb, whose
  routes supply it. Leave S5-1 as **fail** in `scores.md`, and say in
  the catalogue's proof column for F3 that `started-fresh` was shown on
  the call that named the action. Proof: group 4 passes with the new
  case; `scores.md` is unchanged.
- [x] 9.7 Run V-1 and V-2 once more in B, as the protocol's section 8
  says ("The second run of V-1 and V-2"), with at most 4 sessions.
  Then start the scoring session a second time through today's helper,
  with `C/sittings/score-live-runs.md` and a note that limits it to
  rows V-1 and V-2 and the two comparison rows that rest on them; it
  changes no other verdict. Bring the comparison of task 9.4 up to date
  and archive the new agents. Proof: R holds the second run's records;
  `scores.md` has a verdict for V-1 and V-2 that names the second run;
  `paseo ls` lists, of this change's agents, only the three of S-2's
  last run. Do not judge the runs.
- [x] 9.8 Record in `evidence.md`, under Automated Evidence 13, that
  the owner accepted the comparison on four launches (`plan-review.md`,
  "Execute escalation after group 10"), and that V-2 is not measured in
  the baseline. `scores.md` is unchanged. Start no session. Proof: the
  entry names the four launches and their figures from `scores.md`.

## 10. Completion

- [x] 10.1 Record the end state for Automated Evidence 12: the diff
  against the base, P's and T's status and HEAD, and the four sha256.
  Proof: they are as the evidence expects. For T, the proof is that its
  commit and tree are the ones change `planning-action-commands`
  records for its own rebuild (`plan-review.md`, "Execute escalation
  after group 10", point 2), and that this change's driver names only
  T2 and B.
- [x] 10.2 If C3b has reached the default branch, merge it into this
  branch: keep both changes' commands in `K/bin/osgk.mjs`, both sets of
  paths in `K/install-manifest.txt` and `K/bin/install.mjs`, both
  changes' additions to `K/bin/test-env.mjs`, `K/bin/check-session.mjs`,
  F, HA, TE and `K/README.md`, and add `check-actions` to "the checkers
  are clean". Proof: the five checkers and `check-actions` are clean
  after the merge. If C3b has not, record that it merges second.
- [x] 10.3 Run every Automated Evidence check once more at the tip and
  record the results, with
  `openspec validate session-interface-paseo-adapter --strict`. Proof:
  each is as expected, or the difference is recorded and returned to the
  planner.

## 11. Corrections after Change Review round 1

The corrections are in `findings.md`, round 1, "Corrections for Change
Execute". Start no live session; `scores.md` and F do not change.

- [x] 11.1 Correction C1 (RF1): the two rows of HA and the header
  comment of `K/pi/session-store.js` describe the delivery that is
  built. Proof: the rows and the comment name no `sendUserMessage`
  delivery; a new `evidence.md` entry corrects 9.2's row.
- [x] 11.2 Correction C2 (RF2): HA's Status cells. Proof: each cell the
  correction names reads as it says; Automated Evidence 11's check for
  HA is run again and recorded.
- [x] 11.3 Correction C3 (RF5): a workspace is archived only when no
  open agent is in it. Proof: the new case of `check-interface` passes.
- [x] 11.4 Correction C4 (RF4): the limit of LC-S1 in `evidence.md`,
  and the new entry of `design-gaps.md`.
- [x] 11.5 Correction C5 (RF7): `session read` prints no adapter; group
  9 has no exemption; the README row. Proof: groups 1 and 9 pass, and
  `check-session` is clean.
- [x] 11.6 Run the five checkers and strict validation at the tip and
  record them. Then deliver to Change Review.

## 12. Corrections after Change Review round 2 and the owner's answers

Start no live session and send no message to a session. `scores.md`
does not change.

- [ ] 12.1 Correction C6 (`findings.md`, round 2): in HA, L3's Status
  says the rename of a workspace that the owner opened is not built,
  and L7's Status says the check for open agents was checked without a
  live session. Add the rename to `design-gaps.md` (suggested
  destination: Sb).
- [ ] 12.2 F's `return`, as the drafts' section 10 gives it. Proof: the
  word-for-word check of Automated Evidence 11 for the two lines;
  `render.mjs --sizes` and the checkers stay clean. Bring design gap
  P8 up to date: F now names `--action`; what stays open for Sb is who
  supplies it.
- [ ] 12.3 The name's order, design D14: `sessionName`, the checkers'
  cases, F's `session-label` as the drafts' section 11 gives it, and
  every example of a name in HA and `K/README.md`. Proof: `check-session`
  and `check-interface` pass with a case for the new order; the
  word-for-word check for section 11.
- [ ] 12.4 Rename the two sessions kept in T2 to the new order with
  `paseo agent update <id> --name`, and record `paseo ls` for T2's
  project. Send them nothing.
- [ ] 12.5 Add to `design-gaps.md` the owner's wish of 2026-11-19: when
  no planner session of a target is open but a closed one exists,
  `return` should bring that session's context back, by reopening or
  forking it, in place of a fresh one. Interim: `started-fresh`.
  Suggested destination: Sb, which builds `--from-follow-up`.
- [ ] 12.6 Run the five checkers and strict validation at the tip and
  record them. Then deliver to Change Review.
