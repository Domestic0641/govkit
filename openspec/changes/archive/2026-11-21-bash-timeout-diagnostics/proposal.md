## Why

Under the `claude-bridge` provider, `pi-claude-bridge@0.12.0` (`src/index.ts:2351-2360`) sets `timeout = 120` on the execution copy of a bash call when the model sent none and the call is not `background: true`. The stored call keeps the model's original arguments. The kit's bash tool still tells the model the timeout is "optional, no default timeout" (`.openspec-kit/pi/package/extensions/index.ts:437`), so a model plans long commands without a limit and they are killed at 120 s. The resulting `osgk-native-timeout` report (`index.ts:67`) says only that the command "reached its Bash time limit"; it names neither the limit nor where it came from, so the agent and owner cannot tell that a provider default applied.

## What Changes

- The bash tool's `timeout` parameter description and tool description no longer claim there is no default. They say a model provider may apply a default limit (for example 120 s under claude-bridge) and that long-running commands should pass an explicit `timeout`.
- When a call times out, the `osgk-native-timeout` report states the limit that applied, in seconds, and its source: "set by the call" when the stored tool call contains the timeout, "applied by the provider or another extension" when only the execution copy has it, and "source unknown" when the extension cannot reliably tell the two apart. The existing "do not rerun" guidance is unchanged.

## Non-goals

- Changing the bridge, or changing or removing its 120 s default.
- Adding any kit default timeout.
- Changing timeout detection beyond what the report needs.
- Any Windows host action.

## Origin

- Discovered in the planner-return-delivery session (Paseo agent `576d123f`), where a long command was killed by the injected 120 s limit.
- Owner confirmation: the owner approved the planning meaning and route ("Appprve") in Pi session `01a1fc86-d236-7572-b0ad-15d733ac2379` after read-only research at `main@e9df4c4`. The confirmed explanation covered the four points above (description, timeout report with three source values, out of scope, extension-test evidence with no Windows actions).
- Roadmap relationship: standalone owner objective. The `action-framework-conversion` roadmap only lists `osgk-native-timeout` as a failure code to carry forward; no roadmap item owns this fix. The owner confirmed the standalone route.
- Improvement packet scan: no active packet under `improvements/` concerns bash timeouts or the bash tool description; none is used or dispositioned by this change.
- Publication policy: `balanced` (recorded in root `AGENTS.md`).

## Capabilities

### Modified Capabilities

- `agent-action-runtime`: the native Bash timeout description and the `osgk-native-timeout` report.

## Impact

- `.openspec-kit/pi/package/extensions/index.ts` (distributed kit payload).
- `tests/pi-extension-recovery.test.mjs` and the native bash tests under `tests/agent-action-runtime-bash*.test.mjs`.
- `openspec/specs/agent-action-runtime/spec.md` at completion.
