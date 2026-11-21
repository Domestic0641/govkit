## 1. Description

- [x] 1.1 In `.openspec-kit/pi/package/extensions/index.ts:437`, replace the `timeout` parameter description and extend the tool description as in design Decision 1. Keep "Run calls one at a time" unchanged.
- [x] 1.2 Add a test (in the existing native bash registration tests) asserting the registered parameter description does not contain "no default timeout", mentions a provider default, and advises an explicit timeout for long commands.

## 2. Timeout report

- [x] 2.1 Implement the stored-call lookup and `call | injected | unknown` source per design Decision 2, used only when `nativeInterruption` is `timeout`. Do not change the `nativeInterruption` computation.
- [x] 2.2 Add `timeoutSeconds` and `timeoutSource` to the timeout diagnostic and prefix the `osgk-native-timeout` fix with the limit/source sentence per Decision 3; keep the rest of the fix byte-identical and keep the static entry as the no-limit fallback.
- [x] 2.3 Extend `tests/pi-extension-recovery.test.mjs` and the native bash timeout tests: call-set case, injected case (stored call without timeout, execution copy with timeout), and unknown case (no matching stored call). Assert the existing "Do not rerun" and `review-poll` assertions still pass and the abort case is unchanged.

## 3. Verification

- [x] 3.1 Run the full repository test suite and `openspec validate bash-timeout-diagnostics --strict`; record results in `evidence.md`.
- [x] 3.2 Live check on this Linux host in a Pi session under `claude-bridge` (no Windows host): run one bash call with no timeout that sleeps past 120 s, and one with `timeout: 3` and `sleep 10`. Record that the reports say "applied by the provider or another extension" and "set by the call" respectively, with the limits. If the injected case reports "source unknown", record it and return to planning before changing the design.
