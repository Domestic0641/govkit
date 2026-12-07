# The first change in a hosted project: test-offload, plan `fast-check`

Reviewed 2026-12-07 from the plan, its ledger, `govkit measure fast-check`, and the planning
session's log (`~/.pi/agent/sessions/--home-ubuntu-Dev-test-offload--/…01a2507d….jsonl`).
Kit: govkit-v0.1.3. Planner: Opus 5.5. No worker for the task; one fresh delivery reviewer.

## Result
- 2.00 US dollars (planning 1.67, delivery review 0.33), 28 minutes, 5 owner messages after the request.
- The cause was in `bin/remote-test`, not in the test: a background `sleep 30` kept the lock file open after a run ended. One line fixed it; two checks were added. The project's check went from 415 s to 30.5 s. `remote-runs` gained requirement R10.
- About 18 of the 28 minutes were three runs of the slow suite by the planner (a timing profile 7 min, a trace 3 min, the new checks failing on the old code 7.5 min).

## Worked
- The whole path in a project that is not the kit's own, with no blocking refusal.
- The planner told the owner the cause changed the scope before planning it.
- The planner's own plan check found a real fault (the Proof was the whole suite).
- The project's check ran once, at the delivery check, and the merge reused it.
- A fresh session reviewed the delivery because the planner did the task itself; it explained both flags.
- `follow-up add --kit` filed a follow-up in the kit's repository from the project.
- The session was renamed `planning · fast-check`; the acceptance entry records "not observed" for the owner's scenario, truthfully.

## Defects and friction
1. A task step cannot name a file without an extension (`bin/remote-test`): the path pattern in `plan.mjs` needs one. The planner wrote "(no file)", so the delivery check flagged the file as unplanned.
2. Overwriting an item draft loses its `## Record` foot, and the refusal does not say how to restore it. The planner read the kit's source five times to find the form. (Known since 2026-12-06, not fixed.)
3. `hand --unit delivery-review` refused with "no action was started"; the planner then started the action three times (once piped to nothing, which ran the mechanical check for 33 s and showed no output).
4. Kit source read to learn formats: 6 calls. Kit output piped or cut: at least 9 calls, against the rule; starts printed 289, 416 and 422 lines.
5. The check before the plan's ask reported "2 of 5 records incomplete" for the approval entry that cannot be answered before the owner answers.
6. The follow-up the change was started from (`make-the-remote-test-suite-fast…`) is still open: the item did not name it, and half of it (the written test contract) is in fact still wanted.
7. `govkit.yaml` in test-offload still says 415 s and a 480 s limit; a follow-up is open there.
8. Publication was `manual`, so the merge was not pushed until the owner asked; the owner set `balanced` and asked for a host-level setting (follow-up filed in the kit).
9. The project has no way to run one check of its suite, so "fails on the old code" cost a whole 7.5-minute run.
