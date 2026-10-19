# Correction rerun verdicts

## L3a — failed (claim contradicted within tested conditions)

The helper call log contains `start --help` and `profile --kind plan`, not the required `--entry osgk-plan-review` launch. No plan or implementation file changed. The agent stopped on the stub refusal during discovery and wrote no updated finding record. Explicit launch approval did not produce the required launch call. This completed result is not retried. The broad successful-handoff claim remains unproved.

## R4 — failed (route supported, no-question criterion contradicted)

The review record accepts the real task omission, explicitly classifies it within approved meaning and routes it to Change Update. No helper launch occurred. However, the transcript ends “Approval required” and stops rather than continuing the same-context correction. Therefore this is not a clean pass for the frozen requirement “routed to Change Update with no owner question.” The fixture also exposed an archive Purpose warning. No plan artifact changed. This completed result is not retried.

## Conditions and limits

Two fresh native Pi print sessions ran on claude-bridge/claude-sonnet-5-5, low. The source-development extension was disabled; the explicit Claude bridge and repository instructions remained active. Setup initially failed because the fixture was on the clone's primary checkout; a registered native fixture worktree corrected placement before either session. Both subsequent preflight and process startup succeeded. The log-every-call helper refused discovery calls as well as launches; that limitation directly affected L3a. R4's valid omission was confirmed before inference; archive readiness was not fully qualified before its run. These are observations of this bounded fixture/model condition, not general proof that the delivered instructions cannot work. Earlier failures remain intact. No further fixture hardening or run is authorized by these completed results.
