# Evidence: change-write-and-planning-review (item C4)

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
