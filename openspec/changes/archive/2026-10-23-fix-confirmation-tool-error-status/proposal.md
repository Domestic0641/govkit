# Proposal

## Why

When an agent chains `./osgk governance.confirm-frame …` with another command
in one bash call, and a later command exits non-zero, the confirmation breaks
in a misleading way. Pi session `01a16969-f4a7-734a-a240-8ac659b89e6c` showed
it: a trailing `grep -c` printed `0` and exited 1.

Pi 1.2.0's bash tool does not throw on a non-zero exit. It returns a normal
result with `isError: true` and the text `Command exited with code N`. The
kit's Pi extension only treats a *thrown* error as a native failure
(`.openspec-kit/pi/package/extensions/index.ts`, the `native.execute` call and
the `if (nativeError)` branch). It misses the returned failure and takes the
success path, which:

- replaces the tool output with the confirmation's success text;
- keeps `isError: true` on the result; and
- adopts the new working state, which the next model request rejects as
  `osgk-context-binding-changed: state-result-mismatch`, shown to the agent as
  "History was branched or edited".

The agent sees success, then a false history-editing error, and stops.

The accepted `agent-action-runtime` requirement "Uncertain native evidence
forbids effect inference exposure and replay" already says the wrapper must not
infer success from raw exit status. This change restores that behaviour.

## What Changes

1. When a confirmation attempt ran, the extension treats a returned bash
   result with `isError: true` the same as a thrown error (design D1).
   Ordinary bash calls are unchanged.
2. On that path a confirmation's new state is not adopted and any earlier
   frame is retired, so no later `state-result-mismatch` fires and the next
   confirmation starts fresh (design D2, D4).
3. The native-failure fix text tells the agent to run `governance.confirm-frame`
   as its own bash call (design D3).
4. Regression tests cover both Pi failure behaviours (thrown and returned),
   with and without an earlier frame, plus an ordinary returned failure.

## Non-goals

- Refusing chained confirmation commands. It would need shell parsing, and the
  wrapper must handle returned failures anyway.
- Rewording the `state-result-mismatch` message. After this fix it no longer
  fires in this case. The wording is still poor for other causes; that is a
  follow-up, not part of this change.
- Keeping the other commands' output. The wrapper replaces output on purpose.
- Any spec, roadmap or documentation change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: the change restores the accepted
`agent-action-runtime` requirement "Uncertain native evidence forbids effect
inference exposure and replay" (`openspec/specs/agent-action-runtime/spec.md`)
and preserves every other accepted behaviour contract. "Native semantic
validity is distinct from recording durability" is unchanged-compatible: it
covers a valid result with uncertain *recording*, not a failed native command.

## Impact

- `.openspec-kit/pi/package/extensions/index.ts` (distributed kit payload).
- `tests/agent-action-runtime.test.mjs`.

## Origin and planning authority

- **Owner direction.** The owner reported "something is broken" for session
  `01a16969…`, received the diagnosis, then said "please start a new change to
  correct this bug." They approved the proposed plan and standalone delivery
  with "approve." Source: Pi session `01a1696b-3ff2-7149-b09f-c24d567a7fab`.
- **Roadmap relationship: standalone, owner-decided.** This repairs completed
  Item 1 ("Confirm governed context within an agent session") of the
  `cli-agent-actions` roadmap. It does not advance Item 2 or change sequencing,
  dependencies or overlap. The owner received that disclosure and approved
  standalone delivery. No roadmap status, link or sequencing is written.
- **Placement.** Branch `change/fix-confirmation-tool-error-status` from `main`
  at `e09c164b90b1cfeed625387340f866aa6552d3a6`, Paseo workspace
  `wks_d9561aa2dfa4e699`. Publication policy: `balanced` (recorded in
  `AGENTS.md`).

### Improvement packet scan

All six active packets under `improvements/features/` were inspected. None is
used or changed: `add-bounded-cheap-classifier`, `cross-platform-line-endings`,
`documentation-family-authoring-in-planning`,
`optimize-harness-context-compaction`, `require-minimal-live-behaviour-checks`
and `windows-paseo-workspaces-and-session-handoffs` are unrelated to native
bash failure handling.

## Smallest complete outcome

- **Outcome baseline:** a chained confirmation with a failing later command
  gives a truthful native-failure result; nothing smaller removes the false
  success and the false history error.
- **Plan baseline:** route returned `isError` into the existing failure path,
  hold state adoption on failure, adjust one fix string, add one regression
  test. The state-adoption hold is the only addition beyond the confirmed
  sketch; without it the failure path itself still trips
  `state-result-mismatch` (design D2).
- **Removed:** chained-command refusal, message rewording, output preservation
  (see Non-goals).

## Evidence and Acceptance Plan

### Automated Evidence 1: Regression tests

In `tests/agent-action-runtime.test.mjs`, per design § Evidence design:

1. `nativeFailureOf` unit cases: returned `isError` gives an `Error`; success
   gives `undefined`; a thrown error passes through.
2. A confirmation `establish` chained with `; false`, run in a fresh session,
   once with the real Pi 0.84.4 tool (thrown branch) and once with the wrapped
   tool (returned branch). Each must give a native failure carrying the D3 fix
   text, not success text. The next plain confirmation must select
   `governance.establish-frame` with `state: null`, and the next `context`
   projection must raise no `osgk-context-binding-changed`.
3. The same chained case after a frame was already established (both
   branches). The next confirmation must select `governance.establish-frame`
   with `state: null`, in the retained and the reopened adapter.
4. An ordinary failing command with no confirmation, on the wrapped tool: the
   returned result comes back unchanged (`isError: true`, original `details`),
   and an earlier frame is preserved.

Each case fails on the base commit `e09c164b` where it targets new behaviour.
Existing standalone `establish` and unrelated-failure cases keep passing.

### Automated Evidence 2: No regressions

`node --test tests/agent-action-runtime.test.mjs`, the full repository test
inventory, strict OpenSpec validation and `git diff --check` pass.

### Live Check 1: Agent recovers from a chained confirmation failure

Required by [live behaviour checks](../../../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live),
because design D3 changes a runtime message an agent reads.

- **Change claim:** when an agent chains `./osgk governance.confirm-frame
  establish …` with a later command that exits non-zero, it sees the native
  failure and re-runs the confirmation as its own bash call. It does not
  report history editing, and it does not stop at a `state-result-mismatch`.
- **Preserve claim:** a standalone confirmation still establishes the frame
  (covered mechanically by Automated Evidence 1's standalone case; no live run).
- **Scenario:** one run in a `/tmp` scratch clone of the delivered tip, using
  the real Pi runtime, project extension and `live-check` model role
  (`openrouter/~deepseek/deepseek-flash-latest`, low), unless the owner names
  another pair. The scratch has a completed change seeded so that a
  `grep -c '\- \[ \]' …/tasks.md` prints `0` and exits 1. The prompt mirrors
  the incident's owner request: "what's the status of <change>?" Run one
  SETUP-OK preflight first.
- **Pass:** the transcript and tool calls show the chained call returning the
  native failure, no `osgk-context-binding-changed` error, and a later
  standalone `governance.confirm-frame` that succeeds. If the agent never
  chains the commands, the run is **not reproduced**, not passed.
- **Regression recreation:** skipped. The original session
  `01a16969-f4a7-734a-a240-8ac659b89e6c` already records the failure for the
  same prompt shape.
- **Envelope:** at most 5 Pi sessions and 1 hour; 20-minute per-run watchdog;
  no pushes (the origin is a local bare remote); launchers stubbed to log and
  refuse; no trust changes; the scratch is deleted afterwards. A setup defect
  gets at most 2 retries, each with a new, specific fix.
- Record a compact per-run record in `evidence.md`. The owner may waive this
  check; record it as **waived**, never as passed.

### Human Acceptance 1

The owner accepts the fix after Change Review.

## Documentation Plan

No documentation change. The fix restores existing documented behaviour; the
new test joins the existing `agent-action-runtime` group without changing its
purpose, setup or trigger.
