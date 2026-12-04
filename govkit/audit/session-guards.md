# What the old session and dispatch code does

Unverified inventory by a worker (Sonnet 5.5), read from the ten named files of `legacy/bin/` only; no tests or documents were read and nothing was run. Line numbers are those of each file. Counts: section 1 has 10 rows, section 2 has 29, section 3 has 97, section 4 has 3 launch paths (A, B, C), section 5 has 5, section 6 has 27. Where the code gives no reason for a guard it says "not stated". "Paseo" is the session host that the code builds; "Pi" is the agent whose session files it reads.

## 1. What each file is for

| File | Lines | What it does | Hosts / tools known | Needs from the environment |
|---|---|---|---|---|
| session.mjs | 930 | The `osgk session` command: read, find, start, return, send, wait, close, branch, and two internal ones (settled, close-self). It checks a start, launches, delivers packets and closes sessions. | Paseo (through the adapter); Pi session files; git | `PASEO_AGENT_ID`/`PI_SESSION_ID`/`PI_SESSION_FILE`, `OSGK_IDLE_WAIT_MS`, git, `paseo` CLI, `/proc` not used here |
| lib/session-adapter.mjs | 790 | The one module that names Pi or Paseo: finds the caller, reads Pi session records, leaves request files, runs every `paseo` call, launches and verifies sessions. Also reads usage and owner turns from session records. | Paseo CLI, Paseo agent store files, Pi session files, a Pi extension (`pi/session-store.js`), `pi` and `pi-reviewer` providers, grep, git | `PASEO_AGENT_ID`, `PI_SESSION_ID`, `PI_SESSION_FILE`, `PI_CODING_AGENT_SESSION_DIR`, `PI_CODING_AGENT_DIR`, `OSGK_PASEO_CLI`, `OSGK_PASEO_STORE`, `OSGK_PASEO_TIMEOUT_MS`, `PASEO_HOME`, `HOME`, `TMPDIR`, `OSGK_OPENSPEC_CLI`, `OSGK_ADAPTER`; `~/.paseo/agents`, `~/.pi/agent/sessions`, `/proc` |
| lib/session-ops.mjs | 236 | The logic of `start`: option parsing with spelling hints, the launch decision, place from git, the packet text, the target lock wrapper. Pure where it can be. | None named (the code says it names no harness); git | framework catalogue (`load(KIT)`), git |
| lib/dispatch.mjs | 310 | The library of reviewer-dispatch: the isolation decision, guards, packet from structured fields, snapshot of the repository, reading the reviewer's result and writing it into the ledger. | Paseo (`pi-reviewer`), Pi record via the adapter | git, ledger files in the change worktree, `ideas` branch, `OSGK_DISPATCH_*_MS`, `HOME` |
| reviewer-dispatch.mjs | 161 | `osgk reviewer-dispatch <name>`: decides isolation, starts one reviewer session with the packet, polls it, collects, checks and closes it. | Paseo via `session start --profile reviewer` | worktree of the change, `--repo`, env of lib/dispatch |
| lib/model-roles.mjs | 118 | Reads four layers of role files and resolves a profile or key to a model and thinking pair; reads the `session-adapter` setting. | Names `paseo`, `pi` only as the adapter setting values (via ADAPTERS) | `config/model-roles.yaml` in the kit, `$XDG_CONFIG_HOME` or `$HOME/.config/osgk/model-roles.yaml`, `.osgk/model-roles.yaml`, `change/<name>:openspec/changes/<name>/model-roles.yaml` |
| model-roles.mjs | 70 | `osgk model-roles`: prints the resolved pair, checks it against the live provider inventory, prints the adapter setting. | Paseo (inventory) | git, `paseo provider ls/models` |
| lib/target-lock.mjs | 67 | A lock directory per target so one planner session is claimed at a time; re-entrant through an environment token. | None | `OSGK_TARGET_LOCK`, `OSGK_LOCK_WAIT_MS`, `OSGK_LOCK_STALE_MS`, temp folder, git |
| lib/label.mjs | 43 | Parses and prints a session label (mode, target, action…), builds the session name, checks `--owner` words. | None | none |
| session-label.mjs | 38 | `osgk session-label`: shows, sets or clears the calling session's label and name. | Pi/Paseo (through the adapter) | caller reference and session file, the `ready` file of the session's request folder |

## 2. Verbs and entry points

| Command or function | What it does | Called by |
|---|---|---|
| `osgk session read [ref]` (session.mjs:141) | Prints one session: state, label, profile, name, place, pair, last reply, record | agent, owner |
| `osgk session find "<target>"` (150) | Lists a target's sessions and names its planner | agent, other commands |
| `session find` with no target (151, `overview` 179) | Lists ideas and active changes with status and planner | agent, owner |
| `session start` (508 `startMain`; `startRun` 484) | Checks then launches a session | agent; reviewer-dispatch; `return` (fresh); follow-up |
| `startChecks` (223) | All start checks in one pass before any effect | start, branch, return |
| `startEffects` (342) | Workspace, launch, store label, detach, verify, deliver packet, close replaced | start, return |
| `session return` (556 `doReturn`) | Sends a packet to the session that started the caller, or to a target's planner; reopens or starts a fresh planner | agent (worker, reviewer) |
| `session send` (664 `doSend`) | Sends a packet to a session the caller started | agent |
| `session wait` (693 `doWait`, 862) | Waits per reference: finished, running, stalled, failed | agent, owner, start `--wait` |
| `session close` (753 `doClose`) | Closes (rename, stop, archive) a session or the caller | agent, owner, reviewer-dispatch |
| `session close-self` (802) | Detached process: waits for the caller's turn to end, then closes it | doClose |
| `session branch` (812 `doBranch`) | Runs start's checks, then reports it cannot copy a conversation | agent |
| `session settled` (877 `doSettled`) | Runs at the end of a turn: delivers queued packets or sends a notice | the Pi extension (stated in comment 875) |
| `deliverOrQueue` (544) | Queues a packet and sends it when the destination is idle | return, notice |
| `startedUnnamed` (91) | Sessions this session started that no commit names | route commands (R2b O-2) |
| `trailerSessions` (64), `findSessions` (107) | Sessions from commit trailers and Paseo labels | find, start, close, return |
| `workerRecordCheck` (856) | Compares paths a worker's record wrote with those its entries claim | wait |
| `osgk reviewer-dispatch <name>` (reviewer-dispatch.mjs:158) | Decide, packet, start reviewer, follow, collect | review.planning / review.delivery presiding agent |
| `dispatch` (43), `follow` (98), `collect` (121), `closeReviewer` (90) | One call; poll; collect result; close | reviewer-dispatch |
| `--poll` (50) | Continues an open dispatch | agent |
| `decide` (dispatch.mjs:63) | Isolation decision from ledger and git | dispatch |
| `buildPacket` (218), `materialize` (177), `snapshot` (241), `extract` (292), `validate` (304) | Packet, plain-file copies, repo snapshot, result text, format check | dispatch |
| `writeIsolationFacts` (109), `writeReviewLines` (141) | Writes facts and review lines into the drafted review entry | collect |
| `osgk model-roles` (model-roles.mjs:325 `main`) | Resolve and check a pair | owner, agent, start |
| `resolveRoles` (302), `loadRoles` (lib 225), `resolvePair` (258), `adapterSetting` (276) | Merge layers; pair for a role and tier | start, model-roles |
| `withTargetLock` (target-lock.mjs:37) / `claimPlanner` (session-ops.mjs:56) | Take the target lock | start, return, route, workspace find-or-make |
| `osgk session-label [show|set|clear]` (session-label.mjs:124) | Shows, sets, clears the label | agent |
| `parseLabel` (label.mjs:7), `sessionName` (27), `ownerProblem` (37) | Label parse, name, owner words form | session-label, start, close |
| adapter: `launch` (648), `verify` (666), `deliver` (682), `stopAndArchive` (692), `detach` (677), `hostSession` (226), `hostLog` (567), `inventoryHas` (568), `ownerTurnAfterAsk` (433), `askedOwner` (425), `ownerTurnsSince` (407), `usageRecords` (393), `archivedRunning` (455), `archiveTargetWorkspaces` (773), `workspaceRename` (513) | Paseo and Pi operations | session.mjs, dispatch, measure, test-env |

## 3. Refusals and guards

Line numbers marked s- are session-ops.mjs (cited by the file's own line numbers).

| file:line | Code or message | Condition | Failure it answers | Tied to |
|---|---|---|---|---|
| session-ops.mjs:36 | `escalation-not-approved` | tier above default, or named pair stronger than role's, with no `--escalation-approval` | not stated | old ideas (owner approval) |
| session-ops.mjs:39 | `launch-not-approved` | `pair-source owner` with no `--approval` | not stated ("the owner's words are the approval") | old ideas |
| session-ops.mjs:42-43 | `launch-not-approved` (turn) | `--approval` given, but no owner turn since the kit asked (or record unreadable) and pair-source owner or no `--covered-by` | agent supplying the owner's words without the owner answering (decision "owner-stops-by-turn") | Pi/Paseo records; old ideas |
| session-ops.mjs:45 | `launch-not-approved` | neither `--approval` nor `--covered-by` | not stated | old ideas (owner acts table) |
| session.mjs:226 | `bad-option` | `--from-follow-up` reaches checks | not stated | old ideas (follow-ups) |
| session.mjs:227 | `missing-option` | no `--profile` | not stated | generic |
| session.mjs:228 | `missing-option` | reviewer without `--task-file` | reviewer starts with its packet as first prompt | Paseo |
| session.mjs:229 | `bad-profile` | profile not in the catalogue | not stated | old actions |
| session.mjs:231 | `bad-target` | both `--target` and `--title` | not stated | generic |
| session.mjs:234 | `bad-target` | target not `change <name>` / `idea <slug>` lowercase-hyphen | not stated | OpenSpec/old ideas |
| session.mjs:236-237 | `missing-option` / `bad-action` | target without action; action not in catalogue | not stated | old actions |
| session.mjs:239-241 | `missing-option` / `bad-action` | empty title; `--action` with `--title`; title without task file | not stated | generic |
| session.mjs:245-247 | `missing-option` | task file empty or unreadable; `--task-by` not owner/agent | not stated | generic |
| session.mjs:249-252 | `missing-option` | bad `--tier`, `--ceiling` not whole minutes, both approval flags, bad `--pair-source` | not stated | generic |
| session.mjs:258 | `bad-option` | `--key` not a role key or profile not reviewer | not stated | old actions (review keys) |
| session.mjs:261 | `missing-option` | `--model` without `--thinking` or the reverse | not stated | generic |
| session.mjs:264 | `missing-option` | named pair without `--pair-source` | not stated | old ideas |
| session.mjs:265 | `bad-option` | `execute.worker` pair source not owner/orchestration | not stated | old actions |
| session.mjs:268 | `no-profile` | role has no pair | not stated | old ideas |
| session.mjs:272 | `reviewer-provider-missing` | `pi-reviewer` provider not available | a reviewer runs only under it (adapter:563) | Paseo |
| session.mjs:273 | `pair-unavailable` | pair not in live inventory | "nothing is substituted" | Paseo |
| session.mjs:275 | `roles-unreadable` | any model-roles layer unreadable or malformed | every launch refused (K2 D11) | old ideas |
| session.mjs:286 | `adapter-not-built` | adapter not in `['paseo']` | only Paseo is built | Paseo |
| session.mjs:287 | `no-caller-reference` | no `PASEO_AGENT_ID`/`PI_SESSION_ID` | not stated | Paseo/Pi |
| session.mjs:289 | `label-names-another-change` | caller's label is another change | not stated | old ideas |
| session-ops.mjs:147 | `place-not-registered` | folder not in a git checkout | not stated | generic |
| session.mjs:295 | `default-branch-unknown` | origin/HEAD unset and primary detached | not stated | generic |
| session-ops.mjs:174-175 | `place-missing` | change branch has no local branch | not stated | OpenSpec/old ideas |
| session-ops.mjs:177, 180-181 | `place-missing`, `place-not-registered`, `place-ambiguous` | `--place` missing, not a registered worktree, or matches several | not stated | generic |
| session-ops.mjs:190 | `place-not-registered` | planner for a change while primary checkout is off the default branch | not stated | old ideas |
| session-ops.mjs:195-196 | `place-missing` / `place-ambiguous` | no or several worktrees on `change/<name>` | not stated | OpenSpec |
| session.mjs:299-300 | `no-acceptance` | completion worker without a recorded owner yes | completion only after owner acceptance (K2 D9 item 7) | old actions |
| session.mjs:311 | `overlap` | open session with same target, profile, action (unit) | not stated | old ideas |
| session.mjs:316 | `executor-in-turn` | another executor of the change running | only one executor at a time (C6 D9) | old actions |
| session.mjs:318 | `restart-reason-needed` | second executor start under same `--covered-by` with no reason | not stated | old actions |
| session.mjs:323 | `host-memory` | free memory or pressure too low, or settings unreadable | not enough memory for another session | generic (host) |
| session.mjs:325 | `bad-option` | `--direction` not `route <sha>` / `follow-up <id>` | not stated | old ideas |
| session.mjs:330 | `missing-option` | `execute.worker` without `--unit` | not stated | old actions |
| session.mjs:331 | unit packet code | plan's unit packet cannot be composed | not stated | old actions |
| session.mjs:348 | `place-not-registered` | harness project cannot be found or made | not stated | Paseo |
| session.mjs:358 | `place-ambiguous` / `target-busy` / `place-not-registered` | workspace lookup failed or lock busy | not stated | Paseo |
| session.mjs:365 | `place-ambiguous` / `place-not-registered` | no or several harness workspaces on the folder | not stated | Paseo |
| session.mjs:385 | result `uncertain` | launch gave no id and marker search ambiguous | not stated | Paseo |
| session.mjs:390-392 | `place-mismatch`, then stop and archive | session not in intended folder, provider, pair or archived | "not as intended" | Paseo |
| session.mjs:395 | result `uncertain` | packet delivery failed or unknown | not stated | Paseo |
| session.mjs:452-474 | `bad-option`, `default-branch-unknown`, `not-committed`, `no-such-follow-up`, `unconfirmed`, `not-open`, `missing-option`, `bad-action`, `not-built` | follow-up start preconditions | not stated | old ideas |
| target-lock.mjs:13-17, 55 | `target-busy (retry-safe)` | lock held after wait | two planners claiming one target | old ideas |
| target-lock.mjs:27-32, 49-53 | stale lock removed | owner pid gone and lock older than 60 s | not stated | generic |
| session.mjs:558 | `bad-target` | return target not valid | not stated | old ideas |
| session.mjs:559, 561 | `missing-option`, `no-caller-reference` | `--text-file` without `--by`; no caller | not stated | generic |
| session.mjs:598 | `left-in-records` | more than one open planner for target | not stated | old ideas |
| session.mjs:607 | `return-target-needed` | handed-off planner returns with no target | planner was handed work by an unlabelled session | old ideas (D10) |
| session.mjs:617, 621-622 | `left-in-records` | no starter recorded; destination closed/missing; destination in another repo | not stated | generic |
| session.mjs:650, 657 | `left-in-records` | no open planner and no action; fresh start fails checks | not stated | old ideas |
| session.mjs:667-670 | `missing-option`, `bad-target` | send form errors | not stated | generic |
| session.mjs:677 | `not-started-by-caller` | send to a session the caller did not start | not stated | old ideas |
| session.mjs:678-679 | `not-delivered` | destination missing, closed, or in a turn | not stated | generic |
| session.mjs:716 | wait `failed` | session missing | not stated | Paseo |
| session.mjs:721 | wait `failed` | last reply's stop reason is error/aborted | session ended in an error | Pi records |
| session.mjs:730 | wait `failed` and stop | running past its ceiling (minutes) | not stated | generic |
| session.mjs:731 | wait `stalled` | record not grown for 5 minutes | not stated | generic |
| session.mjs:743-751 | `self-close-unverified (owner-action)`, `not-closable (owner-action)` | close on owner's words with no owner turn since the ask | agent closing without the owner's answer | Pi/Paseo records |
| session.mjs:749-750, 773 | `bad-owner-words` | owner words empty, with control characters, or starting `Osgk-` | words adding a label key or commit trailer (label.mjs:35-36) | old ideas |
| session.mjs:782 | `running (stop)` | close a session in a turn without `--after-wait` | not stated | generic |
| session.mjs:784 | `not-closable (owner-action)` | none of close's conditions holds | not stated | old ideas |
| session.mjs:814-819 | `missing-option`, `bad-profile`, `missing`, `not-copyable` | branch form errors; target not caller or idle session started by caller | not stated | generic |
| session.mjs:832 | `cannot-branch` | always, after checks | the harness cannot copy a conversation | Paseo |
| session.mjs:143 | `no-session` | read with no reference and no caller | not stated | Paseo/Pi |
| session.mjs:153 | `bad-target` | find target form | not stated | old ideas |
| session-label.mjs:17, 20, 25, 30 | unknown verb; `no-session`; `session-store-missing`; `bad-label` | verb not show/set/clear; no reference or file; no `ready` file; label shape wrong | not stated | Pi extension (ready file) |
| label.mjs:7-23 | label shape | first key mode; GOVERNED needs target+action; DIRECT scope; OPERATE operation; target `change`/`idea` word | not stated | old ideas |
| model-roles.mjs lib:190-201 | `version-or-roles`, `role-or-tier`, `workflows`, `default-tier-missing`, `tier-value`, `pair-incomplete` | role file malformed | not stated | old ideas |
| model-roles.mjs lib:232-241 | `layer-unreadable`, `layer-malformed`, `setting-invalid`, `duplicate-workflow` | layer reading and merging problems | not stated | old ideas |
| model-roles.mjs lib:259-271 | `no-profile` | unusable layers, unknown tier, no role, cyclic or missing role or tier | not stated | old ideas |
| model-roles.mjs (bin):336-341 | bad call | missing or invalid profile, key, tier, target, model without thinking | not stated | generic |
| model-roles.mjs (bin):347 | exit 1 | no usable pair, or pair not in inventory | not stated | Paseo |
| session-adapter.mjs:570-578 | `inventory-unreadable`, `provider-unavailable`, `model-unavailable`, `thinking-unsupported` | live provider/model/thinking list | "Exact ids only; never an alias or a substitute" (568 comment) | Paseo |
| session-adapter.mjs:683 | `the session is closed` | delivery to an archived session | `paseo logs`/`send` restart an archived agent's process (441-442 comment) | Paseo 0.11.2 |
| session-adapter.mjs:670-673 | verify mismatch | folder, provider, pair or archived differ from intended | not stated | Paseo |
| session-adapter.mjs:783 | workspace kept | primary checkout's only workspace is never archived | not stated | Paseo |
| dispatch.mjs:66-67, 72-75, 90 | `isolation-undecidable (blocked)` | no drafted review entry; first line unreadable; baseline or reviewed commit not the plan/delivery commit; unbounded coverage with isolating reason | decision fails closed | old actions (review.planning/delivery) |
| dispatch.mjs:54 | `baseline-unreadable (blocked)` | no plan or tasks-done commit | not stated | old actions |
| dispatch.mjs:105 | `reviewer-exists (stop)` | open dispatch for same baseline | not stated | old actions |
| dispatch.mjs:178 | `records-unwritten (blocked)` | ideas branch or diff cannot be written as files | reviewer cannot read what it reviews against | old actions |
| dispatch.mjs:236 | `packet-incomplete (stop)` | any packet part empty; no steps; no delivery diff | no reviewer without each part | old actions |
| dispatch.mjs:294-300 | `result-missing`, `result-markers-missing`, `result-blank`, `result-oversized` | final message missing, no marker pair, blank, over 60,000 chars | not stated | old actions |
| dispatch.mjs:305-308 | format problems | line names no step; step has no line; no numbered line | not stated | old actions |
| dispatch.mjs:272-276 | `finalText` null | log begins `[User]` but not with the exact packet | prompt cannot be told from the message | Paseo log format |
| reviewer-dispatch.mjs:37, 39 | bad option / usage | unknown option; not one change name | not stated | generic |
| reviewer-dispatch.mjs:51 | `bad-option` | `--owner-request` not isolated/in-context | not stated | old actions |
| reviewer-dispatch.mjs:75-77 | `failed` record | start refused or uncertain | technical failure | Paseo |
| reviewer-dispatch.mjs:100 | `no-open-dispatch` | `--poll` with none open | not stated | old actions |
| reviewer-dispatch.mjs:107 | `review-lost` | reviewer missing or closed | not stated | Paseo |
| reviewer-dispatch.mjs:112-116 | `review-timeout`, `review-stalled` | 60 minutes, or after 600 s with no log growth for 5 min | not stated | Paseo |
| reviewer-dispatch.mjs:129-143 | `inadmissible` | repository snapshot differs after the review | reviewer is read-only only by provider config plus post-check (dispatch.mjs:257) | old actions |
| reviewer-dispatch.mjs:130, dispatch.mjs:259-265 | `guarded-path flag` | reviewer log reads `~/.config/` or `~/.cache/paseo-windows/` | reviewer reading owner/host files | Paseo; Windows hosts |
| reviewer-dispatch.mjs:150 | `route-unchecked` | catalogue has no `return` route for `review.worker` | not stated | old actions |

## 4. How a worker is launched

**A. Paseo, ordinary session (`session start`, session.mjs:342-406; adapter:648-663).**
1. Checks (`startChecks`, 223-339): profile, target/title, pair, inventory, launch decision, adapter, place, overlap, memory.
2. Model and reasoning: from the roles layers via `resolvePair` (259) or named by `--model --thinking --pair-source`. Passed as `--model <id> --thinking <level>` (adapter:650). `--provider` is `pi` (adapter:558), or `pi-reviewer` for a reviewer (561).
3. Workspace: project and workspace found or made through `paseo project ls/create`, `paseo workspace ls/create --isolation local` (adapter:590-607), under the target lock (session.mjs:356).
4. Call: `paseo run --background --json [--workspace id] --cwd <place> --title "<name> [<marker>]" --provider … --model … --thinking … --label k=v… [--env OSGK_OPENSPEC_CLI=…] <prompt>` (adapter:649-651). The prompt is the holding text `HOLD` (586: "reply only ready"). Labels: `osgk-mode`, `osgk-target`, `osgk-action`, `osgk-profile`, `osgk-started-by` for reviewers (175-180).
5. Failure or timeout on launch: up to two tries; a failed or timed-out call is followed by a list search of titles containing the random marker; one hit is adopted, several or none is `uncertain` (653-662). Each `paseo` call is killed with SIGKILL after 60 s (168-169).
6. Store state: a request file `<tmp>/osgk-session-<uid>/<ref>/<n>.json` that the Pi extension applies at the next event (adapter:46-54; session.mjs:387); labels and name are also copied with `paseo agent update` (188).
7. `paseo agent detach <ref>` (677), then `verify` through `paseo inspect <ref> --json` (666-675); a mismatch runs `paseo stop` and `paseo archive` and refuses (session.mjs:390-392).
8. Packet: `paseo send <ref> --prompt-file <temp file> --no-wait` (adapter:687); the temp folder is deleted afterwards (689). The packet's first line is `[osgk session start] from <caller>`; it carries target, action, repository, branch, commit, place, the owner's words or "covered by", pair, task text, and a line telling the worker how to enter the action (session-ops.mjs:208-229).
9. Result comes back: the worker runs `osgk session return`, which delivers a packet to the starter (session.mjs:556-629) or queues it; at the end of a turn with no return, `settled` sends a "notice" packet (893-918). The caller can also `wait` (693) and read `lastReply` from the Pi record, else `paseo logs <ref> --filter text` (adapter:476-481).
10. Noticed failure: wait returns `failed` for missing session, error stop reason, or ceiling; `stalled` after 5 minutes of no record growth (session.mjs:716-731).
11. Recorded: label and profile in the session's stored state; commit trailers `Osgk-Session`, `Osgk-From`, `Osgk-Target`, `Osgk-Started` (64-106); `owner-asked`, `closing`, `returned`, `waiting-*` marks in the request folder (adapter:697-710).

**B. Paseo, reviewer (`reviewer-dispatch`, reviewer-dispatch.mjs:43-87; dispatch.mjs).**
1. Decide isolation from the drafted review entry and git (dispatch:63-92); in context means no launch.
2. Guard, then write `packet-<n>.md` and `packet-<n>-records/` (the whole `ideas` branch and, for a delivery review, `delivery.diff`) under `<tmp>/osgk-session-<uid>/dispatch-<name>/` (reviewer-dispatch:61-65; dispatch:177-198). Take a repository snapshot (66).
3. Pair: the design's "Review pair" line, else the reviewer role (67-68). Start: `session start --profile reviewer --target change <name> --action review.worker --task-file <packet> --task-by agent [--model … --thinking … --pair-source plan] [--escalation-approval …] (--approval … | --covered-by "<review action> entered…")` (68-69).
4. Launch as in A, with the packet as the first prompt, `pi-reviewer` provider, no stored state, no delivery (session.mjs:383-394).
5. Result: poll `paseo inspect` state and `paseo logs` (text and full) every 5 s (reviewer-dispatch:104; dispatch:254). A result counts only when the session is idle and the final message holds a complete marker pair (110; dispatch:287-290). The final message is read from the Pi record if found, else from the text log before the first `[Thought]` line (dispatch:270-286).
6. Failure noticed: session missing/closed (107), 60-minute timeout or stall (112), no markers/blank/oversized (dispatch:292-302). A call returns `waiting` after 10 minutes with the instruction to run `--poll` (117).
7. Recorded: `dispatch.json` (baseline, reference, state, snapshot, times, pair), `log-<n>.txt`, `result.md`, facts written into the review entry's `## Isolation`, review lines into `## Lines` (reviewer-dispatch:124-141).
8. Close: `session close <ref> --after-wait` (90-93).

**C. Pi without Paseo.** `caller` can return adapter `pi` (adapter:19), but `startChecks` refuses it (`adapter-not-built`, session.mjs:286), and `storeFor` defaults to `paseo` (adapter:547). No Pi launch path exists in these files. Claude Code is not named in any of the ten files.

## 5. How an owner's answer is checked

| Host / source | What is read | How | file:line |
|---|---|---|---|
| Pi session record (also used under Paseo) | Session file `*.jsonl`: `type: message`, `message.role: user`, `timestamp` | `ownerTurnsSince` counts user messages later than a time that are not the hold text and do not begin `[osgk session ` or `# 1. The review contract`; only times are read, never words | adapter:287, 407-418 |
| The kit's ask mark | `owner-asked` JSON in the request folder, key per question (`launch`, `close-<ref>`) | `askedOwner` writes the ask time once; `ownerTurnAfterAsk` passes when an owner turn is later than it, then clears the mark | adapter:425-439 |
| Unreadable record | Same | With no ask outstanding: no pass. With an ask outstanding: pass (owner asked once more, not again) | adapter:436 |
| Which record is "self" | Under Paseo, `PI_SESSION_FILE` may name an older session, so the file whose stored `osgk.session` entry carries the caller's reference is found by folder scan (`cwd` header match, `grep -l -F`); if none, a path that does not exist so the record reads as unreadable | `ownRecordFile`, `selfRecord` | adapter:144-154, 108-139 |
| The words | `--approval` / `--owner-words` text | Form only: non-empty, one line, no control characters, not starting `Osgk-` | label.mjs:37-43; session.mjs:749 |

## 6. Known hard-coded limits

| Limit | Value | file:line |
|---|---|---|
| Each `paseo` call timeout (`OSGK_PASEO_TIMEOUT_MS`) | 60,000 ms | session-adapter.mjs:168 |
| Launch attempts | 2 | session-adapter.mjs:653 |
| Target lock poll / wait / stale | 100 ms / 30,000 ms / 60,000 ms | target-lock.mjs:12 |
| Session name length | 120 | label.mjs:2; session.mjs:790 |
| Wait slice, call, stall, idle wait | 30 s, 10 min, 5 min, 30 s | session.mjs:517 |
| Wait poll step | min(slice, 2000 ms) | session.mjs:705 |
| Idle poll step | 500 ms | session.mjs:540 |
| `close-self` wait and poll | 6 hours; 2 s | session.mjs:803-804 |
| Reviewer: one call | 10 min (`OSGK_DISPATCH_CALL_MS`) | dispatch.mjs:250 |
| Reviewer: stall grace | 600 s (`OSGK_DISPATCH_GRACE_MS`) | dispatch.mjs:251 |
| Reviewer: stall | 5 min (`OSGK_DISPATCH_STALL_MS`) | dispatch.mjs:252 |
| Reviewer: timeout | 60 min (`OSGK_DISPATCH_TIMEOUT_MS`) | dispatch.mjs:253 |
| Reviewer: poll step | 5000 ms (`OSGK_DISPATCH_STEP_MS`) | dispatch.mjs:254 |
| Reviewer result size | 60,000 characters | dispatch.mjs:256 |
| git output buffer in dispatch | 1<<28 bytes | dispatch.mjs:23, 186 |
| Packet last-reply lines from `paseo logs` | last 40 | session-adapter.mjs:480 |
| Reviewer review-line text clip | 100 and 300 characters | dispatch.mjs:149, 153, 157 |
| Packet temp folder / request folder mode | 0700 / files 0600 | session-adapter.mjs:31, 51 |
| grep buffer for record search | 64 MiB | session-adapter.mjs:104 |
| Record header read size | 65,536 bytes | session-adapter.mjs:95 |
| Option-name suggestion, edit distance | distance ≤ 2 | session-ops.mjs:86 |
| Follow-up id pattern | `[A-Za-z0-9][A-Za-z0-9._-]*` | session.mjs:452 |
| Change/idea name pattern | lowercase words joined by `-` | session.mjs:219 |
| Thinking order | minimal, low, medium, high, xhigh, max | session-ops.mjs:21 |
| Guarded paths | `.config/`, `.cache/paseo-windows/` | session-adapter.mjs:565 |
| Request file name width | 15+5+4 digits | session-adapter.mjs:49 |
| Fallback of a reviewer's unreadable `rec.logLength` growth check | any growth resets the stall clock | reviewer-dispatch.mjs:105 |
