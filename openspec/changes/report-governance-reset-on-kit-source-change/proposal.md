## Why

When the kit source identity changes during a session, Governance discards the saved working state, as the accepted source-binding requirement intends. Two things then go wrong. First, the next retrieve says only "Working mode: not established", with no reason, so agents and owners can't tell the reset from a session that never had a state. Second, within the turn where the source changed, a validated re-establish leaves the Pi extension's retained binding on the old source identity, so every later model request throws the generic `osgk-context-binding-changed` failure. That failure tells the agent to run `governance.confirm-frame` again, which repeats the loop. On 2026-10-15 this stopped an OPERATE release session (`01a14136`) before an irreversible step, and caused repeated re-establishment in a Roadmap Develop session (`01a140d9`).

## What Changes

- The history projection records when a saved determination was discarded only because the source identity changed, with both identities. The retrieve result and its rendered header state the cause plainly and say the change grants no permission.
- Within a turn, the extension's source-identity checks raise a distinct `osgk-context-source-changed` failure instead of the generic binding failure. Its text says the kit source changed during this turn, that the agent should not re-establish now, and that it should stop dependent work and return control, because the next owner message delivers fresh instructions. The failure stays in place for the rest of the turn, so a same-turn re-establish cannot produce repeated failures.
- A short operator note in `.openspec-kit/docs/governance-confirmation.md` explains the reset, the new messages, and advises running long or irreversible work from a checkout nothing else updates.
- The source-binding safeguard is unchanged: state is still discarded on a source change, nothing is carried across, and there is no rebind.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: adds two requirements, "Source-change resets are reported plainly" (a source change between owner messages) and "An in-turn source change stops once" (a source change within a turn followed by a re-establish). The confirmed plan described one requirement with these two scenarios; it is split only because strict validation rejects the combined requirement length. The existing requirement "Semantic submission remains bound to applicable model-visible Governance source" is unchanged.

## Impact

- Code: `.openspec-kit/lib/agent-action-runtime/working-session.mjs` (projection), `.openspec-kit/config/agent-actions/governance/command.mjs` (result and header), `.openspec-kit/pi/package/extensions/index.ts` (source-identity checks and failure text).
- Contracts: one optional field in `.openspec-kit/config/agent-actions/schemas/action-history-context.schema.json` (`osgk-action-history-context/v1`) and in the working-result contract that carries the recorded result.
- Generated view: `.openspec-kit/docs/action-families/governance.confirm-frame/command.review.md`, regenerated with its existing generator.
- Tests: `tests/agent-action-runtime.test.mjs`, `tests/pi-extension.test.mjs`.
- Docs: `.openspec-kit/docs/governance-confirmation.md`.
- No dependency, CLI surface, packaging, roadmap, Codex or Windows-host change.

## Confirmed outcome and authority

**Outcome.** When the kit source changes, the agent is told plainly what happened and what to do. It no longer sees a misleading "not established" result or gets caught in repeated failures. The safeguard itself does not change.

**Confirmation.** In source Pi session `01a14153-4b5d-73bb-99f5-32d65a44f113` the owner asked to start Change Initiate for `improvements/bugs/report-governance-reset-on-kit-source-change`. The agent presented the problem, the design (report the cause on the retrieve; stop once in-turn with a plain message instead of the packet's recommended rebind), the operator note, the simpler options considered, the spec, tests and limitations, and two decisions. The owner answered: "standalone. confirmed planning meaning." The owner then chose `claude-opus-5-5` at low reasoning for this continuation session.

**Narrowing from the packet.** The packet recommended rebinding the retained binding after a validated re-establish. The confirmed plan narrows that to a plain stop because: the accepted scenario forbids silently rebasing a decision onto new source within a turn; the Pi extension is part of the source identity and the running process cannot reload its import-cached modules, so a rebind would bind to code that is not running; and session `01a140d9` shows recovery on the next owner message.

**Authorized sequence.** Duplication check and bootstrap preflight (done in the source session) → Paseo workspace (done, `wks_85be82fdb14ea874`) → scaffold and first plan in this workspace → strict validation → local `initiate:` checkpoint → automatic Plan Review Preflight. Planning confirmation grants no implementation authority.

**Route.** Standalone, by informed owner decision. The `cli-agent-actions` roadmap owns the Governance runtime; its Item 1 (`confirm-governed-frame`) is Done and Item 2 is the next candidate. No roadmap item covers this fix. There is no sequencing dependency; overlap is limited to `command.mjs` and `index.ts`, and later Item 2 work may need to rebase onto this change. No roadmap status, sequencing or links change.

**Adopted packet.** The source packet is adopted intact and archived at [`improvements/archive/2026-10-15-report-governance-reset-on-kit-source-change/`](../../../improvements/archive/2026-10-15-report-governance-reset-on-kit-source-change/improvement.md). It remains advisory; this plan is canonical for the change.

**Publication.** Root `AGENTS.md` records `Policy: balanced`; this checkpoint stays local.

## Evidence and Acceptance Plan

### Automated Evidence 1: Reset between owner messages is reported

In `tests/agent-action-runtime.test.mjs`, project history containing a determination recorded under source A while the current source is B. **Expected:** `determination` is null, the new reset field names A and B, and the rendered result says the working state was cleared because the kit source changed, with both short identities, and that the change grants no permission. A control with no source change shows no reset field and no reason. A later determination under B clears the field.

### Automated Evidence 2: In-turn change stops once

In `tests/pi-extension.test.mjs`, deliver Governance under source A, change the source to B within the turn, then make later context requests including one after a validated re-establish. **Expected:** the first failing request yields the `osgk-context-source-changed` failure text; later requests in that turn yield no further `osgk-context-binding-changed` failures and no retry instruction; the next genuinely new delivered owner occurrence receives fresh instructions under the then-current source. Exercise both ordinary input and steering/follow-up input without `before_agent_start`, including a further source change before recovery. Inspect the complete first and later messages, not only recorded failure codes, and preserve unrelated failure and occurrence safeguards. This test first reproduces the current `binding-changed` loop against the unchanged code, which is the first proof task.

### Automated Evidence 3: Generated view and suites

`command.review.md` is regenerated and the generator's `--check` mode passes. Focused tests run first, then the full `agent-action-runtime` and `pi-extension` suites, `openspec validate --strict`, and `git diff --check`.

### Proof Method Gate

The existing native SessionManager and extension fixtures exercise the real projection and hook, so no new harness, model run or live Paseo observation is planned. Fixture evidence does not prove model behavior; this plan claims only the delivered text and failure sequence.

### Limitations

- The `binding-changed` diagnosis comes from reading the code until Evidence 2 reproduces it.
- If `index.ts` itself changes, the running extension is still the old code. That existing self-development limitation is not addressed here.

### Human Acceptance 1

After Change Review, ask the owner whether the fixture evidence is enough to accept that source-change resets are reported plainly and that the in-turn loop is gone.

## Approved Plan Review correction

The owner answered “Approve” to the three verified findings recorded in
`plan-review.md` and the Change Update → Plan Review sequence. The correction
preserves the distinct failure through delivery, defines fresh preparation at
ordinary and steering/follow-up next occurrences, and completes documentation
responsibility and factual proof. D3, the Documentation Plan, tasks 3–4 and the
existing next-message scenario carry the execution detail. The standalone
objective, no-rebind safeguard, schema compatibility and reload non-goal are
unchanged. Approval grants planning edits only, not implementation.
