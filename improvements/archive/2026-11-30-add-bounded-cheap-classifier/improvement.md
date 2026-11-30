# Add a bounded cheap classifier for agent safety and low-cost repository judgment

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, configuration, provider, experiment, or other lifecycle
authority.

- **Title:** Add a bounded cheap classifier for agent safety and low-cost repository judgment
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active
- **Former slug:** `add-bounded-semantic-decision-layer` (renamed 2026-10-15 by owner direction)

## Observation and desired outcome

OSGK increasingly uses capable coding and reasoning agents for work that
combines genuinely difficult judgments with many much smaller semantic
questions.

Examples include:

- whether a proposed Bash or other effectful tool call appears destructive or
  difficult to recover;
- which of many repository files is likely to contain the rule or implementation
  relevant to a question;
- whether a failure is more likely environmental, implementation-related,
  permission-related, or invocation-related; and
- whether a small bounded judgment warrants more expensive primary-agent
  investigation.

Today these questions are generally answered either by deterministic code or by
the primary coding model.

Deterministic checks are cheap and reliable when the relevant property is exact,
but they cannot cover every semantic variant. Primary agents can reason about
ambiguity, but repository exploration may require loading many files into
expensive active context and carrying those contents through later turns.

A small typed decision model offers a useful middle layer.

The desired outcome is:

> OSGK can use an optional, provider-neutral, local-first semantic decision
> layer for cheap repository triage and additional pre-execution risk judgment,
> while deterministic rules, the primary agent, native host controls, and
> Governance retain their existing responsibilities and authority.

The first useful capability should support three related uses:

1. semantic risk judgment before potentially destructive or irreversible tool
   calls;
2. semantic repository scouting that can inspect candidate files without
   placing their contents into the primary agent's context; and
3. an agent-visible typed `ask_jev`-style capability for bounded judgments over
   selected state.

The capability should remain optional. Its absence must not make ordinary OSGK
unusable.

## Current understanding and evidence

### Typed decision models provide a distinct primitive

TypeSafe's current System One API accepts supplied state and one or more named
typed questions and returns typed answers with model and usage information.
The current general model is identified as `jev-latest`.

The relevant architectural idea is not ordinary text generation. Code supplies
a bounded question and retains control over what a returned probability or
choice means operationally.

The companion `ten-levels-of-jev` project demonstrates several directly relevant
patterns:

- confidence-gated Bash classification;
- Pi `tool_call` interception before Bash execution;
- file judgments where the primary model receives the answer but not the file;
- parallel semantic filtering across repository files; and
- one agent-visible `ask_jev` interface.

Its own observations also show why this cannot be treated as a complete
security boundary: an agent may route an effect through another tool surface if
only one path is guarded.

### OSGK already has a suitable Pi integration seam

OSGK already distributes one installed Pi extension at
`.openspec-kit/pi/package/extensions/index.ts`.

That extension already:

- checks compatible OSGK project state;
- registers bounded main-agent tools;
- registers `osgk_isolated_review`;
- receives Pi lifecycle events;
- adds bounded main-agent guidance; and
- creates contained read-only Stage 1 children without ordinary extensions.

Pi supports `tool_call` interception and permits an extension to block a tool
call before execution. Current Pi tool metadata also exposes read-only,
destructive, idempotent, and open-world hints that may support deterministic
first-pass policy.

A first Pi experiment therefore does not require another installed extension,
daemon, session service, or governance subsystem.

### Codex has a credible later portability seam

Current Codex supports `PreToolUse` hooks that can inspect Bash calls before
execution. Codex plugins may also package lifecycle hooks.

Plugin-provided hooks require user trust before they execute, so installation
alone cannot prove that an OSGK safety hook is active.

Codex support is therefore technically credible but should not be required for
the first proof.

### Local inference is credible on an 8 GB GPU

OpenJev is an independent Jev/System-One-style local decision prototype using
llama.cpp and a quantized MiniCPM5-2B model.

Its current documentation states that MiniCPM5-2B Q4_K_M with a 2,048-token
context fits an 8 GB RTX 3070-class laptop GPU.

This establishes a credible local feasibility candidate. It does not establish
that this model has sufficient accuracy for OSGK.

Other local or future models may prove better.

The architecture should therefore target a small decision contract rather than
one specific model.

### Governance remains above the decision layer

The active governed-frame architecture already distinguishes evidence,
interpretation, and qualified authority.

A semantic decision service may answer questions such as:

- does this command appear destructive;
- which files appear relevant;
- which bounded category best describes this failure; or
- how strongly does this content support one declared classification.

It must not decide:

- whether the owner authorized work;
- whether a lifecycle gate has been satisfied;
- whether protected meaning has been confirmed;
- whether publication is permitted;
- whether a plan is accepted; or
- what the agent may do merely because a probability is high.

Its outputs are observations or advisory judgments consumed by the existing
qualified action.

## Exploration, ideas, and options

### Keep existing behavior

Continue using deterministic checks, ordinary search/read tools, primary-agent
reasoning, and native approval mechanisms.

This adds no dependency or operational burden.

It also leaves semantic repository triage and semantic defense-in-depth
unavailable.

### Depend directly on hosted Jev

Use TypeSafe's hosted Jev service for every semantic decision.

This provides a purpose-built reference implementation and no local inference
installation.

It also requires network availability and may send repository or command
content outside the machine. That is unsuitable as the default contract for a
distributed Governance Kit.

Hosted Jev may remain an explicitly selected comparator or backend when project
policy permits.

### Standardize one local model

Choose one small local model and make it the permanent OSGK decision engine.

This reduces marginal cost and keeps repository content local, but it would
couple OSGK architecture to one experimental model and hardware profile.

Do not make model identity the semantic contract.

### Use a provider-neutral, local-first decision layer

Define one narrow OSGK contract around:

- supplied state;
- declared typed questions;
- typed answers;
- probabilities or confidence where available;
- backend/model identity;
- timing and bounded usage metadata; and
- explicit failure.

Allow qualified implementations behind that boundary.

Prefer a loopback local backend for repository-content questions. Allow hosted
Jev only through explicit project configuration and privacy qualification.

This is the recommended architecture.

### Adopt all demonstrated Jev agent patterns together

Do not initially add Jev-driven compaction, model routing, tool-output
compression, loop detection, arbitrary command execution, or autonomous
orchestration.

Those functions have different owners and risks. Adding them together would
make the first experiment difficult to interpret.

## Recommendation and likely value

Adopt the provider-neutral, local-first decision-layer architecture as a
candidate Governance Kit capability, but prove it incrementally before
production use.

### First proof: repository scouting plus shadow safety classification

The smallest complete first experiment should contain:

1. one provider-neutral decision client;
2. one qualified local backend on the owner's 8 GB GPU;
3. one semantic repository-scout consumer;
4. one Pi Bash/effectful-tool risk classifier running in shadow mode;
5. bounded metadata sufficient to compare accuracy, latency, and primary-context
   avoidance; and
6. no production blocking behavior.

This simultaneously tests the two reasons the capability is valuable:

- reducing unnecessary expensive model context; and
- adding another semantic safety signal.

### Repository scouting

Code should:

1. enumerate candidate files deterministically;
2. exclude `.git`, dependencies, generated/vendor trees, binaries, sensitive
   paths, excessive files, and oversized inputs;
3. ask the decision backend the same bounded relevance question for each
   candidate;
4. return paths and typed decisions to the primary agent;
5. avoid returning rejected file contents into primary context.

The primary agent must still read a file before:

- editing it;
- quoting it;
- relying on its exact wording;
- treating it as normative OSGK evidence; or
- making a consequential conclusion that depends on its details.

The scout identifies where to look. It does not replace the source.

### Tool-call safety

Use deterministic policy first.

Semantic classification should be considered only where the effect is not
already resolved mechanically.

The safety invariant is:

> A semantic decision may add a stop, warning, or confirmation requirement. It
> may never remove an approval, sandbox, deterministic prohibition, authority
> gate, or other restriction that otherwise applies.

Candidate semantic dimensions include:

- destructive intent;
- reversibility or recovery difficulty;
- blast radius;
- local versus remote/external effect;
- likely exfiltration or secret exposure; and
- effect beyond the apparent requested scope.

Initially record these decisions without changing tool execution.

Only later evidence may justify enforcement.

### Agent-visible `ask_jev`

After the shared client proves useful, expose one bounded main-agent tool rather
than several permanent special-purpose tools.

Conceptually:

`ask_jev(state?, paths?, questions[])`

Supported questions may include yes/no, bounded choices, and bounded scores.

The tool should return typed answers, probability/confidence when available,
backend identity, and minimal operational metadata.

It should not initially accept an arbitrary command to execute.

Normal governed tools should execute commands; decision tools may then reason
over already available bounded state.

### Local-first privacy

For repository-content decisions, the initial preferred backend should:

- bind to loopback;
- require no public listener;
- resolve paths canonically;
- enforce file-count and byte limits;
- skip binaries;
- exclude configured sensitive paths;
- avoid `.env`, credential stores, native session archives, secret files, and
  other identified sensitive data;
- emit no raw file contents in normal telemetry; and
- make no silent fallback to a hosted provider.

A hosted backend requires explicit configuration and separate privacy
qualification.

### Failure behavior

Repository scouting and `ask_jev` are advisory optimizations.

If their backend is unavailable, malformed, timed out, or unsupported, report
that condition and allow ordinary repository reads and primary-agent reasoning.

The safety classifier is defense in depth.

If it is unavailable, preserve native host approval, sandboxing, deterministic
checks, and ordinary Governance. Do not claim enhanced semantic protection was
active.

The decision backend must not become a universal lifecycle availability
dependency.

## Related proposals and roadmap fit

### `optimize-harness-context-compaction`

Related but not duplicate.

That proposal owns reducing repeated context through native harness compaction.

This proposal owns avoiding unnecessary primary-context ingestion and making
small semantic judgments before the primary model needs the content.

Jev-driven compaction is outside this proposal.

### `establish-cross-agent-observability-and-provenance`

Complementary.

That proposal may eventually observe decision calls, model identity, latency,
and outcomes. It does not own the decision mechanism.

This proposal should not create another observability system.

### `evaluate-luna-change-execution`

Not duplicate.

That proposal concerns a full execution model. A local semantic decision model
does not implement governed changes and must not become a general executor.

### The action framework roadmaps

This is the most important possible future relationship.

The [action framework runtime roadmap](../../../roadmaps/archive/2026-11-30-action-framework/roadmap.md)
supersedes the archived `cli-agent-actions` roadmap. Its item R adds a
per-message scope check: a Pi extension hook classifies each owner message
against the session's target and action, and sends a new request or a target
switch to routing. That check is a natural later consumer of a cheap
decision layer, and so is the routing layer's recognition of related ideas.

The check is built to work without this proposal. The agent does the
classification, and the action framework's cutover must not depend on a
local model.

Current relationship:

> adjacent capability with potential later consumption after the action
> framework's cutover; no roadmap adoption.

A first proof, if run, comes after cutover so it measures the classifier
against the v2 scope check rather than the current kit. A successful bounded
proof may then be presented to Roadmap Develop.

## Optional supporting material

- Extended architecture, external research, integration seams, privacy model,
  proof corpus, staged delivery, risks, and reconsideration conditions:
  [support-brief.md](support-brief.md)
- Separate `evidence.md`: not currently needed. Repository and external
  evidence fit in this proposal and support brief until a real local experiment
  produces OSGK-specific observations.

## Boundaries and limitations

This proposal does not authorize:

- implementation;
- installation of Jev, OpenJev, another local model, or another Pi extension;
- a hosted TypeSafe account or API usage;
- transmission of repository content to an external provider;
- a background daemon owned by OSGK;
- production command blocking;
- automatic command approval;
- changes to Governance authority;
- changes to lifecycle admission;
- changes to Stage 1 or Fresh Reader isolation;
- Codex hook installation;
- model routing;
- custom compaction;
- arbitrary command execution through `ask_jev`;
- telemetry deployment;
- roadmap adoption;
- an OpenSpec change;
- release or deployment.

A Jev-compatible local implementation is not assumed to be equivalent in
quality or calibration to TypeSafe's hosted Jev.

An 8 GB feasibility claim proves only that one documented candidate can fit
that hardware class. It does not prove acceptable OSGK accuracy, latency, or
concurrency.

Probabilistic output is never authority and never evidence that an OSGK
lifecycle requirement has been satisfied.
