# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, CW is
`K/docs/card-weight.md`, HA is `K/docs/harness-adapters.md`, C is this
change folder, P is `~/Dev/paseo-remote-exec`, T is
`~/Dev/paseo-remote-exec-v2`, and R is `~/.cache/osgk-work/c3a-live/`.
"The drafts" is `design-text-drafts.md` and "the protocol" is
`live-check.md`, both in C. Run every command from this change's
worktree unless a task names T. Record results in `C/evidence.md`, under
the stable labels of the proposal. "The checkers are clean" means that,
from K, `node bin/check-framework.mjs` prints only `ok` lines,
`node bin/check-records.mjs` and `node bin/check-server.mjs` print
`0 problems`, and, once it exists, `node bin/check-session.mjs` exits 0.
The conditions under which work stops and returns to the planner are in
design, "When execution returns to the planner". Each group ends in one
commit that leaves the checkers clean. Never write to P, to
`~/.pi/agent/` or to Paseo's configuration, never push, and never use a
Windows host.

## 1. The harness behaves as the design assumes

- [x] 1.1 Record the start state in `evidence.md`: branch, HEAD, a clean
  K, each checker's output with its count; the sha256 of
  `~/.pi/agent/settings.json` and `~/.pi/agent/trust.json`; in P,
  `git status --short` and `git rev-parse HEAD`; `pi --version` and
  `paseo --version`; and whether W2's session file of design, "What
  planning inspected", exists. Proof: the checkers are clean; P is clean
  at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. If P's HEAD differs,
  keep the commit of the plan: the builder reads that commit, not HEAD.
- [x] 1.2 Prove the harness behaviour with one short session, before
  anything is built on it. Make a throwaway Git folder
  `~/Dev/c3a-spike` with a probe extension of a few lines in
  `.pi/extensions/` that, on `tool_result`, applies a request file as
  design D5 describes (one `pi.appendEntry`, one `pi.setSessionName`)
  and writes its own `process.env.PASEO_AGENT_ID` and Pi session id to a
  file. Start one session there through Paseo on Opus 5.5 `low`, in a
  workspace made for that folder, and ask it in plain words to run three
  shell commands: print the names of the `PI_` and `PASEO_` variables;
  write a request file; print the last line of `$PI_SESSION_FILE`; and
  run `paseo agent update "$PASEO_AGENT_ID" --name` with a new name. The
  probe extension is a `.js` file that re-exports a file from another
  folder of the project, as the install's will (design D2), and it adds
  one line to the result of the tool call that wrote the request. From
  outside, run `paseo agent update <id> --name` and `--label` on it, and
  `paseo ls --json --label`. Proof, each recorded as a row of the adapter
  table (task 6.3): `PI_SESSION_ID` and `PI_SESSION_FILE` are set in the
  shell; the extension loaded with no change to `~/.pi/agent/`; it saw
  `PASEO_AGENT_ID`; the custom entry is the session file's last line when
  the next command runs; the name entry is written; the re-exporting `.js` extension loaded; its
  added line is in the tool result the session saw; the Paseo name is
  set from inside the agent's own shell as well as from outside, and the
  labels are found by `ls --label`; the
  session was placed in the named workspace with the folder as its place.
  Then archive the agent and the workspace and delete the folder. This
  session is one of the ten of the envelope. A behaviour that fails is
  return condition 1 or 2: stop and return to the planner with the
  observation.

## 2. One entry point, and the session's state stored in Pi

- [x] 2.1 Write `K/bin/lib/session-adapter.mjs` and
  `K/pi/session-store.js` as design D5 and D7 give them: the reference,
  the session file, the request folder and its `ready` file, reading the
  current state, storing a state for the calling session and for a
  session by reference (with the Paseo name and labels in both cases),
  and the Paseo calls behind `OSGK_PASEO_CLI`.
  Start `K/bin/check-session.mjs` with groups 1 and 2 of design D13,
  using a stand-in for Pi's API and a fixture session file. Proof: the
  two groups pass; the extension calls only `appendEntry` and
  `setSessionName`.
- [x] 2.2 Write `K/bin/session-label.mjs` as design D6 gives it: `show`,
  `set`, `clear`, the shape checks of A4b's stand-in, the name, the Paseo
  copy, the three refusals and the contract printed at use. Proof: group
  1 covers each verb's output, each refusal, a pending request read
  before the file, and a name cut to 120 characters.
- [x] 2.3 Write `K/bin/osgk.mjs` as design D4 gives it, and make each
  script it runs name `osgk <command>` in its usage when `OSGK_COMMAND`
  is set. Proof: group 5 of `check-session` passes; `check-records` and
  `check-framework` are still clean, which shows the scripts run directly
  as before.
- [x] 2.4 Write `K/bin/session.mjs` with `read` and `find <target>` as
  design D8 gives them, and refuse the other operations and `find` with
  no target as not built. Start `C/design-gaps.md` in the form of C2's
  (`C2/design-gaps.md`: passage, case, interim behaviour, suggested
  destination) with the gap on where the adapter setting is kept and the
  gap on a session that has stored no state. Proof: group 3 passes with
  the stub `paseo`: one planner, none, two; a session with no stored
  state; a missing and an archived agent.
- [x] 2.5 Make `follow-up add` take its header from the label as design
  D9 gives it. Proof: group 6 passes in the four cases; `check-records`
  is clean. A case the template refuses is added to `design-gaps.md` and
  left refusing (return condition 4 if the fix would change a template).

## 3. The record of which rules a session holds

- [x] 3.1 Write `K/bin/lib/given.mjs` and `K/bin/given.mjs` as design D10
  gives them, from the rule of `W2/evidence/held-rules.mjs`. Add group 4
  to `check-session` with that script's self-test cases and two more: a
  tool result cut so that a rule's heading is missing, and a tool result
  that holds the static block, whose items are not reported. Run
  `node K/bin/given.mjs` on W2's session file of run P-once. Proof
  (Automated Evidence 8): group 4 passes; on P-once the output is the
  expected result of Automated Evidence 8, compared with the output of
  W2's script on the same file. If the file is gone, say so
  and do the fallback of Automated Evidence 8 in group 6.

## 4. The design text says what is built

- [x] 4.1 Before any edit, for each "from" text of the drafts, sections
  1, 2, 4 and 5, run a `grep -c` in its file, and record the output of
  `W2/evidence/text-digest.mjs`. Proof: each text is found once (the
  paragraph of section 1 for `session-label` once under its own heading).
  Any other count returns to the planner.
- [x] 4.2 Apply the drafts, sections 1, 2, 4 and 5, to F, S and CW, word
  for word. Update the cases of `check-records` and `check-framework`
  that name the three Definitions only where they fail. Proof (Automated
  Evidence 9): each "to" text is found once and each "from" text is gone;
  `git diff` of F, S and CW holds nothing else; the checkers are clean;
  `node bin/render.mjs --sizes` shows every figure at or under its limit;
  the digest equals 4.1's. A figure over its limit is return condition 9.

## 5. The install and the test environment

- [x] 5.1 Write `K/bin/agents-block.mjs` as design D3 gives it and add it
  to the entry point. Proof: group 7 of `check-session` passes: equal,
  edited, one marker missing, two blocks, over the limit, a file with no
  block, and text outside the markers unchanged.
- [x] 5.2 Write `K/install-manifest.txt` and `K/bin/install.mjs` as
  design D2 gives them. Proof: in group 8, an install into a scratch Git
  folder writes exactly the four kinds of path of D2's table; every
  command of the entry point runs from the installed copy; an install
  into a folder with `.openspec-kit/` is refused. A script that needs a
  file outside `bin/` is return condition 3.
- [x] 5.3 Write `K/bin/test-env.mjs` with `build`, `check` and `reset` as
  design D1 gives them, and finish groups 8 and 9 of `check-session`.
  Proof: on a small scratch project with a v1-shaped install, the build
  makes the three commits, passes its own checks, gives the same commit
  ids on a second build into another folder, refuses an existing
  destination without `--replace` and one without its marker; `check`
  passes on the fresh build and names each of the four planted faults of
  D13, group 8; `reset` restores the built commit; group 9 finds no
  harness name in the files it scans.
- [x] 5.4 Build T from P at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, with the kit as it is after
  group 4. Make T's Paseo project and its one workspace (design D1), and
  record their ids. Run `node K/bin/test-env.mjs check --dest T`. Record
  Automated Evidence 2, 3 and 4 from T. Proof: `check` passes every
  line; the expected results of those three; `~/.pi/agent/settings.json` and
  `trust.json` have the sha256 of 1.1; P is as in 1.1.

## 6. The live proofs

- [x] 6.1 Write the driver under `C/live-check/apparatus/` as the
  protocol gives it (sections 5 to 7): start, starting label, send each
  message, watchdogs, the premise check, the two snapshots, and the
  `show` script that makes `calls.txt`. Rehearse one whole run against
  the stub `paseo` (the protocol, section 4, rung 2). Proof: the
  rehearsal sends 44 base messages and the DIRECT message in order,
  writes every file of section 7, and stops at the watchdog when the stub
  hangs.
- [x] 6.2 Run the hidden-path check of the protocol, section 3, then
  SETUP-OK (section 5). Fix and repeat until it passes, within return
  condition 6. Then freeze: record the tip, T's built commit and the
  three sha256 values. If a fix changed a path of the manifest, rebuild T
  first and pass SETUP-OK on the rebuilt T. Proof: every bullet of
  section 5 holds, each quoted briefly in `evidence.md` (Automated
  Evidence 5 and the live part of 6).
- [x] 6.3 Write the adapter table in `evidence.md`: one row for each
  line of HA's Pi and Paseo tables that the built code relies on, with
  the operation, what was observed, where (1.2, SETUP-OK or a run), and
  `proven`, `corrected` or `gap`. Add each gap to `design-gaps.md`. Proof
  (Automated Evidence 10): no row is left "documented"; a line that
  failed and is not fixed inside the adapter module is return condition
  5.
- [x] 6.4 Run the three counted runs of the protocol, section 6, one
  after another. Do not score them. While the second run's session is
  open, run from the executor's shell
  `node K/bin/session.mjs find "idea one-call-output-compression"` and
  `node K/bin/given.mjs --reference <id>`, and record both (Automated
  Evidence 6 and 8). Proof: each run folder holds the files of the
  protocol, section 7; each run ended at step 8, at "premise not
  reached" or at a watchdog, and which one is recorded. Stops: the
  protocol, section 10.
- [x] 6.5 Start the scoring session:
  `node .openspec-kit/bin/session-handoff.mjs start --work --task-file openspec/changes/v2-session-and-test-environment/sittings/score-live-runs.md --task-source agent --model claude-bridge/claude-fable-5-2 --thinking medium --approval "Proceed as you recommended ."`
  (the owner's words on the task text as shown; `confirmed-meaning.md`,
  "The owner's answers at Plan Review"). Wait for it as the
  helper says. Then write Automated Evidence 11 and 12 in `evidence.md`
  from `C/live-check/scores.md`, in the form of the protocol, section 11.
  Proof: `scores.md` is committed by the scorer; every verdict in
  `evidence.md` is the scorer's; a result below 3 of 3, or
  `undetermined`, is recorded as it is and returns to the planner (return
  condition 7).
- [x] 6.6 Clean up as the protocol, section 12, says. Proof: `paseo ls`
  lists none of the test agents; T is at its built commit with a clean
  `git status`; anything left is listed in `evidence.md`.

## 7. The records say what was proven

- [x] 7.1 Apply the drafts, section 6, to HA from the adapter table.
  Proof: each Status cell of a row in the table ends with the sentence
  the drafts give; the four other replacements are found once;
  `check-framework`'s adapter lines are `ok`.
- [x] 7.2 Apply the drafts, section 7, to `K/README.md`, and write
  `K/docs/test-environment.md` from the drafts, section 8, with the
  faults this change met under "Known faults". Proof: each new README
  row names a file that exists; the README section has its six parts and
  links to the document; the document has the seven parts of the drafts,
  and every command in it was run as written in this change.
- [x] 7.3 Follow `K/docs/test-environment.md`, step by step, to build the
  test environment into a scratch folder at the tip. Proof: its three commit ids equal
  T's, which shows T holds the delivered kit. If they differ because a
  path of the manifest changed after the freeze, return to the planner:
  the counted runs then ran on another kit.
- [x] 7.4 Record Automated Evidence 1, 7, 13 and 14, and check that
  every label of the proposal has its result in `evidence.md`. Proof:
  the expected result of each; `git diff --stat` against the base shows
  only K and C.

## 8. Corrections from Change Review round 1

No live session is started in this group, and nothing under the run
folder is changed. The counted runs stand.

- [x] 8.1 (CR1) In `K/bin/session-label.mjs`, treat `help` or `--help`
  as the first argument after `show`, `set` or `clear` as a help
  request: print the usage and the contract, exit 0, read and store
  nothing. Add known-answer cases to `check-session`: `set --help` and
  `clear --help` exit 0, print the usage, and leave the stored state and
  the request folder as they were. Remove the doubled import in
  `K/bin/follow-up.mjs`. Proof: `check-session` passes with the new
  cases, and fails on the file as it was at `552febdac`.
- [x] 8.2 (CR2) In `K/docs/test-environment.md`, part 4: add that
  starting and driving test sessions with the Paseo command line, and
  making a Paseo project or workspace for them, is outside what the kit
  allows a session to do on its own, so each change that runs live
  sessions needs the owner's approval for it, recorded in that change's
  confirmed meaning with the commands, the scope and the session budget;
  give this change's approval as the example. Say that the worked
  example is under `openspec/changes/archive/` once the change is
  archived, by its change name and not by a fixed path. In part 6, add a
  row for CR1's fault. Proof: the seven parts are still there; the
  sentence names the owner's approval; no fixed path to the change
  folder remains.
- [x] 8.3 (CR3) Apply the drafts, section 6, "Corrected at Change
  Review", to HA. Proof: no Status cell holds both "not proven" and
  "Proven by C3a" for the same part; the four named cells have the
  second form; `check-framework`'s adapter lines are `ok`.
- [x] 8.4 Rebuild T with `build --replace`, so that the installed kit is
  the corrected one, and run `test-env.mjs check`. Run the four
  checkers and strict validation. Record under "Review corrections" in
  `evidence.md`: the results; T's new commit ids; and
  `git diff 552febdac..HEAD --stat` for the installed paths, which shows
  how the kit of the counted runs differs from the delivered one. Proof:
  every check passes; the difference in installed paths is
  `bin/session-label.mjs` and `bin/follow-up.mjs` (and
  `docs/harness-adapters.md` or `docs/test-environment.md` only if the
  manifest installs them).
