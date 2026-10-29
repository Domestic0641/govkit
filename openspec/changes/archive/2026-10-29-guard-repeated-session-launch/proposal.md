## Why

Agents have started the same session twice. In change `isolate-test-git-identity` the planner ran `session-handoff.mjs start --kind change --coverage new --round 1` twice: Paseo writes `Using workspace ...` to stderr, the helper's Paseo runner (`execFileSync` without `stdio`) passes it through, the caller merged it with `2>&1`, the JSON no longer parsed, and the caller treated the completed call as failed and re-ran it. Archived change `return-planning-to-planner` `evidence.md:142` also records Change Execute started twice, with no recorded cause.

## Origin

- Owner direction: "Initiate the new chnage fix", via owner-approved session-handoff launch from Paseo agent e5eee39f; protected meaning confirmed ("Appporve"), then narrowed by the owner after Plan Review round 1 ("Approve" to stderr capture plus one instruction), 2026-10-29.
- Roadmap: standalone owner objective, a follow-on defect fix to the Done item "configurable-recoverable-session-handoffs" in `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`. No roadmap writes.
- Improvement packet scan: `improvements/archive/2026-09-01-prevent-repeated-isolated-review-dispatch` is related history (procedural only), referenced and not re-dispositioned. Active packets under `improvements/features/` are unrelated and unchanged.

## What Changes

- Every Paseo CLI call the helper makes captures stderr, so the helper's stdout is only its JSON result.
- One instruction where agents run `start`: once `start` has returned, do not run it again for the same work; if its output cannot be read, inspect it or ask the owner.

Non-goals: a runtime repeat guard (launch-key labels, pre-launch lookup, override flag), changes to in-call timeout reconciliation, Windows-host actions.

Baselines: the original plan added a launch-key guard. Plan Review round 1 showed it drew in review-round, owner-request, baseline and refusal-shape rules and could block a lost review's retry behind owner approval. The observed cause is the stderr leak; the second case has no recorded cause. The owner chose the smaller fix.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: the session-handoff helper keeps Paseo stderr off its standard output.

## Impact

`.openspec-kit/lib/session-handoff/{paseo,review,profiles}.mjs`, `.openspec-kit/standards/review-and-response.md`, `.openspec-kit/standards/harness-workspaces.md`, `tests/session-handoff.test.mjs`.
