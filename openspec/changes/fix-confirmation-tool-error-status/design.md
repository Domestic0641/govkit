# Design

## Context

The Pi extension wraps native bash (`.openspec-kit/pi/package/extensions/index.ts`).
It calls `native.execute(...)` inside `try/catch` and stores a thrown error in
`nativeError`. Pi 1.2.0 returns, rather than throws, for a non-zero exit:
`toolResult.isError === true`. All later logic keys on `nativeError`, so a
returned failure is treated as success.

On the `transport.invocation` path the code also calls `replaceBindingState`
when `record.result.determination` is set, *before* it checks `nativeError`.
The binding check in the `context` handler then requires the state tool
result to have `isError` false, so any failed native result that already
replaced state raises `state-result-mismatch`.

## Goals / Non-Goals

Goal: a chained confirmation whose bash call fails yields a truthful native
failure and leaves no adopted state. Non-goals are in the proposal.

## Decisions

### D1: Treat a returned `isError` as a native failure

Immediately after the `native.execute` `try/catch`, if `toolResult?.isError`
is true and `nativeError` is unset, set `nativeError` to an `Error` whose
message is the result's text (for example `Command exited with code 1`), and
keep `toolResult` for its `details`. Every existing branch then behaves as
for a thrown error. `diagnostic.nativeInterruption` must still read `"none"`
or `"unknown"` for this case, never `"timeout"`/`"abort"` unless those were
positively observed.

### D2: Do not adopt state when the native command failed

On both the `transport.invocation === null` path and the invocation path,
call `replaceBindingState` (and clear `currentDelivery`) only when
`nativeError` is unset. When it is set, the confirmation's determination is
reported in the failure but not adopted, so the agent must re-run the
confirmation on its own. This is the confirmed outcome "state is not
confirmed". Recording of the native `osgk.action` entry is unchanged; Change
Execute must confirm that projection does not reuse that record as qualified
state (Automated Evidence 1's next-confirmation check proves it).

### D3: Fix text

In the native-failure fallback object on the invocation path, change `fix` to:
"The bash command failed, so the working state is not confirmed. Run
`./osgk governance.confirm-frame` as its own bash call, then run other
commands separately; do not replay effects." Keep `code`, `diagnostic` and
`knownOutcome` unchanged.

## Evidence design

Extend the harness `call` with an option (for example `options.suffix`) that
appends a raw shell suffix such as `; false` to the built command, and make
its synthetic tool-result append set `isError` from `Boolean(error) ||
result?.isError === true`, matching Pi. No other harness change.

## Risks / Trade-offs

- A command chained *before* the confirmation that fails, followed by a
  succeeding confirmation, exits 0 and is unaffected. Accepted.
- Agents lose the successful determination when a trailing command fails;
  they must re-run it. This is intended.

## Migration Plan

None. The extension ships in the kit payload; installs pick it up on upgrade.
