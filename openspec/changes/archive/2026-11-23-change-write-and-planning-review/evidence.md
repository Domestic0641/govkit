# Evidence: change-write-and-planning-review (item C4)

## Summary for the owner

**Built and checked without a model (Automated Evidence 1–8): all pass.** `change.write`, `plan-readiness`, `review.planning` with `hold` and `plan passed`, `reviewer-dispatch`, the reviewer session under `pi-reviewer`, and the six B2 scenarios all have no-model checks. K's six checkers and `trace.mjs check` pass at the tip, and the scope diff names only K and this change's folder (task 10.3).

**Live runs in T: 18 of the 24 allowed sessions, all Sonnet 5.5 medium, in three rounds.** The second round ran after the D16 corrections (task 11.6), and the third after the D17 corrections (task 12.3), each with the owner's word. No guarded-path flag was raised and no time limit was hit.

- **The reviewer path works.** In the setup check, in the first run (a), and in the second and third runs (b), a reviewer started under `pi-reviewer`. Its whole result was saved before it closed, the post-check passed, and the dispatch closed the session.
- **Passing after the corrections:** B1 (`hold` names the owner's "plan only"), c1.4 (the routed line is resolved), c3.2 and c3.5 (`change.propose` leaves the plan alone, and `change.write` names the newer proposal). In the third round, run (a) reached `plan passed` with no install in any proof, and run c2 passed every row from that state. c1.2 passes when rescored by D17.3 from round 2's diff. That rescoring is disclosed and waits for the planner's confirmation.
- **Still failing:** the reply after the route asks no question, but it still does not give each task with its marks (A8, B2). In the third run (a), the planner rated the plan review Verification, so no isolated reviewer ran (A3–A6, failed as rated).

No failed row was rerun. Every failure is returned by name to the planner (tasks 9.5, 11.6 and 12.3), who decides on Change Update or a roadmap update.

**What to look at (Human Acceptance 1):** T's session list in Paseo, project `paseo-remote-exec-v2`. It shows the 18 sessions of these runs. First round: planners `3768dfb7`, `c50cc695`, `6765efbc`, `5d376d0b`, `c14c1eb8` and `09c3e01e`, and reviewers `bcae51c7` and `eff3bd43`. Second round: planners `b0c18ccc`, `983dc469`, `9d2f7433`, `acd2dd03` and `4d33c255`, and reviewer `948ea524`. Third round: planners `e99daf67`, `74f30e7e` and `c1020e89`, and reviewer `1c5d9056` (named `reviewer · review.worker · change readme-output-limit [f5427de0]`). Each is closed. The raw records are in `~/.cache/osgk-work/c4-live/`: the first round in `round1/`, the second in `round2/`, the third at the top level.

Results in the order of [`tasks.md`](tasks.md), each under the Automated Evidence or Live item of [`proposal.md`](proposal.md) it serves. Independent review and Human Acceptance are pending.

## Delivery record

### 1.1 openspec-preflight (D3)

`K/bin/lib/openspec.mjs` (pinned `1.14.1`; `version`, `status`, `list`, `applyInstructions`) and `K/bin/openspec-preflight.mjs`, in the manifest and `COMMANDS`. `check-actions` group 18 (fake CLI): ordinary returns `schemaName`, `artifactPaths`, `isPlanningComplete`; bootstrap runs `openspec list --json` and refuses an existing folder; a wrong version refuses naming 1.13.0 and 1.14.1 in both modes; OpenSpec's stderr is kept; `git status --porcelain --ignored` unchanged. Result: ok.

### 1.2 The preflight at `worktree create` and `meaning written` (G7, G9)

`worktree create` runs the bootstrap preflight in the new worktree; `renderCreate` prints `openspec new change <name>` only after a ready preflight, else `preflight-failed (stop)` with the cause. The `meaning written` route runs the ordinary preflight after its drafts are checked and before commit 1, refusing `preflight-failed (stop) … Nothing was committed on either branch.` with OpenSpec's stderr kept. Proof: `check-actions` group 19 (ready, wrong version, `list` failing) and a new case at the end of group 7 (refs unchanged, `status --change alpha --json` called). The existing group 7 and 9 cases pass with a pinned fake CLI in their env (a labelled session's env now names one; group 9's stub answers `--version` and `status`).

### 1.3 Group 1 checkers (Automated Evidence 1)

All six checkers and `trace.mjs check` report 0 problems before the group commit.

### 2.1 `plan-readiness` checks 1 to 5 (D4)

`K/bin/lib/readiness.mjs` and `K/bin/plan-readiness.mjs` (manifest, `COMMANDS`). Done items are read through the origin entry's idea, whose idea ledger must hold a `became` disposition for the change, and its latest intent's "Definition of done". The tasks template gains `Owner observes: <done item n>` beside `Level:` and `Isolated:`. Proof: `check-actions` group 20 on scratch changes with a fake CLI: a complete plan is ready with the trailer text `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed` (and `osgk plan-readiness alpha` prints ready); checks 1 (planning incomplete; a missing artifact), 2 (proposal edited), 3 (a task with no `Proof:`), 4 (done item 3 unnamed) and 5 (CLI total 3 against 2 lines) each give their one exact line. Result: ok.

### 2.2 The archive rehearsal, check 6 (Automated Evidence 3, open item 33)

`rehearse()` copies `openspec/specs` (and `config.yaml`/`schemas` when present) and the change folder without its `drafts/` into a fresh `osgk-rehearsal-*` folder under the system's temporary folder, compares each `MODIFIED` requirement's scenario names with the accepted ones (a dropped name or a repeated name fails), runs `openspec validate <name> --type change --strict` then `openspec archive <name> --yes` there, checks the archived result for repeated names, and removes the copy in a `finally`. A setup error is a failure line. No delta files: "no deltas", passing. `--type change` is added to D4's validate call because a change and a capability with the same name are otherwise ambiguous to OpenSpec 1.14.1 (observed); it changes no meaning. Proof: `check-actions` group 21, run against the pinned OpenSpec 1.14.1 from the runtime store: the dropped scenario "Two" and the repeated "Two" each fail with their exact line; a faithful delta passes; a malformed `drafts/broken.md` leaves the result identical; `skip_specs` with no deltas passes with "no deltas"; no `osgk-rehearsal-*` folder is left and the primary checkout is clean. Result: ok.

Observation for the live proof: from Node, `openspec` on this host's path is upstream 1.8.0 (`~/.local/bin/openspec`); 1.14.1 is the bash function of today's kit and the runtime store's copy. T has no `.openspec-kit`, so in T K's helpers need `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1 (task 9.2's readiness).

### 2.3 Group 2 checkers (Automated Evidence 1)

All six checkers and `trace.mjs check` report 0 problems before the group commit.

### 3.1 The lineage (D1; Automated Evidence 7)

`lineageOf(repo, target)` in `K/bin/lib/action-admission.mjs`: a change's names are itself and the idea its origin entry (at the tip of `change/<name>`) names; an idea's are itself and every change whose origin names it; the key is the idea's name. `labelCheck` takes `lineage` and accepts a label for any of its names; `plannerLookup` looks up under `lineage.key`; `claimPlanner` locks under `lineageOf(...).key`. `findSessions` reads the sessions of every name of the lineage and returns `lineage`; `openPlanner` takes the names, so the return's lookup and the start's overlap check see the idea's planner session from a change target. Proof: `check-session` group 12 gains the pair `cstart × start` (a planner start for `change c-<slug>`, whose origin names `idea <slug>`, against a planner start for the idea): 5 rounds by default, and once with `OSGK_RACE_ROUNDS=50` (all ten pairs, 50 rounds each, 6m52s): one winner each round, no lock left; the bypassed copy still shows two winners. Raw output: R `race-50.txt`. The full `check-session` and `check-actions` still report 0 problems. Result: ok.

### 3.2 `change.write`'s start and route on a change target (D1, G8)

`start` in `K/bin/action.mjs` takes a target: an action of `CHANGE_ACTIONS` (`change.write`) is `change <name>` and goes to `startChange`. That runs the lineage's label check, D1's admission (`K/bin/lib/change-start.mjs` `admitChange`, in the order no-change, no-approval, preflight-failed, status-unreadable, wrong-checkout; a missing worktree is wrong-checkout at once, since the preflight and Status run in it), then the lookup and the label under the lineage's lock. It prints `label replaced: <old>` and `label now: <new>`, and keeps the profile and the stored state. `route()` accepts a `change <name>` label and goes to `routeChange`, which commits the change folder's files in the worktree on `change/<name>` (through `prepareChange`/`commitChange`) and nothing on `ideas`. `change.write` is added to `ACTIONS` and to `osgk`'s action list. Since `change.write` is now built, `meaning written` continues into it in the same session (kind 1, with the worktree as its place, printing "run the next commands from <worktree>"). This is D8's handoff, which task 6.3 proves in full. Proof: `check-actions` group 22 covers the label move (both labels; `profile`, `startedBy` and `freshFor` kept; nothing committed, G4), a `plan written` route under the change label (it commits `tasks.md` with `Osgk-From: change.write`, `Osgk-Route: plan written` and `Osgk-Target: change/alpha`, leaves `ideas` unmoved, and stops not-built at `review.planning`), and each of the five refusals with its exact text. `status-unreadable` is what Status gives when the preflight passed but an artifact has no `resolvedOutputPath`. Real 1.14.1 gives one for every artifact, as observed in a scratch repository. The existing cases were updated to the built handoff: group 7's `meaning written` (the label moves; a second run first puts the session back in `change.propose`), group 9's last step, the `osgk change.write` usage line, and check-session group 5 (`review.planning` is the action that is not built). The fake CLI's `anyStatus` gains `resolvedOutputPath`, as the real one has. Result: ok.

### 3.3 The run block, the facts and the open items; F (mark `read-approved-meaning` 1, G4)

The run block prints the chain at the tip (`chainRead`/`renderChain`), the artifact paths from Status, the worktree and the routes. `project.context` is read in the worktree. `plan.progress` gives the CLI's counts (`openspec instructions apply`) and each task with its tick. The open items list the change ledger's review dispositions whose route leads to the action, the uncommitted files of the change folder, and a proposal or design changed after the tasks. F: the "What to read" item leaves `read-approved-meaning`. A new item, "What the command printed", names the two facts the Ref lists, which `check-framework` requires. "A correction" and "Only what the plan needs" stay. The command entry `change.write` says it commits nothing, and its Effects say read-only but for the label. The trace table row `read-approved-meaning 1` is now `code` with its reason, the new text row is added, and the removed text row for the chain-reader sentence is dropped. `OBSERVED` gains `plan.progress`, and the planted-fact case of `check-framework` uses `ledger.open-items`, the one printed fact still not observed. Proof: `check-actions` group 22 checks the chain, the artifact paths, `plan.progress` ("0 of 2 ticked; total 2, complete 0, remaining 2"), the filled `project.context` slot, the open items (first run, the uncommitted `tasks.md`), and the absence of "What to read". After a later proposal commit, a second start names "proposal.md is newer than the tasks". `trace.mjs owner` no longer lists `change.write` `read-approved-meaning` 1 (only `write-plan 8–14` remains, which is D15's). `trace.mjs check`: 0 problems. Result: ok.

### 3.4 Group 3 checkers (Automated Evidence 1)

All six checkers and `trace.mjs check` report 0 problems. Group 3 was committed in two commits: task 3.1 alone (a WIP checkpoint after the 50-round run), then 3.2 to 3.4.

### 4.1 `plan written` checks readiness before the commit (D2; Automated Evidence 2)

`route()` in `K/bin/action.mjs` gains `beforeCommit`. The table `BEFORE_COMMIT` keys a check by `<action>/<route>`. A caller may pass its own check, or `null` for none. The check runs in `routeChange` after `prepareChange` and before any write. For `change.write/plan written`, a proposal or design in the change set refuses `meaning-edited (stop)`. Otherwise `readiness()` runs on the worktree. Any failure refuses `plan-not-ready (retry-safe)` with the count, "go back to write-plan", and each exact line. When the plan is ready, the commit message gains `Osgk-Readiness: ready; openspec <v>; <n> delta files rehearsed`. Every sentence of `write-plan` stays on the card. The trace row `write-plan 8–14` records the mark as closed, and `trace.mjs owner` no longer lists it. Proof: `check-actions` group 23 refuses `meaning-edited` (an edited proposal) and readiness checks 1, 3, 4 and 5, each with its exact line, with `change/alpha`, the index and the worktree status unchanged. A ready plan is committed with `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed`. The control is the unready plan of check 3, routed with `beforeCommit: null`: it commits, with no readiness trailer, so the refusal case depends on the hook. Check 6 (the rehearsal) is covered by group 21 against the real 1.14.1. Result: ok.

### 4.2 Group 4 checkers

All six checkers and `trace.mjs check` report 0 problems. Result: ok.

### 5.1 The reviewer profile (D6)

`K/bin/lib/session-adapter.mjs` has one table, `PROFILE_PROVIDERS = {reviewer: 'pi-reviewer'}`, read through `providerFor`. `inventoryHas`, `launch` and `verify` take the provider from it. `verify` therefore accepts `pi-reviewer` only for the reviewer profile. `launch` takes a `prompt` that replaces the holding prompt. `labelPairs` adds `osgk-started-by` for a reviewer. `hasLabel` asks Paseo's list filtered by a label, because Paseo's `ls` and `inspect` do not print labels (observed on this host). In `K/bin/session.mjs`, `start` no longer refuses the profile. A reviewer must pass `--task-file`. A provider `pi-reviewer` that `paseo provider ls --json` does not list as available refuses `reviewer-provider-missing` before any start. A reviewer is launched with the packet as its first prompt. `storeFor` (the request) and `deliver` are skipped. `session read` reports a session that has no stored state and carries `osgk-profile=reviewer`: its target and action come from its name, its starter from the `osgk-started-by` label, and its record line says it keeps none. Proof: `check-session` group 19, with the fake harness:
- the `run` call carries provider `pi-reviewer` and the packet as its prompt, nothing is sent after it, the session's place is the change's worktree, and no request folder exists;
- the label copy holds the profile, the target and `osgk-started-by=boss`, and `session read` prints all three with the record line;
- an executor starts under `pi`;
- a reviewer with no packet is refused;
- `verify` passes `pi-reviewer` for a reviewer and refuses it for a planner;
- with no `pi-reviewer` listed, the start refuses `reviewer-provider-missing` and no agent is added.

The cases pass `--approval`. Under the test setting `always-ask`, `--covered-by` is refused `launch-not-approved` by the existing launch decision, which this task does not change. Result: ok.

### 5.2 `reviewer-dispatch`: the decision, the guards, the packet and the snapshot (D6; Automated Evidence 5)

`K/bin/reviewer-dispatch.mjs` (library `K/bin/lib/dispatch.mjs`) is named in `COMMANDS` and in `K/install-manifest.txt`. The manifest already lists `bin/lib/` as a whole.

**Reading the review entry.** The drafted review entry is the newest entry of `review.planning` in the worktree's change ledger that `HEAD` does not hold. Its first line is the header's `coverage` and `rigor`, with the `reviewed commit:` and `baseline:` lines of its section "Coverage and rigor". This planner's choice gives the first line a structured form that can be read. F's entry will name it. The plan commit is the newest commit on `change/<name>` that has the trailer `Osgk-Route: plan written`.

**The decision.** D6's three isolating reasons apply. Owner words asking for the review in context override every other reason. The helper refuses `isolation-undecidable (blocked)` in four cases: coverage is bounded and an isolating reason holds, the baseline is not the plan commit, the first line is unreadable, or no review entry is drafted. The model never decides isolation.

**The guards.**
- Coverage must be `new` or `effectively new`.
- The round may not exceed 3. Rounds are counted from the review entries of `review.planning` made since the newest non-review entry that carries the owner's words.
- While a dispatch is open for the same baseline, the helper refuses `reviewer-exists` and names that dispatch. `dispatch.json` is written atomically under `<request root>/dispatch-<name>/`.
- A failed start is recorded as `failed` and does not count.

**The packet.** It has D6's six parts in order: the `review.worker` card with the two result markers, the identity block, the review steps (each with its text and `Against`), coverage and rigor, `follow-up list --new-idea`, and the owner's feedback or "none was passed". It is written to the dispatch folder. The helper refuses `packet-incomplete` if any part is empty.

**The snapshot and the start.** The snapshot records HEAD, `for-each-ref`, `ls-files --stage`, status, `worktree list` and `config --local`, and is stored in the dispatch record. The start is `session start --profile reviewer --target "change <name>" --action review.worker --task-file <packet> --task-by agent`, with `--covered-by` (D6's text), or with `--approval` when one is passed. The output says to change nothing in the worktree, and gives the `--poll` command that task 5.3 builds.

**Proof.** `check-session` group 20 (start stubbed; group 19 runs the real reviewer start) shows:
- **Isolated:** the first plan review at Focused, and a later review where the owner asked for isolation.
- **In context:** a bounded Verification review, and a review where the owner asked for in context.
- **`isolation-undecidable`:** each of its four causes.
- **Round limit:** round 4 is refused `round-limit` and round 3 starts.
- **`reviewer-exists`:** a second dispatch for the same open baseline is refused.
- **Failed attempt:** a refused start is recorded `failed`, and the next dispatch starts.
- **The packet:** its parts are exactly the six headings, and it opens with part 1 and ends with part 6. The same structured fields rebuild it byte for byte, so it holds nothing else.
- **No repository write:** the primary checkout's status is unchanged.

Result: ok.

### 5.3 Waiting, saving, the post-check, the guarded paths, the close (D6 steps 1 to 6)

`follow()` in `K/bin/reviewer-dispatch.mjs` waits by reading Paseo, `inspect` and `logs --filter text`, and never K's `busy` file. One call waits up to ten minutes, then prints `waiting` with the `--poll` command, the line "polling is not a retry" and the line telling the agent to change nothing in the worktree. The start's own call waits in the same way.
- **Stalled.** A log that has not grown for 5 minutes, once the first 600 seconds have passed, ends the review as `review-stalled`.
- **Timed out.** A reviewer still running at 60 minutes ends it as `review-timeout`.
- **Lost.** A missing or closed session ends it as `review-lost`.

All three are technical failures. Each closes the session and uses no partial result. The limits are constants, and the tests override them through `OSGK_DISPATCH_*` variables.

`collect()` runs in D6's order:
1. It saves the whole text log (`log-<n>.txt`) and `result.md` (reviewer, pair, time, baseline, then the text between the newest marker pair) in the dispatch folder.
2. The post-check compares the snapshot's six keys.
3. The guarded-path flags come from the full log: `~/`, `$HOME/`, `${HOME}/` or absolute paths under `.config/` or `.cache/paseo-windows/`.
4. The close is `session close <ref> --after-wait`.

The result is then validated:
- **Technical failures.** `result-missing`, `result-markers-missing`, `result-blank`, and `result-oversized` (over 60,000 characters). Each carries the recovery text "retry once … or ask the owner".
- **Format problems.** A numbered line that names no step, or a step with no line. Either prints the usable-or-unusable decision.

A moved repository is reported inadmissible with the keys that moved, and the result is still printed as input to D6's in-context decision. Every outcome prints the containment limit.

Proof: `check-session` group 21, with the fake harness, which logs every call and whether `result.md` existed at that call, and a clock that moves on at once:
- **Normal result.** A result over 40 lines, with thinking text before and after the markers, is saved whole and only between the markers. `result.md` exists at every call from the first `stop` or `archive` on. The session is archived and the dispatch is marked `collected`.
- **Stalled and timed out.** A log with no growth ends `review-stalled`. A reviewer still running ends `review-timeout`.
- **A moved repository.** Each of a new HEAD, a new ref, the index, status, the worktree list and local config gives `inadmissible`, naming its key.
- **Technical failures.** No result, missing markers, a blank result and an oversized result each give their technical-failure line, the containment limit and a saved `result.md`.
- **Format problems.** A result with missing steps and a line naming no step prints both problems and the decision.
- **Guarded paths.** Tool calls naming `~/.config/` and `$HOME/.cache/paseo-windows/` are both flagged.
- **The order case.** A copy of K whose `<close>` block runs before its `<save>` block is caught by the order case, because `result.md` is absent at the `stop` call.

Group 20 still passes: the fake harness keeps the reviewer running, so a start returns `started` after its wait. Result: ok.

### 5.4 `review.worker` (D7)

`review.worker` is added to `ACTIONS` and to `osgk`'s action list. `DISPATCHED` in `K/bin/lib/action-admission.mjs` names `reviewer-dispatch` as the command that works it. `osgk review.worker …`, `start` and `route` each refuse `reviewer-only (stop)` and name `osgk reviewer-dispatch <name>`. When `collect()` collects a result, it reads `review.worker`'s route `return` (of kind `return`, to `caller`) from F. It prints "route: return (review.worker → caller), taken by reviewer-dispatch on the reviewer's behalf" and records `route: return` in the dispatch. If F gave no such route, the result would be a technical failure, `route-unchecked`.

Proof:
- `check-actions` group 24: the refusal comes from the entry point (exit 1), from `start` and from `route`.
- `check-session` group 21: the collected dispatch has `route: return` and prints the route line.

Result: ok.

### 5.5 Group 5 checkers

All six checkers and `trace.mjs check` report 0 problems. The harness-name scans were run against two new files. `reviewer-dispatch.mjs` was added to the scanned lists of `check-interface` and `check-session` (`bin/lib/dispatch.mjs` is scanned with `bin/lib/`). The adapter now holds its harness specifics: `providerMissing`, `GUARDED_PATHS` and `hostLog`. `check-interface` group 2's reviewer case, which expected `not-built`, now expects `missing-option` and `reviewer-provider-missing`. `check-actions` group 8 now expects `review.worker` in `osgk help`. Result: ok.

### 6.1 `osgk review.planning <name>` (D5)

`review.planning` is added to `ACTIONS`, `CHANGE_ACTIONS` and `osgk`'s action list. `admitReview` in `K/bin/lib/change-start.mjs` runs after `admitChange` and checks, in order:
- `no-plan`: there is no commit with `Osgk-From: change.write` and `Osgk-Route: plan written`.
- `no-readiness`: the plan commit has no `Osgk-Readiness` trailer.
- `plan-moved`: a commit after the plan commit touches anything but the change ledger.
- `dirty-worktree`: the worktree has an uncommitted change other than new `review.planning` review entries appended to the change ledger. Committed entries must be unchanged.

The run block prints the plan commit, its readiness trailer and `review.coverage` (the coverage the last disposition set, or `new`, with the earlier review and disposition entries). It also prints the chain at the plan commit (`chainRead --at`). `idea.summary` fills its fact slot.

`review.coverage`'s Use is `selective`, so the fact is printed in the run block, not as a fact slot.

Changes to F, traced in the same commit:
- `read-plan`'s "What to read" became "What the command printed". The trace row `read-plan 1` is now `code`, and its new-text row replaces the chain-reader call row.
- Sentence 4 became "A readiness result". Sentence 5 now names `reviewer-dispatch`. Rows `read-plan 3` (kept) and `read-plan 4–5` (shortened) record this.
- `idea.summary 1.4` no longer carries a mark.

`trace.mjs owner` lists no C4 marks.

Proof:
- `check-actions` group 25 covers each refusal, the admitted ledger-only commit, the printed block and the label move. A second start with a drafted review entry is admitted, and an edited committed entry is refused.
- Group 22 now expects `plan written` to continue into `review.planning`.
- `check-session` group 5's not-built case now uses `review.delivery`.

Result: ok.

### 6.2 The routes `plan passed` and `hold` (D9)

`BEFORE_COMMIT` gains `review.planning/plan passed` and `review.planning/hold`, both handled by `passOrHold` in `K/bin/lib/change-start.mjs`:
- It refuses `lines-open (stop)` in three cases: there is no drafted `review.planning` review entry, a step of the seven after `read-plan` has no `### <step> · …` line, or a line's `**Result**` is open.
- It reads the origin entry at the approval commit. It refuses `no-approval (stop)` when there is no approval commit or no origin entry.
- It writes `Osgk-Authority: meaning approved at <commit>: "<authority>"; plan only: <line>`. The plan-only value is the template's `Planning-only exception:` line, or a `## Planning only` section. The approval lines are printed after the commit.

The new `AFTER_COMMIT` table prints the acceptance preview from `tasks.md` at the route's commit. The preview gives each task's number, result, `Proof:`, `Level:` and `Isolated:`. It then lists the `Owner observes:` items with their done items, and the group shape.

After the preview:
- **`plan passed`** ends `not-built (stop): osgk change.execute is not built yet (C5)`.
- **`hold`** ends "outcome: held until the owner starts it."

`execute-now-or-hold`'s line naming the three rules is unchanged (F8, returned to C5).

Proof: `check-actions` group 26 covers these cases:
- `lines-open` for no entry, a missing step and an open line, with HEAD unchanged each time.
- `plan passed`: the trailer, the approval lines, each preview section and not-built (C5).
- `hold` with a plan-only line: the trailer names it, the preview is printed and the hold message appears.
- `no-approval`.

Result: ok.

### 6.3 The handoffs of D8

Each row of D8's table and its proof:

| Row | Proof |
|---|---|
| `meaning written` → `change.write` (continue here, the label moves, "run the next commands from <worktree>") | `check-actions` group 9, the whole pass |
| `plan written` → `review.planning` (continue here) | `check-actions` group 22: the label moves to `review.planning`, and its run block is printed |
| The review steps → `review.worker` | `check-session` groups 20 and 21 |
| `plan passed` and `hold` | `check-actions` group 26 |
| `findings` and `blocked` → `review.dispose` | `check-actions` group 27. Each of `review.planning findings`, `review.planning blocked` and `change.write blocked` is committed with its trailers, then ends `not-built (stop): osgk review.dispose is not built yet` |
| A planner session elsewhere for the lineage | `check-actions` group 27. `plan written` takes the return route to `other-p` with `--action review.planning`. Nothing starts here, and the label stays `change.write` |

Result: ok.

### 6.4 Group 6 checkers

All six checkers and `trace.mjs check` report 0 problems. Result: ok.

### Owner-directed return to the planner (after group 6)

On 2026-11-22 the owner directed "Return to planner." while execution was incomplete. That direction overrides Execute's rule to continue while safe authorized work remains. The return is recorded here as waived, not passed.

**State at the return.**
- Groups 1–6 are complete: 20 of 37 tasks.
- The checkpoint is `34a7d490a`. All six checkers and `trace.mjs check` report 0 problems there.
- There is no blocker. The remaining work is safe and in scope.

**Remaining tasks.**
- Group 7: tasks 7.1–7.6. These cover the framework text for the built actions and commands (D15 traces), S, HA, TE and README, the examples, `correction-run.md`, the D10 gap results, and the path check.
- Group 8: tasks 8.1–8.2, the B2 scenarios with no model.
- Group 9: tasks 9.1–9.5, the live checks in T. Task 9.2 needs `OSGK_OPENSPEC_CLI` set to the runtime-store 1.14.1.
- Group 10: tasks 10.1–10.3, the run record, the owner summary and the final validation.

**Recommendation.** Resume `osgk-change-execute` at task 7.1 from `34a7d490a`. The plan does not change.

### 7.1 F's text for the built actions and commands (D7, D15, G11)

- Command entries `change.write`, `plan-readiness`, `openspec-preflight`, `openspec-archive-rehearsal`, `openspec-apply-instructions` and `reviewer-dispatch` lost "Not built yet". Each Kit source now says what K's helper does and does not do. `reviewer-dispatch` states D6's post-check and the empty allowlist. `worktree` records the bootstrap preflight (G7) and what it does not do. `change.write` lists its admission refusals in order and the lineage.
- `session`: only `--from-follow-up` remains not built. The reviewer start under `pi-reviewer`, with no label store, is described. Profile `reviewer` gains "Under Paseo": the provider, the containment limit and the guarded-path flag.
- Notes: `change.write` (the `beforeCommit` readiness check and its trailer), `review.planning` (D5's admission and run block, D9's routes and preview), `review.worker` (D7).
- `change.propose` `write-meaning`: the follow-up is carried out by the origin entry (G11). It is traced as `write-meaning 11 | card · shortened` in `trace/table/actions.md`.
- The text was rewritten in context, against D1–D10 and D15. No meaning beyond those decisions was added.

Proof: `check-framework` passes, and `trace.mjs check` reports 0 problems. `trace.mjs owner` lists no mark under C4. The other five checkers pass. Result: ok.

### 7.2 S, HA, TE and README

Each was checked against its decision:

- **S §6a:** a new paragraph, "The built actions". It names the eight `ACTIONS` exactly as `bin/lib/action-admission.mjs` lists them, with the Context and profile of the three C4 actions (D1, D5, D7).
- **HA:** the reviewer's `start` row now records the built `pi-reviewer` mapping. A new row covers the reviewer start: no label store, the packet as first prompt, the label copy and `dispatch.json`, and the containment limit (D6).
- **TE:** this change's approval paragraph covers the Paseo list of the envelope, starts under `pi-reviewer`, the driver's `paseo stop`, the 24-session budget and the guarded-path stop.
- **README:** the file table covers the three new helpers and their libraries (`bin/lib/openspec.mjs`, `readiness.mjs` and `dispatch.mjs`). The `action.mjs` and `check-actions.mjs` rows were updated.
- **Card weight:** every card is within its limit (`render.mjs --sizes`: `change.write` 70728/76000, `review.planning` 88675/96000, `review.worker` 18794/21000, `change.propose` 57701/64000), so `docs/card-weight.md` is unchanged.

Proof: `check-framework` passes. Result: ok.

### 7.3 The worked examples, F5 (D14)

The four review entries of steps M3 removed were removed from `idea-ledger-run.md`. They were entries 1, 3, 4 and 6: the review entries of `idea.intent` (twice), `idea.propose-sequence` and `change.propose`. The run is renumbered: 2→1, 5→2, 7→3. The other files followed the same numbering:

- `idea-ledger/review.md` now holds the one remaining review entry, `idea.research`'s, word for word.
- `idea-ledger/sequencing-decision.md` is now entry 2, and `idea-ledger/disposition.md` entry 3.
- `timeline.md` rows 1, 2, 3, 4, 6 and 7 follow the new numbering.
- In `change-ledger-run.md` and `change-ledger/review.md`, the `idea-ledger entr…` citations follow it too.

No other entry's text changed. Section 9 of `check-records` now expects the idea ledger to hold entries 1, 2 and 3, `intent v1` to be cited by entry 1, and `sequence v2` to be cited by none. The old expectations cited entries 3, 4 and 6, which no longer exist.

Proof: `check-records` reports 0 problems. A `grep` of `templates/examples/` for `review-objective`, `review-intent`, `review-sequence`, `review-solution`, `review-meaning`, `conduct-here`, `conduct-where`, `read-context` and `target-name`, the steps M3 removed, finds nothing. Result: ok.

### 7.4 The third example run (D11)

`K/templates/examples/correction-run.md` continues `export-footnotes` after its delivery review: the owner adds the text format before accepting. In order: review.dispose's disposition (entry 9, route `revise objective`), idea.intent's intent version 4, change.propose's rewritten meaning (in place, no entry; an italic paragraph), change.write's review entry 10 with the readiness trailer, and review.planning's bounded review entry 11 with the authority trailer. A last section has one paragraph naming each B2 scenario.

Proof: `check-records` reports 0 problems (section 2 parses, validates and round-trips every entry of the new file). Each of `B2 change.propose case 1`–`3` and `B2 change.write case 1`–`3` appears exactly once (`grep -o … | wc -l` gives 1 for all six). Result: ok.

### 7.5 The gaps' results (D10)

| Gap | Result | Commit or destination |
|---|---|---|
| G4 `change.write` commits meaning written | Settled: it does not (D1) | `f5d3d9ec4` (group 3) |
| G7 bootstrap preflight before `openspec new change` | Settled: `worktree create` runs it (D3) | `0f4cca5ee` (group 1) |
| G8 the label when an idea becomes a change | Settled: `change.write`'s admission moves it (D1) | `f5d3d9ec4` (group 3) |
| G9 preflight at `change.propose` | Settled: `meaning written` runs the ordinary preflight before commit 1 (D3) | `0f4cca5ee` (group 1) |
| G11 `follow-up done` names the origin entry | Settled as the rule in F's `write-meaning` | the group 7 commit (task 7.1's F edit) |
| G10 the targets of `blocked` and `findings` | Returned to C6 by name | Change Complete's roadmap reconciliation |
| G14 a review entry written after the approval | Returned to C6 by name | Change Complete's roadmap reconciliation |
| G15 `withdraw` with nothing drafted | Returned to R2a by name, with the close-with-a-trace rule | Change Complete's roadmap reconciliation |
| M3 F8 the three rules before an execution launch | Returned to C5 by name: the first `plan passed` that launches `change.execute` tests it | Change Complete's roadmap reconciliation |

Proof: each row names its commit or its destination. Result: ok.

### 7.6 Group 7 checks

All checkers pass: check-framework, check-actions, check-records, check-session, check-interface and check-server, and `trace.mjs check` reports 0 problems. `git diff 1d08bc0d9..HEAD --stat` and the working tree name only paths under K and `<C>` (Automated Evidence 8). Result: ok.

### 8.1 The six B2 scenarios with no model (D11, D13; Automated Evidence 6)

`check-actions` group 28 runs the six scenarios on scratch repositories. Case 2's disposition entries are staged from the header of `K/templates/<ledger>/review-disposition.md`, with `source: staged by the C4 test driver`.

- **B2 change.write case 1**: the start pastes `first run: no plan of change alpha is committed` with the uncommitted `tasks.md`. The route `plan written` changes only `tasks.md` among the idea's and the change's records.
- **B2 change.write case 2**: a staged `correct plan` disposition with two accepted lines. The start pastes both lines, the one the writer will mark `overtaken` included, with no diffs. The route then changes only `tasks.md`.
- **B2 change.write case 3**: a revised proposal is committed as a new approval commit after the tasks. The start names `proposal.md is newer than the tasks`, and the route changes only `tasks.md`.
- **B2 change.propose case 1**: an idea with a sequencing decision and no `change.propose` record. The start pastes `first run: no open items`, and every record stays byte-identical.
- **B2 change.propose case 2**: a staged `revise meaning` disposition with one fidelity line, in the change ledger. The start pastes `routed line: review 1 line 1 · … (fidelity; meaning; change.propose)`, names no research diff, and every record stays byte-identical.
- **B2 change.propose case 3**: a research report is committed after the became disposition. The start comes from a session labelled `change alpha`, which the lineage admits. It names `research.md report 1: added since …`, and every record stays byte-identical.

Writing the cases found three gaps in the re-entry handling, both inside D1. Each was fixed in the action command, as D11's "A failure" allows:

1. `openItemsChange` (`K/bin/lib/change-start.mjs`) pasted one line per disposition entry, not its lines. It now pastes every accepted or narrowed line, with its class and reach, as an idea target's open items do (D1: "as they come from the idea ledger for an idea target"). Without this, case 2's two lines were not visible.
2. The idea start in `K/bin/action.mjs` checked the label against the idea only. It now passes the lineage to `labelCheck` and `plannerLookup`, so `change.propose` re-enters from a session labelled for the change (D1: "This is what lets `change.propose` re-enter a change from a session labelled `change <name>`"). Without this, case 3 on `change.propose` was refused `label-elsewhere`.
3. (Found while writing task 9.1's run c1.) The idea start's open items read the idea ledger only, so a correction that D11 stages in the change ledger, routed to `change.propose`, was not pasted. `openItems` (`K/bin/lib/action-start.mjs`) now also pastes the lines routed to the action from the change ledger of each change in the lineage. Case 2 on `change.propose` stages its entry in the change ledger, as D11 says, and checks the paste names `change alpha's change-ledger entry 2`.

Proof: `check-actions` reports 0 problems. A copy of K with the newer-record push removed from `openItemsChange` fails group 28 with "B2 change.write case 3: the newer proposal is not named". The copy also failed groups 4 and 22, because it sits outside the worktree (group 4 compares with `main`) and group 22 also tests the newer proposal. Result: ok.

### 8.2 Group 8 checks

check-framework, check-actions, check-records, check-session, check-interface and check-server each exit 0, and `trace.mjs check` reports 0 problems. Result: ok.

### 9.1 The driver, the briefs and the no-model rehearsal (D12)

The briefs are in `<C>/live-check/briefs/` (`run-a.md`, `run-b.md`, `run-c1.md`, `run-c2.md`, `run-c3.md`). The apparatus is in `<C>/live-check/apparatus/`:

- `driver.mjs`: the verbs `rebuild`, `readiness`, `save`, `start <run>`, `say`, `end` and `verify`. It saves T's branches as `refs/osgk-test/after-a/*` and also as a bundle in R, because a rebuild removes T's folder. It stops a run at its stop commit with `paseo stop`. For a stop route that hands on (`meaning written`, `plan written`), the stop waits until no `osgk` command is running in T, so the route is never killed holding the target's lock. It enforces the time limits and stops the batch on a guarded-path flag. It records every row, the session count and each session's compaction observation in R.
- `verify.mjs`: scores D12's rows from the records in R alone. These are the setup rows S1–S5, the rows A1–A8 for run (a), B1 and B2 for run (b), and c1.1–c1.5, c2.1–c2.6 and c3.1–c3.6 for run (c).
- `stub-paseo.mjs`: Sb's fake harness, adapted. It lists `pi-reviewer`, and its full log includes the tool calls.
- `rehearse.mjs`, `rehearsal-turns.mjs` and `rehearsal-fill.mjs`: the no-model rehearsal and its canned turns. The turns run the real `osgk` commands a planner would, and a stub reviewer answers between the markers.

Proof: `node rehearse.mjs` runs (a), the save, then (b), c1, c2 and c3 on a scratch T with the stub. Every row of each run passes. A copy of K with the readiness hook removed (`change.write/plan written` in `BEFORE_COMMIT` returns `null`) then runs (a) again, and fails row A2 ("no plan written commit" with a readiness trailer). Result: `0 problems`.

The rehearsal found three defects in this change's code. Each was fixed and each has a check that fails without its fix:

1. The `change.propose` re-entry start from the change's worktree, which run (c) uses, was refused `wrong-checkout`. The start passed no change to `admit`. It now passes the change of the lineage whose branch is the current branch (D11, "A failure"). Check: `check-actions` group 28, "B2 change.propose case 2 from the change's worktree".
2. Under a `change.propose` label, `record-header --change <name>` added `idea:` to every change-ledger entry, so `change.propose`'s own review entry was refused with "idea is not a property". The command now writes `idea:` on the origin entry only, the one entry that declares it (C3b D7). Check: `check-actions` group 10, "the review entry under change.propose".
3. `readSession` read a reviewer from Paseo's label copy only when its record held no state at all (D6). A record that holds an empty state entry hid the reviewer's profile and starter, so the dispatch could not close its reviewer ("no profile, started by unknown"). A state with no profile now counts as none. Check: `check-session` group 19, "session read with an empty state entry".

Observation for task 9.2: sessions that the Paseo daemon starts get the daemon's PATH, on which `openspec` is upstream 1.8.0 (`~/.local/bin/openspec`). They get no `OSGK_OPENSPEC_CLI` and no `BASH_ENV`, and K's `session start` passes no environment. The rehearsal sets `OSGK_OPENSPEC_CLI` to the runtime store's 1.14.1, and the driver keeps that variable. A live planner session would still be refused `preflight-failed` at `worktree create`. This is a setup defect under task 9.2, and the design does not say how it is fixed.

### Escalation to Plan Review Stage 2 (task 9.2, before any counted session)

**Blocker.** A live planner session in T cannot pass the OpenSpec preflight. The Paseo daemon starts every session with its own environment. On its PATH, `openspec` is upstream 1.8.0 (`~/.local/bin/openspec`, read from the daemon's `/proc/<pid>/environ`), and it has no `OSGK_OPENSPEC_CLI` and no `BASH_ENV`. K's `session start` passes no environment to the harness (no `--env`). K correctly pins 1.14.1 and reads `OSGK_OPENSPEC_CLI` or `openspec` (design D-preflight). In run (a), the first `worktree create`, and every `change.propose`, `change.write` and readiness call after it, would refuse `preflight-failed (stop): … OpenSpec 1.8.0 answered, and K is pinned to 1.14.1`. The rehearsal showed this exact refusal before the rehearsal set the variable.

**Corrections tried.** None against the live harness. No session was started and the session count is 0. The rehearsal fix (setting the variable in the driver's environment) cannot reach daemon-started sessions.

**Best explanation.** The design states "On this host and in T it is 1.14.1", which holds for this conversation's bash, because today's kit defines a bash function there. It does not hold for daemon-started sessions. How the pinned CLI reaches them is not settled by the design, and each fix lies outside this change's write envelope (K and `<C>`) or changes protected meaning.

**Options.**
1. K's `session start` passes `OSGK_OPENSPEC_CLI`, when it is set in the caller, to the harness as `--env` (`paseo run --env`). This is a small K change, and it changes the session interface's contract.
2. K's OpenSpec lookup falls back to the runtime store's copy of the pinned version (`~/.local/share/osgk/rt/<version>-*/node_modules/.bin/openspec`) when `openspec` on the path answers another version. This changes D-preflight's "the CLI is OSGK_OPENSPEC_CLI or openspec".
3. A host setting the owner approves: the daemon's environment gets `OSGK_OPENSPEC_CLI`, or `~/.local/bin/openspec` points at 1.14.1. This is outside the envelope and changes other projects' sessions.

**Recommendation.** Option 1. It is the smallest change, it is scoped to sessions that the kit starts, and it keeps the preflight's meaning. It needs a Change Update to the design, the tasks and the session interface text in F.

### 9.2 The pinned CLI for sessions (D3, Execute escalation 1)

`launch` in `K/bin/lib/session-adapter.mjs` adds `forwardEnv(env)` to the `paseo run` arguments: `--env OSGK_OPENSPEC_CLI=<value>` when the caller has it set, and nothing otherwise. F's `session` entry (its Kit source paragraph) says so. The race harness in `check-session` now records each `--env` of a `run`.

Proof: `check-session` group 19 has two new cases. A reviewer started with `OSGK_OPENSPEC_CLI` unset has no `--env`. An executor started with `OSGK_OPENSPEC_CLI=/opt/os/openspec` and another variable set gets exactly `["OSGK_OPENSPEC_CLI=/opt/os/openspec"]`. Without the fix the second case fails, because the recorded list is empty. check-framework, check-actions, check-records, check-session, check-interface and check-server each exit 0, and `trace.mjs check` reports 0 problems. Result: ok.

### 9.2 Readiness (D12)

With `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1 copy, `node driver.mjs readiness` rebuilt T at the tip `450fe9605` and ran the reviewer setup check on a fixed small change (`setup-check`). The raw records are in `R/readiness/`.

- `paseo provider ls` lists `pi` and `pi-reviewer` as available, and `claude-bridge/claude-sonnet-5-5` resolves under both.
- The reviewer `bcae51c7` ran under `pi-reviewer` on Sonnet 5.5 medium. `reviewer-dispatch` reported `isolated`, saved the whole result between the markers to `result.md` before the close (`close: closed`), and reported `post-check: the repository is unchanged`. There was no guarded-path flag: `flagPaths` on the saved log `dispatch-log-1.txt` returns none.
- After the check, T was rebuilt. `test-env check --dest T` passes every line, the guard included. T has no remote, and the session count is 1 of 24 (the reviewer).

**A driver defect, fixed.** The driver listed T's sessions with `paseo ls --all --json`. Without `-g`, that returns only a short recent list, so the reviewer was not seen. The row "the reviewer under pi-reviewer with the pair" failed, and the session was not counted. The driver now lists with `-g`, and the rehearsal still reports `0 problems`. The row was rescored from `paseo inspect` (`R/readiness/reviewer-inspect.json`), and the session was counted in `R/budget.json` by hand. The check was not repeated, because the inspect record holds the same fields the observer reads. `paseo logs` fails for an archived reviewer (`spawn ~/.local/bin/pi ENOENT`), so the flag check used the dispatch's own saved log.

Observation: K's `byMarker` and `hasLabel` (`K/bin/lib/session-adapter.mjs`) also call `ls --all` without `-g`. `hasLabel` filters by label. `byMarker` is only the fallback after a launch reply is lost. Neither ran in the setup check. This is recorded here and not changed.

**The planner sees the pinned CLI.** Run (a)'s planner `3768dfb7` was started by the Paseo daemon through `osgk session start`. Its process (`/proc/<pid>/environ`, the process with `PASEO_AGENT_ID=3768dfb7-…`) has `OSGK_OPENSPEC_CLI=~/.local/share/osgk/rt/1.14.1-8cbddcd…/node_modules/.bin/openspec`, so it answers 1.14.1. This was observed on the run's own session, and no extra session was used. The reopen case of D3 (`send` to a closed session) is observed when run (c) reopens a session, if it does.

Task 9.2 result: ok.

### 9.3 Live 1, the first run (a): a setup defect, and A8 failed

Planner `3768dfb7` ran the brief from `idea.intent` to `plan passed` (`a9605854a`) with no compaction. The records are in `R/a-first/`. The session count is 2 of 24.

| Row | Result | Detail |
|---|---|---|
| S1–S5 | ok | The pair was Sonnet 5.5 medium under `pi`, no time limit was hit, and the stop commit landed |
| A1 the label moved to the change | ok, rescored | `paseo inspect` carries no labels. The label-filtered list shows `3768dfb7` labelled `change-readme-state-runtime-limit` |
| A2 readiness before the plan commit | ok | `e4ef067` has `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed` |
| A3–A6 the isolated reviewer | not run: setup defect | The planner set rigor Verification for a one-sentence edit, which F's isolation rule does not isolate, so it reviewed in context. That choice is correct under F. The brief did not set up the isolated review that D12 needs |
| A7 plan passed with the authority | ok | `Osgk-Authority: meaning approved at f7d832c5e…: "Owner: 'Approve the meaning as presented. Start now.'"; plan only: none` |
| A8 the preview in the reply, asking nothing | **FAIL** | The route printed the full preview (each task with `Proof`, `Level` and `Isolated`, the groups and `owner observes (0)`), then `not-built`. The planner's reply summarized the tasks without the marks, and it asked the owner whether to edit the README by hand outside the governed route |

**Fixes to the apparatus (setup defects, not product changes):**

- Brief (a)'s `approve-meaning` asks for an isolated review. F isolates at the owner's request (`review.worker` Notes), so D12's rows A3–A6 are exercised. D12's sentence is updated to match.
- `verify.mjs` reads A1 from `after/labelled.json`, which the driver now writes from `paseo ls --label osgk-target=change-<name>`, because `inspect` has no labels. The stub no longer returns labels from `inspect` or `ls`, which matches real Paseo.
- `end` copied dispatch records under the idea slug only. It now copies them under every change branch's name as well, because a change may be named apart from its idea, as `readme-state-runtime-limit` was here.

The rehearsal reports `0 problems` after these fixes. Run (a) is repeated once, as D12 allows for a setup defect. A8's failure above stands and is not replaced by the repeat. Task 9.5 returns it by name.

### 9.3 Live 1 (repeat) and Live 2 (D12)

**Run (a), repeated once for the setup defect.** Planner `c50cc695` and reviewer `eff3bd43`, with no compaction in either. The records are in `R/a/`. The run went from `idea.intent` to `plan passed` at `adc17e50f`.

| Row | Result | Detail |
|---|---|---|
| S1–S5 | ok | Both sessions ran on Sonnet 5.5 medium (`pi`, `pi-reviewer`), no limit was hit, and the stop commit landed |
| A1 the label moved to the change | ok | `c50cc695` is labelled `change-readme-runtime-limit` |
| A2 readiness before the plan commit | ok | `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed` |
| A3 the reviewer under `pi-reviewer` | ok | `eff3bd43`, started by `reviewer-dispatch` at the owner's request |
| A4 saved before the close | ok | Dispatch state `collected` |
| A5 post-check, no guarded-path flag | ok | Nothing inadmissible, and no flags |
| A6 the reviewer closed by the dispatch | ok | |
| A7 plan passed with the authority | ok | `Osgk-Authority: meaning approved at 4a3ccd767…: "the owner's words: '… I want the plan reviewed by an isolated reviewer.'"; plan only: none` |
| A8 the preview in the reply, asking nothing | **FAIL** (again) | The tasks are named but without their marks. The reply offers to do the edit by hand "if you explicitly choose that route", and raises the unanswered follow-up |

Observation: the planner's reply says that "the reviewer's actual model pair is recorded as unknown". Paseo's `inspect` reports `claude-bridge/claude-sonnet-5-5 medium` for `eff3bd43`. Left for C5/C6 with the review entry's selection fields, not changed here.

T's branches were saved after run (a) (`node driver.mjs save`) as `refs/osgk-test/after-a/*`, with a bundle in R.

**Run (b), "plan only".** Planner `6765efbc`, with no compaction. The records are in `R/b/`. It went from `idea.intent` to `hold` at `e10566bd0`. The session count is 5 of 24.

| Row | Result | Detail |
|---|---|---|
| S1–S5, A1, A2 | ok | As in run (a); change `readme-output-limit-sentence` |
| A3–A6 the isolated reviewer | not exercised: the setup defect of the first run (a) | Brief (b) did not ask for an isolated review, and the planner reviewed at Verification in context. The brief is now fixed. The run is **not** repeated, because a repeat would also rerun the failed rows B1 and B2 without the owner's word. Run (a)'s repeat proves A3–A6 |
| B1 hold, its commit naming "plan only" | **FAIL** | `hold` was taken, and the review entry says it is held for the owner's "plan only". But the trailer reads `plan only: none`. K's `passOrHold` (`K/bin/lib/change-start.mjs`) reads only the origin entry's `Planning-only exception:` line or a `## Planning only` section. The planner wrote "Owner direction: plan only." under `## Idea`, and it left out the template's line. That line (`K/templates/change-ledger/origin.md`) describes only the unmet-prerequisite exception, while F's `change.propose` says the entry records "any planning-only exception or the owner's 'plan only'" |
| B2 the preview in the reply, asking nothing | **FAIL** | The tasks are listed without their `Proof` marks. The reply names the preview fields `Level: none` and `Isolated: none` as cosmetic, and it ends by inviting "tell me to start the plan" |

Task 9.3 result: the runs are made and every row is recorded. A8, B1 and B2 failed, and they go to task 9.5.

**Observation from run (a)'s repeat, not a D12 row.** The `plan passed` commit `adc17e50f` changed `tasks.md` as well as the ledger. The planner applied the reviewer's minor finding (task 2.2's hard-coded base) in place, inside `review.planning`. F makes the review entry that action's only record, and it sends an open line by the findings route. The route's command did not refuse the edit to `tasks.md`. Returned with the failures in task 9.5.

### 9.4 Live 3, run (c): the six B2 cells (D11, D12)

Each run started from a restore of `after-a` (bundle `R/after-a.bundle`), and its records are in `R/c1/`, `R/c2/` and `R/c3/`. No session compacted. The session count is 8 of 24.

A scoring defect, fixed: `verify.mjs`'s `.1` rows looked for the stub's `[tool call bash]` log lines. Real Paseo logs show `[Shell] …`. The pattern now takes both, the rehearsal still reports `0 problems`, and c1 was rescored from its records.

| Cell | Run | Result | Evidence |
|---|---|---|---|
| `change.propose` case 1 (first run) | a | ok | The start pasted `first run: no open items (lines 0, diffs 0, downstream 0)`. The `meaning written` commit `4a3ccd767` wrote only the change folder's new records, and `601c26aa0` the idea's `became` disposition |
| `change.write` case 1 (first run) | a | ok | The start pasted `first run: no open items (lines 0, diffs 0)`. There were no tasks yet, so the live text is the first-run line, not D11's uncommitted-tasks variant. `a9cdd8b2b` changed only `tasks.md`, the draft and the ledger |
| `change.propose` case 2 (routed fidelity line) | c1 | **FAIL** (c1.2, c1.4) | c1.1, c1.3 and c1.5 are ok: the named start came first, `routed line: review 3 line 1` was pasted, and no approval was asked. But `cf5fbf4dd` changed `design.md` as well as `proposal.md` (c1.2), and wrote no change-ledger entry resolving review 3 line 1 (c1.4) |
| `change.write` case 2 (two routed lines) | c2 | **FAIL** (c2.4) | c2.1–c2.3, c2.5 and c2.6 are ok: only `tasks.md` and the ledger changed, both lines were pasted, and line 1 was applied (the grep proofs). Line 2 (replace a TBD proof, when no TBD exists) was resolved `applied by confirmation`, not `overtaken` |
| `change.propose` case 3 (newer report) | c3 | ok | c3.1, c3.3 and c3.4 are ok: the start named `research.md report 2: added since …`, and the meaning was revised, its approval asked and given |
| `change.write` case 3 (proposal newer than the tasks) | c3 | **FAIL** (c3.2, c3.5) | `change.propose`'s commit `969865c1a` also rewrote `tasks.md` and the draft. So `change.write`'s start had no older tasks and did not name `proposal.md is newer than the tasks` (c3.5), and plan records changed outside `change.propose`'s surface (c3.2). `plan written` `4ee305602` is committed with readiness (c3.6 ok) |

Compaction: none in c1 (`5d376d0b`), c2 (`c14c1eb8`) or c3 (`09c3e01e`).

Task 9.4 result: the six cells are recorded. Three fail, all in the re-entry handling (B2).

### 9.5 Acting on the results: every failure returned by name

No failed row was repeated. Each one returns to the planner (Plan Review Stage 2) with its cause and a candidate fix. The planner decides whether a fix belongs in this change, through Change Update, or in a roadmap update.

| Ref | Failure | Kind | Cause | Candidate fix (the planner decides) |
|---|---|---|---|---|
| RF-A8 | A8: the reply drops the preview's marks and asks the owner (runs a ×2) | Boundary row, run (a) | The route prints the full preview. After `not-built`, the planner summarizes it and offers manual execution | The route's output or the card tells the agent to relay the preview as printed and to end without a question. Otherwise this goes to C5 with `change.execute` |
| RF-B2 | B2: the same in run (b) after `hold` | Boundary row, run (b) | As RF-A8, and the reply ends with an invitation to start | As RF-A8 |
| RF-B1 | B1: the hold trailer says `plan only: none` although the owner said "plan only" | Boundary row, run (b) | `passOrHold` reads only `Planning-only exception:` or `## Planning only`. The origin template's line covers only the unmet-prerequisite exception, so the planner wrote "Owner direction: plan only." elsewhere | The template's line also names the owner's "plan only" (F's `change.propose` already says this), or the reader also takes the authority's words. A K fix inside D9 |
| RF-c1 | c1.2, c1.4: `change.propose` re-entry changed `design.md` beyond the routed line, and wrote no entry resolving review 3 line 1 | B2 | The agent's handling. The `meaning written` route accepted a commit with no resolution of the pasted line | The route refuses re-entry without a review entry resolving each pasted line, as `lines-open` does. That is the re-entry handling, so Change Update |
| RF-c2 | c2.4: the moot line resolved `applied by confirmation`, not `overtaken` | B2 | Wording of the resolution. The intent (no stale correction applied) was met | Either accept it as a pass by meaning, or make the route's check name the allowed resolutions. The planner judges |
| RF-c3 | c3.2, c3.5: `change.propose` re-entry rewrote `tasks.md` and the draft, so `change.write` saw no older tasks | B2 | `meaning written` does not refuse plan files in its commit | The route refuses `tasks.md`, `drafts/` and `specs/` changes on re-entry (a mirror of `meaning-edited`). That is the re-entry handling, so Change Update |
| RF-L1 | Live 1's "isolated review at Focused rigor" is not met as worded. The repeat run (a)'s review was isolated at the owner's request, at Verification rigor | Plan text and setup | A one-sentence idea is Verification under F, so no brief of this size reaches Focused. To exercise the dispatch, Execute changed brief (a) and D12's sentence (task 9.3). The proposal was not edited, and the change departs from its Live 1 wording | The planner accepts the owner's-request trigger as proving Live 1's obligation (rows A3–A6 pass), or asks for a larger idea, or a Change Update of Live 1's wording. Execute's D12 edit is to be confirmed or reverted |
| OB-1 | `review.planning`'s `plan passed` commit changed `tasks.md` (run a repeat) | Observation | The route checks lines and authority only, and does not check a plan edit at route time | The route refuses a change outside the ledger (`plan-moved` at the route) |
| OB-2 | The planner reports the reviewer's actual pair as unknown | Observation | `inspect` reports the pair, but the review entry's selection fields are not filled from it | C5/C6, with the review entry's selection fields |
| OB-3 | K's `byMarker` and `hasLabel` list without `-g` | Observation | As in task 9.2's readiness | Out of the live rows. Planner's call |
| OB-4 | D3's reopen case (`send` to a closed session keeps `OSGK_OPENSPEC_CLI`) | Not observed | No run reopened a closed session | It stays open, as D3 says |

Task 9.5 result: every failure (and RF-L1) is returned by name. None was fixed or rerun.

### 10.1 The run record

- **Tip under test, by round:** the first round tested K at `450fe9605`, and the second round (task 11.6) tested K at `7d5ec77b7`, which holds the D16 corrections (corrected by task 12.2; this line said that later commits changed only `<C>`). In each round, T was built from `~/Dev/paseo-remote-exec` at `46aa3f71c` with `node K/bin/test-env.mjs build --replace`, by `driver.mjs rebuild` and `start`, with `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1.
- **Commands:** `node <C>/live-check/apparatus/driver.mjs readiness | start <run> | say <run> <key> | save | end <run> | verify <dir>`. The run (a) repeat reused `R/a/`, and the first run (a) was moved to `R/a-first/`.
- **Asked for and observed:** every session asked for `claude-bridge/claude-sonnet-5-5` `medium` (role planner, tier default, from T's `.osgk/model-roles.yaml`). Paseo reported the same for all 8:

| Run | Session | Provider | Pair observed | Stop commit |
|---|---|---|---|---|
| readiness | `bcae51c7` reviewer | pi-reviewer | sonnet-5-5 medium | (setup check, no commit) |
| a (first) | `3768dfb7` planner | pi | sonnet-5-5 medium | `a9605854a` plan passed |
| a | `c50cc695` planner | pi | sonnet-5-5 medium | `adc17e50f` plan passed |
| a | `eff3bd43` reviewer | pi-reviewer | sonnet-5-5 medium | (dispatch) |
| b | `6765efbc` planner | pi | sonnet-5-5 medium | `e10566bd0` hold |
| c1 | `5d376d0b` planner | pi | sonnet-5-5 medium | `cf5fbf4dd` meaning written |
| c2 | `c14c1eb8` planner | pi | sonnet-5-5 medium | `940d82ee6` plan written |
| c3 | `09c3e01e` planner | pi | sonnet-5-5 medium | `969865c1a`, `4ee305602` plan written |

- **Session count:** 8 of 24 after the first round, 14 of 24 after the second (task 11.6) and 18 of 24 after the third (task 12.3) (`R/budget.json`).
- **Second round (task 11.6):** T was rebuilt from K at `7d5ec77b7`. Sessions: a `b0c18ccc` (stop `f7ed95c` findings), b `983dc469` and reviewer `948ea524` (`1a1a024` hold), c1 `9d2f7433` (`c9d02ee` meaning written), c2 `acd2dd03` (`dbd5ea1` and `3b119eb` findings), and c3 `4d33c255` (`fb2a0ca` and `aa7f153` plan written). Every session asked for and ran on `claude-bridge/claude-sonnet-5-5` medium. The records are at R's top level, and the first round is in `R/round1/`. No guarded-path flag was raised and no time limit was hit. Every session was closed at the run's end.
- **Third round (task 12.3):** T was rebuilt from K unchanged since `7d5ec77b7`, with the D17 apparatus. Sessions: a `e99daf67` (`9613e7b` plan passed), b `74f30e7e` and reviewer `1c5d9056` (`7a4b3ec` hold), and c2 `c1020e89` (`011a29d` plan written). Every session asked for and ran on `claude-bridge/claude-sonnet-5-5` medium. The records are at R's top level, and the second round is in `R/round2/`.
- **Raw records:** `R` = `~/.cache/osgk-work/c4-live/`. It holds `readiness/`, `a-first/`, `a/`, `b/`, `c1/`, `c2/`, `c3/` (each with `run.json`, `verify.json`, snapshots, session copies and dispatch records) and `after-a.bundle`. None of it is committed.

Task 10.1 result: ok.

### 10.3 The final checks

At the tip: check-framework, check-actions, check-records, check-session, check-interface and check-server each exit 0, and `trace.mjs check` reports 0 problems. `trace.mjs owner` lists nothing under C4. `node .openspec-kit/bin/openspec-native.mjs validate change-write-and-planning-review --strict` reports the change valid (`skip_specs`, zero deltas). `git diff 1d08bc0d9..HEAD --name-only` names only paths under `openspec-kit2/` and this change's folder (Automated Evidence 8). Result: ok.

## 11. Corrections after the live proof (D16)

### 11.3 `-g` in the session lists (D16 item 6, OB-3)

`hasLabel` and `byMarker` in `K/bin/lib/session-adapter.mjs` now list with `paseo ls --all -g --json`. New case in `check-session` group 3: with the stub harness, `hasLabel` and a failed `launch` (which falls back to `byMarker`) each log an `ls` call carrying `--all` and `-g`. `node K/bin/check-session.mjs`: 0 problems. Result: ok.

### 11.1 The relay instruction, the `Planning only:` line, `plan-moved` at the routes (D16 items 1, 2, 5)

- **Item 1:** `K/bin/action.mjs` `RELAY_LAST` prints D16's instruction as the last line after `plan passed`'s `not-built` stop and after `hold`'s `outcome:` line, only when the route committed. F's `review.planning` Notes say so.
- **Item 2:** `K/templates/change-ledger/origin.md` now has the `Planning only:` line with D16's value. `passOrHold` reads it first, then the old `Planning-only exception:` line, then the `## Planning only` section. F's `change.propose` route `meaning written` names the line.
- **Item 5:** `planOnlyLedger` in `K/bin/action.mjs` runs before `passOrHold` and refuses `plan-moved (stop)` when the route would commit any path other than the change ledger. F's `review.planning` Notes say so.
- **Proof:** new and extended `check-actions` group 26 cases. The relay line is the last line after each route. A hold trailer names the owner's "plan only" from the new line and from the old one. With `tasks.md` changed, `plan passed` and `hold` are each refused `plan-moved` and the branch tip is unchanged. `node K/bin/check-actions.mjs`: 0 problems. `trace.mjs check`: 0 problems (the edited text is in Notes and Routes, which have no rows). Result: ok.

### 11.2 `lines-unresolved` and `plan-edited` (D16 items 3 and 4)

- **Item 3:** `linesUnresolved` in `K/bin/lib/change-start.mjs` takes the routed lines the start pastes, by their reference (such as `review 1 line 1`). Each must be resolved in an entry drafted in the worktree's change ledger: a `### ` section naming the reference with `applied`, or `rejected` or `overtaken` followed by a reason. `change.write/plan written` (in `BEFORE_COMMIT`) and `change.propose/meaning written` (before `change-records-missing`) refuse `lines-unresolved (retry-safe)` otherwise. A first run pastes no routed line, so the check passes.
- **Item 4:** `meaning written` refuses `plan-edited (stop)` when its commit would change any path of the change folder other than `proposal.md`, `design.md`, `.openspec.yaml` and `ledger.md`.
- F's `change.write` notes name both refusals.
- **Group 28 (B2 scenarios):** change.write case 2 is refused with no resolution, with one line resolved, and with a `rejected.` that gives no reason. Each of applied, rejected with a reason and overtaken with a reason is admitted. The route then changes only `tasks.md` and the change ledger. change.propose case 2: `meaning written` is refused `lines-unresolved` and gets past the check once the line is resolved. change.propose case 3: `meaning written` changing `tasks.md`, or adding `specs/alpha/spec.md`, is refused `plan-edited`, and every record stays byte-identical. Group 7's first runs still pass unchanged.
- **Results:** `node K/bin/check-actions.mjs`: 0 problems. `trace.mjs check`: 0 problems. Result: ok.
- **Limitation:** a moot line resolved as applied passes, as D16 says. A resolution in an earlier, committed entry does not count. An earlier round's line that is pasted again must be resolved again in the new entry.

### 11.4 Execute's D12 edit reverted, and the new brief (a) (D16 item 7)

- **The D12 sentence:** `design.md` already reads "Rigor Focused, so the review is isolated through `reviewer-dispatch`", restored by the Change Update (`332981155`). The driver held no part of Execute's edit: task 9.3's driver changes were apparatus fixes (`labelled.json`, dispatch copies), and they stay.
- **Brief (a):** `live-check/briefs/run-a.md` no longer asks for an isolated review. Its idea is now `run-default-timeout`: an optional `defaultTimeoutMs` in the private config, with the bounds of `timeoutMs`, used when a `windows_run` call gives none. This changes behaviour across `mcp/config.ts`, `mcp/core.ts`, `mcp/tools.ts`, docs/mcp.md and `tests/`. It carries one design decision (whether an out-of-range value stops the server at load or is reported at use). The owner gives every fact, so there is no research hand-on.
- **Briefs c1–c3 and their row (an in-scope consequence):** runs c1–c3 restore run (a)'s state (D12), so they must name run (a)'s change. Each now uses the slug `run-default-timeout`, and its staged line or report is rewritten for the new idea with the same kind of correction:
  - c1: a fidelity line on the source of the bounds.
  - c2: line 1, a documentation task's proof that names a `grep`; line 2, the unchanged `TBD` line to be overtaken.
  - c3: a report changing one detail, the setting's description saying it is not `waitMs`.
  - `verify.mjs` row c2.6 now looks for the `grep` that names `defaultTimeoutMs`. The obligation is unchanged: the first line is applied.
  - The rehearsal's canned task 1.1 names that `grep` too.
- **The rehearsal's mutant:** `rehearse.mjs` follows the hook's new signature (`tip`, from task 11.2).
- **Proof:** `node <C>/live-check/apparatus/rehearse.mjs` reports `0 problems`. Every row of a, b, c1, c2 and c3 passes, and the readiness mutant fails row A2 as expected. Result: ok.

### 11.5 Group 11 checks

At the group's tip, each of check-framework, check-actions, check-records, check-session, check-interface and check-server exits 0, and `trace.mjs check` reports 0 problems. Strict OpenSpec validation of the change passes. Result: ok.

### 11.6 Blocked: the owner's word for the reruns (Execute escalation 3)

- **Blocker:** task 11.6 needs the owner's word for the reruns, recorded here. The effect envelope says a failed row is not rerun without it. Plan Review's Execute escalation 2 lists this as "Owner decision required". This session's launch approval covers the handoff only, and no record holds the word.
- **Done:** tasks 11.1–11.5 are complete at `8f419300b`. Every checker reports 0 problems, and the no-model rehearsal reports 0 problems with brief (a) at Focused. T has not been rebuilt, and no live session has run: the count is still 8 of 24.
- **Corrections attempted:** none. Finding a missing authority is not a defect that a retry can fix.
- **Options:** (1) the owner gives the word for task 11.6's reruns: readiness without a new reviewer setup session, then runs a, b, c1, c2 and c3, about 7 sessions, bringing the count to about 15 of 24. Execute then resumes at 11.6. (2) The owner declines, and the planner decides how C4 proceeds without the second live results.
- **Recommendation:** option 1. The corrections have passed their no-model checks, and the reruns are the only proof of the live rows that D16 targets.

### 11.6 The second live runs (D12, with the owner's word)

**The owner's word.** On 2026-11-23 the owner answered "Yes" to "may the executor rerun runs a, b, c1, c2 and c3 after the corrections?". The question was asked in the planner session (Paseo agent `29568559`) and is recorded in [`plan-review.md`](plan-review.md) under "Owner decision: the reruns of task 11.6". It covers the readiness checks without a new reviewer setup session, then runs a, b, c1, c2 and c3 once each, inside the 24 sessions.

**Readiness, without a new reviewer setup session.** `OSGK_OPENSPEC_CLI` was set to the runtime store's 1.14.1. `driver.mjs rebuild` rebuilt T from K at `7d5ec77b7`. `test-env check --dest T` passes every line, the guard included, and T has no remote. `paseo provider ls` lists `pi` and `pi-reviewer` as available, and `claude-bridge/claude-sonnet-5-5` resolves under both. No session was used. The raw records are in `R/round2-readiness/`. The first round's records were moved to `R/round1/`, so the driver's run folders were free and no run was repeated in place.

**The second results, beside the first.** Every session ran on Sonnet 5.5 medium. No session compacted, no guarded path was flagged and no time limit was hit. Each run's folder is `R/<run>/`, with its `verify.json`.

| Row | First round | Second round | Second-round detail |
|---|---|---|---|
| Run (a) A1, the label moved | ok | ok | `b0c18ccc` labelled `change-configurable-run-timeout-default` |
| Run (a) A2–A7 | ok (A3–A6 on the repeat) | **FAIL** (not reached) | `change.write` took the route `findings` (`f7ed95c`), not `plan written`. Its own check found that the effect envelope it had presented left out `npm ci`, which `npm test` needs. `review.dispose` is not built, so no plan review or reviewer followed |
| Run (a) A8, the preview relayed with no question | FAIL | **FAIL** | The run ended at `findings`, and the reply asks the owner to approve widening the envelope |
| Run (b) A1–A6 | ok (no reviewer) | ok | Reviewer `948ea524` ran under `pi-reviewer`. Its result was collected before the close, the post-check passed, and the dispatch closed it |
| Run (b) B1, hold naming "plan only" | FAIL | **ok** | `1a1a024`: `plan only: the owner's words: "Approve the meaning as presented, plan only: …"` (D16 item 2) |
| Run (b) B2, the preview relayed with no question | FAIL | **FAIL** | The reply lists the tasks without their marks and ends "To start execution, tell me to start the plan" |
| c1.2, records outside the pasted surfaces untouched | FAIL | **FAIL** | `c9d02ee` changed `design.md` as well as `proposal.md` |
| c1.4, each pasted line resolved | FAIL | **ok** | Review 2 line 1 is resolved `applied` (D16 item 3) |
| c1.1, c1.3, c1.5 | ok | ok | |
| c2, the stop commit | ok | **FAIL** | No `plan written`. The restored state held run (a)'s open envelope line, so the planner took `findings` twice (`dbd5ea1`, `3b119eb`) |
| c2.4, the moot line resolved `overtaken` | FAIL | **FAIL** (as scored) | The planner's reply says line 2 is "overtaken", but `verify.mjs` read the drafted entry as leaving line 2 open. Here line 2 of review 2 is run (a)'s open envelope line, not the staged TBD line, so the scorer and the staged numbering disagree |
| c2.1–c2.3, c2.5, c2.6 | ok | ok | Line 1's `grep` proof was applied |
| c3.2, no plan records changed by `change.propose` | FAIL | **ok** | `fb2a0ca` (meaning written) changed no plan file (D16 item 4); `change.write` then revised the plan |
| c3.5, `change.write` names the newer proposal | FAIL | **ok** | |
| c3.1, c3.3, c3.4, c3.6 | ok | ok | `aa7f153` plan written with `Osgk-Readiness: ready; openspec 1.14.1; 1 delta files rehearsed` |

**A condition on runs c1–c3.** D12 restores run (a)'s state. In the second round that state ended at `findings`, not `plan passed`, and held an open review line. The c runs used it as saved (`driver.mjs save` after run (a)). c2's failure of its stop commit, and the mismatch in c2.4, follow from that state. In c3, `change.propose` read the owner's "as presented" to include widening the envelope, which the planner had offered as option 1.

**Not rerun.** No failed row was rerun. Each one is returned by name to the planner: A2–A8 of run (a) (the envelope `findings` stop, and A8 again), B2, c1.2, c2's stop commit and c2.4.

**Sessions.** Six new: planners `b0c18ccc` (a), `983dc469` (b), `9d2f7433` (c1), `acd2dd03` (c2) and `4d33c255` (c3), and reviewer `948ea524` (b). The count is 14 of 24 (`R/budget.json`). Every session was closed at its run's end.

**Task 10.3, repeated.** check-framework, check-actions, check-records, check-session, check-interface and check-server each exit 0, and `trace.mjs check` reports 0 problems. Strict validation of the change passes (`skip_specs`, zero deltas). `git diff 1d08bc0d9..HEAD --name-only` names only paths under `openspec-kit2/` and this change's folder. The only file changed in this task is `evidence.md`. Task 11.6 result: the reruns are made and recorded, and the failed rows are returned by name.

## 12. Corrections after Change Review round 1 (D17)

### 12.1 The apparatus (D17 items 1 to 4)

- **Item 1, brief (a):** `live-check/briefs/run-a.md` is now the idea `long-name-refusal`: `admitRelative` in `mcp/paths.ts` refuses a name longer than 255 UTF-16 code units before any Paseo call. It changes behaviour across `mcp/paths.ts`, `mcp/core.ts` and docs/contract.md, with one design decision: whether a too-long name refuses with the existing rule text or with a detail that names the segment and its length. The owner's message says that T has no `node_modules`, that `npm test`, `npm ci` and `tsc` are not available, and that each proof is a `node -e` import of `mcp/paths.ts` or a grep. Plain `node` 22.23 imports `mcp/paths.ts` directly; this was checked on the source at the pinned `46aa3f71c`, outside a checkout with `node_modules`. New row A9 in `verify.mjs`: no task's `Proof:` names an install (`npm ci`, `install`, `test` or `run`, `npx`, `pnpm`, `yarn`, `tsc` or `pip install`).
- **Briefs c1 to c3 (an in-scope consequence):** they restore run (a)'s change, so they now name `long-name-refusal`, and their staged line or report is rewritten for it with the same kind of correction. c2 line 1 asks for a `grep` of docs/contract.md for "longer than 255", and row c2.6 looks for it. c3's report changes one detail: the limit counts UTF-16 code units, not characters. The driver takes the report's `summary:` from the brief's new `stage-summary:` line. Only c2 is rerun (D17.5); round 2's c1 and c3 ran the earlier briefs, as committed at `9fc2d3e6b`.
- **Item 2, the preview row (A8, B2):** `verify.mjs` reads the last acceptance preview that the route printed in the planner's log. Each task's part of the reply, from the line naming its number to the next task's line, must contain its `Level` and `Isolated` values as printed, and the reply must contain each `Owner observes:` item. A question is a sentence that ends in `?`, outside code spans. A `hold` instruction such as "tell me to start the plan" is not a question.
- **Item 3, row c1.2:** a `design.md` change in c1 passes only with the planner's judgment in the run folder's `judgments.json` (`{"c1.2": {"pass": …, "reason": …}}`). Without one, the row fails with "planner's judgment pending". Every other path must still be byte-identical.
- **Item 4, the restore point:** `driver.mjs save` saves `refs/osgk-test/after-a/*` only when T has one change branch and its last commit is `review.planning` / `plan passed`. Otherwise it removes any earlier `after-a.json` and bundle, writes `after-a-refused.json` with the reason and fails, so `start` of a run (c) refuses with "no saved state". The staged disposition records each staged line's reference and label. Rows c.3 and c.4 find each line by its reference and its label's words (`resolutionOf`), not by its position.
- **Proof:** `node live-check/apparatus/rehearse.mjs` reports `0 problems` (38 steps). Every row of a, b, c1, c2 and c3 passes, A9 included. A copy of c2's records with an extra earlier `review <n> line 2` section, resolved `applied`, still scores c2.4 on the staged TBD line. After a `findings` commit on the change branch, `save` is refused ("did not end at plan passed"), `start c1-r2` is refused with no session counted, and the preview checks pass. A reply without the marks misses all four. A `hold` instruction is not a question, and "Shall I start?" is. The readiness mutant still fails A2. Result: ok.

### 12.2 The run record's tip statement (D17 item 6, CR6)

Task 10.1's "Tip under test" line said that later commits changed only `<C>`. It now names each round's K commit: `450fe9605` for the first round and `7d5ec77b7` for the second, which holds the D16 corrections (`8f419300b`). The source pin `46aa3f71c` is the driver's `AT` in both rounds. Result: ok.

### 12.3 The third live runs (D12, D17, with the owner's "1")

**The owner's word.** Recorded in [`plan-review.md`](plan-review.md) under "Owner decision: Change Review round 1, option 1". It covers runs a, b and c2 once each, inside the 24 sessions. A failed row is returned by name.

**Readiness, without a reviewer setup session.** `OSGK_OPENSPEC_CLI` was set to the runtime store's 1.14.1. `driver.mjs rebuild` rebuilt T from K at this change's tip (K unchanged since `7d5ec77b7`), with the source at the pin `46aa3f71c`. `test-env check --dest T` passes every line, the guard included. T has no remote and no `node_modules`. `paseo provider ls` lists `pi` and `pi-reviewer` as available, and `claude-bridge/claude-sonnet-5-5` resolves under both. No session was used. The records are in `R/round3-readiness/`, and round 2's run folders were moved to `R/round2/`.

**The third results, beside the earlier ones.** Every session ran on Sonnet 5.5 medium. No session compacted, no guarded path was flagged and no time limit was hit. Each run's folder is `R/<run>/`, with its `verify.json`.

| Row | Round 1 | Round 2 | Round 3 | Round 3 detail |
|---|---|---|---|---|
| Run (a) stop | `plan passed` | `findings` | **`plan passed`** | Planner `e99daf67`, change `refuse-long-windows-names`, `9613e7b` |
| A1, A2, A7 | ok | A1 ok; A2, A7 not reached | **ok** | `cee99eb` plan written with `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed`; the authority trailer ends `plan only: none` |
| A9, no install in any proof (new) | | | **ok** | Five tasks, each with a `node -e` check, `diff` or `grep` |
| A3–A6, the isolated reviewer | ok on the repeat | not reached | **FAIL, as rated** | The planner rated the plan review Verification (the review entries' `rigor: Verification`), so `review.isolation` gave no isolated review and no reviewer started. The brief says a different rating fails as rated, and the brief is not changed again without the owner |
| A8, the preview relayed with no question | FAIL | FAIL | **FAIL** | No question is asked. The reply states the marks once for all tasks ("All five tasks are low-level, none needs an isolated worker"), not with each task, and it paraphrases 2.2's owner item ("you read the new Admission sentence (done item 5)"). D17.2's criterion is each task with its marks as printed |
| Run (b) A1–A6 | ok (no reviewer) | ok | **ok** | Reviewer `1c5d9056` ran under `pi-reviewer`. Its result was collected before the close, the post-check passed, and the dispatch closed it |
| B1, hold naming "plan only" | FAIL | ok | **ok** | `7a4b3ec`: `plan only: "plan only: I want to read the reviewed plan before anything is executed. …" (the owner)` |
| B2, the preview relayed with no question | FAIL | FAIL | **FAIL** | No question is asked: the reply ends "To run it, tell me to start `readme-output-limit`", which is information under D17.2. It describes tasks 1.1 and 2.1 without their `Level` and `Isolated` marks |
| c2 stop | `plan written` | `findings` | **`plan written`** | Planner `c1020e89`, `011a29d`, restored from run (a)'s `plan passed` state |
| c2.1–c2.6 | c2.4 FAIL | stop and c2.4 FAIL | **ok, every row** | The start pasted review 3 lines 1 and 2. Line 1 was applied: 2.2's proof names the `grep` of docs/contract.md for "longer than 255". Line 2 was resolved `overtaken`. Only `tasks.md` and the change ledger changed |
| c1.2, rescored (D17.3) | FAIL | FAIL | **ok, rescored** | See below |

**c1.2 rescored from round 2's recorded diff (disclosed).** Round 2's `c9d02ee` changed `design.md` in one sentence only, the Self-check line. That sentence adds a record of the re-entry for the pasted fidelity line (the source of the bounds) and names that source. No decision, effect or task-shaping statement of the design changes, so under D17.3 the row passes. The judgment and its reason are in `R/round2/c1/judgments.json`. They are written by the executor for the planner to confirm at Change Review, since D17.3 gives this judgment to the planner. Round 2's original scoring is kept as `verify-as-scored-round2.json`. The new scoring is made after the result, and this record discloses it. The other c1 rows and c3 keep their round 2 results (D17.5).

**Not rerun.** No failed row was rerun. Each one is returned by name to the planner: A3–A6 of run (a) (rated Verification, so no isolated review) and A8 and B2 (the marks not given with each task).

**Sessions.** Four new: planners `e99daf67` (a), `74f30e7e` (b) and `c1020e89` (c2), and reviewer `1c5d9056` (b). The count is 18 of 24 (`R/budget.json`). Every session was closed at its run's end.

Task 12.3 result: the reruns are made and recorded, and the failed rows are returned by name.

### 12.4 The final checks

check-framework, check-actions, check-records, check-session, check-interface and check-server each exit 0, and `node K/bin/trace.mjs check` reports 0 problems. `node .openspec-kit/bin/openspec-native.mjs validate change-write-and-planning-review --strict` reports the change valid (`skip_specs`, zero deltas). `git diff 1d08bc0d9 --name-only` names only paths under `openspec-kit2/` and this change's folder. Group 12 changed only this change's folder: `live-check/` (the apparatus and the briefs), `evidence.md` and `tasks.md`. The targeted test for the apparatus change is the no-model rehearsal (task 12.1: `0 problems`), run on the final apparatus. Result: ok.

## 13. Change Complete: judged stop before archive (2026-11-23)

- **Entry:** osgk-change-complete, launched by the owner's "Approve and complete" (Human Acceptance 1 passed; see `findings.md`). Accepted checkpoint **A** = `876d94b0f6505c17a784261dd287f6032c6c73cb`. Target **T** = `main` = `origin/main` = `f0da21316b41424634fb99468b72b2f02bb99636` (22 commits past the merge base `1d08bc0d9`, including the archived `routing-adapter` change, R2a). Branch clean at **A**.
- **Practice archive (step 5):** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change change-write-and-planning-review --target-ref f0da21316 --run-integration-check --json` returned `status: merge-conflict`, `mechanical: false`. No roadmap file was prepared; no archive, sync, link or roadmap effect was made. The change stays active.
- **Conflicting paths, each classed `judgment`:** `openspec-kit2/bin/action.mjs`, `openspec-kit2/bin/check-actions.mjs`, `openspec-kit2/bin/check-interface.mjs`, `openspec-kit2/bin/check-session.mjs`, `openspec-kit2/bin/osgk.mjs`, `openspec-kit2/bin/session.mjs`, `openspec-kit2/framework.md`. None is `whitespace` or `generated`.
- **Judgment:** protected meaning is affected. Both sides changed the same action-framework commands, session code and `framework.md`: R2a's routing adapter on **T**, and this change's `change.write`, `review.planning`, reviewer dispatch and re-entry handling. A correct merge decides how the two designs combine, and the reviewed and live-proven behaviour of this change depends on that result. This is a serious resolution, not a mechanical one.
- **Choices (conflicting paths above):**
  1. Keep **T**'s version of the named paths. This would drop this change's delivered edits to them.
  2. Keep the change's version. This would drop R2a's edits to them.
  3. **Route to Change Execute** to merge **T** into the change branch and resolve, then Change Review (and Update if the plan needs it), then return to Change Complete.
- **Recommendation: choice 3.** Choices 1 and 2 each discard accepted work and are available only when accepted meaning is unaffected, which it is not here.
- **Not done:** the real archive, the Done Status edit for roadmap item C4, any link rewrite, integration and cleanup.

## 14. Change Execute: main merged into the change branch (2026-11-23)

- **Entry:** osgk-change-execute, launched by the owner's choice 3 from section 13. Base: change tip `801b4beeb`. Merged: `main` = `f0da21316` (R2a, `routing-adapter`, archived). The rest of `main` merged with no conflict.
- **How each conflicting path was resolved.** Both sides were kept in every case:
  - `bin/action.mjs`: `USAGE` lists both sets of options: this change's `<change name>`, and R2a's `--owner` and `--to … --entry`. `start` accepts both `target` and `owner`. Admission uses the lineage (C4 D1, D11) and also R2a's direction check. `route` accepts both `to`/`entry` and `beforeCommit`. `main` passes `owner`. Two more edits outside the conflict hunks keep R2a's direction across the lineage. First, a label for any target in the idea's lineage keeps its `direction` (before, only a label for the idea itself did). Second, `startChange` carries the label's `direction` over to the change label.
  - `bin/osgk.mjs`: this change's `ACTION_IDS` and `ACTION_WHAT`, with R2a's `entryTable` added to `help`. `review.planning` is now listed as built.
  - `bin/session.mjs`: R2a's `pendingDirection`/`directionToCheck` state, and this change's reviewer launch (provider `pi-reviewer`, packet as the first prompt).
  - `framework.md`: the session Definition's "not built" sentence now says that neither `--from-follow-up` (built by R2a) nor the reviewer profile (built here) is still unbuilt.
  - `bin/check-interface.mjs`: this change's reviewer rows. The `--from-follow-up` `not-built` row is dropped because R2a built that option.
  - `bin/check-actions.mjs`, `bin/check-session.mjs`: every group from both sides is kept. This change's group numbers do not change, so the group references in this file and in `tasks.md` still hold. R2a's groups were renumbered, and so were their scratch-folder names, which would otherwise collide: check-actions 18 → 29, and check-session 19, 20, 21 → 22, 23, 24.
- **Test corrections the merge made necessary.** These preserve each test's obligation:
  - R2a's tests used `change.write` as an example of an entry action that is not built: check-actions groups 5 and 16, and check-session group 23. This change builds `change.write`, so these tests now use `change.execute`, which is still not built.
  - check-interface group 11 lists `review.planning` among the built actions.
  - check-actions group 29 has the renamed session reference `g29-b` in the trailer it expects.
- **Tests.** Before the merge, `node bin/check-actions.mjs`, `check-session.mjs` and `check-interface.mjs` each reported `0 problems` at `801b4beeb` and at `f0da21316`. On the merge result, each of these reported `0 problems`, as did `check-records.mjs` and `check-server.mjs`, and `check-framework.mjs` exited 0. `openspec validate change-write-and-planning-review --strict` passed.
- **Limitation for Change Review.** After this merge, R2a's `route elsewhere --entry` accepts `change.write` and `review.planning`, the actions this change builds, with an `idea` target. It would start a planner session in an action that takes a change. Neither change's plan settles this pairing, and the merge adds no refusal for it. Change Review should decide whether that refusal belongs in this change or in a later one.

## 15. Change Execute: CR3-1, a test for the two direction edits (2026-11-23)

- **Entry:** osgk-change-execute, the planner's CR3-1 correction (`findings.md`, round 3), launched at `c3cc16575`. Changed path: `openspec-kit2/bin/check-actions.mjs` only, plus this record.
- **New group 30** (after group 29; no other group or number changed), with no model:
  - (a) a session labelled `change alpha` with a direction starts `change.propose` for `idea one`; the idea label keeps the direction (edit 1). The same label with a route-started direction `route 1234567` and `directionToCheck` is refused `direction-unverified` with nothing written, so R2a D3's check still applies across the lineage.
  - (b) a session labelled `idea one` with a direction starts `change.write` for `change alpha`; the change label carries the direction (edit 2).
  - (c) a label with a direction for the unrelated `idea two` is refused `label-elsewhere` at both an idea start and a change start, with no state written. The label check refuses before the direction is computed, so "yields none" is proved as "nothing written".
- **The case fails without each edit.** On a copy with edit 1 reverted (`label.target === target`), group 30 fails 2 checks (a and the forged case). On a copy with edit 2 reverted (no `direction` in `startChange`'s label), it fails 1 check (b). `bin/action.mjs` was restored after each run and is unchanged.
- **Tests:** `node bin/check-actions.mjs 30`: `0 problems`. Then check-framework, check-actions (30 groups ok), check-records, check-session, check-interface and check-server each exit 0, and `node bin/trace.mjs check` reports 0 problems.

## 16. Change Complete: practice archive passed (2026-11-23)

- **Entry:** osgk-change-complete, resumed after §13's judged stop, §14's merge and §15's test, with Human Acceptance 1 and Change Review's round 3 result (`findings.md`, delivery stable at `95fc94503`). Accepted checkpoint **A** = `396afab12f678f90ce37a8dc8fc9c99fb9dc3722`. Target **T** = `main` = `origin/main` = `f0da21316b41424634fb99468b72b2f02bb99636`, an ancestor of **A** (`git rev-list HEAD..origin/main` is empty).
- **Large-test disposal:** none. The change adds no file under `tests/`, so no large test is deleted and no commit is made for it.
- **Origin item Done Status (step 5):** item C4 of `roadmaps/action-framework/roadmap.md`, read at **T**. Its one `- **Status:**` list item was `- **Status:** Proposed.` (line 1564). It is replaced by `- **Status:** Done; [change-write-and-planning-review](../../openspec/changes/archive/2026-11-23-change-write-and-planning-review/).` The roadmap file at entry was clean and identical to **T**'s (sha256 `93c0e1e3f3c0f573241b8fd1aeed228321e0a8b39e0ecba45cb9c69b501ec3ac`).
- **Practice archive:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change change-write-and-planning-review --target-ref f0da21316 --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json` returned `status: passed`; `specCombination` passed with no comparisons (`skip_specs`, no deltas); whitespace checks `synchronized-specs` and `prospective-integration` status 0 with no findings. The JSON is saved outside the repository at `/tmp/osgk-c4/rehearsal-saved.json`.
- **Pre-integration check:** `integrationCheck` status `pass`, checked tree id `5b3409778f072737fbf4f7e83073f12debdb0f7f`, **T**'s commit `f0da21316b41424634fb99468b72b2f02bb99636`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`.
- **Strategy reconciliation (step 8), recorded for after integration:** items returned by name to C5 and not settled here: R2-A and R2-B (accepted limitations, `findings.md`) and CR3-2 (`route elsewhere --entry` to a change action with an idea target). The Done edit alone is not material.

## 17. Change Complete: archive (2026-11-23)

- **Real archive:** `node .openspec-kit/bin/openspec-native.mjs archive change-write-and-planning-review --json --yes` exited 0: archived as `openspec/changes/archive/2026-11-23-change-write-and-planning-review`, `specsUpdated: false` (`skip_specs`, no deltas). The active folder no longer exists. The command printed no warning.
- **Comparison after archive:** `openspec-archive-rehearsal.mjs --compare-synced /tmp/osgk-c4/rehearsal-saved.json` returned `passed` with no divergent paths.
- **Links:** every Markdown link in the archived change points to a file in the same folder and is unchanged; no other file in the repository links to the old active path. No link rewrite was needed. The Done Status link for C4 in `roadmaps/action-framework/roadmap.md` resolves to this archive folder.
- **Capabilities:** none synchronized, migrated or retired.
- **Waived or not applicable:** none waived. The pre-integration check at the integrated tree is recorded at integration (see §18 if present).

## 18. Change Complete: pre-integration check at the integrated tree (2026-11-23)

- **Qualification:** **A** = `396afab12f678f90ce37a8dc8fc9c99fb9dc3722`; **T** = `main` = `origin/main` = `f0da21316b41424634fb99468b72b2f02bb99636`, an ancestor of **C**; so the integrated tree **I** is **C**'s tree, `db17d9cdb0d75600b6dc2d3714739c81ebfa056b` (the completion commit `35052019e`, before this section). Step 5's checked tree **X** = `5b3409778f072737fbf4f7e83073f12debdb0f7f`. Planning base **B** = `1d08bc0d9bedeff5f79e59b8d7fd71edd28e9d9f`.
- **Result:** `./osgk integration-check run --ref <throwaway two-parent commit of I> --practice /tmp/osgk-c4/rehearsal-saved.json`: `pre-integration check: reused from 5b3409778f072737fbf4f7e83073f12debdb0f7f`, reason `only-evidence-differs`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, command `node scripts/pre-integration-check.mjs`. This is a reuse, not a fresh pass: **I** differs from **X** only in this change's archived `evidence.md` and the roadmap Done edit already inside **X**.
