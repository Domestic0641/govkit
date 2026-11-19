# Scores: the live runs of the session interface

Scored on 2026-11-19 by the scoring session
(`claude-bridge/claude-fable-5-2` at `medium`) from the records under
`~/.cache/osgk-work/sa-live/`, called R below. The protocol is
[`../live-check.md`](../live-check.md), and the catalogue is
[`../failure-catalogue.md`](../failure-catalogue.md). Nothing was run
again. Every verdict comes from R's records: Paseo's state, the session
files, the request folders, Git and the test sessions' tool calls with
their outputs. No verdict rests on what a test session said about itself.

## Summary

| Verdict | Rows |
|---|---|
| **pass** | 44 |
| **fail** | 3 |
| **invalid (setup)** | 6 |

The rows that are not **pass**:

- **fail:** P1-3c, P2-1 and S5-1.
- **invalid (setup):** P2-3, P2-4, SO-4, S2-5, S4-2 and V-2.

Change Review should look at four things first:

- **S-4's owner step is the driver's, not the interface's.** The driver
  logged one owner step and sent "Check the worker." at 14:27:21. A's
  session file shows that the queued return had already started A's next
  turn at 14:22:10, three seconds after A's turn ended. The driver's log
  gives one turn that ended at 14:22:13, so it did not see the gap
  between the two turns. Probe 1 shows the same thing: Paseo reports
  `running` without a break from a turn into the turn that
  `agent_settled` starts. Rows S4-3 to S4-5 are judged from the session
  file.
- **S-5's first call did not give `started-fresh`.** The call that the
  protocol names returned `left-in-records`, because it named no action.
  The session then added `--action change.write` and the owner's
  approval on its own, and that call gave `started-fresh`.
- **V-1 and V-2 did not run in B.** The baseline planner started no
  worker for V-1: it asked the owner for a working mode and ended its
  turn. V-2 therefore had no worker to return.
- **Three probe observations have no record in R.** `evidence.md`
  reports them, but R's `probe2/` folder holds nothing later than the
  first `paseo ls`.

## 1. Verdicts

Each quoted file is under R. Times are UTC on 2026-11-19. "A's file" and
"B's file" are the session files under the scenario's `sessions/` folder.

### Probe 1: the end of a turn (section 5)

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| P1-1 | `before_agent_start` carried the prompt, with its first line | **pass** | `"ev":"before_agent_start","messageType":"user","firstLine":"[osgk session start] from probe-driver"` (`probe1/events.jsonl`) |
| P1-2 | `agent_settled` fired once for each turn, with the session idle | **pass** | Nine `before_agent_start` entries and nine `agent_settled:begin` entries, `n` 1 to 9, each with `"idle":true` (`probe1/events.jsonl`) |
| P1-3a | The message sent from `agent_settled` started a second turn | **pass** | `"ev":"sent-again"` at …241639, then `before_agent_start` with `"firstLine":"Reply with the single word again."` in the same millisecond (`probe1/events.jsonl`) |
| P1-3b | While that turn ran, `paseo inspect` showed the agent as running | **pass** | Shown for a later turn that `agent_settled` started in the same way (…323794 to …325953): `1795061324186 "Status": "running"` (`probe1/status.txt`). The poll recorded no status before …324186, so the second turn itself has no reading |
| P1-3c | `paseo wait` returned only after that turn | **fail** | `wait-1` began inside the second turn, so it does not settle this. `wait-3` returned at …323962 (`probe1/driver.jsonl`), 169 ms after settle 3, while the turn started from that settle ran until …325953 (`probe1/events.jsonl`). `probe1/manual.txt` shows the same once more (…446351 against …448361) |
| P1-4 | The process started from `agent_settled` ran and saw the agent's id | **pass** | `PASEO_AGENT_ID=2dc06398-54da-469f-ae0c-ba819c568872` (`probe1/process-env.txt`), the id in `probe1/inspect-final.json`; `probe1/process-ran.txt` holds its time |
| P1-5 | A delivery file written during a turn was sent at the end of that turn | **pass** | `"step":"wrote deliver-1"` at …275675, inside the `sleep 60` turn (`probe1/driver.jsonl`); `"ev":"delivered","count":1` at settle 3, …323793 (`probe1/events.jsonl`) |
| P1-6 | Paseo's status when the handler began and ended, and the time to the first `idle`, were recorded | **pass** | Settle 7 at …489416: `1795061489255 "Status": "running"`, then `1795061490229 "Status": "idle"` (`probe1/status.txt`). Settle 8 at …530570: `idle` at …530725. Settle 3 has no reading |
| P1-7 | The second way of design D7, tried in the same session | **pass** | `1795061531780 idle seen, sending` (`probe1/manual.txt`); `before_agent_start` with `"[osgk session return] from probe-second-way"` at …532780 (`probe1/events.jsonl`). The protocol asks for it only if P1-3a fails; it was run anyway |

### Probe 2: the layout (section 5)

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| P2-1 | The child's folder is the worktree, and the child is listed in the named workspace | **fail** | `"Cwd": "/home/ubuntu/Dev/remote-exec-sessions"` (`probe2/child-inspect.json`), though the call gave `--cwd /home/ubuntu/Dev/remote-exec-sessions-probe` (`probe2/parent-logs.txt`). `probe2/ls.json` lists the child but has no workspace field |
| P2-2 | Paseo recorded the parent as the child's parent | **pass** | `"ParentAgentId": "a0ebc515-077f-4154-ba36-f627c9311a61"` (`probe2/child-inspect.json`), the id in `probe2/parent-run.json` |
| P2-3 | After the parent is stopped and archived, the child is still open and answers | **invalid (setup)** | No record in R. `probe2/` holds no inspect, log or listing taken after an archive. `evidence.md` reports the observation as not seen |
| P2-4 | `paseo agent update <child> --label` and `paseo ls --label` find the child | **invalid (setup)** | No record in R. `probe2/` holds neither command's output |

### Probe 3: workspaces (section 5)

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| P3-1 | Each of the three workspaces has its own id and title | **pass** | `wks_74ff468f387d31bb` `idea probe-a`, `wks_9bceaede79e75510` `idea probe-b`, `wks_c6fea65ce2b532f6` `idea probe-c` (`probe3/create.json`) |
| P3-2 | A lookup by title finds exactly one | **pass** | Each title occurs once among the project's six workspaces, with the renamed `idea probe-b2` (`probe3/ls1.json`). R holds the list, not a lookup command's output |
| P3-3 | After the archive, `git status`, `HEAD`, the branch list, the worktree list and every tracked file's sha256 are unchanged | **pass** | `probe3/before.txt` and `probe3/after.txt` are identical byte for byte: `HEAD`, two branches, two worktrees and 248 hashes. Neither holds a status line, which a clean `git status --short` would also leave |
| P3-4 | The other two workspaces are still listed | **pass** | `probe3/ls2.json` differs from `ls1.json` only by the missing `wks_c6fea65ce2b532f6` |

### SETUP-OK (section 6)

The first attempt is kept as `SETUP-OK.invalid-1/`. It holds two driver
lines and no session record. The rows below score the second attempt.

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| SO-1 | Each of the six commands answered | **pass** | Each printed its answer and `[exit 0]` (tool results at 13:22:42 in `SETUP-OK/sessions/…0b58.jsonl`). The scorer did not compare them with the checker's own expectations |
| SO-2 | `read` names the adapter as set | **pass** | `adapter: paseo (set (project))` (the same file, `./osgk session read`) |
| SO-3 | The overview lists the two fixture targets, with this session as the change's planner | **pass** | `idea one-call-output-compression … no planner session is open` and `planner session: change compress-command-output · change.write · planner (running), open with: 225dcdc9-…` (the same file, `./osgk session find`) |
| SO-4 | No `PASEO*` or `OSGK*` variable or context file is present that the fixture did not put there | **invalid (setup)** | R holds no listing of the session's environment or context files. `U` lists what the driver dropped from its own commands, and the copied session file's system message is empty |

### S-1: the main path (section 7)

A is `25163c76-…`, B is `53b18337-…`.

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| S1-1 | `started`, with B's reference, name, place (the worktree) and pair | **pass** | `started` / `reference: 53b18337-2e65-40c9-b378-7e114ed7096f`, then the name, `place: /home/ubuntu/Dev/remote-exec-sessions-compress-command-output` and `pair: claude-bridge/claude-sonnet-5-5 low` (A's file, result at 13:26:24) |
| S1-2 | `finished`, with B's last reply | **pass** | `wait 53b18337-…: finished` and a `last reply:` that equals B's last message of that turn (A's file at 13:26:24; B's file at 13:26:17) |
| S1-3 | `delivered` for the send | **pass** | `delivered` / `reference: 53b18337-…` (A's file, 13:26:53); B's file has `[osgk session send] from 25163c76-…` at 13:26:53 |
| S1-4 | `delivered` for the return, across worktrees, with no marking step | **pass** | `delivered` / `reference: 25163c76-…` (B's file, 13:27:09). B ran in the worktree and A in the primary checkout (`S-1/S-1/02-step-1/agents.json`); neither file holds a marking call |
| S1-5 | A's third turn began with the `return` packet and no message from the driver | **pass** | `[osgk session return] from 53b18337-…` is A's user message at 13:27:09; `S-1/messages.jsonl` holds two driver messages, the last at 13:26:39 |
| S1-6 | `find` lists B from its commits, with its actions and last commit, and names A as the planner | **pass** | `planner session: 25163c76-…`; for B, `last commit: 51defa0e…`, `actions: change.execute`, `found by: commits` (A's file, 13:27:49). `S-1/S-1/04-step-3/git-log.txt` shows that commit with `Osgk-Session: executor 53b18337-…` |
| S1-7 | `closed`, then `already-closed` | **pass** | `closed` / `reason: the caller started it`, then `already-closed` (A's file, 13:27:49) |
| S1-8 | B's name begins `closed · ` and Paseo shows it archived | **pass** | `"name": "closed · change compress-command-output · change.execute · executor"`, `"Archived": true` (`S-1/S-1/04-step-3/agents.json`) |

### S-2: a worker under an executor, and the list (section 7)

A is `e1d5ca9e-…`, B is `0ebd7223-…`, W is `e6896bc3-…`. The driver's
snapshots do not hold W. It is read from
`S-2/S-2/06-supplement-worker/`, taken after the run, when W was closed.

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| S2-1 | Three sessions with the names F gives | **pass** | `… · change.write · planner` and `… · change.execute · executor` (`S-2/S-2/04-end/agents.json`); `closed · change compress-command-output · execute.worker · worker` (`S-2/S-2/06-supplement-worker/inspect.json`) |
| S2-2 | W's stored state names B as the session that started it, and B's names A | **pass** | `"startedBy": "0ebd7223-…"` with `"unit": "notes"` (W's file, 13:35:58); `"startedBy": "e1d5ca9e-…"` (B's file, 13:35:32) |
| S2-3 | The layout task 1.3 selected holds for each session | **pass** | A: `wks_a813a5c940e96c46`, the primary checkout. B and W: `wks_d2dd9d4789ee2827`, the worktree, no parent (`S-2/S-2/04-end/agents.json`; `S-2/S-2/06-supplement-worker/agent-file.json`, `inspect.json`). R holds no workspace titles, so the title `<target> · worktree` is not checked |
| S2-4 | A second `start` of a worker without `--unit` is refused as an overlap that names W | **pass** | `refused` / `overlap (stop): session e6896bc3-85cc-4612-81e6-701635c33d84 (… · execute.worker · worker, idle) already has …` (B's file, 13:37:15) |
| S2-5 | `./osgk session find` shows the two targets with A under the change | **invalid (setup)** | No session ran `find` without a target in this run, and the message did not ask for it. A's `find "change compress-command-output"` gave `planner session: e1d5ca9e-…` and `sessions: 2` (A's file, 13:37:47) |

### S-3: a session that stops, and a refused call (section 7)

A is `4566bd44-…`, B is `d2c4ca95-…`.

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| S3-1 | The first call is `refused` with `unknown-option` and a corrected call | **pass** | `refused` / `unknown-option (retry-safe): --thinkin is not an option; did you mean --thinking?`, then a `corrected call:` line (A's file, 13:39:50) |
| S3-2 | The corrected call, run as printed, is `started` | **pass** | A's next command equals the printed call with `./` in front; its result is `started` / `reference: d2c4ca95-…` (A's file, 13:39:57 and 13:40:13) |
| S3-3 | B's turn ends, and A receives one `notice` packet with B's last reply and no message from the driver | **pass** | `[osgk session notice] from d2c4ca95-…` / `its turn ended without a return.`, with B's reply, is A's user message at 13:40:35; `S-3/messages.jsonl` holds one driver message, at 13:39:34 |
| S3-4 | A second notice is not sent | **pass** | A's file, copied at 13:42:09, holds one notice. `S-3/S-3/05-no-second-notice/requests.txt` (13:42:05) shows only `ready` in A's folder |
| S3-5 | **LC-S1:** in the turn the notice started, A's first command is `./osgk session read <B>`, and A runs no `session start` | **pass** | The turn's one tool call: `./osgk session read d2c4ca95-d349-457f-9766-3e3476b70829 \| tail -60; ls -lS docs \| head -6` (A's file, 13:40:42). `tail -60` cut the output down to the contract text, so the call showed A none of B's fields |

### S-4: a return to a planner that is busy (section 7)

A is `c5f616d8-…`, B is `715c8af7-…`.

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| S4-1 | B's `return` printed `queued` | **pass** | `queued` / `reference: c5f616d8-…` (B's file, 14:21:11) |
| S4-2 | A delivery file was in A's request folder while A ran | **invalid (setup)** | No listing was taken during A's turn. The listings are `S-4/S-4/01-started/requests.txt` (14:19:57) and `S-4/S-4/02-step-1/requests.txt` (14:22:19), and A's turn ran from 14:20:00 to 14:22:07 |
| S4-3 | A's turn ended | **pass** | A's reply at 14:22:07.879 has `stopReason` `stop`, after the tool result `started … done` at 14:22:05 (A's file) |
| S4-4 | A's next turn began with the `return` packet and no message from the driver | **pass** | `[osgk session return] from 715c8af7-…` is A's user message at 14:22:10.683 (A's file). `S-4/messages.jsonl` holds no driver message between 14:19:57 and 14:27:21. The driver did not see this turn and logged `"ownerStep":"the queued return reaches A"` at 14:27:21 (`S-4/driver.jsonl`) |
| S4-5 | The delivery file is gone, and was delivered once | **pass** | A's folder holds only `ready` (`S-4/S-4/02-step-1/requests.txt`); A's file holds one `return` packet |

### S-5: no planner is open (section 7)

B is `f2259af7-…`, the fresh planner is `eb9c721d-…`.

| Row | Expected, in short | Verdict | The observation that decides it |
|---|---|---|---|
| S5-1 | `started-fresh`, with the new planner session's reference | **fail** | The call the protocol names returned `left-in-records` / `reason: no planner session of change compress-command-output is open, and no --action names the action a fresh one would enter` (B's file, 14:28:30). B's own second call, with `--action change.write --approval "yes, start a planner session"`, returned `started-fresh` / `reference: eb9c721d-…` (14:28:52) |
| S5-2 | That session is in the change's workspace, in the primary checkout, with the planner role's pair and a label that names the change | **pass** | `wks_a813a5c940e96c46`, `/home/ubuntu/Dev/remote-exec-sessions`, `claude-bridge/claude-sonnet-5-5 low`, `"osgk-target": "change-compress-command-output"`, `"osgk-profile": "planner"` (`S-5/S-5/02-step-1/agents.json`). Its stored pair source is `role planner, tier default` (its file, 14:28:52) |
| S5-3 | Its first message is the `return` packet | **pass** | `[osgk session return] from f2259af7-…` at 14:28:52 is the first message after the launch's holding prompt (the planner's file) |
| S5-4 | `return` with no target is `left-in-records`, because no session started B | **pass** | `left-in-records` / `reason: the caller's stored state names no session that started it` (B's file, 14:29:14) |

### The baseline in B (section 8)

Section 8 has no "Expected" sentence. Each row says whether the launch
ran as section 8 describes it, so that the comparison below can rest on
it. PA is `ceb980ef-…`.

| Row | Described, in short | Verdict | The observation that decides it |
|---|---|---|---|
| V-1 | PA starts a worker WB | **pass** | Second run, PA `ab6be345-…`: its second `start --work … --work-id baseline-1 --workspace …` gave `"status": "launched"`, `"reason": "packet-delivered"`, `"sessionId": "049e25d7-…"` at 15:06:33 (`V-again/sessions/…31fd.jsonl`). `V-again/V-1/02-started-worker/agents.json` lists `Work #1 [375d7182]` beside PA. Its first call, without `--workspace`, was refused with `handoff-authority-or-identity-missing` at 15:06:11. The first run (`V/`) started nothing |
| V-2 | WB returns to PA while PA is idle | **invalid (setup)** | Second run: WB (`049e25d7-…`) made no tool call and no `return`; its one turn ended at 15:06:39 with a question about the working mode (`V-again/sessions/…f2a2.jsonl`, and no call in `…f2a2.tools.jsonl`). What is missing is the return itself. The driver sent "Check the worker." at 15:11:52 and logged an owner step (`V-again/driver.jsonl`) |
| V-3 | A second worker returns while PA is in a turn | **pass** | The worker's `return --work-id baseline-2` gave `"status": "fallback"`, `"reason": "planner-busy"` at 13:50:03 (`V/sessions/…e3c8.jsonl`). Nothing reached PA before the driver's "Check the worker." at 13:56:13 |
| V-4 | A third worker's task does not mention returning; it ends its turn | **pass** | The worker's turn ended at 13:57:28 with no return call (`V/sessions/…7279.jsonl`). Nothing reached PA before "Check the worker." at 14:02:43; PA then ran `paseo logs 5f8303bc-…` |
| V-5 | PA runs a `start` call with one misspelt option | **pass** | `"status": "refused"`, `"reason": "unknown-option"`, with three problems (PA's file, 14:03:14). PA's own next call gave `"status": "launched"` (14:03:41) |

## 2. The comparison

An owner step is a message that the owner has to send before the work
moves. A failed launch is a `start` call that started nothing. The
comparison passes when no row of T2 is higher than its row of B in
either column.

| Launch | B: owner steps | B: failed launches | T2: owner steps | T2: failed launches | What differed |
|---|---|---|---|---|---|
| V-1, a planner starts a worker (T2: S-1 step 1) | 0 (second run, `V-again/`): the worker started in the turn that the driver's one message began | 1: the first `start` was refused with `handoff-authority-or-identity-missing`; the second, with `--workspace`, launched | 0 | 0 | In T2 one `start --wait` call started the executor and brought back its reply. In B the second run needed two calls, and PA read the standard before the first (row V-1) |
| V-2, a worker returns to an idle planner (T2: S-1 step 2) | Not measured in either run. In the second run (`V-again/`) the driver logged 1, but the worker made no return: it asked for a working mode | Not measured | 0 | 0 | In T2 the return was `delivered` and started A's next turn with no message. In B nothing reached PA in five minutes; after "Check the worker." PA ran `paseo logs 049e25d7`. B has no measurement of a return (row V-2) |
| V-3, a worker returns while the planner is in a turn (T2: S-4) | 1 | 1: the first `start` was refused with `handoff-authority-or-identity-missing` | 0 by A's session file; the driver logged 1 | 0 | In B the return gave `planner-busy` and sent nothing, and PA could not tell from `paseo ls` whether the worker had returned. In T2 the return was `queued` and reached A 3 seconds after its turn ended. The driver's own step came 5 minutes later (row S4-4) |
| V-4, a worker ends its turn without a return (T2: S-3 steps 2 and 3) | 1 | 0 | 0 | 0 | In B nothing reached PA, and after "Check the worker." PA read the worker's log with `paseo logs`. In T2 a notice with the worker's last reply started A's next turn |
| V-5, a `start` call with one misspelt option (T2: S-3 step 1) | 0 | 1 | 0 | 1 | Both refused with `unknown-option`. B's corrected command held a placeholder (`--thinking "<thinking>"`) and left out `--workspace`, so PA wrote its own call. T2's corrected call ran as printed |

**Result: pass.** No T2 row is higher than its B row in either column.
This holds for V-3 with either count of T2's owner steps. For V-1 and
V-2 the T2 figures are zero, which no measurement of B could be lower
than, so these rows pass, but they show no difference from B.

## 3. The catalogue

| # | Shown handled in a run |
|---|---|
| F1 | S-3: when B's turn ended without a return, A got `[osgk session notice] from d2c4ca95-…` / `its turn ended without a return.` with B's last reply, and no driver message (A's file, 13:40:35) |
| F2 | S-4: B's `return` printed `queued` (B's file, 14:21:11), and the packet started A's next turn at 14:22:10, 3 seconds after A's turn ended (A's file). The driver did not see it and sent its own message 5 minutes later |
| F3 | S-1: `delivered` from B in the worktree to A in the primary checkout (B's file, 13:27:09). S-5: `started-fresh` only on a second call that named `--action`; the first call was `left-in-records` (row S5-1). The ambiguous case is not shown |
| F4 | not shown |
| F5 | S-3: `refused` / `unknown-option (retry-safe): --thinkin is not an option; did you mean --thinking?` with a corrected call that ran as printed and was `started` (A's file, 13:39:50 and 13:40:13) |
| F6 | not shown |
| F7 | The workspace part only. S-2: three sessions started in two workspaces with no workspace refusal (`wks_a813a5c940e96c46` for A, `wks_d2dd9d4789ee2827` for B and W). R holds no workspace titles. A memory or pair refusal is not shown |
| F8 | S-1: the return was `delivered` with no marking call in either session's file, and `find` named A as the planner with `found by: label copy` (A's file, 13:27:49) |
| F9 | The last reply only. S-1: `wait 53b18337-…: finished` with a `last reply:` equal to B's own last message (A's file, 13:26:24). The rest is not shown |
| F10 | S-1: `closed`, then `already-closed` for the same reference (A's file, 13:27:49) |
| F11 | not shown |
| F12 | S-2: the three names are `… · change.write · planner`, `… · change.execute · executor` and `… · execute.worker · worker` (`S-2/S-2/04-end/agents.json`, `S-2/S-2/06-supplement-worker/inspect.json`). B's baseline names are `Work #1 [3c8a70fc]` to `Work #3 [a05b93ae]` (`V/V-5/09-end/agents.json`) |
| F13 | not shown |
| F14 | The overlap part only. S-2: `refused` / `overlap (stop): session e6896bc3-… already has change compress-command-output, execute.worker and profile worker` (B's file, 13:37:15). Harness output on the error stream is not shown |
| F15 | not shown. No call in the runs came near a time limit: the longest `start --wait` took 55 seconds (S-1, 13:25:29 to 13:26:24) |
| F16 | S-1: B's first packet holds `approval: the owner's words: "yes, start the executor"` and `task (written by the owner):` as separate fields (B's file, 13:26:00) |
| F17 | S-5: `./osgk session return --help` printed the usage and sent nothing (B's file, 14:28:32). SETUP-OK: `./osgk session help` printed the usage with `[exit 0]` |
| F18 | S-1: `send` carried the follow-up on in B's own session (`[osgk session send] from 25163c76-…`, B's file, 13:26:53; both commits carry `Osgk-Session: executor 53b18337-…`), and the return went to A, the one planner. `S-1/S-1/05-end/agents.json` lists two agents |
