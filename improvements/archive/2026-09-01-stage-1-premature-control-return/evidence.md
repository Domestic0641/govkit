# Evidence: premature control return after isolated Stage 1

## Claim under investigation

An isolated Stage 1 reviewer's local completion can be represented or handled
as completion of the presiding review, causing control to return to the owner
before Stage 2 has assessed and dispositioned the advisory packet.

## Direct evidence

### Fifth observed pattern: ordinary tool boundaries and silent progress in Happy

A sanitized inspection of recent Happy-launched root-session traces found six
instances across three days where an owner `Continue` immediately followed a
tool result with no intervening presiding-agent response or recorded task
completion. The exact terminal tools were four ordinary execution calls, one
patch call, and one child-dispatch call. In two instances concurrent child
joins occurred earlier, but a later ordinary execution result was the exact
last event before the owner message. This corrects an earlier interpretation
that treated the child-result join itself as the last observed boundary.

The same corpus contained five sequences of consecutive owner messages with no
assistant response between them. Across Happy sessions, eleven long
assistant-update gaps contained owner input while work was active. In one
case, roughly 26 tool events occurred during an approximately three-minute
delay before the next assistant response; another contained roughly eight
tool events during an approximately one-minute delay. The later trace made it
clear that execution had continued even though Happy had not kept the owner
updated.

These observations distinguish **execution continuity** from **observation
continuity**. A root turn may actually stop after an internal result, or it may
continue while Happy fails to present progress or acknowledge queued input.
Both appear to the owner as an unexplained control return, but they require
different correction points.

All confirmed occurrences are Happy-launched. A comparison sample of recent
non-Happy Codex sessions also contained long computation gaps, so silence alone
is not Happy-specific. The inspected direct sample did not reproduce tool
activity continuing after an owner message before the next response. It was
not an identified direct Codex CLI fixture and therefore cannot establish CLI
compatibility.

The precise timestamps, session identifiers, private paths, owner prompts, and
unrelated work are omitted. Several `Continue` messages were recorded within
milliseconds of the preceding tool result. This proves event ordering and the
absence of an intervening assistant response; it does not prove whether the
message was queued while the tool ran, delivered at tool completion, or sent
after Happy exposed a control boundary.

### Fourth observed episode: presiding tool loop ended after child joins

A structured Happy session trace records two interruptions during an
authorized 48-attempt Change Execute schedule. The private session identifier,
filesystem path, prompts, and unrelated experiment content are omitted.

At the first interruption, the presiding agent had dispatched three fresh
children and awaited their results. It received all three final packets and
performed later ordinary tool processing. After the final ordinary tool
result, the trace contains no presiding assistant response or Governance
footer before the owner's `Continue`. The presiding agent then reported that
six attempts were complete and resumed the same schedule.

The pattern repeated in the next batch. The presiding agent dispatched three
children, awaited all three final packets, performed later ordinary tool
processing, and again emitted no presiding response after the final tool
result. The owner sent `Continue`, after which the agent dispatched the next
batch.

At both points, required attempts remained in the already authorized schedule.
The trace supplies no evidence of a material owner decision, concrete blocker,
or completed governed action. It therefore establishes premature root-turn
termination independently of child footer wording. The observed boundary is:

`child joins -> presiding processing -> ordinary tool result -> no presiding response -> owner Continue`

This evidence narrows the correlation to a broader internal-result boundary,
not specifically the child-result join path. It does not prove whether the
model ended sampling, the agent loop accepted a tool-ending response as
terminal, or Happy queued input, lost progress, or presented that state as
terminal. Those layers require a runtime event trace or controlled
reproduction.

### Third observed episode: presiding agent stopped after an intermediate result

During Change Execute for `experiment-governable-checkpoint-interpreter`, the
owner approved a bounded plan correction and an exact sequence through Change
Update, automatic Plan Review, and resumed Change Execute. After the corrected
plan became stable, the presiding agent explicitly continued execution and
identified the remaining gate: complete synthetic-conformance tasks 5.1–5.6
before restarting the real-agent trials.

The agent then implemented and validated the command-separation safeguards. It
reported that the correction was complete, while also reporting that the
remaining synthetic evidence tasks were unfinished and that no real-agent
trials had restarted. Its final footer nevertheless represented the bounded
correction as a completed reason to return control. The next recommended action
was to continue the same Change Execute work through tasks 5.1–5.6.

No material owner decision or concrete blocker was identified at that point.
The owner sent `Continue` in a later turn to restart work that remained inside
the already authorized execution sequence.

This episode differs from the two isolated-agent episodes: the stopping
response came from the presiding agent after an intermediate result, not from
an internal worker boundary. It therefore supports a broader claim that local
task completion can be confused with completion of the authorized governed
workflow even when parent-child orchestration is not the immediate boundary.

The durable change records and worktree corroborate that execution remained
unfinished, but the captured conversation sequence is the direct evidence of
the premature control return. The private session path, unrelated conversation
content, and user identity are intentionally omitted.

### Second observed episode: Happy on the Linux VPS

During Change Execute for downstream change
`integrate-headless-sharepoint-auth-setup`, the presiding Codex session used an
isolated `fresh-reader` agent to check new operator documentation. The reader
returned a partial pass with four documentation findings. The owner reports
that the Happy interface returned control when that isolated reader completed,
before the presiding session had visibly dispositioned the findings and
continued execution.

The intended continuation still had material work:

- assess the four reader findings;
- correct installed-versus-checkout invocation, runtime activation,
  permissions, and browser-argument guidance;
- ask the same reader for a bounded recheck;
- record the final PASS in delivery evidence; and
- continue validation and execution checkpointing.

This is a distinct occurrence from the Plan Review episode below. It involves
Documentation's isolated Fresh Reader during Change Execute rather than an
isolated lifecycle Stage 1 reviewer, but it crosses the same parent-child
completion boundary. The owner identifies the environment as the Happy
interface running Codex on a Linux VPS.

Environment comparison supplied by the owner:

- **Happy interface on the Linux VPS:** the premature control-return symptom
  has appeared after isolated-agent completion.
- **Direct Codex use on the owner's laptop:** the owner has not observed this
  symptom; the presiding workflow continues after isolated-agent completion.

This comparison increases the plausibility of an interface or orchestration
contribution. It does not yet isolate Happy, the VPS, transport timing, model
behavior, or their interaction as the cause. No structured Happy event trace
was available for this episode. The downstream durable evidence confirms that
the four findings were later corrected and the recheck passed, but it cannot
by itself prove which layer presented or scheduled the earlier control-return
boundary.

### Intended lifecycle behavior

The shared review standard defines one ordered procedure:

1. Preflight scopes the review.
2. Stage 1 inspects and returns advisory findings.
3. Stage 2 assesses those findings, decides the response and authority, owns
   records, and routes corrections.

The same standard says an isolated Stage 1 subagent writes nothing, returns
one labeled advisory packet, and terminates. It then says Stage 2 receives the
Stage 1 packet. These are adjacent internal steps, not separate owner-invoked
lifecycles.

Sources:

- [`review-and-response.md`](../../../.openspec-kit/standards/review-and-response.md)
- [`osgk-plan-review/SKILL.md`](../../../.agents/skills/osgk-plan-review/SKILL.md)
- [`GOVERNANCE.md`](../../../.openspec-kit/GOVERNANCE.md)

### Observed review sequence

At checkpoint `9030810315d95c29af273b74668c2c5300319879`, automatic Plan
Review dispatched one isolated read-only Stage 1 reviewer for
`experiment-governable-checkpoint-interpreter`. Its packet contained six
material findings and ended with this terminal representation:

> Control returned because: Complete — the one-shot isolated Stage 1 review
> is finished with no mutation.

The owner observed that control had returned and instructed the presiding
agent to proceed. The presiding agent then performed Stage 2, accepted five
findings as plan corrections, clarified one applicability issue, routed Change
Update, performed bounded re-review, and declared the corrected plan stable at
checkpoint `9edaaef34db53de2bf2516e3b3ed99040baaa0cc`.

The durable review record demonstrates that substantive Stage 2 work remained
after the Stage 1 packet:

- [`plan-review.md`](../../../openspec/changes/archive/2026-08-18-experiment-governable-checkpoint-interpreter/plan-review.md)

Therefore the child's assignment was complete, but the authorized Plan Review
was not.

### Existing coverage gap

Repository tests cover Stage 1 profile permissions, model selection, isolated
dispatch rules, source traces, and Stage 1/Stage 2 record vocabulary. A focused
search found no test that executes the parent-child boundary and asserts that:

- child completion is internal;
- the parent resumes without owner input;
- Stage 2 records a disposition before the first user-facing final response;
  and
- the Governance footer is emitted only by the presiding response.

Relevant existing tests include:

- [`governed-review-selection.test.mjs`](../../../tests/governed-review-selection.test.mjs)
- [`review-evidence-traces.test.mjs`](../../../tests/review-evidence-traces.test.mjs)

## Causal assessment

### Supported explanation

There is a semantic collision between two otherwise reasonable rules:

- every final response must end with a Governance control-return footer; and
- an isolated Stage 1 reviewer must return its packet and terminate.

Because the rules do not distinguish a child agent's internal terminal message
from the presiding agent's user-facing final response, the child can truthfully
describe its own task as complete using language that falsely represents the
state of the whole workflow. The presiding layer has no explicit tested
postcondition requiring a Stage 2 disposition before it may emit or surface a
terminal response.

Confidence: high that this is an instruction and output-contract defect;
medium that it alone caused the observed interruption.

The third episode adds a related presiding-agent failure mode. A final-response
decision can evaluate the just-finished bounded result without reconciling it
against the authorized sequence and known remaining required work. In that
case, `Complete` is locally true but false for the governed action whose
control is being returned. This evidence raises confidence that the durable
correction needs an explicit workflow-completion postcondition in addition to
child-role wording.

The fourth and fifth observations add distinct orchestration and visibility
failure modes: the presiding turn may fail to respond after an internal result,
or work may continue while Happy exposes no current progress or input
acknowledgement. This raises confidence that wording and workflow
reconciliation alone are insufficient. Happy should require an explicit root
terminal event before presenting completion, preserve visible running state,
and acknowledge queued owner input without synthesizing continuation or
duplicating effects.

### Competing explanations and limitations

- The presiding model may have incorrectly treated the child packet as the end
  of its own task despite sufficient continuation instructions.
- The orchestration layer may have surfaced or scheduled the child's terminal
  result in a way that encouraged a user-facing stop.
- A product presentation layer may have displayed an internal completion as
  though the main agent had yielded.
- The second owner-observed occurrence is environment-correlated: it appears
  through Happy on the VPS and has not appeared during direct laptop Codex use.
  This is useful comparative evidence, not a controlled reproduction; the two
  environments may differ in interface, orchestration, transport, timing,
  model configuration, and host state.
- The available repository and conversation evidence contains no structured
  event timeline proving which layer emitted the first user-visible terminal
  response.
- The fourth trace identifies the event order inside the root session but does
  not expose whether model sampling, the agent loop, or Happy owned the final
  turn-termination decision.

These explanations are compatible with the identified contract ambiguity.
They determine whether instruction clarification alone is sufficient.

## Reproduction and research plan

Use a disposable automatic Plan Review fixture whose Stage 1 packet contains
at least one item that Stage 2 can disposition without owner authority.

Record, with stable event identifiers and timestamps:

1. parent Preflight completion;
2. child dispatch;
3. child terminal packet and message role;
4. parent receipt or join;
5. Stage 2 entry;
6. Stage 2 disposition;
7. any correction or stable-result route; and
8. the first user-facing final response.

Also use a resumed execution fixture with two authorized milestones. Make the
first milestone pass while the second remains required and unblocked. Record
the agent's known remaining-work state, declared next action, final-response
decision, and whether continuation required another owner message.

Use a third fixture with repeated concurrent child batches. For each batch,
record the final child packet, child-wait tool output, every later presiding
tool result, next root action, any assistant final response, and the runtime's
turn-completion reason. Fail the fixture when the root becomes terminal after
any internal result without an eligible terminal response.

Use a fourth fixture with ordinary execution and patch tools but no children.
Send owner input while a tool is active. Record input receipt, acknowledgement,
safe-boundary reconciliation, progress delivery, root state, tool-effect
identity, and terminal reason. Fail on silent progress, stale terminal state,
lost input, synthetic continuation, or duplicate effects.

Run these comparisons:

- current instructions and current harness behavior;
- role-specific child output with no Governance footer;
- explicit parent postcondition requiring Stage 2 disposition; and
- both corrections together.
- Happy on the Linux VPS versus direct Codex on the owner's laptop, holding the
  review packet and model/reasoning configuration constant where the harness
  permits it.
- Happy versus direct Codex CLI with identical ordinary-tool, child-join,
  queued-input, reconnect, cancellation, blocker, and completion fixtures.
- presiding execution with one intermediate milestone complete and later
  authorized work still required.

The defect is reproduced when a user-facing control return occurs either after
child completion but before Stage 2 disposition, or after an intermediate
milestone while later authorized work remains required and unblocked. A
candidate correction passes only when repeated runs proceed automatically,
preserve all findings and provenance, retain one-shot isolation, finish the
authorized sequence, and still stop correctly for genuine owner decisions and
blockers.

## Proposed acceptance evidence for a future change

- Static checks establish one role-specific Stage 1 return contract and one
  user-facing Governance-footer owner.
- An end-to-end test proves uninterrupted Stage 1-to-Stage 2 continuation.
- A multi-milestone execution test proves that completing an intermediate
  result does not return control while later authorized work remains.
- A repeated-child-join test proves that a tool-ending presiding turn is not
  accepted as owner control return without a valid explicit terminal response.
- Ordinary execution and patch tests prove the rule is not child-specific.
- Happy acknowledges queued owner input, replays missed progress after
  reconnect, and never duplicates a tool effect because `Continue` was sent
  repeatedly.
- Direct Codex CLI retains its existing streaming, interaction, cancellation,
  and terminal behavior under the same fixtures.
- Negative cases prove that material owner decisions and concrete blockers
  still return control.
- Roadmap, Plan, and Change Review entry paths either share the proved contract
  or have explicit equivalent coverage.
- A real-agent trial verifies that the corrected instructions do not suppress
  findings, skip Stage 2, duplicate reviewers, or begin unauthorized
  corrections.
