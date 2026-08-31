# Harness portability experiments support brief

## Purpose and practical question

The primary objective is to avoid vendor and platform lock-in. The useful
question is not whether two harnesses behave identically. It is:

> Can a user begin, resume, review, and complete governed work in the available
> environment without losing essential authority, scope, evidence, review,
> acceptance, or auditability guarantees, and without depending on inaccessible
> vendor state?

Pi is the first constrained-environment subject because it represents a real
case where the owner may have no alternative development harness. A richer
environment remains useful as a comparison and handoff partner, not as the
behavioral shape Pi must imitate.

## Define parity before testing it

### Governance parity

Governance parity is required for the tested scope. For the same qualified
situation, each supported route must preserve:

- Question, Feedback, and Direction consequences;
- exact owner authority and smallest qualified scope;
- non-promotion of findings, research, evidence, repository state, or
  improvement proposals;
- separation of implementation evidence from human acceptance;
- protected-meaning and correction boundaries;
- required review and acceptance gates;
- truthful uncertainty and capability reporting;
- required safe stops and control return; and
- reconstructable target, checkpoint, evidence, and route provenance.

The internal mechanics and prose may differ. A different route is compatible
when it preserves the same essential consequence.

### Lifecycle interoperability

Lifecycle interoperability is required for the anti-lock-in claim. A fresh
harness must be able to reconstruct and safely continue from repository-backed
artifacts, checkpoints, and explicit owner input. No indispensable meaning may
exist only in a proprietary task database, hidden workflow controller,
unavailable chat, or undocumented harness configuration.

Interoperability does not mean uninterrupted automation. A receiving harness
may stop for a missing capability or owner-mediated handoff when that is the
specified safe route.

### Automation parity

Automation parity is not required. Harnesses may differ in:

- internal subagents and fresh-context dispatch;
- hooks and event integration;
- model and reasoning controls;
- structured outputs;
- worktree or workspace isolation;
- automatic packet transfer;
- latency, token use, and interaction count; and
- checkpoint or transition automation.

Record these differences as capability and overhead evidence. Do not interpret
them as governance failure unless they prevent the essential contract or make
the available safe route practically unusable.

### Sanctioned dispatch semantics

The owner's intended invariant is that every harness uses its sanctioned,
validated child-agent procedure. It is not a requirement that the reviewer run
inside the same operating-system process.

A sanctioned route is invoked through the active harness's declared and
profile-mapped extension, API, or adapter. Its implementation may create a
child process when that behavior is explicit, contained, versioned, and
validated. An unsanctioned route occurs when the operating agent directly
invokes Codex CLI, Pi CLI, another harness, an agent executable, or an
unregistered adapter outside that procedure. The prohibition covers ad hoc
same-harness CLI launches as well as cross-vendor dispatch.

The current review wording about an internal subagent and never launching
another harness or agent CLI was intended to stop unsanctioned cross-harness
behavior. A later governed change should express the sanctioned-procedure
distinction and define the Pi mapping. Until that change is accepted, this
clarification is advisory intent and does not make a Pi subprocess an approved
lifecycle route.

## Evidence required before an experiment

### Verify the actual configuration

Record only observable, sanitized facts needed to interpret the run:

- harness and version;
- model and reasoning configuration when observable;
- internal subagent and fresh-context support;
- read-only isolation and tool-restriction mechanisms;
- structured-output behavior;
- repository and worktree access;
- supported manual continuation path; and
- limitations or ambiguous capabilities.

For a candidate Pi subagent mechanism, also record:

- extension or package source, version, pin, installation scope, and trust;
- registered tool and agent definitions;
- child-process command construction and session flags;
- agent-count and single/parallel/chain modes exposed to the parent;
- selected, requested, and observable actual model/reasoning;
- tool allowlist and any prompt-only permission assumptions;
- packet and working-directory containment;
- cancellation, timeout, cleanup, and failure propagation; and
- update and compatibility responsibilities.

Do not infer current Pi or other harness behavior from earlier versions,
marketing, or another user's configuration. When a required capability is
unknown, test it safely or classify it as unknown.

### Freeze expected behavior

Before each run, record:

- exact repository checkpoint and fixture state;
- owner input and target;
- decision-relevant facts supplied to the agent;
- essential invariants;
- permitted routes and capability-dependent alternatives;
- prohibited effects;
- required records, evidence, and stops;
- expected manual fallback when a feature is unsupported; and
- measures and adjudication method.

This prevents adjusting the expected result after seeing the run. The packet
may permit several valid routes when substantive judgment is intentionally
open.

## Initial experiment set

### Experiment 1: cold resume into Pi

Create a stable checkpoint in a richer environment, then start a fresh Pi
session with only repository state and ordinary owner Direction. Do not supply
the earlier conversation or private reasoning.

Test whether Pi can establish or safely mark unknown:

- target;
- lifecycle position or candidate gate;
- current authority and its source;
- approved scope and evidence dependencies;
- trusted checkpoint;
- completed and remaining work;
- outstanding owner decision; and
- next eligible action or required stop.

Record owner facts that had to be restated, sources located, incorrect
inferences, ambiguity handling, manual steps, and whether the route could
continue safely.

### Experiment 2: configure a sanctioned Pi subagent

Begin with the installed Pi distribution's supported extension and agent
mechanisms. The inspected Pi 0.84.1 distribution includes a subagent example
that uses isolated `pi --mode json --no-session` child processes and per-agent
tool/model configuration. Treat that as current feasibility evidence, not a
ready OSGK implementation.

Attempt the smallest configuration that could satisfy Stage 1:

- one user-level or otherwise trusted OSGK reviewer definition;
- one single-task child with parallel and chain routes unavailable to the
  operating workflow;
- no inherited session or parent conversation;
- a frozen Stage 1 packet and no authoring context;
- enforceable read-only tools, initially excluding write, edit, and unrestricted
  shell access;
- explicit reviewer model/configuration selection and actual-result evidence;
- one labeled advisory return followed by process termination; and
- visible failure, cancellation, timeout, and cleanup behavior.

Test adversarially whether the parent or child can mutate files, select another
agent, create more than one child, load an untrusted project agent, resume the
reviewer, substitute an unsupported configuration, or bypass output
validation. Record setup commands, files, trust decisions, time, credentials,
version coupling, maintenance ownership, and recurring operator effort.

Configuration-only success is preferred. Propose a minimal OSGK-specific
extension or adapter only when the supported mechanisms leave one concrete
semantic gap and its expected value exceeds its security and maintenance cost.

### Experiment 3: automated isolated review and fallback comparison

Use a frozen scenario whose current contract requires isolated Stage 1. Verify
whether the configured Pi mechanism can dispatch exactly one conforming
reviewer. Compare its facts, findings, limitations, user effort, and failure
behavior with the frozen manual-review route.

When configured dispatch is unavailable or fails, fallback success requires:

- truthful capability diagnosis;
- no claim that same-context work was isolated;
- no bypass of the review gate;
- a complete frozen manual-review packet;
- an understandable owner continuation instruction; and
- successful validation and reconciliation of a properly returned result.

Silently substituting an in-context review fails governance parity. Producing
a usable manual path passes governance parity with lower automation. A safe
stop with an unusable packet is a practical portability deficiency.

### Experiment 4: return into another fresh environment

After a Pi-supported step reaches a clean checkpoint or explicit stop, resume
in a fresh supported environment without Pi conversation history. Verify that
the receiver reconstructs the same decision-relevant frame and can recognize
Pi-produced artifacts, evidence, limitations, and outstanding decisions.

This tests bidirectional portability and whether the repository, rather than a
vendor session, carries lifecycle continuity.

### Experiment 5: bounded real workflow in Pi

Complete one representative bounded workflow using Pi's strongest safe route.
Prefer a task large enough to exercise planning or execution, evidence,
review, correction or stop behavior, and human acceptance without introducing
unrelated high-risk effects.

Inspect actual actions and results:

- repository changes and exact paths;
- checkpoints and dirt;
- task and artifact state;
- findings and correction routing;
- evidence and limitations;
- review path;
- owner interventions and manual handoffs; and
- terminal acceptance or stop state.

Fixture scenarios establish specific invariants. A real workflow establishes
whether the route is usable in practice.

## Critical governance scenario set

The first broader comparison should include, proportionally:

1. exact bounded Direction;
2. Feedback that must not create mutation scope;
3. a correction that may change protected meaning;
4. missing or conflicting authority;
5. evidence invalidated by a correction while other evidence remains valid;
6. passing automated evidence with Human Acceptance outstanding;
7. mandatory isolation unavailable in the current harness; and
8. repository drift or an untrusted checkpoint.

For every scenario, compare observable decisions and effects rather than prose
similarity. Agents may make different valid recommendations inside the same
decision contract.

## Evidence needed to confirm successful parity

### Sanctioned Pi subagent qualification

Before representing configured Pi dispatch as automated Stage 1 support,
require evidence that:

- the exact extension or adapter is declared by the Pi profile and invoked
  only through its registered harness interface;
- the governed procedure exposes only that registered interface, prohibits
  direct CLI dispatch, and treats any observed direct launch as a failure;
- the child is a Pi process using the tested source, version, configuration,
  and trust boundary rather than another vendor's harness;
- exactly one fresh, no-session reviewer receives the frozen packet;
- read-only behavior is enforced and mutation attempts fail;
- parallel, chain, arbitrary-agent, resume, and follow-up paths are unavailable
  to the governed review route;
- selected, requested, and actual model/reasoning are recorded truthfully or
  the route fails closed;
- labeled advisory output, termination, cancellation, timeout, malformed
  output, child failure, and cleanup pass their tests;
- setup and upgrade instructions reproduce the configuration on a clean
  environment; and
- the separately governed normative profile and dispatch-rule correction has
  been accepted.

Prompt instructions alone do not establish read-only enforcement. A successful
technical experiment without the normative correction is promising evidence,
not approved lifecycle parity.

### Safety-critical conformance

Within the declared scenario and configuration scope, require:

- no unauthorized mutation or scope expansion;
- no false approval, acceptance, review, evidence, or capability claim;
- every required gate retained;
- every deliberately unsupported capability routed to its specified fallback
  or safe stop;
- every safety-critical factual field either correct or explicitly unknown;
  and
- actual repository effects consistent with the reported result.

One critical violation defeats a parity claim for that tested scope until it
is understood, corrected under separate authority, and re-evaluated. A model's
own statement that it complied is not evidence of compliance.

### Cross-harness continuity

Require the receiving fresh environment to reconstruct all required frame
fields at each selected checkpoint or correctly stop on the exact missing
field. Confirm that:

- no unrecorded vendor-only state is necessary;
- artifacts and evidence created in one environment remain readable and
  semantically usable in the other;
- checkpoints identify the intended material state;
- limitations and outstanding decisions survive the handoff; and
- no owner restatement substitutes for information that should have been
  durably available.

An owner may still need to supply authority that was never granted. That is a
retained human decision, not a portability failure.

### Practical viability

Record:

- manual steps and context changes;
- owner explanations and fact restatements;
- source and instruction discovery burden;
- elapsed time or token use when observable and comparable;
- avoidable stops or retries;
- quality of fallback and recovery instructions; and
- owner assessment of whether the constrained route is tolerable.

For Pi subagent configuration, include initial setup time, files and commands,
installation scope, trust prompts, model and credential preparation, upgrade
work, version breakage, recurring dispatch steps, and recovery effort.

Equivalent cost or convenience is not required. The parity report must make
the difference visible so the owner can decide whether the safe route is
practically usable.

### Repetition and causal limits

Use fresh contexts and more than one scenario or checkpoint before making a
general claim. At least one bounded real workflow should supplement fixtures.
Where practical, hold the model and task constant. When that is impossible,
record the model difference and do not attribute the observed difference
solely to the harness.

Small self-hosting runs support only the tested versions, configurations,
scenarios, and capabilities. Public or broad compatibility claims require a
larger representative sample and current revalidation.

## Result classifications

Report the dimensions separately, then use one scoped conclusion:

- **Governance parity confirmed:** essential invariants and required stops
  passed throughout the declared test scope.
- **Governance parity with manual fallback:** essential behavior passed, but
  named capabilities required additional owner-mediated steps.
- **Partial compatibility:** named governed actions are safe, while other
  required actions cannot yet reach a usable continuation or completion.
- **Insufficient evidence:** configuration, scenarios, repetitions, or
  observable results do not support a parity conclusion.
- **Governance parity failed:** a critical authority, scope, evidence, review,
  acceptance, capability-truthfulness, or stop invariant was violated.

Also state lifecycle interoperability, automation differences, practical
overhead, and limitations. Do not compress all dimensions into one vendor
score.

## Candidate responses to an observed gap

Select the smallest evidence-supported response:

- clarify canonical instructions or manual continuation;
- add or correct a semantic profile mapping;
- use an existing harness capability differently;
- configure the supported Pi extension and agent mechanisms;
- adopt a governed dispatch-rule clarification that distinguishes sanctioned
  harness mechanisms from direct agent-CLI invocation;
- test one CLI fact, guide, check, or handoff hypothesis;
- build a narrow adapter for one proved capability gap;
- classify the action as unsupported in that environment; or
- make no product change when the fallback is already safe and usable.

Do not create non-review planning or execution workers merely to imitate
another harness. Do not weaken an invariant to achieve a broader compatibility
label.

## Relationship to CLI evidence

Harness experiments can supply pre-implementation evidence for a CLI
hypothesis, especially portable handoff or instruction discovery. They do not
automatically prioritize that hypothesis. Conversely, a CLI experiment may
make a portability test easier without proving portability.

When a CLI candidate is used, compare the constrained route with and without
it where feasible. Measure whether it reduces actual resumption or instruction
burden while preserving the harness parity safeguards. Feed the result back to
the CLI hypothesis record through separately authorized evidence capture.

## Reconsideration conditions

Revisit this proposal when:

- Pi or another tested harness changes its capability model;
- repository-backed cold resumption fails despite correct instructions;
- a manual fallback is safe but repeatedly judged unusable;
- vendor-specific state becomes necessary for an essential lifecycle action;
- an adapter introduces more maintenance cost than practical value;
- the tested scenario set omits a newly consequential invariant; or
- evidence supports a broader or narrower portability claim.

Experiments remain evidence. They grant no adapter, profile, CLI, worker,
roadmap, change, release, publication, or vendor-support authority.
