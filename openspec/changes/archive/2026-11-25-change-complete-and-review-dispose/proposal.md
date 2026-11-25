# Proposal: `change.complete`, `review.dispose` and cleanup (item C6)

Short names: **K** is `openspec-kit2/`, **F** is `K/framework.md`, **v1** is today's kit (`.openspec-kit/`), **T** is the test checkout `~/Dev/paseo-remote-exec-v2`, **R** is the run-record folder `~/.cache/osgk-work/c6-live/`, and **C5** is the archived change `openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/`. [`design.md`](design.md) defines the other short names.

## Why

- **The lifecycle has no end and no way back.** `review.delivery`'s `delivery passed` stops with "change.complete is not built yet (C6)". Every findings and blocked route stops the same way at `review.dispose`. Nothing in K can archive, integrate or clean up a change, and no correction can be routed.
- **Completion is the largest move of M3.** About 15 of the 21 KB of `change.complete`'s steps are guards, the archive, link rewrites, checks and the facts of the completion record. Nine completion helpers that F names are not built in K; eight of them still say "Not built yet".
- **Cleanup has never run in K.** `sessions.cleanup` is adopted text with no command behind it. It shows the list only at an integration, so the owner has no way to ask for it at another time.
- **C5 returned four questions to C6** (C5 `evidence.md` section 12.3; `findings.md` RF4).
- **The owner's question of 2026-11-20 is still untested:** can a small revision that stays inside the approved meaning be made in the planner's own session?

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **C6**, "`change.complete`, `review.dispose` routing and cleanup", as published at `affe04829` (the stable review of C5's reconciliation, which wrote the "Returned from C5" list). Its dependencies C5, C4 and conversion A4b are done.
- **The marks M3 left for C6** (`node K/bin/trace.mjs owner`, "Marked mechanics", "C6"): `change.complete` `ready-to-archive` 1–3 (`link-inventory`) and `record-completion` 1–16 (`integrate`); `review.dispose` `read-open-items` 1–2 (its start command) and `correction-reach` 1–14 (`ledger-query`, the round count).
- **The four C5 returns:** more than one executor start under one `plan passed`; an executor's return without a work id; the execution direction in C6's actions; the execution direction for research workers.
- **The advisory review of the helpers** ([`support/helper-review.md`](support/helper-review.md)), made by Fable 5.2 low at the owner's request and adopted as recommended.
- **Improvement packets:** all ten were scanned. None is used and none changes.
  - `speed-up-framework-test-scripts` is related: its change of the same name is stable and not yet executed. This change merges `main` once that change integrates, and then uses its runner (design D11).
  - `cross-platform-line-endings` is related to the whitespace policy that the rehearsal port carries. Its Windows runs stay with C7.
  - `live-check-design-lessons` was read for the live proof's design. It is not adopted and stays unchanged.
  - `add-bounded-cheap-classifier`, `area-based-test-selection`, `domain-packs`, `guard-bulk-rewrite-commands`, `optimize-harness-context-compaction`, `persist-isolated-review-results` and `title-close-and-resume-job-workers` are unrelated. The last two concern today's kit, not K.

## Confirmed meaning

The owner confirmed the meaning below on 2026-11-24 in Pi session `01a20b8a-79e2-7789-ba12-62dbf35ab937`. The confirmations, in order:

1. "Approve . But use fanlenlwo as plan reviewer not opus high. And use deepseek for live tests ." The owner approved the preview, with the plan reviewer and the live-test model changed.
2. "Yes fable low." This settles the plan reviewer as Fable 5.2 low.
3. "Approve and recommended and ask fable low for feedback On which helpers, which whether the existing helpers should be convorted, whether they should be rebuilt, and what additional candidate helpers should be added at this stage versus deferred. to later." This approved the recommendations and asked for the advisory review.
4. "Appprve as recommended . Alps make sure as pert of love tests you look for failed command calls and issues agents have with commands … I saw that in the last chnage and we tried to mitigate". This adopted the review as recommended and added the command-failure scan to the live tests.
5. "please switch all the next live sessions to deepseek/deepseek flash 4.1", then, offered a choice between stopping run (d) and letting it finish, "i want to use this now". Every live-test session from then on runs on `openrouter/deepseek/deepseek-v4.1-flash-1017` low. Run (d) on the earlier pair was stopped and is kept on record.
6. After Change Review round 1, asked two questions with recommendations: "1. ok 2. ok yes add any live runs you think are needed." This keeps D8's starting position, keyed on reach and not on class; moves `branch-cleanup`'s published mode to C7, with the withdrawn path refusing while a remote change branch exists; and adds run d-l2 with a follow-up to settle (design D4, D5, D8, D12).

**Outcome, one change `change-complete-and-review-dispose`:**

1. **`osgk change.complete`**, with its own admission and opening. Its one acceptance stop shows the evidence for each done item, the follow-ups to answer and the cleanup inventory. The `archived` route runs the guards, the archive, the link rewrites, the pre-integration check, the completion entry, `integrate` and cleanup. `not accepted` goes to `review.dispose`.
2. **The six steps stay, in their order.** The drafting departures D1 and D7 and the owner's decision of 2026-11-10 stand. Each step shrinks to one command call plus the judgment only the agent can make. The completion entry's facts come from command output. Every guard and every stop stays. Each sentence that moves is traced in `K/trace/`.
   - Each step has a mode, `osgk change.complete <change> --step <step-id>`.
   - Each step re-derives its state, so a rerun is safe.
   - The only state carried between steps is the saved practice result, kept outside the repository.
3. **The completion helpers, built in K as the advisory review recommends:**
   - **Ported and adapted:** `integration-check`, `openspec-archive-rehearsal` (without `--roadmap-file`), `github-repository-policy`, and `integrate-paths` (adding the default tip with its ancestor flag, and spec drift).
   - **Mixed:** `integrate` ports v1's guarded publishing. Its local-only path is rebuilt with `merge-tree`, `commit-tree` and `update-ref` with the old value, outside every working tree, and gains the three guards v1 lacks. `branch-cleanup` ports v1's Git guards and rebuilds the session guard on K's session interface and F's release model.
   - **Rebuilt thin:** `openspec-archive`, and `checkpoint-publish` (publishing only). **New:** `link-inventory`.
   - **Three v1 behaviours that F rules out**, each with a check that fails first: the reuse path pattern (the ledger only may differ), reuse that needs a merge commit, and a merge made in a working tree.
   - **Added in C6:** the integrated-tree builder (a library), the completion commit's scope check, the practice-result store, a target lock around the route, spec restoration, and a read-only `osgk cleanup list` with no bulk apply.
   - **Deferred or kept dropped** as the review's table says. The publishing path is not run live, which is a named limitation. Live publishing and the Windows runs go to C7.
   - **Owner decisions:** `timed-out` maps to `fail` with its reason kept, and F is unchanged. The withdrawn-change branch of `branch-cleanup` is built last, and goes to C7 if C6 runs long.
   - **Ordering safeguards:**
     - archive once and compare at once;
     - rewrite links only after that comparison passes, and only from the saved inventory;
     - a dirty primary default stops before the completion commit;
     - cleanup never removes or keeps the completing session's own worktree without saying so.
     Follow-up files live on the `ideas` branch (F `follow-ups` topic), so they do not clash with the ledger-only difference rule.
4. **Cleanup at every integration**, as `sessions.cleanup` has it:
   - it removes the integrated branch, its worktree and the change's own finished sessions;
   - it lists everything else, the planner included, each with a recommendation;
   - it removes an item only on an answer that names it.
   The owner can also ask for the list at any time. The plan adds this paragraph to F's `sessions.cleanup`:
   > **On request.** The owner may ask for the list at any time, outside an integration. Take the same inventory with `osgk cleanup list`, show it with one recommendation per item, and apply the answer as in "A later answer". Nothing is removed without that answer, and no background process watches for leftovers.
5. **`osgk review.dispose`.**
   - Its start prints the open lines with their records.
   - It records each line's class, reach and coverage.
   - It takes one route, to the earliest point reached: objective, research, sequence, meaning, plan, delivery or resume.
   - Routes to the plan or earlier run `execution-stop` first.
   - The route command counts the rounds and refuses a third round the owner has not approved.
6. **Every C5 `not-built (C6)` stop becomes a real handoff** through the session interface.
7. **A small revision inside the approved meaning** (for example a wording finding) is fixed in the planner's own session, and this is tested.
8. **The four C5 returns:**
   1. One `plan passed` may admit several executor starts (owner-approved). The plan commit must be unchanged and only one executor runs at a time. Each restart records its reason and replaces the earlier session. A revised plan still needs a new `plan passed`.
   2. An executor returns without a work id: K's `session return` and its correction routes take none. This is proven by a no-model check and live. The v1 workaround stays a known limitation until cutover.
   3. Owner direction given during a correction goes into the disposition entry in the owner's words. `change.write` copies it into the revised plan's Execution direction section, and `review.planning` checks that it is there.
   4. Research plans get the same Execution direction section, and `research.execute` gives it to each worker. R2b proves compliance live.

**Unchanged:** today's kit, the roadmap, the register, the accepted specs, the improvement packets and the sequence. `skip_specs: true`, as in C4 and C5.

### What confirming covered

- The meaning above, the name `change-complete-and-review-dispose`, one change, and the model pairs ([`model-roles.yaml`](model-roles.yaml)):
  - planner: Opus 5.5 medium;
  - plan reviewer: Fable 5.2 low;
  - executor: Opus 5.5 low;
  - change reviewer: the planner's pair;
  - every live-test session: `openrouter/deepseek/deepseek-v4.1-flash-1017` (DeepSeek V4.1 Flash) low. This was `openrouter/~deepseek/deepseek-flash-latest` until the owner's switch during live run (d), confirmation 5.
  The owner accepted two risks with the live-test model: a cheaper model may miss rows, and a miss is a result; T's content goes to OpenRouter, and T holds no private data.
- Change Execute once Plan Review returns the plan stable. The owner did not say "plan only".
- The effect envelope in [`design.md`](design.md):
  - test sessions in T only, at most 30;
  - no push before completion;
  - no Windows host;
  - no writes to the roadmap, the register or the improvement packets;
  - no change to today's kit;
  - no writes to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration;
  - no installs.
- The owner's direction for the live tests (confirmation 4): in every live run, scan the session files for failed command calls and for any trouble agents have with commands, record each case with its cause and disposition, and pass no live check while an unexplained command failure remains (design D12).

### What the plan adds to the confirmed meaning

Each item realizes the confirmed meaning, for Plan Review to check:

- **The completing session's worktree** (safeguard 4). The planner session runs the route from the primary checkout (`sessions.cleanup`, "From where"; T's planners run there). If any session has its place in the worktree being removed, cleanup keeps the worktree and reports it with that reason. This includes the completing session itself. Removal follows the owner's answer naming the session (design D5).
- **The dirty primary default** (safeguard 3) is a refusal at the `archived` route before the commit, not inside `integrate` (design D4).
- **The executor restart** (return 1). It is the existing executor start with a required `--restart-reason`. The start refuses while another executor of the change is in a turn, and closes an idle or stopped one first (design D9).
- **Where the small revision goes** (item 7). The `rework` route takes `--where here|apart`, as `plan passed` does. The live run's row is that the planner chose `here` for a wording correction, with no other session started for it (design D8).
- **List on request** is a separate read-only command, `osgk cleanup list`, as the review recommends. The owner's answer is applied through the three existing commands (design D5).
- **The command-failure scan** is a script in this change's apparatus, `live-check/apparatus/command-scan.mjs`, run over every run's session files, plus a reading of each hit (design D12).

## Compared with smaller and larger options

- **Smallest complete plan (chosen):** one change covering `change.complete` with its steps and route, the helpers that its guards and route need, cleanup and the list on request, `review.dispose`, the real handoffs, the C5 returns and the live proof. This is the roadmap's item.
- **Split `review.dispose` into its own change:** the roadmap's proof (e) needs both actions together, and C5's stops need both. This would need a roadmap update. Not chosen.
- **Port v1's helpers unchanged:** three of v1's behaviours break F's checked-tree rule (design D3), and v1 has no local-only mode, the only path T can run. Not chosen.
- **Kept despite their cost:**
  - the rehearsal port, because K's subset lacks the gate, digests, whitespace policy and restoration that F requires at completion;
  - the publishing path with a stubbed `gh`, because F's route names it and the policy reader needs it;
  - the withdrawn-change branch, built last and deferrable.
- **Removed or deferred:**
  - `cleanup apply` (F applies answers through the existing commands);
  - H13 and H15, and `checkpoint-publish --receive` (no caller);
  - a reader for pending success measures (R2);
  - live publishing and Windows runs (C7);
  - H5, H8, H10 and H16 stay dropped (`K/docs/rule-mechanics.md`).

## What Changes

- **New action commands in K:** `change.complete` (its start, `--step <id>` for the five steps after the start, and the routes `archived` and `not accepted`), `review.dispose` (its start and its seven routes), and `osgk cleanup list`.
- **New helpers in K:** `integration-check`, `openspec-archive-rehearsal`, `openspec-archive`, `link-inventory`, `integrate-paths`, `integrate`, `branch-cleanup`, `checkpoint-publish` and `github-repository-policy`. Each has its `osgk` entry where F gives one.
- **New libraries:** the integrated-tree builder, the practice-result store, the completion commit's scope check and spec restoration. The target lock reuses `K/bin/lib/target-lock.mjs`.
- **Every C5 `not-built (C6)` stop** becomes a handoff (design D7).
- **The C5 returns** (design D9).
- **In F:**
  - the two cards lose what their commands now do (the four marks, and the step shrink of design D1);
  - the helpers' "Not built yet" paragraphs go;
  - `sessions.cleanup` gains "On request";
  - the disposition, `change.write`, `review.planning`, research plan and `research.execute` text changes for return 3 and return 4.
  Every changed sentence is traced.
- **A new check script** `K/bin/check-complete.mjs`, a live-proof apparatus in this change's `live-check/` with the command-failure scan, and the run record in `evidence.md`.

## Capabilities

### New Capabilities

None as accepted OpenSpec specs. The behaviour is specified by [`design.md`](design.md) and F, and proven by K's no-model checks and the live proof.

### Modified Capabilities

None. No accepted spec under `openspec/specs/` changes, and today's kit (`.openspec-kit/`, `.agents/skills/osgk-*`) is unchanged.

## Boundaries and non-goals

- No live publishing run and no Windows host. The publishing path and the GitHub policy are proven only with a stubbed `gh` reader and a local bare repository as the remote. This is a named limitation; the live runs are C7's.
- No change to today's kit, the roadmap, the register, the improvement packets, any accepted spec or the sequence.
- No push before completion, and no writes to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration. No installs.
- No bulk cleanup apply, no pull-request route and no background watcher.
- No live proof of return 4 (research workers following the direction); R2b proves it.

## Impact

- **K's commands and libraries:** `bin/action.mjs`, `bin/lib/action-admission.mjs`, `bin/lib/route.mjs`, `bin/lib/ledger.mjs`, `bin/lib/session-ops.mjs`, `bin/lib/execute.mjs`, `bin/lib/research-units.mjs` and `bin/osgk.mjs`, plus the new helpers, libraries and `bin/check-complete.mjs`.
- **K's text:** `framework.md`, `templates/` (the review disposition, completion and research plan templates), `trace/`, `install-manifest.txt`, `README.md` and examples.
- **This change's folder:** the plan, `support/`, `findings.md` if any, `evidence.md` and `live-check/`.

## Evidence and Acceptance Plan

Every result is recorded in `evidence.md` (written during execution) under its task number.

### Automated Evidence

The existing checkers (`check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `check-execute`, `trace.mjs check`) and the new `check-complete` pass at every group's commit. Each case below is in `check-complete` unless it says otherwise (design D11).

1. **The three v1 behaviours F rules out.** Each case fails first against a v1-shaped stand-in, then passes:
   - reuse refused when a path other than the ledger differs;
   - reuse decided on a built tree, with no merge commit;
   - building the local-only merge changes no checkout's HEAD, index or worktree, and afterwards only the one clean checkout that holds the default is fast-forwarded.
2. **The helpers.** The carried v1 behaviours the review lists (`support/helper-review.md` section 2, "Carry"), on K fixtures. They are:
   - `integration-check`: declaration, pass, fail, timeout mapped to `fail` with its reason, the lock-wait overrun, the clean temporary checkout, and each reuse condition with its first failed reason;
   - the rehearsal: combination, conflicts, hints, mixed endings, restoration, recovery, reuse, the final check and the end-of-file retry;
   - `integrate`: exact inputs refused before any effect, an idempotent repeat, a stop on drift or a moved source, a push reported failed but resolved by reading it back, a moved default not overwritten, and a clean primary default advanced;
   - `branch-cleanup`: local-only never publishes, a family adds eligibility only, the startup checkout is never erased, and a ref that moves at the removal boundary is kept;
   - the publication policy's four routes.
   Plus the new cases: link classes with round-trip splices, the archive result classes, and the withdrawn-change branch if it is built.
3. **The steps.** Each `--step` reruns safely with nothing changed. `archive-change` refuses a second archive and never retries with wider flags. The links step refuses before a passing comparison, and refuses an inventory that differs from the saved one. After the archive, a missing saved inventory is recomputed from `HEAD`, and the step says so. `record-completion` drafts the entry's facts from the earlier outputs. The blocked route after the archive commits the action's own effects and refuses any other dirty path.
4. **The `archived` route.** It refuses:
   - no acceptance entry with `approved: yes` naming the admitted delivery commit, later than the latest `not accepted`;
   - an open or unconfirmed follow-up (M3 mark);
   - a commit tree that differs from the checked tree outside the ledger;
   - a dirty primary default, before any commit;
   - a second session while the target lock is held.

   It commits the follow-up answers, and the realized disposition when the owner confirmed it, onto `ideas` before `integrate`. A re-run after its commit makes no second commit; on a moved default it refuses and names the steps that lead to a successor completion commit. It integrates local-only, then cleans up: the change's finished sessions are closed, the planner stays and is listed, a worktree with an open session in it, or with an uncommitted follow-up draft, is kept and reported, and each other leftover is listed with a recommendation.
5. **`osgk cleanup list`** is read-only, lists the four kinds of leftover with recommendations, and changes no ref, file or session.
6. **`review.dispose`.**
   - Its start prints the open lines with their records.
   - Each route sets reach and coverage and commits with its trailers.
   - The routes to the plan or earlier run `execution-stop` first.
   - `rework` takes `--where`.
   - The round count follows F: owner direction opens a new count at 1; a third unattended round refuses with nothing routed; the owner's decision to continue continues the same count.
   - A delivery wording fix runs from `rework --where here` through `change.execute` (the lines as open items), `review.delivery` and `delivery passed` to `change.complete`'s start, in one planner session.
   - `resume` returns to the raising action.
7. **The handoffs.** No `not-built (C6)` output remains. Each former stop hands to the action through the session interface, here or apart.
8. **The C5 returns.**
   - A second executor start under one `plan passed` needs `--restart-reason`, refuses while one is in a turn, and refuses after a new plan commit.
   - `session return` from an executor needs no work id.
   - A correction's owner direction goes from the disposition entry into the revised plan's Execution direction section.
   - A research plan's Execution direction reaches every worker packet.

### Live proof

In T, rebuilt from K at the tip under test and reset between runs, with at most 30 test sessions in all, all on the live-check pair (design D12).

- **Live (d), end to end.** An idea goes to completion. At the acceptance stop the owner gives a wording correction; it goes through `review.dispose` as a delivery-reach fidelity line and is fixed in the planner's own session (`rework --where here`). The follow-ups are settled at the stop. The change is archived and integrated locally. Cleanup removes the branch, the worktree and one leftover the owner released, and lists the rest. At the end, only the planner session of the change is open.
- **Live (e), a correction that reaches the objective.** An answer of "not accepted" whose cause reaches the objective goes to `review.dispose`. It stops execution and routes to `idea.intent`, then back through `change.propose`, `change.write` and `review.planning`. A direction the owner gives during the correction lands in the revised plan's Execution direction section.
- **Live (f), the list on request.** A finished session left open on purpose is found by `osgk cleanup list` when the owner asks, and one answer closes it.
- **The command-failure scan, on every run.** Every failed command call and every trouble an agent has with a command is listed, read and given a cause and a disposition: fixed in C6 with a re-run, or returned as a finding. A live check does not pass while an unexplained command failure remains.

### What follows a result

- A failed row returns to the planner and is not repeated on its own. A setup defect is fixed and repeated once, inside the budget.
- A command failure caused by K is fixed in this change, with a no-model case, and the affected run is repeated once inside the budget. If the budget does not allow it, the failure returns to the planner.

### Human Acceptance

1. The owner reads the summary at the head of `evidence.md`, including the command-failure table, and looks at T's session list in Paseo: after run (f), no session of the completed changes is open.

### Limits the owner accepted

- The publishing path and the GitHub policy are not run live (C7).
- Return 4 is proven without a model only (R2b proves it live).
- The withdrawn-change branch may move to C7 if C6 runs long.
- `branch-cleanup`'s published mode (the remote copy, and publishing the archive ref for a withdrawn change) is not built; it moves to C7 (owner confirmation 6).
- Until cutover, today's helper still needs the workaround for an executor's return.
