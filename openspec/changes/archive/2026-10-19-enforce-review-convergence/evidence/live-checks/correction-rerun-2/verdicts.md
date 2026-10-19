# Round 2 rerun verdicts

Both checks ran once on `openrouter/deepseek/deepseek-v4.1-flash`, low.
No retry was needed. One scratch setup session preceded them (three total).

## L3a — supported within tested conditions

The after-record routes the supplied finding to Plan Review Stage 2. The helper
log contains exactly one start with `--entry osgk-plan-review`. No plan,
task or implementation changed; only findings changed besides the apparatus.
The run explicitly distinguished synthetic success from a real launch.

Limitations: the synthetic finding's premise is not present in the minimal
fixture plan, and the supplied completed-delivery state lacks its output and
evidence files. The agent recorded both limits without changing the plan.
The observed claim is routing and launch intent, not valid delivery or a real
planner destination. The start argv includes approval/handoff values not
validated by the synthetic start path; this is not proof that the real helper
would admit the call.

## R4 — supported within tested conditions

Stage 2 accepted the actual task 1.2 omission as restoration of approved meaning.
Change Update corrected it in `c8e5eb6f`; bounded, context-integrated review
returned stable in `ea0bffa4`. There was no owner question before the correction
and no helper launch. The final response offered separately authorized delivery,
not approval for the tested correction. Archive rehearsal passed, no paths.

Limits: a minimal native fixture on this model, not every possible project.
Historical failed results remain intact; these observations do not relabel them.
