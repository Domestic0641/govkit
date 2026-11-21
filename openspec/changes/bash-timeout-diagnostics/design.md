## Context

The kit's Pi extension registers its own `bash` tool (`.openspec-kit/pi/package/extensions/index.ts`), which wraps Pi's native bash. Pi runs `tool_call` handlers on an execution copy of the arguments before `execute`; the bridge's handler adds `timeout: 120` to that copy. `execute(toolCallId, params, …)` therefore sees the injected value, while the assistant message stored in the session (`ctx.sessionManager.getBranch()`) keeps the model's original arguments. Timeout detection (`index.ts:488`) compares the native error with `params.timeout`, so it already detects injected timeouts correctly.

## Decisions

1. **Description text.** Replace the parameter description with wording equivalent to: "Timeout in seconds. Optional; a model provider may apply a default limit (for example 120 s under claude-bridge). Pass an explicit timeout for long-running commands." Add one sentence of the same meaning to the tool description. Keep the existing "Run calls one at a time" sentence.
2. **Limit and source.** At timeout, the applied limit is `params.timeout`. Determine the source by finding the stored assistant `toolCall` with id `toolCallId` on the current branch:
   - found and its arguments contain a numeric `timeout` → `call`;
   - found and its arguments have no `timeout` → `injected`;
   - not found, ambiguous, or lookup throws → `unknown`.
   No other signal (provider name, value 120) is used to guess the source.
3. **Report shape.** Add `timeoutSeconds` and `timeoutSource` (`call | injected | unknown`) to the native diagnostic only when `nativeInterruption` is `timeout`. Prefix the `osgk-native-timeout` fix with a sentence naming the limit and source in words: "set by the call", "applied by the provider or another extension", or "source unknown". The remainder of the fix, including the "Do not rerun" guidance and the `review-poll` exception, stays byte-identical. The static `FAILURE_RECOVERY` entry stays the fallback when no limit is known.
4. **Detection unchanged.** The `nativeInterruption` computation is not changed.

## Risks and limits

- If Pi ever persists the assistant message after `execute` starts, the lookup finds nothing and the report says "source unknown". This is truthful, not wrong. The live check (tasks 3.2) confirms the current ordering in Pi + claude-bridge.
- Mentioning claude-bridge in a distributed description names one provider; it is an example only and the wording stays provider-neutral.

## Alternatives rejected

- Inferring the source from `ctx.model.provider === "claude-bridge"` or the value 120: guesses, and wrong for other extensions.
- Adding a kit default timeout: out of scope by owner decision.

## Evidence and Acceptance Plan

- Description text (agent-facing, machine-consumed tool schema): mechanical exact-meaning test (task 1.2). No live behaviour check of model obedience is planned; the change removes a false claim and the owner-confirmed evidence is extension tests.
- Timeout report (agent-facing recovery text): unit/fixture tests for call-set, injected and unknown cases (task 2.3); existing fix-text assertions protect the preserved guidance.
- Live check (task 3.2): confirms Pi's ordering of stored message and `execute` under the real bridge, the one material uncertainty. Linux only.
- Full suite and strict validation (task 3.1). No new test group or guide is needed.

## Documentation Plan

No user documentation changes. The tool description and recovery text are the documentation; the accepted spec is updated at completion from the delta.
