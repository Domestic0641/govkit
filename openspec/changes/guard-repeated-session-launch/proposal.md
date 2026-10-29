## Why

`session-handoff.mjs start` has no guard against a caller running `start` again for the same session after an earlier call already completed. The existing safeguard (governed-review "Review launches share the lifecycle launch safeguards") reconciles only an uncertain start inside one call. Two duplicates have been observed:

- In change `isolate-test-git-identity` the planner ran `start --kind change --coverage new --round 1` twice. Paseo writes `Using workspace ...` to stderr (paseo cli `agent/run.js:386`); the helper's `execFileSync` runner in `.openspec-kit/lib/session-handoff/paseo.mjs` and `review.mjs` passes stderr through, the caller merged it with `2>&1`, JSON parsing failed and the caller re-ran.
- Archived change `return-planning-to-planner` `evidence.md:142` records Change Execute started twice from Initiate.

## Origin

- Owner direction: "Initiate the new chnage fix", via owner-approved session-handoff launch from Paseo agent e5eee39f; protected meaning confirmed by the owner ("Appporve") on 2026-10-29.
- Roadmap: standalone owner objective, a follow-on defect fix to the Done item "configurable-recoverable-session-handoffs" ("safe retry without duplicate sessions") in `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`. No roadmap writes.
- Improvement packet scan: `improvements/archive/2026-09-01-prevent-repeated-isolated-review-dispatch` is related prior history; it was dispositioned as procedural only and explicitly not runtime enforcement, so it is referenced, not reused or re-dispositioned. Active packets under `improvements/features/` (add-bounded-cheap-classifier, cross-platform-line-endings, domain-packs, optimize-harness-context-compaction) are unrelated and unchanged.

## What Changes

- Every review or lifecycle session `start` launches carries a launch-key Paseo label: review kind, round and checkpoint for reviews; entry and checkpoint for lifecycle sessions. `--work` sessions are not keyed.
- Before launching, `start` lists sessions (archived included) with the same key in this worktree; if any exist it refuses with `launch-already-made`, reports the earlier session id(s), and launches nothing.
- A deliberate repeat needs the new `--repeat-approval "<owner words>"`, which is reported in the result.
- The helper captures Paseo child stderr so its stdout carries only the helper's JSON.

Non-goals: adopting a completed earlier session, a state file or registry, changes to `close-source`, `mark-planner`, `--work`, or in-call timeout reconciliation. No Windows-host actions.

Baselines: the smallest complete plan is a label check plus stderr capture; adoption was rejected (a finished review is stopped and archived, its text cannot be reliably returned) and a registry was rejected (Paseo labels already persist and are queried for role labels).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: the session-handoff helper refuses a repeated launch for the same key unless the owner approves the repeat, and keeps child stderr off its stdout.

## Impact

`.openspec-kit/lib/session-handoff/{launch,paseo,review}.mjs`, `.openspec-kit/bin/session-handoff.mjs`, `.openspec-kit/standards/harness-workspaces.md` (Owner-approved session launch), `tests/session-handoff.test.mjs`.
