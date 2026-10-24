# Tasks

## 1. Helper code

- [x] 1.1 In `.openspec-kit/lib/session-handoff/launch.mjs`, add a
  `paseoLabels` argument (array of `k=v`) to `launchSession` and append one
  `--label <k=v>` per entry to the `paseo run` args, before the hold prompt.
  Leave titles, recovery and adoption unchanged.
- [x] 1.2 In `.openspec-kit/lib/session-handoff/paseo.mjs`, add a label
  lookup helper per design D1 (`ls --all --json --label osgk-change=<c>
  --label osgk-role=<r>`, then inspect each ID; return every non-archived
  match with its cwd, provider and status; callers classify the cwd). Pass role labels from
  `startLifecycle` per D1's table.
- [x] 1.3 Replace `isExecutorTitle`, `EXECUTOR_TITLE`, `TRUNCATED` and
  `closableExecutor` with `closableRole` per D5 (label membership + cwd +
  non-archived; no title). Rename reason `close-source-not-executor` to
  `close-source-not-role`. Update `index.mjs` exports if they reference the
  removed names.
- [x] 1.4 Implement the return route in `startLifecycle` per D2, placed after
  the checkpoint/worktree and workspace checks and before memory admission,
  with step 0's `launch-approval` handling and the `Return approval:` header,
  including
  the fallback reasons, `plannerFallback` on the final result, `returned` /
  `packet-delivered-to-planner`, and `ambiguous` /
  `return-send-failed-no-retry`. Skip admission and pair selection only on
  the `returned` path.
- [x] 1.5 Add `osgk-change-update` to `ENTRIES`, refused without
  `--fresh-planner effectively-new` (`change-update-fresh-planner-required`),
  per D3. Accept `--fresh-planner owner-request|effectively-new`; refuse any
  other value (`fresh-planner-reason-unknown`). Add `osgk-change-update` to
  the planner role's `workflows` in `.openspec-kit/config/model-roles.yaml`.
- [x] 1.6 Generalize the "Source session close" section per D4: list each
  named agent with its role and one `close-source --agent <id>` command;
  include previous live planners when the packet starts a planner.
- [x] 1.7 Add `close-source --planner` and `mark-planner` per D1 and D5.
  Wire them in `index.mjs` (`OPERATIONS`, Paseo routing) and in
  `.openspec-kit/bin/session-handoff.mjs` (flags `--fresh-planner`,
  `--planner` as a bare switch like `--work`, usage string).

## 2. Tests

- [x] 2.1 In `tests/session-handoff.test.mjs`, rewrite the close tests with
  `#<n> change-execute [<marker>]` titles and fake label listings, covering
  every case in the proposal's Automated Evidence 2.
- [x] 2.2 Add return-route, fallback (including `planner-wrong-worktree` for a
  label match in another cwd), send-failure, `always-external`,
  `always-ask` with and without `launch-statement-yes`, a worktree mismatch
  refused before any lookup, Change Update entry, label and
  previous-planner-close cases from Automated Evidence 1, plus: `returned`
  carries no `manualHandoff`; a non-idle previous planner is not named;
  ordinary launches keep their refusal precedence; an owner pair does not
  bypass `always-external`/`always-ask` on a return; manual
  `mark-planner`/`close-source` report `manual-unsupported`. Adjust
  existing launch mocks for the label lookups.

## 3. Rules and documentation

- [x] 3.1 `harness-workspaces.md` edits per the design's Documentation Plan,
  including replacing "Change Update never gets a fresh-session launch…" and
  "The change's planner is never closed; it stays open until the change
  completes.", and adding the abandonment command.
- [x] 3.2 Narrow the `paseo send` clause in root `AGENTS.md` managed block and
  `.openspec-kit/templates/agents-block.md` identically (D6).
- [x] 3.3 Skills, one or two lines each, linking to
  `harness-workspaces.md#owner-approved-session-launch`:
  - `osgk-change-initiate`: run `mark-planner` before the `initiate:`
    checkpoint (D1).
  - `osgk-change-execute`: around line 230, the escalation start returns to
    the planner; a `returned` result ends the session like a launch report.
    Update the fresh-planner wording around lines 357 and 417 the same way.
  - `osgk-change-review`: a possible plan change uses the same route.
  - `osgk-plan-review`: a returned packet is an automatic handoff (re-run
    placement and Governance, no owner input); after a `bounded` Update
    whose Preflight finds `effectively new`, stop for the owner.
  - `osgk-plan-review`: replace "in the fresh planner session" (around line
    405) with the planner session; add D3's expected-coverage record, owner
    question and `--fresh-planner effectively-new` start where Stage 2 routes
    Change Update.
  - `osgk-change-update`: around line 118, add the one exception: a fresh
    planner started under D3. At the eligibility text (around lines 34–36,
    "internal successor under the applicable originating frame"), add that
    such a session is that internal successor: it establishes the same
    originating frame and takes the Stage 2 correction, coverage and owner
    words from `plan-review.md`.
  - `osgk-change-complete`: run `close-source --planner` once after
    integration; a refusal does not stop Completion.
- [x] 3.4 In `.openspec-kit/standards/review-and-response.md` (around line
  615), change "in a fresh planner session" to the change's planner session
  per D2.

## 3b. Isolated-review criteria (D8)

- [x] 3.5 In `.openspec-kit/lib/session-handoff/review.mjs` and
  `bin/session-handoff.mjs`, implement D8's helper rules
  (`--owner-request`, `effectively-new` needs `--owner-decision`), update the
  usage text and refusal recovery text.
- [x] 3.6 Add tests: `new` dispatches; `effectively-new` without
  `--owner-decision` refuses `review-effectively-new-needs-owner`; with it
  dispatches; `--owner-request` dispatches at any coverage; `bounded` without
  `--owner-request` stays refused.
- [x] 3.7 Rewrite `review-and-response.md` "Classify the review scope and
  choose Stage 1" and the fresh-session line in "Freeze a contained packet"
  per D8.
- [x] 3.8 Update Stage 1 selection text in `osgk-plan-review` (step 3, and
  every "fresh session"/"never dispatch" human-entry line) and
  `osgk-change-review` the same way. In `osgk-plan-review` Stage 2, the
  effectively-new question states that a yes covers the fresh planner and
  the isolated review after it; Preflight cites that record.

## 3c. Close idle unnamed executors at Complete (Plan Review round 9, option A)

- [x] 3.9 In `.openspec-kit/lib/session-handoff/paseo.mjs`, extend `close-source --planner` per D4 (paragraph on
  `close-source --planner`): after the planners, list live agents with `osgk-change=<change>` and
  `osgk-role=executor`, skip the caller, stop and archive each idle one with the existing per-agent checks, and
  report a running one as `executor-running` without stopping it. Update the usage text if it describes the command.
- [x] 3.10 Add tests in `tests/session-handoff.test.mjs`: an idle executor is closed; a running executor is reported
  `executor-running` and not stopped; the caller is skipped; planners still close as before.
- [x] 3.11 Update the `close-source --planner` description in `harness-workspaces.md` and the close step in
  `osgk-change-complete` to say idle executors are closed too.

## 4. Verify

- [x] 4.1 Run Automated Evidence 1–3 and the 3.6 tests and record the results in
  `evidence.md`.
- [x] 4.2 Run the D7 scratch proof: ask the owner for the cheap model pair,
  write the scratch overlay, start Initiate by the approved direct
  `paseo run`, run scenarios 1–5 and 4b, record each observation in `evidence.md`, then tear
  down as D7 describes and record the teardown. Follow D7's scratch naming,
  owner notice and recovery from outside interruption (at most two rebuilds).
- [x] 4.3 Prepare the Human Acceptance 1 preview for Change Review. Do not
  record an owner answer.
- [x] 4.4 Rerun `node --test tests/session-handoff.test.mjs` and `openspec validate --strict`, and record them in
  `evidence.md` as the 3.9–3.11 proof. The live D7 run is not repeated: the change is one more label lookup in an
  already live-proven command, and the unit tests prove the new branch.

## 5. Latest sessions stay open; Change Review in the planner (design D9, Plan Review round 10)

- [x] 5.1 Helper (`paseo.mjs`, `index.mjs`, `bin/session-handoff.mjs`): remove `close-source --planner` and its Round 9
  executor sweep, with their usage text; apply the D2 return route to `osgk-change-review` too; label a fresh
  `osgk-change-review` planner (D1); drop the executor from return packets' "Source session close"; when starting
  `osgk-change-execute`, name older idle labelled executors of the change for closing (D9). Add
  `osgk-change-review` to the planner role's `workflows` in `.openspec-kit/config/model-roles.yaml`.
- [x] 5.2 `harness-workspaces.md`: replace "After Execute checkpoints delivery, Change Review runs in the Execute
  session" and the executor-runs-Change-Review sentence (around line 486) with D9's planner route; state keep-latest
  closing; remove `close-source --planner` and the abandonment command; state the owner approval points and
  completion approval.
- [x] 5.3 Skills: `osgk-change-execute` hands each completed delivery to the planner with
  `start --entry osgk-change-review` (a `returned` result ends the session like a launch report) and never runs
  Change Review; `osgk-change-review` presides in the planner, dispatches isolated Stage 1 from it, routes per D9, and
  after a ready review asks the owner to approve completion with Human Acceptance and starts Change Complete only
  after yes; `osgk-change-complete` removes its close step; `osgk-plan-review` Stop and return: after a stable plan
  from a Change Review finding, the new executor's delivery returns to this planner. Update
  `review-and-response.md` lines that place Change Review in the Execute session.
- [x] 5.4 Tests in `tests/session-handoff.test.mjs`: an executor's `--entry osgk-change-review` returns to the planner
  and falls back like Plan Review; return packets name no executor; an Execute launch names an older idle executor
  and not a busy one; `close-source --planner` is refused as unknown; remove the Round 9 sweep tests.
- [x] 5.5 Run D9-L as design D9 describes (fresh scratch per D7 Setup, owner notice, cheap pair, recovery limits,
  teardown) and record each observation in `evidence.md`.
- [x] 5.6 Rerun Automated Evidence 3 and record it; update the Human Acceptance 1 preview.

## 6. Session titles by kind and `main` merge (design D10–D11)

- [x] 6.1 `launch.mjs`: kind-based titles and per-kind numbering (D10); pass the kind from `paseo.mjs` for lifecycle, review and work launches.
- [x] 6.2 `harness-workspaces.md` title paragraph (around line 296) describes `<Kind> #<n> [<marker>]`; update any skill or standard text that shows `#<n> <workflow>`.
- [x] 6.3 Tests in `tests/session-handoff.test.mjs`: each kind's title, per-kind counting, old titles not counted, unreadable listing; update fixtures expecting the old form where they assert titles.
- [x] 6.4 Merge `main` into the branch per D11 and record the resolution and checks in `evidence.md`; practice archive no longer reports `merge-conflict`.
