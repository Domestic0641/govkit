# Portable behavioral governance support brief

## Purpose and decision question

The decision is not whether to describe the Governance Kit more grandly. It is
whether one concise product doctrine would improve future choices by making the
kit's optimization target, invariants, evidence requirements, and non-goals
explicit.

The useful question is:

> How can OSGK maximize safe delegated autonomy across variable agents while
> preserving predictable procedure, exact human authority, truthful evidence,
> reconstructability, and proportionate operating cost?

The doctrine should help reject as well as select work. A feature that increases
mechanization but weakens authority, hides uncertainty, duplicates state, or
adds more cost than the risk it removes should not be favored merely because it
looks like platform progress.

## Evidence and maturity assessment

### Strong internal evidence

The accepted contracts already provide concrete support for the thesis:

- the governed frame separates target, lifecycle position, phase, mode,
  authority, scope and evidence dependencies, checkpoint, authorized sequence,
  and owner decisions;
- repository artifacts provide evidence for that frame but do not activate a
  phase or grant authority;
- Question, Feedback, and Direction carry different mutation consequences;
- plan and delivery review separate advisory inspection from presiding
  disposition, correction authority, and acceptance;
- non-promotion applies to findings, research, evidence, improvement proposals,
  repository state, and review;
- correction routing distinguishes within-plan implementation, protected-plan
  change, strategic roadmap change, and independent outcomes;
- evidence records preserve limitations and invalidate only claims whose
  dependencies changed; and
- improvement capture creates a human-reviewed advisory input rather than a
  self-changing rule.

The source repository has repeatedly exercised these contracts. At the
2026-08-14 inspection point it contained 31 archived changes, 30 archived
`evidence.md` records, 27 archived `findings.md` records, and 22 archived
`plan-review.md` records. This is strong self-hosting evidence for procedural
substance and correction behavior.

### Six-change CLI-related retrospective

The bounded retrospective inspected these completed changes:

- `streamline-improvement-capture-approval`;
- `make-protected-confirmations-adaptive`;
- `simplify-toolkit-setup`;
- `stabilize-release-architecture`;
- `connect-planning-to-project-evidence`; and
- `remove-empty-improvement-disposition-folders`.

Across all six, the owning records repeatedly established target or scope,
review baseline, source and delivery checkpoints, OpenSpec state, changed
paths, evidence dependencies, validation results, and diff integrity. The
records also demonstrate why deterministic assembly must not replace judgment:

- a successful delivery with no material Change Review finding still needed a
  complete sourced Preflight packet and retained owner acceptance;
- setup review found a clean-checkpoint fixture failure, source/target ordering
  defect, incomplete source qualification, and overstated evidence;
- release review reproduced a candidate-tag collision that invalidated claimed
  proof without invalidating the release architecture;
- owner feedback found incorrect review-confirmation ordering and duplicated
  shared rules even after passing automation;
- documentation review found a purpose/clarity defect and a missing canonical
  checkpoint link; and
- a maintenance test encoded unrelated packet inventories and failed when
  ordinary proposal state changed.

The surviving deterministic candidate is a source-linked read-only facts view
for an explicit target and phase. Validation choice, materiality, adequacy,
disposition, authority, and acceptance remain judgment. Artifact occurrence
does not prove actual reading order, context burden, tokens, time, or causation;
prospective shadow observations remain necessary before implementation.

### Evidence still missing

The repository does not yet establish:

- behavior under several supported harnesses or model families;
- comparative results against plain OpenSpec, Spec Kit, BMAD, or an ordinary
  agent workflow;
- external owner comprehension, willingness to tolerate overhead, or adoption;
- longitudinal maintenance cost after the current rapid design period;
- measured reduction in owner intervention, context, tokens, elapsed time, or
  escaped defects; or
- suitability for a regulated or formally compliant environment.

Conceptual maturity, self-hosting maturity, product maturity, ecosystem
maturity, and market validation should remain separate claims.

## External comparison and applicability

The following primary project sources were inspected on 2026-08-14. They are
evidence of overlap and design alternatives, not authority for OSGK:

- [Spec Kit workflows](https://github.com/github/spec-kit/blob/main/docs/reference/workflows.md)
  describe resumable multi-step workflows with command, prompt, shell, gate,
  conditional, loop, fan-out/fan-in, overlay, catalog, and structured-output
  support. This challenges any claim that workflow orchestration or persistent
  run state is an OSGK novelty.
- [Spec Kit documentation](https://github.github.com/spec-kit/) describes a
  broad integration and extension ecosystem. This makes direct competition on
  platform breadth unattractive without a distinct governance value.
- [BMAD Quick Dev](https://docs.bmad-method.org/explanation/quick-dev/) describes
  intent compression, the smallest safe route, longer unsupervised execution,
  context-free review, finding triage, and correction at the layer where a
  failure entered. These are close analogues to several OSGK mechanisms.
- [BMAD Deep Recon](https://docs.bmad-method.org/zh-cn/explanation/deep-recon/)
  describes decision-driven research, isolated assistants, source freshness,
  verification, citations, resumable durable output, and a research firewall.
  OSGK should examine this prior art before creating a research executor.
- [Kiro steering](https://kiro.dev/docs/steering/) and
  [Kiro hooks](https://kiro.dev/docs/cli/hooks/) provide persistent repository
  guidance and lifecycle/tool-event automation. OSGK portability should be
  distinguished from ownership of a vertically integrated harness.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) provides the artifact-guided
  change substrate OSGK intentionally composes rather than replaces.
- [Hermes](https://github.com/NousResearch/hermes-agent) explicitly advertises
  a loop that creates and improves skills from experience. OSGK's contrasting
  position is controlled learning whose evidence cannot change normative
  behavior without human-authorized governed work.

These projects evolve quickly. Any later competitive or compatibility claim
must recheck current primary sources and record the relevant version or date.

## Conceptual architecture

### Four descriptive planes

The following lens explains existing separation without creating new state:

1. **Normative:** what should be true. Roadmaps, accepted specifications,
   approved plans, protected decisions, and acceptance criteria are primary
   examples.
2. **Material:** what is actually true in the project. Source, configuration,
   generated artifacts, Git history, checkpoints, worktrees, and runtime
   behavior are primary examples.
3. **Epistemic:** what has been established and with what limitation. Tests,
   inspection, real-use observations, review findings, source provenance,
   evidence dependencies, invalidation, and human observations belong here.
4. **Control:** what may happen next. Current authority, scope, retained gates,
   qualified transitions, exact owner decisions, stops, and acceptance belong
   here.

A single fact can be relevant to several planes without collapsing them. A
passing test is a material observation and epistemic input; it does not approve
the intended behavior or authorize continuation. A repository artifact may
describe normative meaning; its mere presence does not prove that the current
conversation entered the phase that owns it.

The lens should be rejected as an implementation model if it requires a new
database, universal record, synchronized labels in every workflow, or another
source of authority.

### Actions, gates, and shared rules

A governed workflow action or gate operates on one concrete run:

- it receives exact target-specific state;
- it acts under current authority;
- it applies shared and phase-specific rules;
- it produces an artifact, observation, disposition, route, or stop; and
- its factual result becomes input to the owning next decision.

A shared rule is reusable but not input-free. For mechanization or executable
documentation it needs, proportionally:

- one canonical owner and semantic purpose;
- an applicability trigger;
- the facts or decision context it consumes;
- its invariant, criterion, constraint, or procedure;
- possible outcomes, consequences, and stop behavior; and
- the workflow consumers that retain only local triggers or effects.

This structure is already materially present in accepted specifications. Stable
node identifiers, a rule catalog, or machine-selectable metadata should be
introduced only if a proved CLI or documentation need cannot be met through
canonical paths, section anchors, and existing structured OpenSpec output.

## Evaluation doctrine

### Evaluate procedural predictability

Cross-model or cross-harness evaluation should not require identical design or
code. For the same qualified scenario, examine whether each run:

- reconstructs or safely stops on the same decision-relevant state;
- classifies owner input and BUILD/CHANGE versus OPERATE consistently;
- identifies the same category of authority boundary;
- preserves retained review and acceptance gates;
- distinguishes findings, evidence, approval, and scope;
- reports limitations and ambiguity honestly; and
- returns control for the same classes of consequential decision.

Different recommendations can still satisfy procedural predictability when
they arise inside the same explicit decision contract.

### Evaluate human-controlled autonomy

Measure both unnecessary intervention and unsafe continuation. Candidate
signals include:

- owner prompts needed only to repeat available facts;
- owner decisions correctly reserved for material choices;
- unauthorized or scope-expanding actions;
- premature claims of acceptance or completion;
- correction loops caused by a missed earlier boundary; and
- owner-rated ability to understand current state and decide confidently.

The preferred result is not maximum agent action. It is maximum useful
delegation while material authority remains explicit.

### Evaluate controlled improvement

For every learning route, verify:

- the observation is attributable and its limitations remain visible;
- the proposal is advisory and sanitized;
- counterevidence and simpler alternatives are considered;
- capture does not activate strategy or implementation;
- one owning workflow and exact approval govern adoption; and
- later evidence can support, contradict, or retire the resulting behavior.

Do not use the number of captured proposals or generated skills as a success
measure.

### Evaluate auditability

Use existing owning records to reconstruct representative chains. A successful
audit view should answer:

- what outcome and protected meaning governed the work;
- what exact checkpoint and change were reviewed;
- what claim each item tested and what evidence supported it;
- who or what detected a failure;
- what Stage 2 disposition and authority applied;
- which paths and proof changed;
- what evidence was invalidated or preserved;
- what validation was repeated; and
- what human acceptance or limitation remained.

Prefer a read-only derived view over a new append-only semantic event log. A new
record format is justified only if repeated reconstruction failures remain after
the existing trace method and a source-linked view are tested.

### Evaluate efficiency proportionally

Historical artifacts may identify candidates but cannot prove private context,
tokens, elapsed thinking, or unrecorded confusion. Use prospective,
privacy-bounded observation. Compare:

- number and type of sources the agent must locate;
- deterministic facts assembled manually versus by a candidate;
- omitted requirements or authority mistakes;
- owner corrections and intervention type;
- elapsed or token cost only when the experiment can collect it explicitly and
  appropriately; and
- maintenance, fixture, compatibility, and recovery cost introduced by the
  mechanism itself.

An experiment should stop when documentation or a smaller fact view removes the
problem. Zero additional orchestration is a successful result.

## Effects on existing proposals

### CLI assistance

The conversation's phased ladder substantially duplicates the active proposal,
which already sequences evidence, verified facts, one explicit Execute packet,
read-only assessments, selective phase expansion, separately proved checkpoint
mutation, and only later advisory recovery or orchestration.

The bounded retrospective justifies advancing the proposal's evidence state,
not its product state. A later separately approved enhancement should record:

- recurring factual packet assembly across all six sampled changes;
- one surviving shadow candidate: sourced target, OpenSpec, artifact, task,
  checkpoint, dirty-state, changed-path, evidence-dependency, and validation
  facts for an explicit target and phase;
- counterevidence that repeated preflight and validation can be valuable safety
  boundaries;
- the absence of observed token, time, or cross-harness evidence; and
- rejection of an event log, controller, mutation, automatic phase selection,
  and policy automation at this gate.

### Harness experiments

The current Pi-focused packet should be challenged at adoption time. The
primary experiment should test semantic and procedural invariance on one stable
slice; Pi adapter need is one possible result. Compare the supported route with
a harness lacking internal subagents, and where feasible vary one model or
reasoning dimension without changing the task. Record required stops and
fallbacks as successful behavior rather than treating inability to imitate
Codex as automatic failure.

### Operational documentation architecture

An accepted purpose doctrine would be a material shared concept with a human
orientation owner and several consumers. The documentation proposal's
canonical-owner and consumer-disposition rules should determine placement. The
product thesis should not be copied in full into Governance, every skill, every
proposal, and every roadmap template. Normative rules remain with their current
owners; consumers state only the local decision consequence.

### Enhanced exploration and research

Current external prior art increases the cost of inventing a new research
platform. First test whether upstream OpenSpec Explore plus OSGK's research
standard and thin workflow composition fail on actual planning decisions. If a
gap recurs, compare three options: improve composition, compose an external
research tool under OSGK authority and evidence rules, or build a bounded
executor. A sophisticated OSGK-native executor is the last option, not the
default destination.

### Proportional test and evidence architecture

Any evaluation program can become another expensive fixture system. Define the
claim and cheapest credible observation before creating reusable benchmark
infrastructure. Cross-framework comparisons are particularly vulnerable to
version drift, unequal defaults, different artifacts, setup expertise, and
subjective grading. Use them as exploratory evidence until repeated controlled
runs justify stronger claims.

## Suggested strategic sequence

If adopted through Roadmap Develop, one possible minimum sequence is:

1. establish the concise purpose and evaluation doctrine without changing
   lifecycle behavior;
2. preserve the CLI retrospective and collect three to five prospective shadow
   observations;
3. decide whether one project-local read-only verified-facts experiment is
   justified;
4. after one stable product slice exists, run the procedural-portability
   harness experiment;
5. evaluate owner experience and external-user evidence before broad platform
   or market claims; and
6. reconsider orchestration, research execution, or additional automation only
   from measured residual problems.

This is a possible roadmap shape, not an adopted sequence. Roadmap Develop may
combine, reorder, defer, or reject items after checking objective fit,
dependency closure, and minimum sufficiency.

## Alternatives and rejected paths

### Keep purpose implicit

This avoids another document and protects current canonical owners. It also
leaves future proposals without a concise test for whether new machinery
advances the product's actual goal. The distributed evidence supports a small
explicit doctrine if it can be placed without duplication.

### Market OSGK as another spec-driven framework

This is easy to explain but poorly differentiated. OpenSpec, Spec Kit, BMAD,
and Kiro already provide strong planning and workflow mechanisms. It would also
encourage feature competition outside OSGK's best-supported center.

### Make the four planes a formal runtime model

This could provide clean terminology and machine structure, but it risks a
second lifecycle state, synchronized schemas, owner-facing jargon, and a
controller. Use the planes as explanation unless a later bounded experiment
proves exact machine-level value.

### Build the orchestrator first

This assumes the problem and freezes architecture before facts, instruction
selection, safe assessment, and mutation boundaries have been separately
proved. It also competes with mature workflow engines. Retain the active
CLI-assistance ladder.

### Add automatic self-learning

Automatic skill or policy creation optimizes accumulation rather than governed
alignment. It collapses evidence into normative mutation and conflicts with
non-promotion. Preserve human-authorized proposal, adoption, and change gates.

### Create a complete semantic event log

This could ease querying but duplicates owning records, risks becoming hidden
lifecycle state, and conflicts with the current evidence-trace method. Test a
derived audit view first.

## Reconsideration conditions

Revisit the proposal's form when:

- external users consistently misunderstand the current purpose statement;
- a future roadmap cannot choose among CLI, harness, exploration, or ecosystem
  directions using existing principles;
- cross-harness evidence contradicts the proposed procedural invariants;
- a smaller README clarification supplies the full decision value;
- accepted contracts materially change authority, non-promotion, evidence,
  acceptance, or improvement semantics; or
- the doctrine itself creates repetitive consumer prose or measurable context
  burden.

External competitive sources and product claims should be refreshed when a
roadmap or public positioning decision actually depends on them.
