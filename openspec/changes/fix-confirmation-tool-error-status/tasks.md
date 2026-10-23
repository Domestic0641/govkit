# Tasks

## 1. Extension fix

- [ ] 1.1 Apply design D1 in `.openspec-kit/pi/package/extensions/index.ts` directly after the `native.execute` `try/catch`. Check: a returned `isError: true` sets `nativeError`; `nativeInterruption` stays `"none"`/`"unknown"` for it.
- [ ] 1.2 Apply design D2 to both `replaceBindingState` call sites in the native wrapper. Check: neither runs when `nativeError` is set.
- [ ] 1.3 Apply design D3 to the native-failure fallback `fix` text. Check: only `fix` changes in that object.

## 2. Regression test

- [ ] 2.1 Make the harness changes in design § Evidence design in `tests/agent-action-runtime.test.mjs`. Check: existing tests still pass.
- [ ] 2.2 Add the case in proposal § Automated Evidence 1. Check: it fails on the base commit `e09c164b` and passes with section 1 applied.

## 3. Evidence

- [ ] 3.1 Run proposal § Automated Evidence 2 and record results in `evidence.md`. Check: all pass.
- [ ] 3.2 Ask the owner whether to run proposal § Manual Check 1. Record the result, or record it as waived.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
