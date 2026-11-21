# Tasks: planner-return-delivery

## 1. Helper

- [x] 1.1 Create `.openspec-kit/lib/session-handoff/deferred-return.mjs` with `startDeferredReturn` and `runDeferredReturn`, exactly as design Decision 2. Include:
  - the state directory `${XDG_STATE_HOME:-~/.local/state}/osgk/returns/` (mode 0700, files 0600) and pruning of final result directories older than 7 days;
  - the recheck and fallback specs as data, and the deadline;
  - the per-planner lock (`locks/<plannerId>.lock`, `wx`, pid, stale-pid removal, a 5 s retry until the deadline);
  - the wait loop: exec timeout of the remaining seconds plus 60; waiting again when the same planner is found busy; one send per packet;
  - the result states `waiting`, `returned`, `ambiguous`, `planner-wait-timeout`, `planner-wait-failed` and `planner-recheck-failed`, with `manualHandoff` on every fallback;
  - the change-route fallback launch (the original argv once, with `OSGK_RETURN_FALLBACK=<reason>`, recorded as `fallbackLaunch`);
  - removal of `packet.txt` and `job.json` on finish.

  Reuse `sendPacket`, `findLabelledAgents` and `findWorkPlanners` from `paseo.mjs` by exporting them. Do not copy them. First check `paseo wait --help` and one short real `paseo wait --timeout` call against a scratch agent (in E6 step 1) for: the largest accepted `--timeout`, and an idle end that can be told apart from a timeout. If either check fails, stop and return to planning.
- [x] 1.2 In `.openspec-kit/lib/session-handoff/paseo.mjs` `deliverToPlanner`, apply the check order of design Decision 1:
  - the self check `planner-is-sender`;
  - launch approval before the status check;
  - the `defer` path that returns `queued`, falling back to `planner-busy` only when the waiter cannot start.

  Add injectable `env` and `defer` parameters.
- [x] 1.3 Wire both routes as design Decision 3:
  - `returnToPlanner` finishes `queued` with no launch or admission, and passes the fallback spec built from the CLI argv;
  - `returnToWorkPlanner` returns `queued` with `resultFile` and `manualHandoff`;
  - `startLifecycle` honours `OSGK_RETURN_FALLBACK` (skip the return, set `plannerFallback`, refuse unknown reasons);
  - make `handoffResult` and the CLI accept `queued` as a success status, and pass the CLI argv through;
  - update the `returnToWorkPlanner` docstring as the Documentation Plan says.
- [x] 1.4 In `ensureWorkPlanner`, refuse `work-planner-ambiguous` with `plannerIds` when more than one planner is found (design Decision 4).
- [x] 1.5 In `markPlanner`, add the `--work-id` other-planner refusal and `--replace` exactly as design Decision 5. That covers the overwrite labels `osgk-work-planner-<id>=replaced` and `osgk-role=replaced-planner`, the label-caller-first order, the confirmation and the result reasons. In `.openspec-kit/bin/session-handoff.mjs`, parse `--replace` only for `mark-planner --work-id`, refuse it elsewhere with `option-outside-mark-planner-work`, and update the usage text.

## 2. Tests

- [x] 2.1 In `tests/session-handoff.test.mjs`, extend the fake runner as design Decision 6. Add E1–E4. Change only the existing busy-planner expectations at the change-route cases (around lines 1456 and 1475) and the work-route case (around line 2580) to the queued results, and keep every other existing case passing unchanged.

## 3. Documentation

- [x] 3.1 Edit `.openspec-kit/standards/harness-workspaces.md` "Return to the planner" and "Work sessions" as the design Documentation Plan says, including lines 610–619 and 680–682 and the replaced consumer-contract sentence. Edit no other document.

## 4. Evidence

- [x] 4.1 Run E5.
- [x] 4.2 Run the E6 live check on this VPS exactly as the design's Evidence and Acceptance Plan describes, including its retry allowance and stop conditions:
  - two scratch Paseo sessions, the label `osgk-work-planner-prd-live=yes`, and `OSGK_RETURN_WAIT_SECONDS=600`;
  - two returns run through the worker's bash tool and timed;
  - the worker stopped and archived while the planner is busy;
  - the waiters' memory recorded;
  - sends only to the scratch planner, then the planner archived.

  Do not address any other session. Use no Windows host.
- [x] 4.3 Record E1–E6 results, the scratch session ids, return timings, waiter memory and the final result-file contents in `openspec/changes/planner-return-delivery/evidence.md`.

## 5. Change Review round 1 corrections

- [x] 5.1 Finding 1: make the crash handler in `deferred-return.mjs` write a complete result. It must include `manualHandoff` (read from `packet.txt` when it exists) and the original `plannerId`, `startedAt` and `deadline`. It must also apply the change-route fallback as for `planner-wait-failed` and remove `packet.txt` and `job.json`, as the normal finish does. Add a unit test that forces a crash after `job.json` is read. Add one code comment that a library caller without argv gets no fallback launch.
- [x] 5.2 Finding 2: edit the operation-list paragraph of `.openspec-kit/standards/harness-workspaces.md` as the Documentation Plan now says.
- [x] 5.3 Finding 3: name `packet.txt` beside `result.json` in the stale-`waiting` recovery sentence of "Queued delivery".
- [x] 5.4 Finding 4: rerun E5's full suite where `@earendil-works/pi-coding-agent` resolves, with no change to tracked files, and record the command and result. If failures remain, show they occur identically on `main` at the merge base, and record the new tests' contribution to the lane time. Untick 4.1 until this is recorded. Then rerun `node --test tests/session-handoff.test.mjs`, strict validation and the whitespace check.
- [x] 5.5 Record 5.1–5.4 in `evidence.md`, including the finding 5 lock-hold limit and its residual risk.
