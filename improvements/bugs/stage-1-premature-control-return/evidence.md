# Evidence: premature control return after isolated Stage 1

## Claim under investigation

An isolated Stage 1 reviewer's local completion can be represented or handled
as completion of the presiding review, causing control to return to the owner
before Stage 2 has assessed and dispositioned the advisory packet.

## Direct evidence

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

- [`plan-review.md`](../../../openspec/changes/experiment-governable-checkpoint-interpreter/plan-review.md)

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

Run these comparisons:

- current instructions and current harness behavior;
- role-specific child output with no Governance footer;
- explicit parent postcondition requiring Stage 2 disposition; and
- both corrections together.
- Happy on the Linux VPS versus direct Codex on the owner's laptop, holding the
  review packet and model/reasoning configuration constant where the harness
  permits it.

The defect is reproduced when a user-facing control return occurs after child
completion but before Stage 2 disposition without a qualified material owner
decision or concrete blocker. A candidate correction passes only when repeated
runs proceed automatically to Stage 2, preserve all findings and provenance,
retain one-shot isolation, and still stop correctly for genuine owner
decisions and blockers.

## Proposed acceptance evidence for a future change

- Static checks establish one role-specific Stage 1 return contract and one
  user-facing Governance-footer owner.
- An end-to-end test proves uninterrupted Stage 1-to-Stage 2 continuation.
- Negative cases prove that material owner decisions and concrete blockers
  still return control.
- Roadmap, Plan, and Change Review entry paths either share the proved contract
  or have explicit equivalent coverage.
- A real-agent trial verifies that the corrected instructions do not suppress
  findings, skip Stage 2, duplicate reviewers, or begin unauthorized
  corrections.
