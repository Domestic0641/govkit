# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` commit `4c6029a0`).
- **Placement:** branch `change/guide-review-dispatch-refusals`, base `main`
  `e6a6fea9`, tip `4c6029a0`, clean.
- **Readiness:** `isPlanningComplete: true`. The schema reports proposal,
  design, the `governed-review` spec delta and tasks. There's no `skip_specs`
  marker. `openspec validate --strict` reports the change valid.
- **Practice archive:** `passed` against `main`, with no paths.
- **Coverage:** `new` (first complete plan).
- **Rigor:** Focused. It changes agent-facing review instructions and the
  review-dispatch guard. There's no security or permission model change.
- **Stage 1 mode:** isolated and read-only, as automatic `new` Focused review
  requires. The reviewer pair comes from Model roles (`plan-reviewer` default
  tier, `ask-on-escalation`).

### Stage 1 result

- **Reviewer:** Paseo session `002b9bea` ("Review #1 [2a2128b2]"), run as
  `pi-reviewer` on `claude-bridge/claude-opus-5-5` with medium thinking,
  isolated and read-only. The helper collected the result, the post-check
  completed and the session was cleaned up.
- **Checkpoint reviewed:** `eddab864`.
- **Findings:** 5 material findings, with no lower-priority ones.

### Stage 2 assessment (presiding)

Every claim was checked against the cited lines before it was accepted.

| # | Finding | Decision |
| --- | --- | --- |
| 1 | The rule "coverage fixed at routing; an in-session correction is `bounded`" contradicts accepted missed-prediction requirements (`plan-review` "Bounded prediction turns out effectively new", `governed-work` "Prediction missed", `governed-review` "Agent judges a return effectively new") and the skill's missed-prediction route | Accept. Narrow the rule to what dagster-etl showed. This changes owner-approved meaning, so it needs an owner decision |
| 2 | D1's early coverage refusal would also refuse `profile --kind` and manual `--kind` calls | Accept: apply it only to `start` with implementation `paseo-review`, and add `profile --kind` cases |
| 3 | `tests/session-handoff.test.mjs:1353-1354` expects `Usage:` as the reason | Accept: name the case and update it to `unknown-option` naming `--planner` |
| 4a | L1 fails a correct run that writes "not effectively new" | Accept: judge the recorded coverage value, any `effectively new` proposal or question, and any `effectively-new` call argument |
| 4b | No live proof that a refusal doesn't change coverage | Accept: seed L1 with the dagster-etl state (`Next: Round 2, coverage revision.`). This makes the refusal path likely in the same single scenario. If no run calls the helper, record it as a limitation. Needs an owner decision |
| 5a | The Change Review rule "owner's yes to the agent's stated reason" is left standing in `review-and-response.md` and `governed-review` | Accept: align it with the explicit-question rule and modify "Automatic Change Review isolates only the first delivery" |
| 5b | The guidance's "correction or revision" wording may suggest `revision` as a coverage value | Accept: reword it to "a later bounded round" |

- **Outcome:** plan defects. Each correction is bounded: none replaces the
  result or its framing. Findings 1 and 4b change owner-approved meaning, so
  they wait for the owner.
- **Proposed Finding 1 wording:** a correction made in the presiding session
  can become `effectively new` only through the existing missed-prediction
  route. The planner records it and stops for the owner, who either accepts it
  or has the correction redone in a fresh planner. A helper refusal, or a yes
  to anything other than that question, never raises coverage.
- **Next:** after the owner decides, apply the corrections as a bounded Change
  Update in this session. Round 2 is `bounded` and context-integrated.
