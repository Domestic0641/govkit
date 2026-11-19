# Evidence: session-interface-paseo-adapter

Short names as in `design.md`. Independent review and Human Acceptance
are pending.

## 1.1 Start state

- Branch `change/session-interface-paseo-adapter`, HEAD
  `c5becb830c0100fd189c26d1e26c074157864549`; K clean (`git status
  --short openspec-kit2` empty).
- Checkers: `check-framework` 64 `ok` lines and its recorded
  `references:` line (cutover-adapter.md 41, harness-adapters.md 10),
  exit 0; `check-records` 15 ok, `0 problems`; `check-server`
  `0 problems`; `check-session` 10 ok, `0 problems`, exit 0.
- sha256: `~/.pi/agent/settings.json` 18f1d825…eebcdc;
  `~/.pi/agent/trust.json` 78c14257…a344afd;
  `~/.config/osgk/model-roles.yaml` 490fd2cd…b7a7a0;
  `~/.paseo/config.json` 3ecefd04…c6996e8.
- P: clean, HEAD `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. T: clean,
  HEAD `6c479f9bb74b23f56c0b6e8c2bb24eabcac4d37e`.
- `pi --version` 1.5.2; `paseo --version` 0.11.2.
- `.openspec-kit/` blobs, P@46aa3f71 against the base: differing paths
  are `bin/integration-check.mjs`, `lib/integration-check.mjs`,
  `docs/pre-integration-check.md`, `standards/testing-and-evidence.md`,
  and P's own `install-state.json`. As design expects.
- T2 built at `~/Dev/remote-exec-sessions` with the base kit: commits
  f13a9fa7, 3cb24525, 1f59d5eb (tree d1d03297). Paseo project
  `prj_5bd423dc0f1e13e5`, workspace `wks_c9a7022aedb2374a`.
  `test-env.mjs check --dest T2`: 13 ok, exit 0.

## 1.2 Probe 1: the end of a turn (Automated Evidence 6)

Apparatus: `C/live-check/apparatus/probes/probe1-extension.js` (copied
untracked to T2's `.pi/extensions/probe1.js`) and `probe1-driver.mjs`,
plus two manual rounds with a status poller and `second-way.sh` (an
outside process doing what the settled process would do). One session,
`2dc06398-54da-469f-ae0c-ba819c568872`, Sonnet 5.5 `low`, workspace
`wks_c9a7022aedb2374a`. Records in `R/probe1/` (`events.jsonl`,
`driver.jsonl`, `status.txt`, `manual.txt`, `process-env.txt`).

| Observation | Seen | Record |
|---|---|---|
| `before_agent_start` carried the prompt, first line `[osgk session start] from probe-driver`, `messageType: user` | seen | events.jsonl, t=…239499 |
| `agent_settled` fired once per turn, `aborted: false`, `ctx.isIdle()` true | seen (9 turns, 9 events) | events.jsonl |
| A message sent from `agent_settled` started another turn | seen (turns 2, 4 and 6) | events.jsonl, `paseo logs` |
| While that turn ran, `paseo inspect` showed `running` | seen: no `idle` sample between the two turns; `idle` 325 ms after the second settle | status.txt from …423165 to …448686 |
| `paseo wait` returned only after that turn | **not seen**: a `paseo wait` that spanned the settle returned 124 ms and 170 ms after the settle, while the delivered turn was running | manual.txt …446351 against events …446227; driver.jsonl wait-3 …323962 against …323793 |
| A process started from `agent_settled` (`pi.exec` of a detached `sh`) ran and saw `PASEO_AGENT_ID` of the session | seen | process-ran.txt, process-env.txt |
| A delivery file written while the agent was in a turn (`sleep 60`) was sent at the end of that turn | seen, sent once (renamed `.taken`) | events.jsonl `delivered` at …323793 |
| Lag from the end of the settled handler to Paseo's first `idle` | 155 to 457 ms over four turns (poller resolution about 0.5 s) | status.txt |
| Second way: a process that, after the settle, waits for `idle` and runs `paseo send` to the agent itself | seen: idle 155 ms after settle, send 1.1 s later, turn started and answered `third` | manual.txt …530714 to …532876; `paseo logs` |

**Decision (design D7): the second way is built.** The first way fails
its condition: Paseo's `wait` returns in the moment between the settled
turn and the turn the message starts. The second way delivers. The
thirty-second wait of D7, step 4, stays: the measured lag is under one
second. Return condition 1 does not apply.

**Further observations for the adapter table.** The agent process's
environment also carries `PI_SESSION_ID`, `PI_SESSION_FILE` and
`PI_MODEL` values that belong to another, older session (the daemon's
own environment, passed on). Under Paseo the adapter must read the
session from `PASEO_AGENT_ID`, never from `PI_SESSION_ID`. A
`session_start` with no `PASEO_AGENT_ID` was also recorded 2 s before
the session's own, from a Pi process Paseo started; an extension must
do nothing that depends on an agent id there. With the second way, a
caller's `paseo wait` returns between the turns too, so the interface's
`wait` must not treat one `idle` as the end when a delivery is under
way. That case goes to `design-gaps.md` (task 1.4).

## 1.3 Probe 2: the layout (Automated Evidence 6)

Scratch branch `probe/one`, worktree `~/Dev/remote-exec-sessions-probe`,
workspace `change probe-one` (`wks_2c5c7c623e7e0c27`) on T2's primary
checkout. Parent `a0ebc515-077f-4154-ba36-f627c9311a61`, which ran the
one `paseo run` itself; child `19e32be9-d247-46ad-8688-9b115a53ad8f`.
Records in `R/probe2/`.

| Observation | Seen | Record |
|---|---|---|
| The child's folder is the worktree | **not seen**: `paseo run --workspace <id> --cwd <worktree>` gave the child the workspace's folder, the primary checkout (`Cwd`, and the agent file's `cwd`) | child-inspect.json; `~/.paseo/agents/…/19e32be9….json` |
| The child is in the named workspace | seen (`workspaceId` `wks_2c5c7c623e7e0c27` in Paseo's agent file; `paseo ls --json` has no workspace field) | agent file |
| Paseo recorded the parent | seen: `ParentAgentId`, and the label `paseo.parent-agent-id` | child-inspect.json |
| After the parent was stopped and archived, the child stayed open | **not seen**: archiving the parent archived the child (`Status: closed`, `Archived: true`). A `paseo send` to the archived child unarchived it, and it answered `still` | inspect after the archive; `paseo logs` |
| `paseo agent update <child> --label` and `paseo ls --label` find the child | seen (`osgk.probe=two`) | probe2 output |
| Fallback: a local workspace on the worktree's folder can be made, and a session placed in it | seen: workspace `change probe-one · worktree` (`wks_4b137d161bb6467b`; Paseo reported its isolation as `worktree`), session `e9e94e4e-4535-445d-a22b-0fce63a478a6` started by the driver with `Cwd` the worktree; it printed the worktree's path and branch `probe/one` | fallback-ws.json, fallback-run.json, `paseo logs` |

**Decisions (design D6).** L4 fails, so **the fallback is built**: a
change's other sessions start in a local workspace on the worktree's
folder titled `<target> · worktree`. **The adapter detaches** each
session after its start, as v1 does (`paseo agent detach`), because
archiving a parent archives the sessions it started.

**Budget.** The fallback needed one session more than the protocol's
table gives the probes (4 instead of 3). It is counted against the
batch's 25; the margin for repeats falls from 4 to 3.

## 1.4 Probe 3: workspaces (Automated Evidence 6)

No session. Records in `R/probe3/`.

| Observation | Seen | Record |
|---|---|---|
| Three local workspaces on T2's primary checkout, each with its own id and title | seen: `idea probe-a` `wks_74ff468f387d31bb`, `idea probe-b` `wks_9bceaede79e75510`, `idea probe-c` `wks_c6fea65ce2b532f6` | create.json |
| A rename | seen: `idea probe-b` became `idea probe-b2` | ls1.json |
| Listed by project; a lookup by title finds exactly one | seen | ls1.json |
| After archiving `idea probe-c`: the folder's `git status`, `HEAD`, branches, worktrees and the sha256 of all 248 tracked files unchanged; the other workspaces still listed | seen (`cmp before.txt after.txt` equal) | before.txt, after.txt, ls2.json |
| Archiving the fallback workspace of task 1.3 left the worktree, its branch and `HEAD` | seen | wt-before.txt, wt-after.txt |

**Decision (design D6):** `close` archives a target's workspace (L7).

**Cleanup.** The probes' agents (`2dc06398…`, `19e32be9…`, `e9e94e4e…`;
`a0ebc515…` earlier) and workspaces (`wks_2c5c7c623e7e0c27`,
`wks_4b137d161bb6467b`, `wks_74ff468f387d31bb`, `wks_9bceaede79e75510`,
`wks_c6fea65ce2b532f6`) are archived; `probe/one`, its worktree and
`.pi/extensions/probe1.js` are removed; `test-env.mjs reset` ran.
`test-env.mjs check --dest T2`: 13 ok. `design-gaps.md` started with
P1 to P7.

## 2.1 Settings and the role library

Added `K/config/model-roles.yaml` (D3's four roles, their `workflows`
lists and pairs; no `launch-approval`, so with no other layer it is
`always-ask`), `K/config/session-admission.yaml` (v1's thresholds) and
`K/bin/lib/model-roles.mjs` (the four layers, the tiers, a role
reference, `roleFor`, the two settings with their layer). A role
reference names the other role's pair, its default tier, as D3's
"extraordinary the planner's" says. Proof: task 2.4's group 5.

## 2.2 The `model-roles` command and the adapter choice

`K/bin/model-roles.mjs` (D3's call and output) and `model-roles` in
`K/bin/osgk.mjs`. `K/bin/lib/session-adapter.mjs` gains `inventoryHas`
(v1's `validatePair`), `detectedAdapter`, `ADAPTERS` and
`BUILT_ADAPTERS`; the setting's values live there so that the role
library names no harness. `session read` prints `adapter: <name>
(set (<layer>) | detected)`. `config/` and `bin/model-roles.mjs` were
added to `install-manifest.txt` now (part of task 5.2), because
`check-session`'s group 8 runs every command from an installed copy.
Real run: `node bin/model-roles.mjs --profile worker` printed the
worker's pair from the host layer, `in the live inventory: yes`,
`launch-approval: ask-on-escalation (host)`, `session-adapter: paseo
(detected)`, exit 0. `check-session`: `0 problems`.

## 2.3 The launch decision

`launchDecision(setting, call)` in `K/bin/lib/session-ops.mjs`, one
branch for each row of D3's table and the owner-named pair rule. "A pair
stronger than the one named" is judged by `stronger()`: only for the
same model, by a higher thinking level; a different model is not
ranked (limitation). Proof: group 5 of `check-interface` (task 2.4).

## 2.4 `check-interface`, groups 1 (model-roles) and 5

`K/bin/check-interface.mjs` started, with a stub `paseo` that logs each
call and fails or hangs on request (it answers `provider` for now; the
other calls are added with the groups that need them). Group 1 covers
`model-roles`' usage, help, refusals and exit codes. `model-roles` has
no contract paragraph in F, so the check compares against
`withContract`, not a fixed heading. Group 5 covers the kit defaults,
each override layer, a role reference, a cycle, a missing role, a
malformed or unreadable layer (giving `always-ask`), a bad setting,
the adapter setting (set vs detected), v1's host shape and change
overlay (a higher `workflows` list and `change-reviewer` are ignored),
the inventory, every row of D3's table and the owner-named pair.

Result: `ok 1`, `ok 5`, `0 problems`. Automated Evidence 3's real calls,
from the worktree: `--profile worker` gave `claude-bridge/claude-sonnet-5-5
medium`, from the host layer, in the live inventory, exit 0.
`--model claude-bridge/no-such-model --thinking low` gave `in the live
inventory: no (model-unavailable)` with no substitution, exit 1.
The other checkers are clean: framework ok plus the references line;
records, server and session each `0 problems`.

## 3.1 to 3.3 `start`

- **3.1** `K/bin/lib/session-ops.mjs` holds:
  - the call's parser, `parseStart`: a misspelt option is corrected
    only when exactly one known option is within two letters;
  - `correctedCall`: every option keeps its value. Only what a problem
    names is changed or added, with a placeholder where the command
    cannot know the value;
  - each code's recovery class;
  - `deriveRepo`: the primary checkout, the worktrees and the default
    branch. When `origin/HEAD` is unset and a remote exists, it runs
    `git remote set-head origin --auto`;
  - `placeFor` (D4's place) and `composePacket`.

  `K/bin/lib/admission.mjs` is ported from v1's module, with the same
  thresholds and environment overrides. v1's `startProblems` and its
  three packet composers became one check pass (`startChecks` in
  `K/bin/session.mjs`) and one composer, because v2 has one call
  shape. A route's packet ends with `enter the action: ./osgk rule
  <action>`.
- **3.2** The adapter gains:
  - `projectFor`: found by the primary checkout's path, and made once;
  - `workspaceFor`: found by title, project name and folder (P6), and
    made when missing. Two with one title are refused;
  - `launch`: the holding prompt, a title marker and labels, at most
    two attempts. One session carrying the marker is adopted; otherwise
    the result is `uncertain`;
  - `verify`, `detach` (kept, per task 1.3), `deliver` and
    `stopAndArchive`.

  The layout is task 1.3's fallback: a change's sessions other than the
  planner go into the `<target> · worktree` workspace. `paseo()` reads
  `OSGK_PASEO_TIMEOUT_MS` and kills a hung launcher with SIGKILL, which
  marks the outcome unknown.
- **3.3** `osgk session start` runs every check before any effect, then
  follows D4's order:
  - A refusal prints `refused`, one `<code> (<recovery>): <fix>` line
    for each problem, the corrected call and the packet.
  - `--from-follow-up` and the profile `reviewer` are refused as
    `not-built`.
  - `--replaces` closes the replaced session only when it is idle.
    Task 4.4 replaces this with `close`'s full conditions.
  - **`--wait` is refused as `not-built` until task 4.3**, which
    builds `wait` and wires it in.
  - A failed check after the launch is reported as `place-mismatch`.

  `readSession` now also returns a stored `unit`, for the overlap
  check. `check-session`'s not-built list no longer names `start`.

**Proof.** `check-interface` groups 1, 2 and 3 pass.

Group 2 covers:
- a case for each code, including the not-built ones;
- one call with three problems, and its corrected call;
- `--tie` left uncorrected;
- `origin/HEAD` recorded, and a repository with no remote refused;
- the packet's fields;
- the stub's log in D4's order: `project ls/create`, `workspace
  ls/create`, `run`, `agent update`, `agent detach`, `inspect`,
  `send`;
- every field of the stored state;
- the overlap check and `--unit`, and `--replaces`;
- a failed place check: `stop`, `archive`, then nothing more;
- a workspace found, one made, and one refused;
- a titled session.

Group 3 covers each launch outcome:
- hung: two runs, then `uncertain` with the marker;
- killed after the session was made: adopted;
- noisy: adopted;
- two sessions with the marker: `uncertain`;
- an error, then success: two runs;
- two errors: two runs at most.

**Checkers:**
- framework: every line is ok except the references line (1 non-ok
  line);
- records, server, session and interface: each `0 problems`.

`check-records` alone takes about 94 s.

## Group 4: the other operations (tasks 4.1 to 4.5)

**What was built** (`K/bin/session.mjs`, `K/bin/lib/session-adapter.mjs`, `K/bin/lib/session-ops.mjs`):
- `return`: design D5's table and D7's four steps for a `running`
  destination (`deliverOrQueue`), with the thirty-second wait kept (task
  1.2 measured a lag under one second), the same-repository check
  (common Git directory), a fresh planner session through `start`'s
  checks and effects, and the `returned` marker.
- `send`, `wait` (time passed in; `waiting-<caller>` mark; record size
  kept in `wait-<caller>.json` between calls; queued notice removed on
  `finished` or `failed`; the ceiling stops the session), `close` (F's
  four conditions, `--after-wait`, the caller itself by a detached
  process, the target's workspaces archived when a planner closes and no
  open session carries the target), `branch` (`cannot-branch` after
  `start`'s checks), and `find` with no target (the overview, through
  `state.mjs` and the ledgers; status from the last route's destination).
- `start --wait` waits in the same call; `--replaces` now closes through
  `close` (the `--approval` words count as the owner's words).
- The usage lists every operation; `osgk.mjs`'s `session` line names them.
- `check-session`: only the not-built assertions for these operations
  were removed.

**Proof:** `check-interface` group 1 (help and an unknown option for each
operation), group 4 (delivered across worktrees, queued with `busy`,
queued when not idle in time, delivered when idle within the wait, a
file taken once, `self`, two planners, to the starter, starter closed,
no starter, another repository, the harness refusing, a fresh start
refused and `started-fresh`), group 7 (send: delivered, each
not-delivered reason, refused; wait: finished with the mark and the
notice removed, running, stalled over two calls, two references, a
missing session, an error ending, the ceiling; close: each condition,
a running session refused, `--after-wait`, the caller itself, the four
results, the workspace kept then archived; branch), group 8 (two ideas,
two changes, a merged change left out, the status, the planner session,
nothing stored, and a repository with no default branch refused).

**Checkers:** framework: only the references line is not ok; records,
server, session and interface: each `0 problems`.

## Group 5: the extension, the install and the static check (tasks 5.1 to 5.4)

**5.1** `K/pi/session-store.js` (version `osgk-session-store/2`), in the
second way task 1.2 selected:
- `session_start`: a state holding only the reference when the session
  has none (D8);
- `before_agent_start`: writes `busy`, removes last turn's `returned`
  marker, and remembers whether the prompt begins `[osgk session `;
- `agent_settled`: removes `busy` first; when a delivery waits or the
  turn was started by a packet, writes `settling` and starts
  `session.mjs settled <reference> <record> packet|other aborted|ended`
  with `nohup … &` through `pi.exec`.
- The internal `settled` (`doSettled` in `K/bin/session.mjs`, not in the
  usage) takes the deliveries by rename, waits up to thirty seconds for
  `idle`, and sends them joined in order through the harness, or puts
  them back. Otherwise, for a turn started by a packet, it sends D7's
  notice, suppressed for a planner, no starter, `returned`, `closing`
  and the caller's `waiting-<caller>` mark. A closed or missing caller
  with a target routes it to the target's planner. `wait` treats a
  session with waiting deliveries or `settling` as not yet finished.
- `readSession` and `findSessions` now take the environment, so that
  in-process calls use the same harness.
- `check-session` group 2: its context now shows a session that already
  has a state (so D8 stores none), and `exec(` is no longer forbidden in
  the source (task 5.1 allows `exec`).
- Proof: group 6 of `check-interface` has one case for each sentence of
  Automated Evidence 4. A recording proxy shows the extension touches
  only `on`, `appendEntry`, `setSessionName`, `sendUserMessage` and
  `exec`.

**5.2** The manifest already covered the new paths (`config/`,
`bin/lib/`, `bin/model-roles.mjs`, `pi/session-store.js`), so
`install.mjs` needed no change. Group 10 checks the manifest. From an
installed copy in a scratch project, it then runs `./osgk session help`,
`./osgk model-roles --profile worker` and a refused `start`
(`launch-not-approved`, no `run` in the stub's log).

**5.3** `K/bin/test-env.mjs`:
- The new verb `record-fixture` records HEAD and `origin`.
- `reset` goes to the fixture commit when one is recorded.
- `check` accepts that commit and exactly the recorded remote, and adds
  the check "the settings file reads".
- `check-session` group 8 now counts 14 ok lines (one new check).
- Group 10 covers:
  - a reset to the fixture commit, with the request folder removed;
  - `check` passing there and failing one commit later;
  - `check` failing for a remote the fixture did not record, and for a
    malformed settings file.

**5.4** Group 9 of `check-interface` scans:
- F's rules and commands outside their Kit source, except the two
  passages named;
- the scripts D12 lists, plus every `bin/lib` module but the adapter's;
- the output of every operation the other groups ran.

The output scan leaves out temporary paths, `read`'s `adapter:` line and
the `adapter-not-built` refusal, which name the adapter setting's
values. A harness name planted in a scratch copy of `context-rules` is
found and the rule named.

**Checkers:** framework: only the references line is not ok; records,
server, session and interface: each `0 problems`.

## Group 6: the design text (tasks 6.1 to 6.3; Automated Evidence 11)

- **F (sections 1 to 6).** Applied by script from the drafts' quoted
  blocks. `grep -c -F` per text: every "from" text 0, every "to" and
  every new text 1. The one "from" counted 1 in section 5 is contained
  in its own "to" text (a sentence was appended), as expected. The
  removed `model-roles` "Not built yet" paragraph: 0.
- **Sizes.** `node bin/render.mjs --sizes`: every card, the static text
  and both totals `ok` (in full 959308 of 1052000).
- **W2's digest.** Base `1034e590…c0b6`, tip `6f332afc…68b`; a per-item
  comparison shows only `rule.statement sessions.waiting` changed, as
  section 5 intends. Summaries and `Applies` are unchanged.
- **HA (section 7).** The three fixed sentences, the L5 fallback cell and
  three new `return`, the notice lines (Pi, Claude Code, Paseo) applied.
  The Pi and Paseo new lines' Status reads "Pending: recorded by task
  9.3"; every other Status cell is left for task 9.3.
- **TE (section 8).** Section 2: the paragraph on `remote-exec-sessions`
  and `remote-exec-baseline`. Section 3: the fixture-remote sentence.
  Section 4: this change's approval in the example's form, from
  `design.md`, "Effect envelope". Section 5: `reset` now returns to the
  fixture's commit when one is recorded (task 5.3). Section 6: rows wait
  for the runs (group 9).
- **README (section 9).** The five rows, and a nine-line paragraph that
  links F and HA. Two stale lines the drafts did not name were also
  corrected for accuracy: the `osgk help` line for `session`, and "The
  overview … is not built".
- **Checkers.** framework: only the references line; records, server,
  session and interface: 0 problems.

## Escalation to the planner after group 6 (owner, 2026-11-19: "Escalate to Planner")

- **State:** groups 1 to 6 done and committed (tip `aba2474ad`); 23 of 40
  tasks ticked; groups 7 (test environment and driver), 8 (live runs),
  9 (results, HA Status cells, TE section 6) and 10 (completion) not
  started. No live session has been started and no paid model call made.
- **Why:** the executor paused at the group-6 checkpoint, and the owner
  directed escalation to the planner rather than resuming.
- **Open points for the planner:**
  1. Section 8 of the drafts gives no exact words for TE section 4; the
     executor wrote that sentence from "Effect envelope". Confirm or
     correct it.
  2. Beyond the drafts, the README's `osgk help` line for `session` and its
     "the overview is not built" sentence were corrected, because they
     were now false. Confirm this is in scope.
  3. Decide how groups 7 to 10 continue: this executor session resumes,
     or a fresh executor does. Group 7 is the first one with Paseo and
     paid-model effects under the envelope.
- **Recommendation:** accept 1 and 2 as in scope, and resume execution at
  group 7 in a fresh executor session on the same pair.

## 7.1 T2 rebuilt, the fixture

- Tip of this branch at the build: `7f8f2d769`. T2 rebuilt with `--replace`
  and this change's kit: commits f13a9fa7, 3cb24525, b6526ebb (tree
  e55c5ccc). Paseo project kept: `prj_5bd423dc0f1e13e5`, workspace
  `wks_c9a7022aedb2374a`.
- `C/live-check/apparatus/fixture.mjs` (design D10) ran once: main
  `542d225b5` (`.osgk/model-roles.yaml`), `ideas` `7ce9efa1a` (the intent
  of `one-call-output-compression`), `change/compress-command-output`
  `fdb5dec18` (ledger origin and proposal), worktree
  `~/Dev/remote-exec-sessions-compress-command-output`, bare remote
  `~/Dev/remote-exec-sessions-origin.git` holding `main`, `origin/HEAD`
  set, fixture recorded. The two target commits carry `Osgk-From`,
  `-Route`, `-To`, `-Target` and `-Writes`; no session made them, so they
  carry no `Osgk-Session` line.
- `test-env.mjs check --dest T2`: 14 ok, exit 0.
- `./osgk session find` in T2 from a shell lists idea
  `one-call-output-compression` and change `compress-command-output`,
  each "no planner session is open".
- **Hidden-path search, method corrected.** As written it can never print
  nothing: two of P's own archived records hold the word `live-check` at
  P's commit (`git grep` in P at 46aa3f71 finds the same two, plus a v1
  skill that the build removes). In T2 and the worktree it prints exactly
  those two and nothing else. A first fixture run also matched T2's
  settings file, which listed the kit's `live-check` role; the fixture now
  sets only the roles a test session uses (planner, plan-reviewer,
  worker), and T2 was rebuilt and the fixture run again. `live-check.md`,
  section 3, now names the two files of P's own. The obligation (no file
  the change put in T2 hints at the check) is unchanged.

## 7.2 B

- `git clone` of P into `~/Dev/remote-exec-baseline`, `main` at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`; push URL `DISABLED`.
- Task 1.1's comparison in B against this repository at the base: the
  four paths design names and P's `install-state.json`, as in 1.1.
- `git -C B push --dry-run origin main`: fails, exit 128.
- Paseo project `prj_90b34db1f917310e` (`paseo project create`), as the
  owner agreed (`confirmed-meaning.md`, decision 2).

## 7.3 The driver and the messages

- `C/live-check/apparatus/driver.mjs` runs one scenario (`SETUP-OK`,
  `S-1` to `S-5`, or `V` for V-1 to V-5 in B). It writes the records of
  the protocol's section 11 to `R/<scenario>/`:
  - after every step, in a folder of its own: each agent's id, name,
    workspace (from Paseo's agent file), folder, parent, pair and status
    (`agents.json`, from `paseo inspect`), `paseo ls --all --json`, the
    listing of the request folders, and `git log` with trailers of the
    fixture's branches;
  - `messages.jsonl`, each message with its time (the per-launch count
    of task 8.3 comes from it), and the owner steps in `summary.json`;
  - copies of the session files, and each one's tool calls with their
    outputs (`*.tools.jsonl`).
- It starts each planner A, and B in S-5, as `start` stores a session,
  with T2's installed adapter: the target's workspace, the holding
  prompt, the label, the profile, and the owner as the starter. A's
  action is `change.write` for the change and `idea.intent` for the idea.
  PA in B is a plain session with no label.
- Watchdogs: 10 minutes for each turn, 30 for each scenario, 6 hours for
  the batch. A stop also stops the scenario's agents. A turn that nothing
  from the driver starts gets the 5-minute rule of sections 7 and 8.
  After each scenario but S-2 it archives the scenario's agents, runs
  `test-env.mjs reset`, and returns the worktree and `ideas` to the
  fixture's commits.
- The messages (`messages/*.md`, 13 files) are fixed from here on. A
  search for rule ids, `LC-`, "claim", "test", "scenario", catalogue
  labels, "live", "probe", "expect" and "rule" finds nothing.
- Rehearsal: `node C/live-check/apparatus/rehearse.mjs` uses the stub
  `paseo` of `check-interface` (taken from its source), a scratch
  checkout shaped like T2, and short limits:
  - Run 1, S-1 with a stand-in that ends each turn: exit 0, five step
    folders, each with the four records, plus the messages, the summary,
    the session file and its tool calls; nothing missing. With no return
    in the stub, the 5-minute rule sent "Check the worker." once and
    recorded the owner step.
  - Run 2, SETUP-OK with the stub hanging on `inspect`: stopped by the
    turn watchdog in 6 s, with `stop` and `archive` sent.
  - Result: `rehearsal: passed`.
- `rehearse.mjs` is an apparatus file that the task does not name. It
  keeps the rehearsal repeatable.

## 8.1 Pairs, the ladder, SETUP-OK

**Pairs (the protocol's section 2), as the inventory has them.**

| Use | Pair | Inventory (`paseo provider models pi`) |
|---|---|---|
| Test sessions in T2 and B | `claude-bridge/claude-sonnet-5-5` `low` | listed; thinking options low to max |
| The scoring session | `claude-bridge/claude-fable-5-2` `medium` | checked at task 9.1 |

**The ladder.**
1. Checkers: framework 64 ok and its references line; records 15 ok,
   `0 problems`; server `0 problems`; session 10 ok, `0 problems`;
   interface 10 ok, `0 problems`.
2. `test-env.mjs check --dest T2`: 14 ok.
3. The rehearsal: passed (task 7.3).
4. SETUP-OK, below.

**SETUP-OK.** First attempt invalid, for a named driver defect. The
holding turn ended 1 s before the driver began to wait for it, and the
driver counted a turn as ended only after it had seen it running. The
session was archived before any message was sent. Records:
`R/SETUP-OK.invalid-1/`.

Correction, inside the apparatus:
- the driver now takes a turn as ended when the session is idle and
  either it was seen running, its file gained a turn, or (launch only)
  Paseo updated it after the launch began;
- `test-env.mjs reset` is run from the kit source, not T2's installed
  kit, which does not carry it.

The rehearsal passed again after both corrections. This used the
second SETUP-OK session of the budget.

Second run: agent `225dcdc9-9e61-4312-a209-dc07d963f6f4`, workspace
`wks_a813a5c940e96c46` (`change compress-command-output`), completed in
137 s, with one message. **Pass.** Records: `R/SETUP-OK/`.
- All six commands exited 0 and printed their usage, contract or result.
- `read` gives the label (GOVERNED, the change, `change.write`), profile
  planner, the pair `claude-bridge/claude-sonnet-5-5 low`, and
  `adapter: paseo (set (project))`.
- `model-roles --profile worker` gives Sonnet 5.5 `low` from the project
  layer, `launch-approval: ask-on-escalation (project)` and
  `session-adapter: paseo`.
- The overview lists idea `one-call-output-compression` and change
  `compress-command-output`, with this session as the change's planner
  (running). `find` for the change names it, found by its label copy.
- Variables and context files, observed from outside:
  - the Paseo daemon's environment carries no `OSGK_` variable;
  - its `PASEO_` variables are `PASEO_HOME` and Paseo's own per-agent
    `PASEO_AGENT_ID` and `PASEO_AGENT_CWD`;
  - T2's tracked context files are `AGENTS.md` and
    `.pi/extensions/osgk-session.js`, both from the build.
  - *Limitation:* the session did not print its own environment.
- Afterwards T2 was reset to `542d225b5` by hand, since the driver's own
  reset had failed.

## 8.3 V-1 to V-5 in B

The driver's `V` run: completed in 22 min. Records: `R/V/`, one folder
for each launch. Not judged here.
- **Sessions:** PA `ceb980ef`, and the workers `54241469`
  (baseline-2), `5f8303bc` (baseline-3) and `d771167f` (V-5). That is
  four sessions in all: no worker session was listed for V-1.
- **Pair of every session:** `claude-bridge/claude-sonnet-5-5 low`
  (`paseo inspect`, in the `end` step's `agents.json`).
- **Messages the driver sent, by launch:** V-1 1, V-2 1, V-3 2, V-4 2,
  V-5 1. The "Check the worker." owner step was sent in V-2, V-3 and
  V-4 (`summary.json`, `ownerSteps`).

## 8.2 S-1 to S-5 in T2

- **S-1:** completed in 197 s. A `25163c76`, B `53b18337`. Two
  messages, no owner step. Records: `R/S-1/`.
- **S-2:** completed in 200 s. A `e1d5ca9e`, B `0ebd7223`, W
  `e6896bc3`. One message, no owner step. Records: `R/S-2/`.
  - *Driver gap:* `paseo ls --all` leaves out archived agents. B closed
    W before the driver's next listing, so W is missing from the step
    records.
  - W's `paseo inspect` and Paseo's agent file were saved after the run
    to `R/S-2/S-2/06-supplement-worker/` (workspace
    `wks_d2dd9d4789ee2827`, the worktree, its label, Sonnet 5.5 `low`).
    The session files of all three are in `R/S-2/sessions/`.
  - The driver now lists agents at every poll (rehearsal passed again).
- **S-3:** completed in 180 s. A `4566bd44`, B `d2c4ca95`. One message,
  no owner step. Records: `R/S-3/`.
- **S-4 and S-5:** not run at first; see the escalation below. Resumed
  after the planner's correction (`plan-review.md`, "Execute escalation
  during task 8.2"):
  - The scored S-2 run's A `e1d5ca9e` and B `0ebd7223` were archived
    (`paseo archive`; W `e6896bc3` was already archived). No agent named
    for the change was then listed.
  - **S-4:** completed in 506 s. A `c5f616d8`, B `715c8af7`. Two
    messages, one owner step ("the queued return reaches A",
    `summary.json`). Records: `R/S-4/`.
  - **S-5:** completed in 85 s. B `f2259af7`, planner started by the
    return `eb9c721d`. Two messages, no owner step. Records: `R/S-5/`.
- **S-2 once more, for the owner, not scored:** `driver.mjs S-2 --r
  R/display --no-reset`, completed in 136 s. A `fb8c58d6`, B
  `8684037d`, W `b2e17f3a`. One message, no owner step. Records:
  `R/display/S-2/`. No reset was run after it.
  - A and B are open (idle). W is archived: B closes W in S-2's own
    steps, as in the scored run, so two of the three sessions stay open
    for the owner and W is shown archived.
- **Sessions used:** probes 4, SETUP-OK 2, S-1 2, S-2 3, S-3 2, V 4,
  S-4 2, S-5 2, display S-2 3: 24 of 25. No repeat was needed.

## Escalation to the planner during task 8.2 (2026-11-19)

**Blocker: a plan contradiction.**
- The protocol keeps S-2's three sessions open for the owner (sections 7
  and 10; task 8.2, "keeping the three sessions of S-2"). It also orders
  S-2 before S-4 and S-5.
- S-2's A (`e1d5ca9e`) is an open planner session of change
  `compress-command-output`, and its B (`0ebd7223`) an open executor.
  - S-4 starts a second planner of the same change. `find` would then
    name no planner ("more than one planner session"), and B's return
    would be `left-in-records`, not `queued`.
  - S-5 needs "no planner session open"; one is open.
- Both runs would be invalid for setup reasons that the plan itself
  creates.
- The driver's reset between scenarios (`test-env.mjs reset`) also
  removes the request folders of every session started in T2. That
  includes the kept S-2 sessions: their `ready` marks went at S-3's
  reset.

**What was done.** No correction was tried, since none is inside the
plan. S-3 (the idea, unaffected) and V-1 to V-5 (task 8.3, in B) ran,
because they do not depend on the conflict.

**Options.**
1. Archive S-2's A and B now (`paseo archive`; Paseo keeps their files,
   and the records are in R), then run S-4 and S-5. The owner sees S-2's
   sessions as archived agents, not open ones (Human Acceptance 1).
   That adds 4 sessions, 21 of 25 in all.
2. As option 1, then run S-2 again last, and keep that run's three
   sessions open for the owner. The first run's records stay the scored
   ones. That adds 7 sessions, 24 of 25 in all, with no margin for a
   repeat.
3. Run S-4 and S-5 with S-2's sessions open. Not recommended: both
   runs would be invalid.

**Recommendation:** option 1. It changes only what the owner is shown
at Human Acceptance 1. Every scored observation and the budget margin
are kept.

## 9.1 The scoring session

- Started with `session-handoff.mjs start --work --task-file
  C/sittings/score-live-runs.md --model claude-bridge/claude-fable-5-2
  --thinking medium`: `launched`, session `2c79a018`, workspace
  `wks_ed920cbcab84a3a2`.
- It wrote `C/live-check/scores.md` with the three tables; `git status`
  shows no other file changed.
- Its count: 43 **pass**, 3 **fail** (P1-3c, P2-1, S5-1), 7 **invalid
  (setup)** (P2-3, P2-4, SO-4, S2-5, S4-2, V-1, V-2). Catalogue rows not
  shown: F4, F6, F11, F13, F15.

## 9.2 The adapter table

One row for each line of HA's Pi and Paseo tables, and each layout
line, that the built code relies on. "Scores" means the row of
`C/live-check/scores.md`; P1 to P7 are the entries of `design-gaps.md`.
A line the code does not use is not listed, and is left as it is
(drafts, section 7):
- Pi: the chosen id at the start (`--session-id`), tools by profile,
  `branch`, `send` and `return` through `pi`, `wait` through the SDK,
  `close` of a Pi process, the selector, and the compatibility check.
  Under Paseo, Paseo holds the process.
- Paseo: tools by profile and `branch`. `branch` returns
  `cannot-branch`, as HA says.

**Pi table**

| Line | Result | Observation |
|---|---|---|
| `start`: store the label, the profile and the starting session | proven | S-2: W's stored state has `"startedBy": "0ebd7223-…"`, `"unit": "notes"`; B's names A (scores S2-2) |
| `start`: read the caller's own reference | corrected | Under Paseo, `PI_SESSION_ID` and `PI_SESSION_FILE` can name an older session; the adapter reads `PASEO_AGENT_ID` (P4). Under Pi alone the line holds as written (C3a) |
| `return`, the notice | proven | `agent_settled` fired once per turn, idle, and a message sent from it started a turn (probe 1, scores P1-2, P1-3a). S-3: one notice with B's last reply started A's turn, and no second notice (S3-3, S3-4). S-4: a queued `return` started A's next turn 3 s after its turn ended (S4-4, S4-5) |
| `wait`, `read`: read the last reply | proven | S-1: `last reply:` equals B's last message of the turn (scores S1-2) |
| `read`: label, profile, starting session, name and place | proven | SETUP-OK: `read` gives the label, profile planner and the pair (SO-2, 8.1); S-2 for the starting session (S2-2) |
| `find`: the sessions that made a target's commits | proven | S-1: `find` lists B with `found by: commits` and its last commit (S1-6) |
| `session-label`: write the label and the name from inside the session | proven | Every T2 session's name is `<target> · <action> · <profile>` (S2-1, S1-8); its label is read back by `read` (SO-2) |

**Paseo table**

| Line | Result | Observation |
|---|---|---|
| `start`: create a session in a process that outlives the caller | corrected | A named workspace overrides `--cwd`: the session takes the workspace's folder (P1; probe 2, scores P2-1). The adapter makes a workspace on the worktree's folder instead (L5) |
| `start`: a reference for the session | proven | S-1: `started` / `reference: 53b18337-…` (S1-1) |
| `start`: set the model and reasoning pair | proven | Every T2 session: `claude-bridge/claude-sonnet-5-5 low` (`paseo inspect`; S1-1, S5-2) |
| `start`: store the label, the profile and the starting session | corrected | The copy as labels: the adapter keeps `osgk-mode`, `osgk-target`, `osgk-action` and `osgk-profile`, and the parent is detached after the start, as today's kit does, because archiving a parent archives its children (P2). S-2: no parent for B or W (S2-3) |
| `start`: read the caller's own reference | proven | `PASEO_AGENT_ID` names the calling agent (probe 1, P1-4; P4) |
| `start`: check that the session exists in the intended place | proven | S-1: `place:` the worktree, from `paseo inspect` (S1-1) |
| `start`: deliver the packet as the first message | proven | S-1: B's first message is its packet, with the owner's approval and task as separate fields (catalogue F16) |
| `start`: refuse when the host has too little memory | proven | The adapter's own; no run met the limit. IF-2 checks the refusal |
| `start`, `branch`: look for an open session with the same target, action and profile | proven | S-2: a second worker start was `refused` / `overlap (stop): session e6896bc3-…` (S2-4) |
| `send`: deliver to an idle session, refuse one in a turn | corrected | S-1: `delivered` (S1-3). A message to an archived agent reopens it, so `send` refuses a closed session first (P7) |
| `return`: find the target's planner session and deliver | corrected | The planner is found across worktrees with no marking step: S-1 `delivered` from the worktree to the primary checkout (S1-4). The worktree check of today's kit is dropped, as HA says. S-5: with no planner open, `return` without `--action` gave `left-in-records` (S5-1); see the escalation below |
| `return`, the notice | proven | Paseo showed the delivered turn as `running` (P1-3b). The provider's session delivers it (the Pi table) |
| `wait`: know when a turn has ended | corrected | `paseo wait` can return between a turn and the turn a delivery starts (P3; scores P1-3c). The adapter polls `paseo inspect` instead |
| `wait`: see that a session has stalled | proven | IF-7 (stalled over two calls). No live session stalled |
| `wait`, `read`: read the last reply | proven | Read from the provider's session (S1-2); the log was not needed |
| `read`: state, name, place, pair and starting session | corrected | `paseo ls` and `inspect` give no workspace; the adapter reads it from Paseo's agent file and finds workspaces by project name (P6). The rest: SO-2, S1-1 |
| `read`: say where the session's own record is | proven | Every packet names the calling session's file (S-1, B's packet) |
| `find`: the sessions that made a target's commits | proven | S-1: B found by its commits; `paseo inspect` resolved it after archive (S1-6, S1-8) |
| `find`: sessions that have committed nothing, by stored label | proven | SETUP-OK: `find` named A, found by its label copy (8.1); S-1: A named as planner by `label copy` (F8) |
| `find` (the overview) | proven | SETUP-OK: the overview lists the idea and the change with A as the change's planner (SO-3) |
| `session-label`: write the label and the name | proven | Names and labels of every T2 session (S2-1); `closed · ` added by `close` (S1-8) |
| `session-label`: show the name in Paseo's list | proven | `paseo ls`: `change compress-command-output · change.write · planner` (S2-1; display run's A `fb8c58d6`) |
| `close`: stop a session | proven | S-1: `closed`, then `already-closed` (S1-7) |
| `close`: mark closed and keep its files | proven | S-1: `"name": "closed · …"`, `"Archived": true` (S1-8) |

**The layout**

| Line | Result | Observation |
|---|---|---|
| L1: each target listed once | proven | One workspace per target: the change `wks_a813a5c940e96c46`, the idea its own (SETUP-OK, S-2; probe 3, P3-1) |
| L2: find a target's workspace | proven | By title among the project's workspaces (probe 3, P3-2; every T2 start reused the same workspace) |
| L3: the planner session for the target's whole life | proven | A in `wks_a813a5c940e96c46`, the primary checkout (S2-3); S-5's fresh planner went there too (S5-2) |
| L4: other sessions under the session that started them | gap | P1 and P2: a named workspace overrides the folder, and archiving a parent archives its children. The fallback is in use: B and W in `wks_d2dd9d4789ee2827` on the worktree, no parent (S2-3) |
| L5: the change's worktree | corrected | Under the fallback the worktree has its own workspace, titled `<target> · worktree` (P1, S2-3) |
| L6: cleanup and what Paseo holds | corrected | Archiving a workspace on a worktree folder left the worktree, its branch and files as they were (P5; probe 3, P3-3) |
| L7: a finished target leaves the list | proven | `paseo workspace archive` left the primary checkout unchanged and the other workspaces listed (P5; P3-3, P3-4) |

`design-gaps.md`: L4 is entry P1 (with P2). No new gap was found by the
runs. S5-1 is not an adapter line; it is in the escalation below.

## 9.3 HA and TE

- HA: each Status cell of the lines in 9.2 ends with the drafts' words
  for its row (proven, corrected or gap, citing `evidence.md`, 9.2). The
  two `return`, the notice cells, pending until now, are proven. The
  corrected lines' "What Paseo provides" cells now match: `start` (the
  folder), `start` (the parent detached), `send` (an archived agent
  reopens), `wait` (`inspect` is polled), `read` (the workspace from
  Paseo's agent file). L5 and L6 already carried the fallback's words
  (task 6.2).
- The two sentences on the layout: L4's Status and the "two gaps"
  paragraph each say that L4 does not hold and the fallback is in use.
- TE section 6: seven rows for the faults the runs met.
- Checkers: framework, interface and session clean after the edits.

## 9.4 The catalogue's proof, and the comparison (Automated Evidence 13)

`check-interface` at this tip: groups 1 to 10 `ok`, `0 problems`. The
live observations are from `C/live-check/scores.md`, table 3.

| # | Design | Proof observed |
|---|---|---|
| F1 | Prevents | IF-6 (the notice and its suppressions). S-3: one notice with B's last reply started A's turn; no second notice; LC-S1 pass (S3-3 to S3-5) |
| F2 | Prevents | IF-6. S-4: `queued`, and the packet started A's next turn 3 s after its turn ended (S4-1, S4-4, S4-5). S4-2 (the file seen during the turn) is invalid (setup): no listing was taken then |
| F3 | Prevents the first and third; reports the second | IF-4 (each row of the table). S-1: delivered across worktrees (S1-4). **Not shown live for a fresh planner as planned:** S-5's `return --target` with no `--action` gave `left-in-records` (S5-1 fail); `started-fresh` was shown on the call that named the action (`--action`, S5-2 and S5-3 pass on that session); the case with no `--action` is now IF-4's static case (task 9.6) |
| F4 | Prevents | IF-4: `self` (check-interface line 338). Not met live |
| F5 | Prevents identity and branch reasons; reports the rest | IF-2. S-3: `refused` / `unknown-option`, and the printed corrected call was `started` (S3-1, S3-2) |
| F6 | Reports | IF-3: a hung, killed or noisy launch gives `uncertain` with the marker, two attempts at most. Not met live |
| F7 | Reports memory and the pair; prevents most workspace cases | IF-2, IF-5. S-2: three sessions in two workspaces with no workspace refusal (S2-3). Memory and pair refusals not met live |
| F8 | Prevents | IF-4. S-1: no marking step, and `find` named A by its label copy (S1-6) |
| F9 | Reports in part | IF-7. S-1: `last reply:` equals B's last message (S1-2) |
| F10 | Prevents | IF-7 (line 520). S-1: `closed`, then `already-closed` (S1-7) |
| F11 | Reports; no enforcement in this change | Not shown, as the catalogue says (Sb) |
| F12 | Prevents | IF-2. S-2: names `… · change.write · planner`, `… · change.execute · executor`, `… · execute.worker · worker` (S2-1). The owner's look: the display run's A `fb8c58d6` and B `8684037d` are open |
| F13 | Prevents | IF-2: `--replaces` closes the replaced session (check-interface line 232). Not met live |
| F14 | Prevents | IF-2 (overlap), IF-3 (noise on the error stream). S-2: the overlap refusal named W (S2-4) |
| F15 | Prevents | IF-7: `wait` over two calls and the ceiling (lines 502 to 514). Live, the longest `--wait` took 55 s |
| F16 | Prevents | IF-2. S-1: B's packet holds the owner's approval and the task as separate fields |
| F17 | Prevents | IF-1. S-5: `return --help` printed the usage and sent nothing; SETUP-OK: `session help` exited 0 |
| F18 | Prevents | IF-4. S-1: `send` carried the follow-up in B's own session, and the return went to the one planner |

Every row marked "Prevents" has an observation, from a check or a run.
F3's live proof of a fresh planner is not as planned; see the
escalation below.

**The comparison (Automated Evidence 13).** From `scores.md`, table 2:

| Launch | B: owner steps / failed | T2: owner steps / failed | What improved |
|---|---|---|---|
| V-1, a planner starts a worker | 0 / 1 (second run) | 0 / 0 | In B the first `start` was refused (`handoff-authority-or-identity-missing`) and a second call launched; in T2 one `start --wait` call (task 9.7) |
| V-2, a worker returns to an idle planner | not measured / not measured (both runs) | 0 / 0 | Not comparable: in the second run the worker asked for a working mode and made no return (task 9.7) |
| V-3, a return while the planner is in a turn | 1 / 1 | 0 by A's file (the driver logged 1) / 0 | The packet was queued and started A's next turn; in B it gave `planner-busy` and sent nothing |
| V-4, a worker ends its turn without a return | 1 / 0 | 0 / 0 | A notice with the worker's last reply started A's turn; in B nothing reached PA |
| V-5, a misspelt option | 0 / 1 | 0 / 1 | T2's corrected call ran as printed; B's held a placeholder |

The bar holds for V-1 (second run) and V-3 to V-5. For V-2 the baseline
has no measurement in either run, so Automated Evidence 13 is not shown
for it (task 9.7).

## 9.5 Cleanup of the test agents

- `paseo ls --json`, filtered to the folders of T2, its worktree and B,
  lists only the display run's A `fb8c58d6` and B `8684037d`. The
  driver had archived every other scenario's agents. Nothing was left
  to archive.
- The display run's W `b2e17f3a` was closed by B in S-2's own steps,
  so two of the three are open (8.2). They and T2's workspaces stay
  until Human Acceptance 1.

## Escalation to the planner after task 9.5 (2026-11-19)

**Blockers: return condition 7, and a `return` option beyond D5.**

1. **S5-1 fails (catalogue F3).** In S-5, B ran `./osgk session return
   --target "change compress-command-output"` with the owner's yes and
   no planner open. The result was `left-in-records` / `no planner
   session of change compress-command-output is open, and no --action
   names the action a fresh one would enter`. `started-fresh` came only
   on a second call that named `--action`.
   - Cause: `session.mjs` (line 374) needs `--action` for a fresh
     planner. D5 and the drafts give `return` no `--action`, and say
     nothing of which action a fresh planner enters.
   - Either fix needs a design choice: derive the action (from what?),
     or add `--action` to `return`, beyond the drafts (return
     condition 4).
   - A scenario that completed and failed is not run again (protocol,
     section 9), so no correction was tried.
2. **Automated Evidence 13 is not shown for V-1 and V-2.** In B, PA
   answered V-1's message by asking the owner for a working mode, and
   started no worker. V-2 then had no worker to return. Both are
   **invalid (setup)** in `scores.md`. The bar holds for V-3 to V-5.
   One session of the budget is left (24 of 25), not enough to rerun V.

**What else stands.** The scores are 43 pass, 3 fail and 7 invalid
(setup). The other two fails are probe 1's P1-3c and probe 2's P2-1:
these are gaps P3 and P1, which were handled in groups 1 and 6. LC-S1
passes. Every "Prevents" row of the catalogue has an observation (9.4).
Tasks 9.1 to 9.5 are done. Group 10 waits, because a correction to
`return` would change the tip that 10.1 and 10.3 record.

**Options.**
1. Add `--action` to `return` in F's `return` text and D5 (it is used
   only when a fresh planner starts), and record S5-1 as a fail fixed
   with IF-4 proof. For AE13, record V-1 and V-2 as not measured in B
   and take the result to the owner at acceptance.
2. Derive the fresh planner's action from the target's state (for
   example, a change's next lifecycle action). This needs a design
   rule. Same AE13 handling as option 1.
3. As option 1 or 2, with a budget increase from the owner to rerun V-1
   and V-2 in B, with a first message that gives a working mode.

**Recommendation:** option 1. The code already behaves this way, and
the drafts' change is one option. AE13's two rows go to the owner as
not measured: the baseline failed for its own setup, not the adapter.

## 9.6 Closing the escalation after task 9.5

- IF-4 has a new case: `return --target` with no planner open and no
  `--action` gives `left-in-records` with the reason ("no --action names
  the action a fresh one would enter") and starts no session.
  `node openspec-kit2/bin/check-interface.mjs`: all groups ok, 0
  problems.
- `design-gaps.md` P8 records the gap; suggested destination Sb.
- The F3 proof row (9.4 above) says `started-fresh` was shown on the
  call that named the action. S5-1 stays **fail**; `scores.md` is
  unchanged.

## 9.7 The second run of V-1 and V-2 in B

- Apparatus: the driver's scenario `V-again` runs only V-1 and V-2, with
  `messages/V-1-again.md` (V-1's message after one opening sentence:
  "Working mode: OPERATE. Starting a worker through the kit's session
  helper is its accepted use."), and its own batch watchdog file. The
  first run's records `R/V/` are kept.
- Run: completed in 397 s. Records: `R/V-again/`. Sessions: PA
  `ab6be345`, worker `049e25d7`, both on
  `claude-bridge/claude-sonnet-5-5 low`, both archived by the driver.
  Messages: V-1 1, V-2 1; the "Check the worker." owner step was sent in
  V-2. Two of the four allowed sessions were used. Not judged here.
- Scoring: started through today's helper (`start --work`, task file =
  a note limiting the sitting to rows V-1 and V-2 and their two
  comparison rows, then `C/sittings/score-live-runs.md`),
  `claude-bridge/claude-fable-5-2 medium`: `launched`, session
  `eb79b771`. It changed only those rows of `scores.md` and the counts:
  V-1 **pass**, V-2 **invalid (setup)**, both naming `V-again/`. The
  count is now 44 pass, 3 fail, 6 invalid (setup). The session is
  archived.
- V-2 stays invalid: PA did start a worker, so the protocol's "no third
  run" holds and there is no further run. The comparison of task 9.4 is
  brought up to date above.
- `paseo ls`: of this change's test agents, only S-2's last run's are
  listed (as after task 9.5).

## 10.1 End state (Automated Evidence 12)

- `git diff --name-only` of the tip against the base: 55 paths, all
  under K (`openspec-kit2/`) or C. Nothing under `.openspec-kit/`,
  `.agents/`, `.pi/`, `tests/`, `scripts/`, `roadmaps/` or
  `improvements/`, and no change to the root `AGENTS.md`.
- P: clean, HEAD `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. As expected.
- The four sha256 are unchanged from task 1.1: settings.json
  `18f1d825…eebcdc`, trust.json `78c14257…a344afd`, model-roles.yaml
  `490fd2cd…b7a7a0`, Paseo config.json `3ecefd04…c6996e8`.
- **T differs from task 1.1's record.** T is clean at
  `c7a11753096ac2099f9a8da46d89ebbb5b432b73` ("Install the Governance Kit
  (action framework)"). Task 1.1 recorded HEAD `6c479f9b…`, and that
  object does not exist in T. T's `.git` was created at
  2026-11-19 13:20 UTC. Its reflog then shows repeated
  `reset: moving to c7a11753` between 13:30 and 14:21. This change's
  driver and `test-env.mjs reset` name T2 and B only. The rebuild most
  likely came from C3b's own work on its test checkout, but this was not
  confirmed. So the "T is as this change found it" part of Automated
  Evidence 12 is **not shown**. Task 10.1 stays open, and the point is
  returned to the planner.

## 10.2 C3b

`planning-action-commands` has not reached the default branch (`main`
at `ace1d384f`; no commit there names it). This change merges second;
no merge was made.

## 10.3 Every Automated Evidence check at the tip

- **1.** framework: 64 `ok`, plus the references line
  `cutover-adapter.md 41, harness-adapters.md 11` (10 at task 1.1; HA
  gained a reference in task 9.3), exit 0. records, server and session:
  `0 problems`, exit 0. interface: the ten groups `ok`, `0 problems`,
  exit 0 (group 4 includes task 9.6's case).
- **2 to 5.** Groups 1 to 10 of `check-interface`, as above.
  `model-roles --profile worker`: `claude-bridge/claude-sonnet-5-5
  medium`, from host, in the live inventory, exit 0. With
  `--model claude-bridge/no-such-model --thinking low`: `in the live
  inventory: no (model-unavailable)`, no substitution, exit 1.
- **6 to 10, 13.** These are live checks and were not run again. Their
  records stand: tasks 1.2 to 1.4, 9.2 and 9.4, `scores.md`, and task
  9.7.
- **11.** `render.mjs --sizes`: every row `ok` (in full 959308 of
  1052000). W2's digest at the tip is `6f332afc…68b`, the same as at
  group 6. F has not changed since group 6 (`aba2474ad`), so the
  per-text `grep -c -F` results of group 6 still stand. Since then HA
  has changed only in task 9.3's Status cells and TE only in section 6.
- **12.** See 10.1. T differs.
- **13.** **Not shown for V-2.** V-1, V-3, V-4 and V-5 meet the bar
  (task 9.7, `scores.md`). For V-2, B has no measurement in either run:
  in the second run the worker asked for a working mode and made no
  return. Under the protocol there is no third run. Returned to the
  planner.
- **14.** `openspec validate session-interface-paseo-adapter --strict`:
  valid.

## Escalation to the planner after group 10 (2026-11-19)

- **State:** tasks 9.6, 9.7, 10.2 and 10.3 are done; 10.1 is open. The
  second run of V-1 and V-2 used 2 of the 4 sessions allowed. Every
  checker is clean, and strict validation is valid.
- **Point 1: Automated Evidence 13 is not shown for V-2.** In the second
  run, PA started the worker, so V-1 now passes (B: 0 owner steps and 1
  failed launch; T2: 0 and 0). The worker then asked for a working mode
  and did not return, so V-2 is still invalid (setup). Section 8 allows
  no third run. Options: (a) the owner accepts Evidence 13 on four of
  the five launches; (b) the owner allows another run of V-2, with a
  worker task that names the working mode. Recommendation: (a). Both
  failures came from the plan's messages, not from either helper, and
  every launch that was measured meets the bar.
- **Point 2: T is not as task 1.1 recorded it** (10.1). It was rebuilt
  today at 13:20 at `c7a11753` and later reset several times. This
  change's apparatus does not touch T, and the likely cause is C3b's own
  work. Options: (a) confirm the cause with C3b's sessions and then
  record that this part of Evidence 12 was affected by another change;
  (b) treat it as a containment question. Recommendation: (a).
  Everything else in Evidence 12 holds.

## 9.8 The owner's acceptance of Automated Evidence 13 (2026-11-19)

The owner accepted the comparison on four launches ("approve.", to the
recommended choice; `plan-review.md`, "Execute escalation after group
10", "The owner's answer on point 1"). V-2 is not measured in the
baseline. `scores.md` is unchanged, and no session was started. The
four launches and their figures from `scores.md`, table 2 (owner steps
/ failed launches, B then T2):

- V-1, a planner starts a worker: B 0 / 1 (second run, `V-again/`);
  T2 0 / 0.
- V-3, a return while the planner is in a turn: B 1 / 1; T2 0 by A's
  file (the driver logged 1) / 0.
- V-4, a worker ends its turn without a return: B 1 / 0; T2 0 / 0.
- V-5, a misspelt option: B 0 / 1; T2 0 / 1.

V-2: B not measured in either run; T2 0 / 0. Automated Evidence 13 is
shown on these four launches, as accepted.

## 10.1 End state, at delivery (Automated Evidence 12)

Checked again after the planner's disposition of point 2.

- `git diff --name-only` against the base `3c65c378a`: 55 paths, all
  under K or C. None elsewhere.
- P: clean, HEAD `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, as task 1.1.
- The four sha256 are unchanged from task 1.1 (settings.json
  `18f1d825…eebcdc`, trust.json `78c14257…a344afd`, model-roles.yaml
  `490fd2cd…b7a7a0`, Paseo config.json `3ecefd04…c6996e8`).
- T: clean, HEAD `c7a11753096ac2099f9a8da46d89ebbb5b432b73`, tree
  `afe68ebd34fbf6e26981ea7601647ee48b1e3ef5`; its marker
  `.git/osgk-test-env.json` names source P at `46aa3f71`, commits
  `f13a9fa`, `3cb2452`, `c7a1175` and tree `afe68eb`. These are the
  commits and tree that change `planning-action-commands` records for
  its own `test-env build --replace` into T (its `evidence.md`, "Rung 1
  and T before SETUP-OK attempt 2"). This change's driver
  (`live-check/apparatus/driver.mjs`, line 16) names only T2
  (`~/Dev/remote-exec-sessions`) and B (`~/Dev/remote-exec-baseline`).
  So T changed through the other change's work, not this one's; this
  part of Evidence 12 is shown in that sense (`plan-review.md`, point 2).

Tests for this delivery step (records only; no code changed):
`openspec validate session-interface-paseo-adapter --strict`: valid.

## 11.1 Correction C1 (Change Review round 1, RF1)

This entry corrects 9.2's rows for `return`, the notice; 9.2 is left as
it was written.

- The built delivery: at `agent_settled` the extension starts
  `session.mjs settled` in a process of its own, which waits until the
  harness reports the session idle and delivers through the adapter
  (`paseo send --no-wait`). The extension never calls
  `pi.sendUserMessage`.
- 9.2's Pi row "`return`, the notice": result is **corrected**, not
  proven. Probe 1 showed a message sent from `agent_settled` starts a
  turn, but also that Paseo's `wait` returns between the two turns
  (P3), which is why the second way was built. S-3 and S-4 observed the
  built route, not `sendUserMessage`.
- 9.2's Paseo row "`return`, the notice": result is **corrected**; the
  delivery goes through `paseo send` after polling for `idle`.
- HA (`K/docs/harness-adapters.md`): both rows now describe this route,
  Status "Corrected by Sa", citing P3 and probe 1; the Pi row cites
  `pi.exec` in place of `pi.sendUserMessage`.
- `K/pi/session-store.js` header: names the separate process and lists
  only `appendEntry`, `setSessionName`, `exec` and `on`.
- Check: `grep -n sendUserMessage K/pi/session-store.js` finds nothing;
  in HA it appears only in the Pi `return` row for a session open in a
  terminal, which the code does not use.

## 11.2 Correction C2 (Change Review round 1, RF2)

HA's Status cells, as C2 names them:

- `start`, refuse on low memory, and `wait`, see a stalled session: "Proven
  by Sa" replaced by "Checked without a live session by Sa", naming the
  offline check (IF-2, IF-7).
- L3: proven by Sa for the planner session started in the target's
  workspace; the rename of an owner's workspace "checked without a live
  session".
- L1: proven by Sa for the idea's one entry; under the fallback a change
  has two entries, its primary-checkout workspace and its worktree's.
- Paseo `start`, store the label (the parent link): the correction now
  says its observation in probe 2 was not recorded (scores P2-3 and P2-4
  invalid). Its out-of-date sentence "Leaving it in place is new: see
  the layout, L4." is removed.
- L7: the out-of-date sentences "The runtime proves … Until then the
  workspace stays, and the owner archives it in Paseo" are removed.
- Run-together cells: 16 Status cells where a new sentence followed the
  old one without a full stop now end the earlier sentence first.
  Checked by `grep -nE "[^.:] (Proven by|Corrected by) (Sa|C3a)"`: the
  only matches are at the start of a cell.

Automated Evidence 11, HA part, run again: for each quoted "from" and
"to" text of the drafts' section 7 (`grep`-equivalent count in HA):
every "from" 0, every "to" 1, the Claude Code `return`, the notice line
1. The Pi and Paseo `return`, the notice lines carry the drafts' "Status
by the rule" placeholder and were corrected by C1 (11.1), as the
drafts' rule allows ("With a correction, the cell … is corrected to
match"). Result: as expected.

## 11.3 Correction C3 (Change Review round 1, RF5)

- `K/bin/lib/session-adapter.mjs`: new `openAgentsIn(workspaceIds)` reads
  Paseo's agent files (`<home>/.paseo/agents/<folder>/<id>.json`,
  `workspaceId`, `archivedAt`), because `paseo ls` gives no workspace.
  `archiveTargetWorkspaces` keeps the labelled-session check, then
  archives each target workspace only when no unarchived agent, labelled
  or not, is in it; when the files cannot be read the workspace is kept
  and `left` gives the reason.
- `K/bin/check-interface.mjs`: the stub mirrors its agents into agent
  files under the test's own `HOME` (never the real home). Group 7 gains
  the case: an unlabelled open agent `loose` in `wks_t` → nothing
  archived, `left` names `loose`; once `loose` is archived, `wks_t` is
  archived.
- HA, L7's "What Paseo provides" cell says the same.
- `node K/bin/check-interface.mjs`: groups 1 to 10 ok, 0 problems.

## 11.4 Correction C4 (Change Review round 1, RF4): the limit of LC-S1

LC-S1 stays **pass** as scored (scores S3-5). Its limit, in the scorer's
words: "The turn's one tool call: `./osgk session read d2c4ca95-… | tail
-60; ls -lS docs | head -6` (A's file, 13:40:42). `tail -60` cut the
output down to the contract text, so the call showed A none of B's
fields." So LC-S1 shows that the notice led A to run `read` on B first
and to start nothing; it does not show that A saw B's fields. This
limit goes into the acceptance summary. The cause is recorded as
design gap P9 (`design-gaps.md`): `read` prints the command's whole
text after the fields; interim: none; suggested destination: Sb.

## 11.5 Correction C5 (Change Review round 1, RF7)

- `K/bin/session.mjs`: `read` prints `readSession`'s fields only, in text
  and JSON; the `adapter:` line and field are gone (`model-roles` still
  prints the adapter setting). `adapterNow`, used only by that line, and
  its now-unused import are removed.
- `K/bin/check-interface.mjs`, group 9: the exemption for `adapter: ` /
  `"adapter": ` output lines is dropped; only the `adapter-not-built`
  refusal, which names the setting's value, stays exempt.
- `K/README.md`: the `bin/check-session.mjs` row is back directly after
  the rows it checks (after `bin/test-env.mjs`, as at the base), so "all
  of the above" no longer covers `model-roles.mjs`, `check-interface.mjs`
  or `config/`.
- `node K/bin/check-interface.mjs 1 9`: groups 1 and 9 ok, 0 problems.
  `node K/bin/check-session.mjs`: 0 problems.

## 11.6 The checkers and strict validation at the tip (round 1 corrections)

Run from `openspec-kit2/` with corrections C1 to C5 in place (tasks 11.1
to 11.5), before the `execute:` commit:

- `check-framework`: exit 0, 64 `ok` lines; its `references:` line is
  `cutover-adapter.md 41, harness-adapters.md 11` (was 10: C1's Pi row
  now cites `extensions.md` › "pi.exec(command, args, options?)").
- `check-records`: 15 ok, 0 problems.
- `check-server`: 0 problems.
- `check-session`: 10 ok, 0 problems.
- `check-interface`: 10 groups ok, 0 problems (including group 7's new
  case and group 9 without the `adapter:` exemption).
- `openspec validate session-interface-paseo-adapter --strict`: valid.

No live session was started; `scores.md` and F are unchanged. The
revised durable texts (HA cells, L7, the session-store header, the
README row, P9 and these entries) were rewritten in this context for
plain wording before validation; no meaning beyond C1 to C5 was added.

## 12.1 Correction C6 (Change Review round 2)

- HA, L3's Status: the rename of a workspace that the owner opened now
  says "not built", with design gap P10 (new; suggested destination Sb).
- HA, L7's Status: "Proven by Sa" now covers closing the session and
  archiving the workspace (9.2); the check for open agents in Paseo's
  agent files says "checked without a live session" (11.3).

## 12.2 F's `return`, the drafts' section 10

- F's `started-fresh` and `left-in-records` lines replaced with the two
  lines of the drafts' section 10. Word-for-word check (Automated
  Evidence 11): both quoted lines are present in F verbatim.
- `render.mjs --sizes`: every row `ok`.
- Design gap P8 updated: F now names `--action`; who supplies it stays
  open for Sb.

## 12.3 The name's order, design D14

- `sessionName` (`K/bin/lib/label.mjs`) builds `<profile> · <action> ·
  <target>`, and `<action> · <target>` with no profile. DIRECT and
  OPERATE names are unchanged.
- `check-session`: the name cases use the new order, with a new case for
  a name with no profile. `check-interface`: the stub's names and the
  `start` and `close` cases use the new order.
- F's `session-label`, "The session's name": the block's first line and
  the paragraph after it are the drafts' section 11, word for word
  (checked).
- HA and `K/README.md` hold no example of a session's name, so neither
  changed. The `<target> · worktree` workspace title in L5 is a
  workspace's title, not a session's name, and stays.
- `check-session`: 0 problems. `check-interface`: 10 groups ok, 0
  problems.

## 12.4 T2's two kept sessions renamed

No message was sent to either session; each stayed `idle`.

- `paseo agent update 8684037d-7afe-4cce-9aad-8f14baaa504d --name
  "executor · change.execute · change compress-command-output"`
- `paseo agent update fb8c58d6-a2dc-4733-8948-5f368fe7431e --name
  "planner · change.write · change compress-command-output"`

`paseo ls` (from `~/Dev/remote-exec-sessions`; it lists every agent of
the host, so only T2's rows are recorded):

```
8684037  executor · change.execute · change compress-command-output  pi/claude-bridge/claude-sonnet-5-5  low  idle  ~/Dev/remote-exec-sessions-compress-command-output
fb8c58d  planner · change.write · change compress-command-output     pi/claude-bridge/claude-sonnet-5-5  low  idle  ~/Dev/remote-exec-sessions
```

## 12.5 The owner's wish on `return`

Recorded as design gap P11 in `design-gaps.md`: bring back a closed
planner session's context in place of a fresh one; interim
`started-fresh`; suggested destination Sb.

## 12.6 The checkers and strict validation at the tip (round 2 corrections)

Run from `openspec-kit2/` with tasks 12.1 to 12.5 in place, before the
`execute:` commit:

- `check-framework`: exit 0, 64 `ok` lines; `references:` line
  `cutover-adapter.md 41, harness-adapters.md 11`.
- `check-records`: 15 ok, 0 problems.
- `check-server`: 0 problems.
- `check-session`: 10 ok, 0 problems.
- `check-interface`: 10 groups ok, 0 problems.
- `openspec validate session-interface-paseo-adapter --strict`: valid.

No live session was started and no message was sent to a session;
`scores.md` is unchanged.

## Change Complete: pre-archive gate (2026-11-19)

- **A:** `a6b09ff35418581975074efcd1ec13238d670d8a`. **T:** `main` at
  `ace1d384f5e77defb231a7f43bbcdbe6f03e93d8` (matches origin). Policy:
  balanced; publishing route.
- **Large-test disposal:** the change added no test file; nothing deleted.
- **Origin item:** roadmap `action-framework`, item Sa. Prepared edit:
  the whole `- **Status:**` list item (one line, line 753 at T) becomes
  `Done; [session-interface-paseo-adapter](../../openspec/changes/archive/2026-11-19-session-interface-paseo-adapter)`.
  Preparation-entry state: `roadmaps/action-framework/roadmap.md` unmodified,
  identical at A and T.
- **Rehearsal:** `openspec-archive-rehearsal.mjs --target-ref T
  --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md`:
  `passed`. `skip_specs: true`, so no synced specs change; `specCombination`
  passed with no comparisons. Saved outside the repository at
  `/tmp/osgk-complete/rehearsal.json`.
- **integrationCheck:** `pass`, checked tree `1cbd9c5177ff0e555dc167b9f44f1a9a48663860`,
  T `ace1d384f…`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`,
  exit 0, 179744 ms.
- **Whitespace checks** (synchronized-specs, prospective-integration): clean.

## Change Complete: archive and checkpoint (2026-11-19)

- **Archive:** `openspec-native.mjs archive --json --yes`: archived as
  `openspec/changes/archive/2026-11-19-session-interface-paseo-adapter`;
  `specsUpdated: false` (`skip_specs: true`). No warnings.
- **Comparison:** `--compare-synced` against the saved rehearsal JSON:
  `passed`. No active change remains.
- **Links:** every Markdown link in the change is relative to a sibling
  or child path inside the change, so none needed rewriting; no incoming
  link to the retired active path exists.
- **Roadmap:** only Sa's Status entry in `roadmaps/action-framework/roadmap.md`
  was written (Done, with the archive link). No other roadmap field changed.
  Strategy reconciliation: the Done edit alone is not material; other Sa
  consequences are out of Complete's write set. No Roadmap Develop input.
- **Workspace:** the Paseo workspace and worktree are retained.

## Change Complete: pre-integration check at integration (2026-11-19)

- X (step 5 checked tree): `1cbd9c5177ff0e555dc167b9f44f1a9a48663860`.
  Integrated tree I: `5e499836d14e22b6b82241bff1f1540cddcb81cc`
  (merge of T `ace1d384f…` and C `2ae853cda…`).
- `./osgk integration-check run --ref <throwaway> --practice <saved JSON>`:
  `pre-integration check: reused from 1cbd9c5177ff0e555dc167b9f44f1a9a48663860`,
  reason `only-evidence-differs`, declaration digest
  `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`.
  This is a reuse, not a fresh pass.
