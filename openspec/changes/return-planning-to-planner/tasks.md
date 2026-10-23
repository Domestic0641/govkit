# Tasks

## 1. Helper code

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/launch.mjs`, add a `labels`
  argument (array of `k=v`) to `launchSession` and append one
  `--label <k=v>` per entry to the `paseo run` args, before the hold prompt.
  Leave titles, recovery and adoption unchanged.
- [ ] 1.2 In `.openspec-kit/lib/session-handoff/paseo.mjs`, add a label
  lookup helper per design D1 (`ls --all --json --label osgk-change=<c>
  --label osgk-role=<r>`, then inspect each ID; keep non-archived agents
  whose expanded cwd realpath equals the worktree). Pass role labels from
  `startLifecycle` per D1's table.
- [ ] 1.3 Replace `isExecutorTitle`, `EXECUTOR_TITLE`, `TRUNCATED` and
  `closableExecutor` with `closableRole` per D5 (label membership + cwd +
  non-archived; no title). Rename reason `close-source-not-executor` to
  `close-source-not-role`. Update `index.mjs` exports if they reference the
  removed names.
- [ ] 1.4 Implement the return route in `startLifecycle` per D2, including
  the fallback reasons, `plannerFallback` on the final result, `returned` /
  `packet-delivered-to-planner`, and `ambiguous` /
  `return-send-failed-no-retry`. Skip admission and pair selection only on
  the `returned` path.
- [ ] 1.5 Add `osgk-change-update` to `ENTRIES`, refused without
  `--fresh-planner effectively-new` (`change-update-fresh-planner-required`),
  per D3. Accept `--fresh-planner owner-request|effectively-new`; refuse any
  other value (`fresh-planner-reason-unknown`).
- [ ] 1.6 Generalize the "Source session close" section per D4: list each
  named agent with its role and one `close-source --agent <id>` command;
  include previous live planners when the packet starts a planner.
- [ ] 1.7 Add `close-source --planner` and `mark-planner` per D1 and D5.
  Wire them in `index.mjs` (`OPERATIONS`, Paseo routing) and in
  `.openspec-kit/bin/session-handoff.mjs` (flags `--fresh-planner`,
  `--planner` as a bare switch like `--work`, usage string).

## 2. Tests

- [ ] 2.1 In `tests/session-handoff.test.mjs`, rewrite the close tests with
  `#<n> change-execute [<marker>]` titles and fake label listings, covering
  every case in the proposal's Automated Evidence 2.
- [ ] 2.2 Add return-route, fallback, send-failure, Change Update entry,
  label and previous-planner-close cases from Automated Evidence 1. Adjust
  existing launch mocks for the label lookups.

## 3. Rules and documentation

- [ ] 3.1 `harness-workspaces.md` edits per the design's Documentation Plan.
- [ ] 3.2 Narrow the `paseo send` clause in root `AGENTS.md` managed block and
  `.openspec-kit/templates/agents-block.md` identically (D6).
- [ ] 3.3 Skills, one or two lines each, linking to
  `harness-workspaces.md#owner-approved-session-launch`:
  - `osgk-change-initiate`: run `mark-planner` before the `initiate:`
    checkpoint (D1).
  - `osgk-change-execute`: around line 230, the escalation start returns to
    the planner; a `returned` result ends the session like a launch report.
  - `osgk-change-review`: a possible plan change uses the same route.
  - `osgk-plan-review`: replace "in the fresh planner session" (around line
    405) with the planner session; add D3's expected-coverage record, owner
    question and `--fresh-planner effectively-new` start where Stage 2 routes
    Change Update.
  - `osgk-change-update`: around line 118, add the one exception: a fresh
    planner started under D3.
  - `osgk-change-complete`: run `close-source --planner` once after
    integration; a refusal does not stop Completion.
- [ ] 3.4 In `.openspec-kit/standards/review-and-response.md` (around line
  615), change "in a fresh planner session" to the change's planner session
  per D2.

## 4. Verify

- [ ] 4.1 Run Automated Evidence 1–3 and record the results in
  `evidence.md`.
- [ ] 4.2 Run the D7 scratch proof: ask the owner for the cheap model pair,
  run scenarios 1–5, record each observation in `evidence.md`, then tear
  down as D7 describes and record the teardown.
- [ ] 4.3 Prepare the Human Acceptance 1 preview for Change Review. Do not
  record an owner answer.
