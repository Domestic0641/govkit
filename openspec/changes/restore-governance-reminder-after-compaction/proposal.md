## Why

After Pi compacts a session, the Governance reminder disappears and frame-dependent work pauses, even though the confirmed state is still valid. The Pi extension expects the `governance.confirm-frame` tool result in every later request. Compaction folds that result into its summary, so the check fails (`osgk-context-binding-changed`). The extension then shows a failure notice instead of the reminder and marks history uncertain. As a result, the next owner message gets a fresh Establish procedure instead of Continue. The state's native `osgk.action` record survives compaction in the append-only session branch, so the extension can check the state against that record instead.

## What Changes

- When compaction has summarized the current state's tool result, the extension checks the state against the native `osgk.action` record for that tool call, instead of requiring the tool result in the outgoing messages.
- The compact reminder comes back only when every existing check also passes: same session, same worktree, same source identity, the loaded kernel is present, and the delivery entry is still on the branch.
- Every other case still fails closed exactly as now: a result lost without compaction, an altered, duplicated or errored result, a missing or uncertain record, a mismatched recorded state, and any source, session, worktree or kernel change.
- The full procedure is still delivered once per owner message. No new store, controller, event subscription, packet or summary content is added.
- One existing test that asserts blocking after compaction becomes a positive case, and focused negative cases are added. Two documentation statements about compacted-away results are corrected.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: adds one requirement that a qualified native record can stand in for a current-state tool result that compaction has summarized. The existing fail-closed duties for every other condition stay unchanged.

## Impact

- Code: `.openspec-kit/pi/package/extensions/index.ts`, in the context hook's current-state check only.
- Tests: `tests/agent-action-runtime.test.mjs`, in the existing native SessionManager fixture.
- Docs: `.openspec-kit/docs/governance-confirmation.md` (current-result availability) and `docs/testing.md` (continuation rationale).
- No dependency, CLI, packaging, roadmap or Codex change.

## Confirmed outcome and authority

**Outcome.** After compaction, later model requests in the same turn get the compact reminder again, but only when the confirmed state is still valid. The next owner message after compaction gets Continue for that state rather than a forced fresh Establish.

**Confirmation.** The source Pi session `01a13d84-4ca1-702d-a3c7-7a80168eac82` presented the protected meaning. It covered the problem, the record-check design, the spec impact, fixture acceptance with no live run, the baselines and the exclusions. It then offered a refinement: anchor the post-compaction check on the stored `osgk.action` record rather than relaxing the check in general. The owner answered: "Initiate a change for option 1 and hand it off to a new Paseo session on this branch's kit", then "All right, I confirm standalone. ... So base it on this branch. Use your current model, Opus 5.5. Medium is fine." This plan reads that answer as confirming the meaning with the record-anchored refinement. Plan Review should confirm that reading with the owner if it is in doubt.

**Authorized sequence.** First plan → strict validation → local `initiate:` checkpoint → automatic Plan Review Preflight. Planning confirmation grants no implementation authority.

**Route.** This is a standalone change. The owner made an informed decision for it after this disclosure: `cli-agent-actions` Item 1 is Done, and no roadmap item covers this follow-on fix. No roadmap status, sequencing or links change. The change does not depend on Items 2–5 and does not block them.

**Base and dependency.** The owner chose to base this change on `change/offer-paseo-session-handoffs` at `a6f5cda0`. The purpose is to use that branch's kit (session handoff and Paseo launch) as a live test of that change. This change therefore cannot integrate before `offer-paseo-session-handoffs` lands, or before it is rebased onto whatever lands. Both changes edit `index.ts` in different regions, so expect a small reconciliation.

**Related packet.** `improvements/features/optimize-harness-context-compaction` (compacting earlier) is related but not adopted. It stays advisory and unchanged.

## Evidence and Acceptance Plan

### Automated Evidence 1: Compaction keeps a qualified reminder

In the existing native fixture, run: confirm a GOVERNED state, start a turn, append a Pi compaction that summarizes the state's tool result, then make a later context request. **Expected:** exactly one compact reminder showing the confirmed mode, target and entry; no `osgk.cgf` failure message; no new `osgk.action`, `osgk.cgf-delivery` or `osgk.cgf-failed` entry. Repeat the request once and get the same outcome, so the reminder does not accumulate.

### Automated Evidence 2: Everything else still fails closed

Under compaction, each variant isolates one predicate and asserts its setup cardinality first. Each must yield the failure notice and an `osgk-context-binding-changed` failure entry:
- no matching record;
- exactly one record with a different state;
- duplicate matching records;
- exactly one errored branch result;
- a result in the kept range that is missing from the outgoing messages;
- a missing kernel, a source-identity change, or a session mismatch.

A predicate the fixture cannot express is recorded as a proof limitation, not covered by a different rejection path. Without compaction, the existing "continuation cannot silently lose", "modified/duplicate/error" and "new validated mode" tests still pass unchanged.

### Automated Evidence 3: Next owner message after compaction

After compaction, a new owner message gets one Continue procedure for the confirmed state, not Establish. A later tool-follow-up request in that turn gets one reminder and no failure.

### Proof Method Gate

The existing native SessionManager fixture and Pi's public `appendCompaction` exercise the real hook and native history, so no new harness, model run or live Paseo observation is planned. Fixture evidence does not prove model behavior or real compaction timing, and this plan claims neither. Run the focused cases first, then the whole `agent-action-runtime` suite and the `pi-extension` suite.

### Human Acceptance 1: Governance survives compaction

After Change Review, ask the owner whether the fixture evidence is enough to accept that the reminder survives compaction, and that fail-closed behavior is preserved. The owner may later observe a real compaction in normal use. That observation is optional and is not part of this plan's authority.
