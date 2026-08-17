# Prevent premature control return after isolated Stage 1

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
The presiding agent should proceed directly to Stage 2 and return control to
the owner only after the complete authorized review is stable, one material
owner decision is required, or a concrete blocker prevents continuation.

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
presiding agent twice received the final result of the last awaited child and
then ended its turn without emitting any user-facing final response or
Governance footer. The authorized schedule remained active, and neither point
had a material owner decision or concrete blocker. The owner had to send
`Continue` after each interruption. This directly associates the symptom with
the child-result join boundary while showing that a misleading child footer is
not required: the presiding tool loop itself can terminate after a child-result
tool output.

The likely cause is a broader completion-scope ambiguity. The managed entry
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
6. Require the agent runtime or harness to reject a presiding turn that ends
   immediately after an internal child-result tool output unless the presiding
   agent has emitted a valid user-facing terminal response. Exercise repeated
   joins, including the final child in a concurrent batch.

A wording-only clarification is the smallest initial correction, but it may
not be sufficient if the harness or parent continuation behavior treats every
child terminal response as a user-facing stop. The regression case should be
used to decide whether a runtime or orchestration guard is also necessary.

## Recommendation and likely value

Correct the output contract at both sides of the boundary and prove it with
one end-to-end lifecycle regression:

- the isolated child labels its result as an internal Stage 1 advisory return;
- the presiding agent treats child termination as a join event and proceeds to
  Stage 2;
- the presiding agent treats completion of a bounded correction or milestone
  as progress rather than workflow completion while authorized required work
  remains;
- only the presiding agent emits the Governance footer; and
- the test admits an early owner return only when Stage 2 has established a
  material decision or a concrete blocker.

This should remove a misleading and unnecessary owner interruption from every
isolated Roadmap, Plan, and Change Review while retaining the intended
one-shot isolation and owner authority gates.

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
normative instructions establish the behavioral mismatch. The presiding-agent
episode supplies direct message-sequence evidence that no child join is
necessary for premature stopping, but repository evidence alone still does
not prove whether the immediate trigger was model interpretation, parent
scheduling, message presentation, or orchestration behavior. Capture a
structured event trace in a disposable reproduction before selecting a
runtime-level correction.

This packet does not change review behavior, authorize an OpenSpec change,
approve implementation, alter the active checkpoint-interpreter plan, or
authorize any external effect.
