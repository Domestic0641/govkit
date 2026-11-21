# Tasks: planner-return-delivery

## 1. Helper

- [ ] 1.1 Create `.openspec-kit/lib/session-handoff/deferred-return.mjs` with `startDeferredReturn` and `runDeferredReturn`, exactly as design Decision 2. Include:
  - the private `mkdtemp` directory with modes 0700 and 0600;
  - the recheck spec as data;
  - the default limit of 86400 s, overridable only by `OSGK_RETURN_WAIT_SECONDS`;
  - the result states `waiting`, `returned`, `ambiguous`, `planner-wait-timeout`, `planner-wait-failed` and `planner-recheck-failed`, with `manualHandoff` on every fallback;
  - removal of `packet.txt` and `job.json` once the result is final;
  - no retry and no second wait.

  Reuse `sendPacket`, `findLabelledAgents` and `findWorkPlanners` from `paseo.mjs` by exporting them. Do not copy them. If `paseo wait --json` does not report an idle end distinguishable from a timeout (check with `paseo wait --help` and the first E6 step), stop and return to planning.
- [ ] 1.2 In `.openspec-kit/lib/session-handoff/paseo.mjs` `deliverToPlanner`, apply the check order of design Decision 1:
  - the self check `planner-is-sender`;
  - launch approval before the status check;
  - the `defer` path that returns `queued`, falling back to `planner-busy` only when the waiter cannot start.

  Add injectable `env` and `defer` parameters.
- [ ] 1.3 Wire both routes as design Decision 3. `returnToPlanner` finishes `queued` with no launch or admission. `returnToWorkPlanner` returns `queued`. Make `handoffResult` and the CLI accept `queued` as a success status.
- [ ] 1.4 In `ensureWorkPlanner`, refuse `work-planner-ambiguous` with `plannerIds` when more than one planner is found (design Decision 4).
- [ ] 1.5 In `markPlanner`, add the `--work-id` other-planner refusal and `--replace` exactly as design Decision 5. That covers the overwrite labels `osgk-work-planner-<id>=replaced` and `osgk-role=replaced-planner`, the label-caller-first order, the confirmation and the result reasons. In `.openspec-kit/bin/session-handoff.mjs`, parse `--replace` only for `mark-planner --work-id`, refuse it elsewhere with `option-outside-mark-planner-work`, and update the usage text.

## 2. Tests

- [ ] 2.1 In `tests/session-handoff.test.mjs`, extend the fake runner as design Decision 6. Add E1–E4. Change only the existing busy-planner expectations at the change-route cases (around lines 1456 and 1475) and the work-route case (around line 2580) to the queued results, and keep every other existing case passing unchanged.

## 3. Documentation

- [ ] 3.1 Edit `.openspec-kit/standards/harness-workspaces.md` "Return to the planner" and "Work sessions" as the design Documentation Plan says, including the replaced consumer-contract sentence. Edit no other document.

## 4. Evidence

- [ ] 4.1 Run E5.
- [ ] 4.2 Run the E6 live check once on this VPS, exactly as the design's Evidence and Acceptance Plan describes:
  - two scratch Paseo sessions, the label `osgk-work-planner-prd-live=yes`, and `OSGK_RETURN_WAIT_SECONDS=600`;
  - one send, to the scratch planner only;
  - then archive both scratch sessions.

  Do not address any other session. Use no Windows host.
- [ ] 4.3 Record E1–E6 results, the scratch session ids and the final result-file content in `openspec/changes/planner-return-delivery/evidence.md`.
