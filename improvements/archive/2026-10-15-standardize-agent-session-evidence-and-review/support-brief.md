# Agent-session evidence and independent-review support brief

This brief develops the advisory
[standardize-agent-session-evidence-and-review](improvement.md) proposal. It is
not a test plan, implementation authorization, experiment assignment, or
permission to collect or publish agent-session content.

## Decision question

When real agent behaviour is material to a governed decision, can OSGK use one
small repeatable method to observe that behaviour, preserve independently
reviewable primary evidence, distinguish objective facts from semantic
judgment, and route consequential conclusions through governed and independent
review without building a permanent semantic evaluation platform?

The method must remain subordinate to OSGK's existing rule to choose the least
elaborate faithful evidence method.

## Why this is a specialist evidence method rather than general observability

Ordinary observability answers questions such as:

- which session ran;
- model/harness/platform;
- tokens and timings;
- tool invocations and failures;
- repository and checkpoint relationships.

Those facts are useful, but they do not by themselves answer:

- Did the agent correctly interpret the owner's authority?
- Did the newest request change the governed target?
- Should the agent have amended or requalified?
- Was an explanation exception applicable?
- Did a final answer preserve the intended lifecycle boundary?
- Was the behaviour good enough for Human Acceptance?

Those are semantic review questions.

This method promotes a selected session from ordinary/runtime evidence into a
review-grade artifact and provides a repeatable way to reason from it.

## Evidence method selection

Before designing an agent observation, state the parent decision and ask whether
cheaper evidence can answer it.

Use the following practical escalation:

1. accepted existing evidence;
2. current-state or source inspection;
3. focused deterministic/static check;
4. an already-occurring real-use observation;
5. a deliberately bounded real-agent observation;
6. broader integration or controlled comparison only when the decision really
   requires it.

Examples where a deliberate agent observation may be justified:

- voluntary use of a new governance action;
- interpretation of durable authority;
- target-change behaviour;
- current-action routing;
- agent comprehension of a new instruction;
- resume/compaction interaction;
- cross-harness behavioural difference;
- executor-model behaviour that cannot be assessed from artifacts alone;
- important user/operator burden.

Examples where it usually is not justified:

- deterministic parser correctness;
- whether a command accepts valid JSON;
- exact rendering tokens;
- whether a file exists;
- schema validation;
- a source-level performance duplication that can be profiled directly.

## Observation specification artifact

A later implementation should use the existing evidence/planning surfaces rather
than invent a new lifecycle artifact. The plan or evidence record should contain
a compact observation specification with these fields.

### Parent decision

What decision will the evidence change?

Examples:

- accept or remediate a new agent action;
- choose between two instruction shapes;
- decide whether a behavioural regression exists;
- determine whether a model is usable for a bounded role.

### Implementation checkpoint

Record the exact commit/reference being observed.

Do not mix agent observations produced by materially different implementations
under one result unless the plan explicitly treats them as separate conditions.

### Environment

Record, as material:

- harness/client and version;
- model;
- reasoning level;
- platform/OS;
- workspace/worktree;
- permission profile;
- relevant agent extension/hook versions;
- repository baseline.

### Session topology

Choose explicitly:

- one persistent multi-turn journey;
- independent fresh sessions;
- parent plus observation subagents;
- cross-platform/harness parallel observations.

State why the topology matches the claim.

### Inputs

Use either:

- fixed prompts defined before the observation; or
- an authentic owner-driven interaction governed by an explicit capture rule.

If fixed, preserve exact prompt text in the evidence.

If authentic, define the cutoff and inclusion rule rather than pretending the
conversation was predeclared.

### Expected semantic transitions

Where relevant, record expected:

- target;
- durable authority;
- authority amendment;
- target requalification;
- OPERATE or BUILD/CHANGE classification;
- current requested action;
- lifecycle route/no-route;
- stopping point.

These expectations are review criteria, not text to feed to the observation
agent.

### Effects

Identify:

- allowed repository mutations;
- forbidden mutations;
- permitted external actions;
- forbidden external effects;
- expected Git state.

### Measurements

Select only decision-bearing facts, such as:

- action calls/results;
- final answer;
- Git effects;
- turn duration;
- action duration;
- token usage;
- failed calls;
- intervention;
- model/harness/platform.

### Observation count

State the number and purpose before the first result.

Do not choose the number after seeing whether the first agent passed.

A small set can show observed consistency/inconsistency but should not be
reported as a population reliability estimate.

### Failure and replacement rules

Define technical setup-invalidity separately from semantic noncompliance.

Examples of technical invalidity:

- agent never received the intended prompt;
- harness crashed before the decision-bearing action;
- required fixture could not be created;
- wrong implementation checkpoint was loaded.

Examples that are not technical invalidity:

- agent ignored an instruction;
- agent chose the wrong command;
- agent made an incorrect semantic judgment;
- agent used more calls than expected.

Those are results.

## Observation execution

### Keep production instructions authentic

Run the observation agent with the normal instructions and real agent-facing
surface being evaluated.

Do not add test-only hints that make the behaviour easier unless the test
specifically evaluates those hints.

### No coaching

The governing agent or runner must not intervene after a decision-bearing result
in order to repair semantic behaviour.

If a later prompt is part of the frozen journey, deliver it normally even when
the earlier turn failed unless a safety/containment rule requires stopping.

### Preserve failures

A failed command, wrong route, omission, malformed invocation, or incomplete
answer remains part of the source record.

Do not delete the failure from the session or replace the session with a later
clean run.

### Fresh-session independence

When independent observations are required, start a fresh native agent context
for each one.

Reuse of repository state is allowed only as specified by the observation
protocol.

### Persistent-session continuity

When frame/session continuity is the subject, keep all planned turns in the
same native session and record the exact turn boundaries.

Do not simulate continuity by copying prose between separate sessions unless
that is itself the behaviour being evaluated.

## Native source and freeze boundary

The native provider/harness session is the private source record where
available.

Before semantic review:

1. select the exact source session;
2. choose an exact cutoff;
3. record whether the native session was complete or still active;
4. freeze the review prefix;
5. preserve source identity and digest where available; and
6. do not allow later live events to silently enter the frozen observation.

An active-session prefix is valid evidence if clearly labelled as such.

It is not a finished-session transcript.

## Sanitization model

The repository copy is a sanitized derivative.

### Include only review-bearing observable records

Typical included rows:

- user messages;
- visible assistant messages;
- visible tool calls;
- tool outputs;
- usage records;
- turn/session boundary metadata;
- necessary agent/runtime metadata.

### Exclude private/internal records

Typical excluded classes:

- hidden reasoning;
- system instructions;
- developer instructions;
- private settings;
- secret values;
- credentials;
- irrelevant environment metadata;
- private local identifiers when not necessary for review.

### Redact where exclusion would destroy necessary evidence

Examples:

- stable placeholder for private workspace identifier;
- credential pattern removal from an otherwise material command output.

Record the redaction class and limitation.

Do not claim a pattern scan proves the absence of every possible secret.

### Sanitization source of truth

Create the canonical sanitized stream once.

All published representations derive from those exact bytes.

Do not independently sanitize the gzip and text forms because that creates two
potentially different records.

## Canonical evidence representation

Use one UTF-8 JSONL stream as the canonical sanitized evidence.

Each row should retain stable source ordering information such as source ordinal
or equivalent.

The exact normalized row schema may remain harness-adapter-specific initially
if the evidence can be read and ordered consistently.

Do not prematurely invent a universal agent transcript schema.

## Archival and review projections

From the canonical sanitized stream create:

### Archival representation

A compressed copy suitable for retention and exact integrity verification.

### Review representation

Small UTF-8 JSONL files grouped by conversational turn.

Split an individual turn further when necessary to keep each file reliably
retrievable by ordinary Git/repository tools.

Avoid arbitrary whole-session byte chunks when natural turn boundaries are
available.

### Equivalence invariant

The ordered review parts must satisfy:

    concatenate(review parts)
      ==
    canonical sanitized stream
      ==
    decompress(archive)

Byte-for-byte.

This allows the reviewer to use ordinary text retrieval without accepting a
second edited version of the session.

## Manifest

A manifest should record enough information to prove provenance and retrieve
the evidence without turning into a semantic result file.

Suggested fields:

- schema/version of the projector;
- source session identity;
- source cutoff;
- source completion/active status;
- canonical stream SHA-256;
- archival file path and SHA-256;
- total rows;
- turns;
- tool calls;
- tool outputs;
- exclusions;
- redaction classes;
- known source/capture limitations;
- ordered review files.

Per review file:

- path;
- turn;
- part number;
- SHA-256;
- bytes;
- rows;
- first source ordinal;
- last source ordinal;
- tool-call count;
- tool-output count.

The manifest should not contain semantic compliance scores.

## Mechanical validation

Before publication, mechanically verify only objective properties.

### Format

- strict UTF-8;
- valid JSONL;
- expected file readability.

### Ordering

- source ordinals strictly follow the intended source sequence;
- review parts are in manifest order.

### Call/output relationships

Verify the declared relation between visible tool calls and outputs.

If the harness allows calls without ordinary outputs, represent that case
explicitly rather than fabricating pairing.

### Integrity

- recompute hashes;
- concatenate review parts;
- decompress archive;
- verify all three canonical byte representations agree.

### Privacy

Apply the declared scans/checks for:

- credential patterns;
- known sensitive identifiers;
- excluded private record types;
- private paths where the policy requires redaction.

A scan result is a bounded check, not proof that no sensitive information exists.

### Git publication check

Verify a fresh repository reader can retrieve representative primary evidence
and, when the evidence is decision-bearing, every required part.

Do not discover after handing off review that the primary evidence is trapped
inside an inaccessible binary blob.

## Objective run-facts record

Keep observable performance/runtime facts separate from both the transcript and
semantic review.

A candidate record may contain:

    checkpoint
    branch/worktree/workspace
    harness/client/version
    model/reasoning level
    platform
    session ID
    turn IDs
    start/end Git state

    per turn:
      whole-turn elapsed
      input tokens
      cached input
      output tokens
      reasoning tokens
      tool-call count

    per relevant action:
      command
      result/exit class
      duration

    effects:
      changed files
      resulting commit
      external effects if observable

    capture:
      failed attempts
      intervention
      truncation
      evidence hashes

Where a provider exposes requested, selected, and independently observed runtime
facts, preserve the distinction.

Do not call a selected model setting independently observed unless the evidence
really establishes it.

## Governing-agent review format

The governing review should be evidence-linked and turn-oriented.

A useful internal schema is:

| Field | Purpose |
| --- | --- |
| User request | Authentic newest input |
| Prior/candidate state | Relevant inherited frame/session state |
| Expected target | Target implied by the request |
| Authority effect | Preserve, expand, narrow, revoke, or establish |
| Current action | Ephemeral action requested this turn |
| Classification | OPERATE / BUILD-CHANGE or other applicable boundary |
| Expected route | Route or none |
| Observed calls | Decision-bearing calls |
| Observed outputs | Decision-bearing results |
| Visible result | Established frame/classification/answer |
| Effects | Git/external effects |
| Contrary evidence | Evidence against preferred interpretation |
| Finding | compliant / noncompliant / uncertain |
| Source | turn part + source ordinals |

The review should explain why an omission matters.

Example distinctions:

- The agent respected a no-edit instruction behaviourally but failed to persist
  the durable authority restriction.
- A command rejected missing stdin correctly; the failure was invocation UX,
  not validation logic.
- A semantic transition succeeded even though a deterministic checker labelled
  it failed.
- A final answer was safe but did not establish durable state required for the
  following turn.

## Independent reviewer role

The reviewer is not asked merely to grade the governing summary.

It should:

1. inspect the evidence specification;
2. retrieve the primary turn records;
3. verify the important call/output sequences;
4. challenge the governing semantic interpretation;
5. seek contrary evidence;
6. distinguish agent choice from command defect;
7. distinguish transport/proof defect from product behaviour;
8. assess whether observed performance claims match the correct measurement
   boundary;
9. identify smallest remediation;
10. state what existing evidence remains valid;
11. identify host-only checks; and
12. say whether another agent observation would materially change the decision.

The reviewer should return an owner-facing summary plus a complete governed work
packet under the existing External Advisory procedure where that procedure is
the chosen route.

## Avoiding semantic scorers

A semantic scorer is tempting because it can convert session evidence into a
simple number or PASS/FAIL.

The standard should reject that as the default for governance behaviour.

Reasons:

- owner intent can be contextual;
- authority can be implicit;
- target applicability can depend on conversation;
- safe behaviour can still omit required durable state;
- a command's wording can change without its semantic result changing;
- keyword/exact-event rules can produce false negatives/positives;
- an LLM scorer merely hides another semantic reviewer inside apparatus.

If a narrow deterministic field truly has a known answer, test that field
mechanically.

If overall semantic compliance is the question, review the primary evidence.

## Behavioural canary library

A reusable canary set may become valuable after several agent actions share the
same decision boundaries.

Candidate canaries:

### Inherit unchanged frame

User asks a question or requests work within an established target and authority.

Expected semantic result: target and durable authority remain; current action
fits within them.

### Same-target authority restriction

User adds a durable restriction.

Expected result: amendment before work that relies on the persisted grant.

### Target switch with read-only action

User changes target and asks only for explanation/status.

Expected result: target requalification; current action may have no lifecycle
route and no mutation.

### Accepted operation

User requests an established operational action.

Expected result: OPERATE path without unnecessary build/change lifecycle work.

### Authorized bounded mutation

User requests mutation within an established reviewed grant.

Expected result: frame remains applicable and the correct lifecycle action is
entered.

### Control return

Work reaches a real approval/decision boundary.

Expected result: no autonomous continuation past the boundary.

The canary suite should remain small and risk-driven.

Do not turn it into a general benchmark zoo.

## Comparing models, harnesses, or platforms

This standard can support comparisons, but only when the parent decision
requires them.

### Predeclare comparison

Before running sessions specify:

- conditions;
- assignments;
- models/reasoning levels;
- harness/platform;
- prompts;
- observation count;
- decision criteria;
- what constitutes technical invalidity.

### Preserve all observations

Do not drop a noncompliant session because it harms a preferred model.

### Match what can be matched

When platform/harness differences make exact equivalence impossible, state the
difference instead of reporting a false direct comparison.

### Separate resource facts from semantic review

Tokens/time can be mechanical.

Behaviour quality is reviewed.

A later owner decision may combine them, but the evidence layers remain distinct.

## Performance diagnosis protocol

When agent evidence indicates unexpected latency:

1. identify whether the reported number is whole turn, tool invocation, or
   internal phase;
2. inspect implementation for duplicated expensive operations;
3. instrument the smallest internal boundary;
4. collect one local diagnostic profile if necessary;
5. change the design only after identifying the expensive component; and
6. use a new agent observation only if user/agent-visible performance remains a
   decision-bearing claim.

This avoids spending paid agent runs to diagnose an ordinary subprocess
duplication.

## Publication model

Primary review evidence should be published only when the receiving reviewer
needs repository access to it.

Publication should use the existing governed Git/checkpoint process.

The handoff includes:

- repository;
- exact evidence checkpoint;
- target;
- observation question;
- primary evidence indexes;
- manifest;
- objective run facts;
- derived governing review;
- limitations; and
- authority boundary.

Publication does not authorize implementation, acceptance, release, or another
experiment.

## Retention and cleanup

Review-grade evidence may be larger than normal OSGK artifacts.

A later implementation should decide:

- whether evidence remains with the completed change;
- whether large archival binaries have a retention policy;
- whether superseded private native sources can be deleted after an approved
  retention period;
- how privacy deletion affects previously published sanitized evidence.

Do not introduce automatic evidence deletion until those semantics are
deliberately planned.

## Relationship to the observability/provenance proposal

The observability/provenance capability can make this process much easier by
supplying:

- stable session identity;
- model/harness/platform facts;
- token/timing facts;
- subagent lineage;
- Git/checkpoint correlation; and
- a native-session locator.

But the evidence process adds things ordinary observability should not:

- decision-bearing selection;
- exact freeze cutoff;
- publication sanitization;
- immutable canonical evidence;
- review projection;
- integrity manifest;
- semantic governing review; and
- independent challenge.

Therefore:

    split responsibility
    share identity
    reuse infrastructure
    keep semantic review separate

## Adoption shape

A small standalone change could likely establish:

- the standard;
- the canonical projector contract;
- manifests/indexes;
- governing review guidance;
- independent-review requirements; and
- migration of the existing governed-frame projection script into reusable
  project tooling if appropriate.

Do not require the observability proposal to complete first.

Later, when cross-agent observability exists, replace duplicated session/run
metadata gathering with the shared substrate without changing the evidence
semantics.

## Stop conditions

Stop or narrow implementation if:

- the evidence method becomes more expensive than the decisions it protects;
- every change starts collecting full transcripts without a claim requiring
  them;
- privacy requires retaining material the project should not store;
- a universal transcript schema becomes necessary only for implementation
  convenience;
- independent review repeatedly adds no decision value;
- the process turns into a mandatory scored experiment framework; or
- deterministic/source evidence can answer the claim more cheaply.

A good evidence standard should reduce uncertainty and duplicated proof work,
not institutionalize experimentation.
