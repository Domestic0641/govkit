# Preserve control and progress continuity through Happy

This is an advisory preserved packet. Completing it grants no roadmap,
change, implementation, or other lifecycle authority.

- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

During automatic Plan Review, an isolated one-shot Stage 1 reviewer completed
its advisory assignment and emitted a Governance footer saying that control
was returned because its work was complete. The presiding workflow then
exposed a control-return boundary before completing Stage 2, and the owner had
to ask it to proceed.

Stage 1 completion must remain an internal return to the presiding review.
More generally, Happy must not represent a tool result, child completion,
stream pause, or intermediate milestone as owner control return. It should
keep the root session visibly running, acknowledge queued owner input, and
preserve progress until the presiding agent explicitly completes the authorized
action, requires one material owner decision, or reports a concrete blocker.

## Current understanding and evidence

The governing documents already specify the intended sequence:

- the shared review procedure is Preflight, Stage 1, then Stage 2;
- an isolated reviewer returns one labeled advisory packet and terminates;
- Stage 2 receives that packet, assesses every item, owns review records, and
  determines the route; and
- Plan Review may return only a stable plan, one exact correction or owner
  decision, or a concrete blocker.

The observed Stage 1 packet ended with a user-facing `Control returned`
footer. Stage 2 was subsequently required to assess six findings, route and
verify a plan correction, and decide stability. Stage 1 therefore had not
completed the authorized Plan Review action.

A second owner-observed episode occurred through the Happy interface on the
Linux VPS during a Change Execute documentation check. An isolated Fresh
Reader returned four findings, and Happy presented a control-return boundary
before the presiding workflow had visibly dispositioned them and continued.
The owner reports that direct Codex use on the laptop does not show this
behavior. This broadens the affected boundary beyond lifecycle Stage 1 and
adds an environment correlation without yet proving whether Happy, VPS timing,
or another orchestration difference is causal.

A third episode occurred without an isolated-agent completion at the stopping
point. During resumed Change Execute, the presiding agent finished one bounded
command-separation correction, declared that correction complete, and returned
control even though it had already identified mandatory synthetic-conformance
tasks that remained in the authorized sequence. There was no reported owner
decision or concrete blocker; the owner had to send a later `Continue` message.
This shows that the defect can also arise when the presiding agent mistakes an
intermediate result for completion of the governed workflow.

A fourth episode supplies a structured root-session trace from the Happy
interface. During an authorized multi-attempt Change Execute schedule, the
presiding agent twice received the final results of awaited children, performed
later ordinary tool processing, and then emitted no user-facing response after
the final tool result. The authorized schedule remained active, and neither
point had a material owner decision or concrete blocker. The owner had to send
`Continue` after each interruption. This associates the symptom with a broader
internal-result boundary while showing that a misleading child footer is not
required.

Further inspection of recent Happy-launched root sessions exposed six
additional boundaries where an owner `Continue` immediately followed a tool
result with no intervening presiding-agent response or recorded task
completion: four ordinary execution results, one patch result, and one child
dispatch result. In two cases child joins occurred earlier in the sequence,
but the exact last event before `Continue` was a later ordinary execution
result. The defect is therefore not confined to isolated reviewers or the
child-result join operation.

The same inspection found a separate visibility failure. Owner messages could
arrive repeatedly without an assistant response while the agent later proved
to have continued working. One Happy interval delayed the next assistant
response for roughly three minutes while 26 tool events occurred; another
lasted roughly one minute while eight tool events occurred. Direct non-Happy
sessions also contained long computation gaps, but the inspected direct
sessions did not reproduce this combination of post-message tool activity and
missing response. The available corpus contains no identified direct Codex CLI
root-session fixture, so CLI safety still requires a controlled comparison.

These observations establish five related failure modes:

1. an internal worker represents local completion as owner control return;
2. the presiding agent returns after an intermediate milestone;
3. the presiding agent fails to continue after a child or ordinary tool result;
4. Happy shows no current progress even though execution continues; and
5. owner input is queued or delivered without prompt acknowledgement while
   work continues.

The likely causes cross two boundaries. The managed entry
point requires every final response to use the Governance footer, while the
isolated review contract requires the child to terminate after returning its
packet. The standards do not explicitly reserve the footer for the presiding
agent's user-facing response or forbid an internal worker from representing
its local termination as return of owner control. They also do not provide a
tested presiding-agent postcondition that distinguishes completion of a
bounded milestone from completion of the authorized sequence. Existing tests
check reviewer selection and evidence structure but do not exercise either
uninterrupted Stage-1-to-Stage-2 continuation or continuation after an
intermediate execution result. The structured Happy trace adds another missing
postcondition: after an internal child result, the presiding turn must either
continue with another action or emit an explicit, valid user-facing terminal
response; a tool-ending turn is not sufficient evidence that owner control may
return.

Detailed evidence, competing explanations, and the proposed reproduction
method are preserved in [evidence.md](evidence.md).

## Exploration, ideas, and options

1. Give isolated Stage 1 a role-specific terminal contract: return an advisory
   packet to the presiding review, do not use a Governance footer, and do not
   say that owner control was returned.
2. Require the presiding review to validate the returned packet and enter
   Stage 2 before any user-facing final response. Permit an earlier response
   only for a qualified material owner decision or concrete blocker.
3. Add an end-to-end regression case that records parent dispatch, child
   completion, Stage 2 entry and disposition, and the first user-facing final
   response. Fail if the final response precedes Stage 2 disposition.
4. If the harness can expose structured role or event metadata, distinguish a
   child task's completion from completion of the presiding workflow instead
   of relying on natural-language footer interpretation.
5. Require a presiding workflow to reconcile its declared authorized sequence,
   remaining required work, outstanding decisions, and blockers before any
   `Complete` control return. Add a regression case in which an intermediate
   correction passes but later authorized tasks remain.
6. In Happy, keep the root session in a visible running state after every
   internal tool result unless an explicit presiding-agent terminal event says
   the authorized action is complete, blocked, or needs one owner decision.
7. Acknowledge owner messages received during ongoing work, reconcile them at
   the next safe boundary, replay missed progress after reconnect, and prevent
   repeated `Continue` prompts from duplicating tool effects.
8. Compare identical multi-tool fixtures through Happy and direct Codex CLI.
   A Happy-localized correction must improve Happy without changing normal CLI
   streaming, interaction, cancellation, or terminal behavior.

A wording-only clarification is the smallest initial correction, but it may
not be sufficient if the harness or parent continuation behavior treats every
child terminal response as a user-facing stop. The regression case should be
used to decide whether a runtime or orchestration guard is also necessary.

## Recommendation and likely value

Investigate and correct the Happy orchestration and presentation boundary
first, while retaining narrow Governance Kit safeguards for misleading worker
or intermediate-completion signals. Prove the result with end-to-end lifecycle
and transport comparisons:

- the isolated child labels its result as an internal Stage 1 advisory return;
- the presiding agent treats child termination as a join event and proceeds to
  Stage 2;
- the presiding agent treats completion of a bounded correction or milestone
  as progress rather than workflow completion while authorized required work
  remains;
- only the presiding agent emits the Governance footer; and
- the test admits an early owner return only when Stage 2 has established a
  material decision or a concrete blocker.
- Happy distinguishes `running`, `processing_tool`, `message_queued`,
  `needs_owner`, `blocked`, and `complete` without inferring terminal state from
  a tool, child, sample, or transport boundary;
- Happy acknowledges and safely reconciles queued owner input and replays
  missed progress without duplicating work; and
- the same fixtures leave direct Codex CLI behavior unchanged.

Happy must not inject synthetic `Continue` prompts or silently restart a truly
terminated Codex turn. An unexpected root termination should remain visible
and diagnostic. This should remove misleading interruptions and silent work
from Happy while retaining one-shot isolation, owner authority gates, and
ordinary direct Codex CLI behavior.

## Related proposals and roadmap fit

The active `completion-representation-recovery` bug concerns accepted-spec
encoding during completion and is not a duplicate. `harness-experiments` may
provide complementary evidence about worker configuration and constrained
harness behavior, but it does not own this lifecycle-continuation defect.

No active roadmap applies. This is a standalone Governance Kit reliability
opportunity until an owning workflow adopts it.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

The owner-observed interruptions, reviewer packet, durable review record, and
recent event sequences establish the behavioral mismatch. All confirmed
occurrences are Happy-launched, which makes a Happy-localized correction the
best first locus. The evidence still does not prove whether each episode was
model termination, adapter scheduling, queued input, stale presentation, or
transport loss. The millisecond proximity between several tool results and
`Continue` messages proves ordering but not whether Happy queued the owner
message while the tool ran or exposed control only when the tool completed.
Capture structured Happy and direct-CLI traces before selecting the exact
runtime correction.

This packet does not change review behavior, authorize an OpenSpec change,
approve implementation, alter the active checkpoint-interpreter plan, or
authorize any external effect.
