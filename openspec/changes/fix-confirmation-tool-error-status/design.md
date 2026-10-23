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

The kit supports Pi 0.84.4 or newer. Pi 0.84.4 *throws* on a non-zero exit;
Pi 1.x *returns* `isError: true`. Every decision below must hold for both.

### D1: Treat a returned `isError` as a native failure, only for confirmation attempts

Add an exported pure helper in `.openspec-kit/pi/package/extensions/index.ts`,
`nativeFailureOf(toolResult, thrown)`, which returns `thrown` when set,
otherwise an `Error` carrying the result's text when `toolResult?.isError ===
true`, otherwise `undefined`.

Apply it only where private confirmation evidence exists: after the attempt
directory has been read and `knownAttempts` is true (before the
inspection-only check and the result phase), set `nativeError =
nativeFailureOf(toolResult, nativeError)`.

An ordinary bash call with no confirmation attempt keeps its current
behaviour on every Pi version: a returned failure is returned unchanged,
including `details` and `structuredContent`; a thrown failure is rethrown.
`diagnostic.nativeInterruption` stays `"none"`/`"unknown"` for a returned
failure.

### D2: A failed native command never adopts or retains confirmation state

On the invocation path, when `nativeError` is set:

- do not call `replaceBindingState`;
- set `retainedBinding = null` and `currentDelivery = null`, so neither the
  failed result nor an older frame is reused; and
- keep the existing append of the `osgk.action` record and the existing
  catch-block `markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved")`.

This matches the accepted precedent in the existing test `confirmation
continuity: … interrupted` (`tests/agent-action-runtime.test.mjs`, about line
1501): after a failed confirmation attempt, the next confirmation selects
`governance.establish-frame` with no state, in both the retained and the
reopened adapter. It also satisfies the accepted requirements against reusing
obsolete state (`openspec/specs/agent-action-runtime/spec.md`, "Uncertain
native evidence…" and the supersession scenarios near lines 902–912), so
`skip_specs` holds. Unrelated failing commands with no confirmation attempt
still preserve the earlier frame (existing test "unrelated errors preserve
exact state").

### D3: Fix text

In the native-failure fallback object on the invocation path, change `fix` to:
"The bash command failed, so the working state is not confirmed. Run
`./osgk governance.confirm-frame` as its own bash call, then run other
commands separately; do not replay effects." Keep `code`, `diagnostic` and
`knownOutcome` unchanged.

### D4: The `transport.invocation === null` branch follows D2 and D3

That branch (reached when the compact entry exceeds 64 KiB) must also check
`nativeError`. When it is set: do not call `replaceBindingState`, set
`retainedBinding = null` and `currentDelivery = null`, keep
`markProjectionFailure`, and throw the same native failure shape as the
invocation path, with the D3 fix text, instead of returning determination
text.

## Evidence design

- **Returned-failure branch (Pi 1.x), deterministic:** unit-test
  `nativeFailureOf` directly with a returned `{content:[{type:"text",text:"Command exited with code 1"}], isError:true}`,
  a successful result, and a thrown error.
- **Wiring for both Pi behaviours:** in the fixture harness, add an option
  that wraps the registered tool's native result so it is returned with
  `isError: true` instead of thrown. Do this by passing an optional
  `createBashTool` override to `registerActionBash` (second parameter,
  test-only; production callers pass nothing). The override delegates to the
  real tool and converts a thrown `Command exited with code N` into Pi 1.x's
  returned shape. Run each chained case twice: real 0.84.4 (thrown) and
  wrapped (returned). Name the branch in each assertion.
- Make the harness's synthetic tool-result append set `isError` from
  `Boolean(error) || result?.isError === true`, matching Pi.
- Extend the harness `call` with `options.suffix`, which appends a raw shell
  suffix such as `; false` to the built command.

## Risks / Trade-offs

- A command chained *before* the confirmation that fails, followed by a
  succeeding confirmation, exits 0 and is unaffected. Accepted.
- Agents lose the successful determination when a trailing command fails,
  and an earlier frame in the same session is retired too; they must re-run
  the confirmation. This is intended and matches the existing interrupted-
  attempt behaviour.
- The `createBashTool` override parameter is a test seam on an exported
  function. It is optional and unused in production.

## Migration Plan

None. The extension ships in the kit payload; installs pick it up on upgrade.
