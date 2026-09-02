# Keep Pi users informed during sustained work

This is an advisory preserved packet. Completing it grants no roadmap,
change, implementation, or other lifecycle authority.

- **Title:** Keep Pi users informed during sustained work
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

During sustained governed work, the ordinary main Pi agent can perform a long
sequence of tool calls without a user-facing update until its final response.
The work may still be progressing, but the silence leaves the owner unable to
distinguish healthy execution from a stalled or interrupted turn.

Direct Codex behavior provides the desired comparison: before substantial
tool work it may orient the user briefly, and during longer work it reports
meaningful progress and what comes next without narrating routine reads or
individual tool calls. The desired result is the same restrained visibility
for the ordinary main Pi agent in compatible OSGK projects. Interim updates
remain informational; they neither return control nor request owner input.

## Current understanding and evidence

The owner's current observation is specific to ordinary OSGK work through Pi.
It does not identify a failure in direct Codex, isolated Stage 1, or Fresh
Reader behavior.

Current public Codex source supports a prompt-level explanation. OpenAI's
published `gpt_5_1_prompt.md` contains a dedicated user-updates contract. It
calls for a short orientation before tool work, brief updates when a
meaningful insight should be shared, a note before a longer heads-down
stretch, and a summary on resumption. It also distinguishes grouped progress
communication from narrating each trivial read. The smallest relevant
principle is therefore meaningful, concise progress communication during
longer work, not a timer, tool counter, progress service, or synthetic status
model. Detailed provenance and limitations are preserved in
[evidence.md](evidence.md).

Current repository structure provides a narrow ownership boundary:

- the installed OSGK Pi package already extends the ordinary main Pi agent;
- its extension entry point registers main-agent capabilities only after a
  compatible-project check;
- isolated Stage 1 and Fresh Reader use fresh sessions with extensions,
  skills, prompts, and context-file discovery disabled and receive fixed
  profile instructions; and
- the Pi compatibility contract already distinguishes ordinary main-agent
  capability from isolated role capability.

Pi's public extension documentation permits an extension to modify the system
prompt for a turn through `before_agent_start`. That makes the existing OSGK
Pi package/extension the likely minimum ownership surface. A future change
would still need to confirm the exact supported API and package-version
contract before selecting implementation text.

Historical evidence is relevant but not a duplicate. The archived
`2026-09-01-stage-1-premature-control-return` packet recorded one interval in
which approximately 26 tool events occurred during a roughly three-minute
delay before the next assistant response, and another with approximately
eight tool events during roughly one minute. Its disposition rejected an
unresolved Happy-specific orchestration, transport, progress-visibility, and
queued-input residual as a current product priority, while allowing
reconsideration if a supported or prioritized harness reproduced the problem.
The present Pi observation meets that evidence trigger but supplies a narrower
problem and a concrete OSGK-owned adaptation surface. Reopening the archived
packet would also revive unrelated control-return, child-completion,
transport, and queued-input questions, so a new packet is more accurate.

No active improvement duplicates this concern. The active deterministic
governance roadmap concerns action packets and task-contract architecture; it
is not a credible fit for a small Pi integration usability correction.

## Exploration, ideas, and options

### Recommended minimum

Inject one short Pi-only behavioral instruction into the ordinary main Pi
agent through the existing OSGK Pi extension boundary. The current minimum
behavioral rule is:

> During longer tool work, briefly update the user on meaningful progress and
> what comes next. Do not narrate routine tool calls. These updates are
> informational and do not return control.

This wording is a behavioral essence, not approved implementation text. A
future plan may simplify it further if it preserves all three necessary
properties: proportional updates, no routine-call narration, and no
control-return implication.

The rule should apply only when the installed package is operating as the
ordinary main agent in a compatible OSGK project. It should not be included in
the fixed Stage 1 or Fresh Reader prompts, inherited by their fresh child
sessions, or added to a shared source consumed by direct Codex.

### Alternatives considered

**Shared `AGENTS.md` or Governance instruction:** Reject. These are
cross-harness canonical surfaces. Adding a Pi compensation there would alter
direct Codex behavior that the owner considers satisfactory, increase default
context for every supported harness, and confuse conversational visibility
with governance authority.

**Per-project `.pi/APPEND_SYSTEM.md`:** Reject as the default OSGK solution.
It would add a project-local Pi prompt/configuration surface outside the
existing package/protocol ownership boundary, require installation and upgrade
handling, and risk applying beyond the compatible ordinary-agent context. The
installed extension already has the narrower reusable boundary.

**Fixed elapsed-time or tool-call thresholds:** Reject. Current evidence
supports qualitative, meaningful updates, not universal timing or counting
rules. Thresholds would encourage mechanical narration, depend on tool
latency and workload shape, and require state machinery disproportionate to
the usability issue.

**Generic progress framework or synthetic status subsystem:** Reject. Nothing
in the observation or Codex instruction evidence requires polling, counters,
new events, persistent state, status categories, or an orchestration service.
Those mechanisms would enlarge maintenance and validation without improving
the minimum behavioral result.

**Child-role prompt changes:** Reject. Isolated Stage 1 and Fresh Reader have
bounded one-result contracts and should remain quiet internal workers. Their
fixed role prompts and no-extension sessions are a useful containment
boundary, not another consumer of the adaptation.

## Recommendation and likely value

Preserve this as a narrow Governance Kit bug opportunity and, if later
adopted, plan the smallest Pi-package change that adds the behavioral rule to
the compatible ordinary main agent only.

The likely value is immediate usability during sustained work: the owner can
see that execution is healthy and understand its direction without extra
prompts, chatty narration, or a new control mechanism. Keeping the correction
at the package boundary avoids changing satisfactory Codex behavior and
avoids broadening Governance into a harness presentation policy.

A proportional future validation should use the smallest credible evidence:

1. a focused source/configuration check showing that the instruction reaches
   only the compatible main Pi agent and not the fixed child profiles; and
2. one bounded real Pi main-agent task with enough heterogeneous tool work to
   observe at least one meaningful interim update, no routine per-call
   narration, and one ordinary final control return.

The observation is qualitative, so a single run cannot prove universal model
compliance. It can establish that the injection is active and that the target
behavior is achievable. Broader repetition, timing metrics, synthetic
conformance matrices, and a permanent progress harness should be added only
if this cheapest check cannot answer a specific material question.

## Related proposals and roadmap fit

The archived `2026-09-01-stage-1-premature-control-return` evidence is
historically related. This packet narrows and supersedes none of that archive:
it does not claim to resolve premature control return, transport loss, child
joining, queued input, or the former Happy residual.

The active `proportional-test-evidence-architecture` improvement supports the
recommendation to avoid a broad test apparatus, but it does not own the Pi
behavioral outcome. Other active improvements concern documentation,
objective hierarchy, release authentication, upgrades, or deterministic
governance machinery and do not overlap materially.

No active roadmap credibly owns this small standalone usability opportunity.
Capture does not adopt it into any roadmap.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet proposes no implementation and does not establish exact prompt
text, hook selection, package version, release, installation, or test scope.
It does not change direct Codex, shared `AGENTS.md`, Governance, isolated Stage
1, Fresh Reader, or any project-local `.pi/APPEND_SYSTEM.md`.

The owner observation establishes a real usability problem but is not a
controlled comparison and does not prove that every Pi model, host, or task
will respond identically to one instruction. Public Codex prompts establish a
current upstream behavioral pattern, not a compatibility guarantee for Pi.

Active-turn steering is a separate product boundary. Current Paseo v0.7.2
adds Pi steering through Pi's native `steer` RPC so ordinary new messages can
reach the running turn without interruption. Older Paseo behavior used an
interrupt-and-replace fallback, and current compatibility fallbacks still
apply to unsupported commands or older Pi binaries. The reported active-tool
failure is therefore most plausibly a Paseo/version/integration condition,
not an OSGK prompting defect. This packet proposes no OSGK workaround and no
separate steering improvement unless later evidence identifies an OSGK-owned
failure.

This advisory capture grants no roadmap, OpenSpec change, implementation,
testing campaign, Pi package mutation, release, installation, publication, or
other external authority.
