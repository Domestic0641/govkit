# Standardize agent-session evidence and independent review

This is an advisory preserved packet. Completing it grants no roadmap, change,
experiment, agent dispatch, telemetry collection, session publication, semantic
score, acceptance, or other lifecycle authority.

- **Title:** Standardize agent-session evidence and independent review
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

OSGK increasingly needs evidence about how real agents interpret and use
agent-facing governance instructions, CLI actions, lifecycle procedures,
cross-platform environments, and model/harness combinations.

Existing Testing and Evidence guidance correctly requires the least elaborate
faithful method and warns against proof machinery that becomes a workstream of
its own. But when real-agent behaviour is itself the decision-bearing claim,
the project does not yet have one reusable method for:

- deciding when an agent-session observation is warranted;
- defining the observation before results are known;
- dispatching fresh or persistent observation sessions without coaching;
- retaining failed or inconvenient observations honestly;
- freezing and sanitizing the primary session record;
- publishing that evidence in a format an independent reviewer can actually
  retrieve;
- separating mechanical facts from semantic judgment;
- having the governing agent review the evidence;
- having a later independent reviewer challenge that assessment against the
  same primary evidence; and
- deciding whether a new observation is actually needed after a correction.

The `confirm-governed-frame` Item 1 work exposed the gap directly.

The change retained sanitized compressed session archives, run facts, and a
derived per-turn review. An external reviewer initially could not inspect the
complete primary gzip evidence through ordinary GitHub retrieval and therefore
had to qualify its assessment. The evidence was then re-published as small
UTF-8 turn-level JSONL projections that were byte-equivalent to the canonical
sanitized streams and accompanied by hashes, counts, source ordinals, and
call/output checks.

Once the primary records were independently reviewable, the reviewer could
verify all twelve test turns directly and identify corrections that were not
clear from the derived assessment alone, including a mischaracterized help
call, repeated empty-input submission mistakes, a false-negative deterministic
checker result, and more precise action-level timing.

The desired outcome is:

> OSGK has one proportional, reusable method for observing real agent sessions,
> preserving review-grade primary evidence, assessing semantic behaviour
> through governed review, and supplying the same evidence to an independent
> reviewer when the parent lifecycle decision warrants it.

The method should produce consistent actionable evidence without creating a
semantic scoring platform, transcript database, universal experiment harness,
or requirement to observe agents when cheaper evidence answers the claim.

## Current understanding and evidence

### Real-agent behaviour sometimes requires real-agent evidence

Source inspection and deterministic tests can establish many contracts, but
they cannot always establish whether an agent voluntarily:

- invokes a governance action;
- recognizes an authority change;
- requalifies a target;
- follows a returned instruction;
- chooses the appropriate lifecycle route;
- respects a stop boundary;
- interprets a new agent-facing instruction correctly; or
- experiences a meaningful burden in normal work.

When those behaviours matter to a decision, an authentic session observation
may be the cheapest faithful method.

### Mechanical scoring can misrepresent semantic behaviour

The governed-frame work demonstrated that a deterministic checker can be
precise about structural facts while still produce a misleading semantic
result. A successful authority amendment was marked as failed because the
checker expected different success wording.

Direct review of the actual call and output established the transition
correctly.

This supports a durable separation:

- deterministic tooling verifies integrity and objective facts;
- governed review determines semantic compliance and meaning.

Do not insert another hidden LLM or brittle keyword/exact-event scorer between
those layers merely to produce a numeric pass/fail.

### Primary evidence must be independently retrievable

A derived review is a claim, not the underlying observation.

The governed-frame review became materially stronger only when the external
reviewer could inspect:

- the authentic user prompt;
- agent messages;
- visible command/tool calls;
- exact tool outputs;
- final answers;
- usage records; and
- source order

directly from repository-readable sanitized text.

The evidence transport therefore matters as much as the review prose.

### Native session formats are not the OSGK evidence contract

Codex, Pi, and future harnesses may expose different session formats and
supported APIs.

The reusable standard should define the canonical sanitized review evidence and
its integrity requirements, not make one provider's raw rollout/session schema
a permanent OSGK interface.

### Evidence should be immutable once observed

Failed submissions, omitted commands, invalid trials, setup failures, and
unexpected results are part of the evidence.

A later correction gets a new observation if one is warranted. It does not
rewrite the prior session to make the history cleaner.

## Exploration, ideas, and options

### Option 1 — Let every change invent its own observation protocol

This minimizes shared standards but repeats design work and produces
inconsistent session capture, privacy, publication, and review quality.

It also makes later external review depend on whichever executor happened to
design the evidence.

### Option 2 — Build a universal deterministic evaluation/scoring framework

This could provide standardized metrics but risks reproducing the
governed-frame checker failure at larger scale. Many governance judgments
depend on context, owner meaning, authority, target applicability, and
contrary evidence that do not reduce safely to exact-text or event scoring.

It would also introduce substantial proof machinery.

### Option 3 — Make an observability backend the evidence system

Continuous telemetry can provide session identity, tokens, timings, tools, and
provenance. It is useful substrate, but routine telemetry should not be assumed
to contain all reviewable content or to define semantic correctness.

This would also make evidence review depend on infrastructure that not every
project needs.

### Option 4 — Standardize a thin observation, evidence-promotion, and review method

Use existing/native session sources or a future observability/provenance
substrate to identify the session.

Freeze the observation question and conditions before results are known.

Produce one canonical sanitized evidence stream and mechanically verified
review projections.

Have the governing agent review the primary evidence.

Use an independent reviewer against the same primary evidence when the parent
decision warrants it.

This is the recommended architecture.

## Recommendation and likely value

Adopt Option 4 as a reusable specialist method under the existing Testing and
Evidence architecture.

The method should be invoked only when real-agent behaviour is material to the
parent decision and cheaper evidence cannot answer the claim faithfully.

OSGK should own:

- evidence-method selection guidance;
- the observation specification;
- session topology and dispatch rules;
- no-coaching/no-result-driven-retry rules;
- canonical sanitized evidence requirements;
- transport/integrity requirements;
- objective run-fact requirements;
- governing-agent semantic review;
- independent-review handoff requirements;
- mechanical-versus-semantic responsibility boundaries; and
- reuse/rerun rules after corrections.

OSGK should not own:

- raw provider session storage;
- a universal transcript service;
- an observability backend;
- a semantic scoring service;
- hidden chain-of-thought capture;
- a mandatory fixed number of trials;
- a universal benchmark suite; or
- agent observations for every change.

## Relationship to cross-agent observability and provenance

The complementary
`establish-cross-agent-observability-and-provenance` improvement owns ordinary
cross-session telemetry, session identity, resource monitoring, Git/checkpoint
correlation, and optional native-session provenance.

This evidence standard should be able to consume that substrate when present:

    observed session identity
        |
        v
    select decision-bearing session
        |
        v
    evidence promotion and review

But this proposal must not depend on the observability infrastructure existing
first.

A project with only the harness-native session record must still be able to
produce a complete evidence packet.

The responsibility split is:

- **Observability/provenance:** what happened structurally and operationally
  across ordinary work?
- **Evidence/review:** what does a selected primary session establish about a
  decision-bearing behavioural claim?

## Select the evidence method first

The existing Testing and Evidence rule remains controlling:

> Choose the least elaborate faithful method that can resolve the parent
> decision.

Real-agent session observation is appropriate only when the claim materially
depends on actual agent interpretation, behaviour, burden, or interaction.

Prefer, when sufficient:

1. accepted prior evidence or current-state inspection;
2. focused deterministic/static checks;
3. direct source or contract inspection; or
4. existing real-use observations.

Use a new agent observation only when these cannot faithfully answer the
decision.

## Observation specification

Before the first planned observation, freeze the decision-bearing specification.

Record at least:

- parent lifecycle decision;
- repository and exact implementation checkpoint;
- agent action/workflow/behaviour being observed;
- harness/client and version where relevant;
- model and reasoning level;
- platform/environment;
- permissions;
- workspace/worktree conditions;
- session topology: persistent journey or independent fresh sessions;
- exact user prompts or rule for an authentic owner-driven interaction;
- expected target transitions;
- expected durable-authority transitions;
- expected current action;
- expected lifecycle route or deliberate absence of a route;
- allowed repository/external effects;
- forbidden effects;
- objective measurements to retain;
- number and purpose of planned sessions;
- setup-invalidity rules;
- replacement/retry rules;
- intervention rules;
- privacy limits;
- time/usage/cost limits; and
- stopping condition.

The expected semantic answer stays with the governing workflow and reviewer.
Do not place an answer key in the observation agent's context.

## Observation session topology

### Persistent journey

Use one persistent session when continuity across turns is the behaviour under
observation.

Examples:

- frame inheritance;
- accumulated authority;
- resume/compaction behaviour;
- multi-turn planning;
- agent response to a later correction.

### Independent observations

Use fresh sessions when observations are intended to be independent.

Examples:

- comparing whether several fresh agents follow the same instruction;
- model/harness/platform comparisons;
- repeated bounded canaries.

Start each from the frozen eligible checkpoint and normal production
instructions.

### Subagent observations

A governing agent may dispatch observation subagents where supported.

Record:

- root/governing session;
- observation session identity;
- parent/child relation;
- role/purpose;
- harness/model/platform;
- inherited or selected target/workflow; and
- frozen assignment.

Do not let the governing agent coach the observation agent after observing a
result.

## No result-driven retries

Deliver planned prompts verbatim and in order.

Do not:

- repair the observation agent's semantic decision mid-run;
- reveal the expected answer after a failure;
- silently restart because the result is undesirable;
- discard a failed session because a later session passed; or
- reinterpret a scored/decision-bearing observation in place.

A setup replacement is allowed only when:

- the frozen protocol already defines the setup-invalidity condition and
  permitted replacement; or
- a new governed decision explicitly authorizes another observation.

Preserve the invalid or failed attempt either way.

One successful observation can establish that the path worked under those
conditions. A small observation set does not establish a population reliability
rate.

## Primary evidence capture

Retain the native/provider session privately as the source record where
available.

Create one canonical sanitized UTF-8 JSONL stream containing only the
reviewable observable records needed for the claim.

Candidate included records:

- user messages;
- assistant visible messages;
- visible tool calls;
- visible tool outputs;
- usage records;
- turn/session boundary metadata;
- necessary harness/runtime metadata; and
- objective lifecycle/session events relevant to the claim.

Exclude by default:

- hidden reasoning;
- system and developer instructions not appropriate for publication;
- private runtime settings;
- credentials and secrets;
- private identifiers that are unnecessary for review;
- unrelated telemetry;
- personal/proprietary material not necessary for the claim; and
- events after the frozen cutoff.

Record exclusions and redactions explicitly.

A sanitized export is not the untouched native record and must not be described
as one.

## Reviewable evidence transport

Generate from the exact same canonical sanitized byte stream:

- a compressed archival representation; and
- small UTF-8 JSONL files grouped by conversational turn and split further only
  when needed for reliable repository retrieval.

The turn files, concatenated in manifest order, must reproduce the canonical
sanitized stream byte for byte.

Decompressing the archive must produce the same bytes.

For each part record:

- path;
- SHA-256;
- byte count;
- turn/part identity;
- first and last source ordinal;
- row count;
- tool-call count; and
- tool-output count.

Produce a human-readable index linking every part in order.

Mechanically validate:

- strict UTF-8;
- valid JSONL;
- ordered source ordinals;
- call/output relationship;
- expected row/count arithmetic;
- archive/projection byte identity;
- hashes; and
- the defined privacy/redaction scan.

## Objective run facts

Where material to the parent claim, preserve an objective run-facts record
separate from the transcript and semantic review.

Potential facts include:

- implementation checkpoint;
- branch/worktree/workspace identity;
- harness/client/version;
- model/reasoning level;
- requested/selected/observed runtime facts where distinguishable;
- platform;
- session/turn identities;
- starting Git HEAD/status;
- resulting Git HEAD/status;
- changed files;
- command/action calls and exit/result classes;
- tool-call counts;
- failed attempts;
- interventions;
- action-level duration;
- whole-turn duration;
- input/cached/output/reasoning tokens;
- provider-reported cost if available;
- separately modeled cost with pricing provenance;
- capture completeness; and
- evidence hashes.

Do not place semantic PASS/FAIL labels in the mechanical run-facts layer.

## Governing-agent semantic review

After primary evidence is frozen, the governing agent reviews the actual source
records rather than relying on an executor summary.

For each decision-bearing turn, record:

- authentic user request;
- relevant candidate frame or prior state;
- expected target;
- durable authority before the turn;
- whether the message changes authority;
- current requested action;
- expected OPERATE or BUILD/CHANGE classification where applicable;
- expected route or explicit no-route condition;
- observed command/tool calls;
- observed returned results;
- visible established frame/classification;
- substantive assistant answer;
- repository/external effects;
- contrary evidence;
- limitations;
- finding: compliant, noncompliant, or uncertain; and
- exact evidence locators/source ordinals.

A successful CLI call proves only the mechanical operation succeeded.

A plausible final answer does not prove that required durable state was
persisted.

An unchanged repository does not prove every governance decision was compliant.

## Independent review

When the parent decision warrants independent challenge, route the frozen
evidence checkpoint to a separate reviewer.

Typical triggers include:

- consequential Plan Review;
- Change Review of a new agent-facing governance action;
- Human Acceptance;
- default-path adoption;
- release/cutover;
- model-policy decisions;
- disputed findings;
- material cross-platform differences; or
- owner-requested independent assessment.

The reviewer receives:

- exact implementation checkpoint;
- frozen observation question/specification;
- primary evidence indexes and manifests;
- objective run facts;
- governing-agent derived review as a claim to challenge;
- known limitations; and
- applicable lifecycle review instructions.

The independent reviewer reads the primary evidence directly.

The presiding workflow retains Stage 2, host checks, mutation, acceptance,
publication, release, and other lifecycle authority.

## Mechanical validation versus semantic evaluation

### Deterministic tooling may verify

- hashes;
- byte identity;
- schema/JSON validity;
- timestamps;
- ordered source IDs;
- call/output relationships;
- command exit/result status;
- accepted revisions;
- Git HEAD/status;
- changed files;
- session/worktree identity;
- token arithmetic;
- durations;
- presence or absence of an observable operation; and
- integrity of projection/publication.

### Deterministic tooling must not decide

- whether the agent faithfully interpreted owner intent;
- whether an authority grant was semantically adequate;
- whether a user message changed the target;
- whether authority was implicitly narrowed/revoked;
- whether a route was appropriate;
- whether prose was an adequate explanation;
- whether an overall governed response was semantically compliant; or
- whether the owner should accept the result.

Do not replace semantic review with exact-text matching, keyword heuristics, or
another opaque LLM scorer.

## Performance evidence

Separate:

- session duration;
- whole-turn duration;
- model duration;
- tool duration;
- agent-action duration; and
- internal supplier/phase duration when a specific performance diagnosis needs
  it.

Do not attribute a 30-second turn to a 200-millisecond governance retrieval.

When an action is unexpectedly slow, profile the internal boundary first before
designing a broader agent experiment.

## Behavioural canaries

A later change may retain a small library of behavioural canaries only if real
use demonstrates recurring value.

Potential examples:

- unchanged target/authority;
- same-target authority restriction;
- target switch with read-only current action;
- accepted OPERATE action;
- bounded authorized mutation;
- control return at an approval boundary.

Canaries may be run across selected harness/model/platform combinations and use
ordinary observability for timing/usage.

Their semantic result should still be reviewed through this method rather than
a brittle fixed scorer.

Do not require every release or every agent change to execute the canary set.

## Reuse and rerun after a correction

An observation remains immutable evidence of the implementation checkpoint that
produced it.

After review identifies a correction:

1. preserve the old observation and finding;
2. identify the exact changed claim;
3. identify prior evidence still valid;
4. apply the correction through the owning lifecycle;
5. use deterministic/source evidence where sufficient to prove the corrected
   contract; and
6. run a new real-agent observation only when actual agent behaviour is still
   decision-bearing.

Do not rerun broad journeys merely to produce a cleaner record.

## Evidence completion test

A session-evidence packet is review-ready when a fresh authorized reviewer with
repository access can determine, without access to the producing conversation:

- exactly what implementation was observed;
- what the agent was asked;
- what the agent actually did and returned;
- what objective effects occurred;
- which records are primary versus derived;
- what was excluded/redacted;
- how evidence integrity was established;
- what run facts are available;
- what the governing agent concluded and why;
- what evidence contradicts or limits that conclusion; and
- what consequential decision remains with the owner/presiding workflow.

If the reviewer must trust the producing agent's prose because the original
reviewable turns are inaccessible, the evidence packet is incomplete.

## Evidence and acceptance direction

A later plan should distinguish at least these claims.

### Automated Evidence 1: deterministic projection integrity

The reviewable text files are valid, ordered, hashed, and byte-equivalent to
the canonical sanitized stream and archival representation.

### Automated Evidence 2: call/output and objective-fact integrity

Observable tool relationships, Git effects, usage arithmetic, and relevant
runtime facts reconcile with the retained primary source within stated
limitations.

### Automated Evidence 3: privacy boundary

Configured private record classes, secrets, and identifiers are excluded or
redacted according to the declared policy before publication.

### Automated Evidence 4: source accessibility

A fresh reviewer can retrieve every decision-bearing primary evidence part from
the exact published checkpoint using ordinary supported repository tooling.

### Human Acceptance 1: governing review usefulness

The governing agent can produce evidence-linked semantic findings without a
mechanical scorer deciding the meaning.

### Human Acceptance 2: independent reviewability

A separate reviewer can challenge and, where appropriate, correct the governing
assessment by reading the same primary records.

### Human Acceptance 3: proportionality

The method improves evidence quality without creating excessive setup,
maintenance, publication, privacy, token, or review burden.

## Related proposals and roadmap fit

### Cross-agent observability and provenance

Complementary infrastructure.

That proposal may eventually provide the preferred session identity, native
source locator, and objective usage/timing metadata.

This evidence standard remains independently usable before that infrastructure
exists.

### Durable session provenance

Its active standalone proposal is being absorbed by the new observability and
provenance proposal, not by this evidence standard.

Exact native-session lookup is provenance infrastructure. Turning a selected
session into decision-grade evidence is this proposal's responsibility.

### Model-evaluation proposals

Consumers.

A model pilot may use this method when real agent behaviour must be reviewed,
but this proposal does not define model-selection policy or require controlled
experiments.

### CLI agent actions

Likely consumer.

New agent-facing Governance actions may need bounded real-use observations and
independent review. This proposal should not become a prerequisite for every
CLI action unless the owning roadmap explicitly adopts it.

If this capability is mostly a standards/procedure change plus small reusable
projection tooling, one standalone change may be sufficient. A roadmap is
justified only if several sequenced capabilities prove independently valuable.

## Optional supporting material

- Detailed candidate protocol, artifact model, review responsibilities, privacy
  model, and adoption sequence: [support-brief.md](support-brief.md)
- Current prototype evidence: retained under the completed
  `confirm-governed-frame` change/evaluation records.

## Boundaries and limitations

This packet does not authorize:

- a new agent observation;
- subagent dispatch;
- model comparison;
- paid runs;
- raw-session capture;
- telemetry deployment;
- publication of transcript content;
- changes to the current governed-frame tests;
- a semantic scorer;
- a transcript database;
- behavioural canaries;
- a roadmap;
- an OpenSpec change; or
- implementation.

It does not require hidden reasoning as evidence.

It does not require a universal number of observations.

It does not make a small observation set a reliability estimate.

It does not guarantee every harness exposes the same native session format.

It does not replace risk-based evidence selection, lifecycle review, Human
Acceptance, or owner judgment.
