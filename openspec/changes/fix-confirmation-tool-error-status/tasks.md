# Tasks

## 1. Extension fix

- [ ] 1.1 Apply design D1 in `.openspec-kit/pi/package/extensions/index.ts`: add the exported `nativeFailureOf` helper and call it only when `knownAttempts` is true. Check: an ordinary command with no confirmation attempt returns or throws exactly as before.
- [ ] 1.2 Apply design D2 on the invocation path. Check: with `nativeError` set, `replaceBindingState` is not called and `retainedBinding` and `currentDelivery` are null; append and `markProjectionFailure` are unchanged.
- [ ] 1.3 Apply design D3 to the native-failure fallback `fix` text. Check: only `fix` changes in that object.
- [ ] 1.4 Apply design D4 to the `transport.invocation === null` branch. Check: with `nativeError` set it throws the native failure with the D3 text and adopts no state.
- [ ] 1.5 Add the optional `createBashTool` override parameter to `registerActionBash` per design § Evidence design. Check: `createOsgkExtension` passes nothing and production behaviour is unchanged.

## 2. Regression tests

- [ ] 2.1 Make the harness changes in design § Evidence design (`options.suffix`, `isError` from the result, the wrapped-tool option). Check: existing tests still pass.
- [ ] 2.2 Add cases 1–4 in proposal § Automated Evidence 1. Check: each new-behaviour case fails on base `e09c164b` and passes with section 1 applied; each assertion names its branch (thrown or returned).

## 3. Evidence

- [ ] 3.1 Run proposal § Automated Evidence 2 and record results in `evidence.md`. Check: all pass.
- [ ] 3.2 Run proposal § Live Check 1 within its envelope, after the SETUP-OK preflight. Record the per-run record in `evidence.md`. Check: the Live Check 1 pass condition, or the run recorded as fail or not reproduced for Change Review; the scratch is deleted and `trust.json` is unchanged.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
