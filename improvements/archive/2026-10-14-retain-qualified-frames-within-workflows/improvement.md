# Retain qualified Governance frames within workflows

This is an advisory bug proposal. It preserves investigation and recommended
corrections; it grants no roadmap, change, implementation, acceptance, release,
merge or deployment authority.

- **Title:** Retain qualified Governance frames within workflows
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Agents sometimes call Governance again when the owner asks a question, formats
an existing response, approves a workflow-local action, or provides feedback
within already-authorized work. Some calls rewrite frame provenance to describe
the latest message. Other agents switch GOVERNED work to READ-ONLY merely to
answer an informational follow-up. These patterns add unnecessary work and can
obscure the authority that actually established the workflow.

A frame records the owner-authorized mode, target and entry, plus the direction
and approvals that establish them. It is not a conversation log or a workflow
progress record. Ordinary workflow exchanges should keep that qualified frame
without extra manual Governance calls.

The desired result is consistent use of the existing continuation contract:
assess each owner message, obey new restrictions immediately, and retain the
qualified frame unless actual frame authority changes or recovery is required.
Receiving workflows still own their action approvals, gates and evidence.

## Current understanding and evidence

The retrospective audit covers this Linux host's retained Pi JSONL history from
**2026-10-09 00:00 UTC to 2026-10-13 13:19 UTC, exclusive**. The frozen scan
identifies **518 explicit shell invocation candidates in 43 sessions**: 264 establishments,
253 retrievals and one help request. It separately finds 498 native action
records: 252 pre-model preparations and 246 records grouped as manual. These
counts overlap across representations and must not be added as separate
successful operations. They are not counts or rates of illegitimate behavior.

The [detailed evidence](evidence.md) explains the method, limits and cases. The
[machine-readable inventory](references/invocation-inventory.json) retains every
matched invocation and native record with source aliases, line hashes, state
metadata, result references and mechanical triage. The
[reviewed excerpts](references/sanitized-excerpts.json) preserve selected
underlying owner input, commands, preparation, results and failure sequences.

The material findings are:

1. **Duplicate retrieval after automatic Continue.** Roadmap and capture
   sessions received recorded `continue-governed` preparation, then issued a
   manual retrieval for an approval, routing request or returned feedback.
2. **Action permission recorded by resubmitting the same frame.** One Execute
   session re-established the same mode, target and entry to record a runtime
   switch approval, package preparation permission and task waiver. Those
   permissions affect workflow actions, not necessarily frame authority.
3. **Information-only mode changes.** Existing Execute conversations switched
   to READ-ONLY for explanations of next steps, observations, deviations or SDK.
   A question within authorized work does not itself select a new mode.
4. **Question or formatting text substituted into provenance.** The latest
   explanatory/formatting message became the provenance argument for recovery.
   Some of these establishments followed an explicit Fresh result, so the call
   itself may be necessary even though the new provenance rationale is not.
5. **Unchanged failed-recovery loop.** Seventeen consecutive retrievals returned
   `osgk-confirmation-attempt-unresolved` without new diagnostic evidence.
   Initial recovery is valid; identical failed retries do not explain the cause.

Counterevidence matters. Explicit binding failure followed by Fresh can require
requalification. Initial establishment and an owner-directed Execute entry
change are legitimate. A recent roadmap session established once and continued
through subsequent questions without additional manual Governance calls. The
proposal therefore rejects blanket suppression of confirmation or recovery.

The [accepted runtime specification](../../../openspec/specs/agent-action-runtime/spec.md)
already requires healthy continuation without model-issued retrieval or
establishment. It says questions reuse the authorized entry without amendment.
It also requires actual additional approval needed for mode, target or entry
to be retained in provenance. The proposed distinction must preserve that case.

## Exploration, ideas, and options

- **Leave the rules unchanged.** They already prohibit unchanged submission,
  but the observed behavior shows that their interpretation is inconsistent.
- **Clarify the shared decision and consumer introductions.** Distinguish
  assessment from calling the CLI, frame authority from workflow permission,
  and current phase from authorized entry. Reuse existing test facilities.
- **Suppress calls mechanically whenever mode/target/entry match.** Reject this
  as a blanket rule: provenance can contain necessary additional frame approval,
  restrictions must be respected, and binding/delivery may need recovery.
- **Redesign runtime state or build a general session-audit service.** Current
  evidence does not justify this. Diagnose specific loss-of-qualification
  mechanisms separately; preserve this one audit as advisory evidence.

## Recommendation and likely value

Start with the smallest complete correction: make the continuation decision
explicit at its canonical owner and align directly affected skill introductions.
The [support brief](support-brief.md) preserves proposed wording, owner/consumer
relationships, alternatives and the bounded regression scenarios.

1. Apply supplied qualified Governance instructions to each owner message;
   do not interpret “confirmation” as a requirement to invoke the CLI again.
2. Preserve frame provenance for questions, formatting, routine continuation,
   factual inputs and workflow-local permissions. Record the permissions and
   restrictions in the owning workflow when a durable record is required.
3. Submit genuine mode/target/entry changes and retain actual additional approval
   needed for those choices. Do not omit authentic frame approval merely because
   the structural fields happen to remain equal.
4. Keep permitted automatic handoffs under the originating authorized entry;
   the receiving workflow independently qualifies its gate and actions.
5. On genuine Fresh or uncertain delivery, use qualified recovery and authentic
   prior authority. Do not replace that authority with the latest question.
6. Stop blind retries after an unchanged failure; use permitted new diagnostics
   or the prescribed recovery route while dependent effects remain paused.

The likely value is fewer redundant tool calls, less provenance churn, clearer
approval ownership and fewer unnecessary owner interventions. No measured token,
cost or latency savings are claimed. A later correction needs actual
conversational evidence, not only matching generated text or fixture passes.

## Related proposals and roadmap fit

Canonical identity and active-packet/open-intake checks found no matching slug
or draft PR at capture. This new packet has a distinct correctness outcome:
consistent interpretation of unchanged qualified frame authority.

- [PR111](https://github.com/Domestic0641/openspec-governance-kit/pull/111) concerns
  misleading pre-dispatch inspection refusal and help discovery.
- [PR112](https://github.com/Domestic0641/openspec-governance-kit/pull/112) concerns
  target-collection cost and lost native verifier diagnostics. The failed-loop
  case here reinforces recovery burden but does not duplicate its runtime scope.
- The active `improve-governance-confirmation-performance-and-errors` change
  consumes those packets. This capture neither changes its plan nor treats this
  new packet as an execution prerequisite.
- [Preserve Pi confirmation continuity](../../../openspec/changes/archive/2026-10-11-preserve-pi-confirmation-continuity/evidence.md)
  provides historical controls and explicitly bounded positive evidence.
- [Simplify cross-kit instruction ownership](../2026-10-15-simplify-cross-kit-instruction-ownership/improvement.md)
  concerns broader instruction architecture. This bug proposes only the
  directly implicated decision/consumer wording, not that whole deferred batch.
- The [CLI agent actions roadmap](../../../roadmaps/archive/2026-10-28-cli-agent-actions/roadmap.md)
  is a credible fit for the owner's reduced-supervision objective. Recommend
  separate Roadmap Develop assessment if strategic adoption is desired; this
  packet does not reopen a completed item or adopt strategy.

## Supporting material

- [Evidence, case judgments and bounded reproduction](evidence.md)
- [Detailed recommendations, wording and proposed checks](support-brief.md)
- [Full normalized invocation/native-record inventory](references/invocation-inventory.json)
- [Selected sanitized underlying excerpts](references/sanitized-excerpts.json)

## Boundaries and limitations

The owner approved this exact five-file local capture, dedicated improvement
branch/worktree and `improvement: retain qualified frames within workflows`
checkpoint after requesting detailed evidence and publication. Remote push and
draft-PR publication remain a separate exact approval gate. This packet alone
authorizes no implementation, source-rule edit, live experiment, session reset,
settings change, roadmap/change creation, disposition, merge or release.

The scan is retrospective, exploratory and bounded to explicit recorded shell
segments. It is not a complete shell parser or a cross-host reliability study.
It includes all stored branches in matched files; it is not an active-leaf-only
success measure. Unreviewed inventory rows are explicitly not individually
adjudicated. Historical sources/loaded integrations differ, and native record
presence alone is not proof of provider acceptance or current qualification.

“All detailed underlying evidence” here means the complete bounded inventory
and decision-bearing sanitized traces, not publication of whole private session
transcripts. Personal identities, private project targets/paths, credentials,
unrelated messages and raw transports are withheld. Hashes support owner-side
lookup; they do not make a redacted public artifact fully independently
reproducible. Preserve those limits in downstream work.
