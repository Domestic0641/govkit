# Evidence-driven project exploration and learning support brief

## Research model

The capability should treat curiosity, research, decisions, and outcome
learning as one loop while keeping exploratory and confirmatory meanings
distinct:

```text
curiosity and problem exploration
  -> hypothesis development
  -> hypothesis and evidence-plan gate
  -> hypothesis testing
  -> evidence assessment and owner decision
  -> delivery and outcome evaluation
  -> revised understanding or new exploration
```

The two research modes may iterate. A test can contradict a candidate, expose a
different problem, or generate a new hypothesis. When that occurs, label the
new work exploratory and pass through the hypothesis gate again rather than
retrospectively describing the discovery as a successful prior prediction.

## One evidence standard with proportional rigor

Every change should satisfy the same invariant: material claims have evidence
fit for those claims, material limitations remain visible, and the result does
not claim more success than its observations support. Proportionality changes
how much investigation, structure, and proof are needed; it does not permit a
lower truth standard for simple work.

Ask three questions at the smallest useful depth:

1. **Why this change?** Identify the observed problem, opportunity, risk,
   authoritative requirement, or owner need that justifies action.
2. **Why this response?** Explain what supports this solution over no action, a
   smaller response, or another credible option.
3. **Did it work?** Identify the observation that will show whether the
   implemented result satisfies its intended claim.

A directly observed narrow correction may answer these in a few sentences and
use one focused check. Material ambiguity or competing responses may require an
explicit hypothesis, alternatives, counterevidence, and an evidence plan.
Consequential, novel, difficult-to-reverse, or weakly evidenced work may
require formal research, several methods, experiments or prototypes, stronger
review, and outcome follow-up. These are illustrative bands, not fixed classes.

Scale the method claim by claim using:

- strength, directness, and independence of existing evidence;
- consequence if the claim is wrong;
- reversibility and recovery cost;
- novelty and uncertainty;
- affected users, workflows, or environments;
- credible competing explanations or solutions;
- difficulty of observing success; and
- privacy, safety, compatibility, permission, or external effects.

A direct observation can be stronger than a long research report. Human
feedback may establish an experienced problem without establishing prevalence.
Owner direction may establish desired intent without proving implementation
behavior. A deterministic test may establish a contract without establishing
user value. A prototype may establish feasibility without establishing
adoption or production fitness. Preventative work may rely on a credible risk
or authoritative requirement without waiting for actual harm.

### Mode 1: hypothesis development

Use divergent investigation to discover plausible problems, causal mechanisms,
needs, alternatives, and solution ideas. Relevant inputs may include repository
behavior and history, specifications, reviews, incidents, external primary
research, analogous systems, human assertions and feedback, and exploratory
prototypes.

This mode should favor breadth and curiosity while still recording provenance,
counterevidence, alternative explanations, and important uncertainty. It may
produce several competing hypotheses or conclude that the problem is not yet
understood well enough to formulate one.

### Hypothesis and evidence-plan gate

Before confirmatory work, state proportionally:

- the problem, context or audience, and affected outcome;
- the intervention or explanation and expected mechanism;
- a comparison or baseline when applicable;
- the predicted observable result and material guardrails;
- credible competing hypotheses and contradicting observations;
- evidence already used during development;
- new evidence needed for testing and the decision it can change;
- method, conditions, population or cases, and expected limitations;
- support, contradiction, and inconclusive criteria;
- stopping and reconsideration conditions; and
- required access, consent, privacy, retention, safety, and other authority.

A useful solution hypothesis often has the form: in context or audience `C`,
intervention `X` is expected to change outcome `Y` relative to baseline `B`,
observable through `Z`, without unacceptable harm `G`. Decompose broad claims
such as “X is the right solution” into problem, mechanism, feasibility,
usability or adoption, value, safety, and generalization hypotheses when those
claims could fail independently.

Use an existing improvement packet, roadmap support brief, proposal, design, or
evidence record when it can preserve this information clearly. Require a
separate research-plan artifact only if later evidence shows that independent
reuse, review, or execution needs one.

### Proportional experiment-decision gate

An experiment is warranted only when it is the cheapest faithful next method
for a practical decision. Before selecting one, record proportionally:

- the decision, action, or material risk the result can change;
- the likely result and any lower-probability result consequential enough to
  justify preparation;
- the practical value, avoided loss, or uncertainty reduction those results
  could supply;
- the cheapest evidence capable of distinguishing the decision-relevant
  outcomes;
- total expected effort across design, agent or model work, infrastructure,
  fixtures, calibration, execution, scoring, diagnosis, review, and upkeep;
- the next evidence stage and the positive signal required to enter it; and
- the point at which no plausible result can repay further evidence effort.

Use ranges or qualitative magnitude when precise estimates create false
confidence. Proportionality does not mean that only likely results count: a
rare safety outcome may justify substantial effort when its consequence is
material. It does mean that rigor, novelty, and effort already spent have no
independent value.

Escalate through the cheapest applicable path: direct inspection or reasoning,
focused contract checks, existing or historical observations, a small canary or
shadow observation, an excluded pilot, and then a full experiment. This is not
a mandatory ladder. Select the stages that fit the claim, and enter a more
expensive stage only after the cheaper one supplies its predeclared signal.
Stop when the decision is resolved, remaining uncertainty cannot change action,
or the next stage's total effort exceeds its plausible practical value.

### Mode 2: hypothesis testing

Seek observations capable of changing confidence in the frozen claim. Use new
evidence where practical. If the same data or observations informed hypothesis
development, treat later analysis as exploratory or explain the resulting
limitation rather than presenting it as independent confirmation.

Choose methods to fit the claim. Repository inspection may test a claim about
existing behavior; interviews may test experience or comprehension; external
research may test plausibility or generality; a prototype may test feasibility;
repeated agent trials may test behavioral reliability; and a controlled
experiment may test a causal product effect. Triangulate materially different
methods when one source cannot support the consequential inference.

Record evidence by meaning rather than flattening it into one confidence score:

- direct observation;
- mechanically derived fact;
- human report, feedback, or expert assertion;
- external empirical evidence;
- experimental observation;
- inference or prediction;
- owner judgment or decision; and
- unresolved uncertainty.

Return `supported within tested conditions`, `contradicted`, `inconclusive`, or
`superseded`. State which decisions the result changes, which claims remain
untested, and when the conclusion should be reconsidered.

## Candidate framework placement and consumers

The implementation should prefer one canonical research contract with thin
lifecycle consumers rather than copy the method across skills:

| Framework surface | Candidate responsibility |
| --- | --- |
| `research-and-decisions.md` | Own the two research modes, hypothesis gate, evidence meanings, reuse limitations, proportional scaling, result states, stopping rules, and authority boundary. |
| `planning-and-exploration.md` | Route ordinary investigation, upstream Explore, manual handoff, and any separately justified bounded research execution. |
| Improvement Capture | Develop and, when material, test hypotheses before recommending an opportunity; preserve results in the improvement packet. |
| Roadmap Develop | Use evidence to select, reject, combine, and sequence initiatives; preserve strategic hypotheses and unresolved evidence needs in the roadmap or support brief. |
| Change Initiate | Translate the selected hypothesis into proposal and design decisions, planned research or experiments, evidence tasks, acceptance criteria, and reconsideration conditions. |
| Plan Review | Check that evidence supports the plan, tests can change the decision, counterevidence is addressed, and planned proof covers implementation and intended outcome. |
| Change Execute | Conduct only authorized research, prototypes, experiments, and validation; record actual observations and limitations in `evidence.md`. |
| Change Review | Compare results with the frozen claims and prevent implementation correctness from being represented as unsupported value success. |
| Change Complete | Preserve the reviewed evidence result without inferring unobserved long-term outcomes. |
| Later Improvement Capture or Roadmap Develop | Receive material post-delivery observations and decide whether they justify revised strategy, a correction, or a new opportunity. |

The separately proposed experiment-readiness contract is a downstream consumer
of the decision gate. It should qualify only an experiment already justified
here and should not turn apparatus availability into a reason to experiment.

The accepted behavior may warrant one new `evidence-driven-exploration`
capability specification plus thin integration deltas to improvement reporting,
roadmap development, change initiation, plan review, change execution, and
change review. That topology remains a candidate for Roadmap Develop and Change
Initiate to test against smaller alternatives; this packet does not create the
specification or select its exact deltas.

Keep the durable research record with the decision it governs: an improvement
packet for an opportunity, a roadmap or support brief for strategic selection,
planning artifacts for a change hypothesis, `evidence.md` for delivery
observations, and review records for assessment. Do not require a universal
`research.md`.

Late outcome evidence remains a real design gap. A roadmap-linked objective can
receive it through Roadmap Develop, and a consequential standalone observation
can enter through Improvement Capture or an applicable project-owned decision
record. Archived changes should not become mutable longitudinal notebooks. Test
these routes before introducing a dedicated outcome-review capability or phase.

## Agent execution options

Research mode and execution architecture are separate decisions. Either mode
may be conducted conversationally, by one in-context agent, through a manual
handoff, or through separately authorized workers.

For complex breadth-first research, a possible bounded structure is:

1. an exploratory researcher develops candidate explanations and searches for
   supporting and contradicting evidence;
2. a test designer freezes the hypothesis, evidence requirements, and stopping
   conditions before results are known;
3. one or more read-only executors receive specific frozen tasks and return
   sources, observations, counterevidence, and limitations; and
4. the presiding workflow synthesizes the record and returns consequential
   decisions to the owner.

Different agents or contexts may reduce path dependence, but they do not create
independent assurance by themselves. An isolated executor should be tested
against in-context Explore and a manual packet before it becomes installed
behavior. It must receive an exact objective, scope, source expectations,
output form, permissions, stopping conditions, and prohibited effects. It has
no mutation, lifecycle, adoption, or decision authority.

## Comparative external research

Primary sources reviewed on 2026-08-14 support these conclusions:

- The [Center for Open Science preregistration guidance](https://www.cos.io/initiatives/prereg)
  distinguishes exploratory hypothesis generation from confirmatory testing
  and warns against using the same data to create and test a hypothesis.
- [Anthropic's multi-agent research architecture](https://www.anthropic.com/engineering/multi-agent-research-system)
  uses a lead researcher, planned specialist tasks, iterative synthesis,
  sufficiency decisions, and a final citation pass. Its reported coordination
  failures support proportional dispatch, precise task packets, and stopping
  rules rather than routine fan-out.
- [Anthropic's effective-agent guidance](https://www.anthropic.com/engineering/building-effective-agents)
  recommends simple composable patterns, explicit evaluation criteria, and
  added complexity only when it demonstrably improves outcomes.
- [LangGraph workflow guidance](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
  supplies orchestrator-worker and evaluator-optimizer loops with conditional
  routing, but leaves the evidentiary method to the application.
- [AutoGen's reflection pattern](https://microsoft.github.io/autogen/stable/user-guide/core-user-guide/design-patterns/reflection.html)
  separates generation and critique until approval or a stopping condition;
  this is useful role separation, not proof that the critique is correct.
- [Microsoft Agent Framework evaluation](https://learn.microsoft.com/en-us/agent-framework/agents/evaluation)
  separates evaluation items, evaluators, and results and supports
  progressively more substantial checks.
- [Google ADK evaluation guidance](https://google.github.io/agents-cli/guide/evaluation/)
  evaluates responses and tool trajectories through explicit cases, metrics,
  traces, and repeated evaluate-fix cycles.
- [Microsoft trustworthy experimentation guidance](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/)
  recommends clear falsifiable hypotheses, preselected success and guardrail
  measures, data-quality checks, appropriate populations, and attention to
  experiment power and bias.
- [NIST language-model evaluation guidance](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf)
  recommends distinguishing observations, inferences, predictions, and
  normative claims; qualifying generalization; and reporting assumptions,
  limitations, baselines, and agreement with other evidence.
- The UK government's [Test and Learn guidance](https://www.gov.uk/government/publications/the-magenta-book/test-and-learn-html)
  combines problem understanding, participatory research, data analysis,
  prototyping, and experimentation; prioritizes the riskiest weakly supported
  assumptions; and feeds results back into the causal model.

Together these sources validate the problem and candidate method, not one
framework choice. Frameworks chiefly supply orchestration and evaluation
mechanics. The Kit opportunity is to preserve evidentiary meaning, authority,
decision relevance, and learning across whichever safe execution route is
available.

## Adversarial findings and corrections

- **Premature convergence:** hypothesis language can make the first solution
  appear privileged. Preserve a divergent phase and competing hypotheses.
- **Confirmation bias:** require counterevidence, alternative explanations, and
  new testing evidence or an explicit reuse limitation.
- **Process burden:** formal plans can become ceremony. Scale the record to the
  decision and make simple, reversible cases lightweight.
- **False prototype confidence:** prototypes demonstrate only the claims their
  conditions can observe. Do not infer adoption, causality, production fitness,
  or generality without further evidence.
- **Unequal evidence meanings:** human feedback, repository facts, external
  studies, and experiments answer different questions. Preserve type,
  provenance, applicability, and limitation instead of forcing one score.
- **Evaluator circularity:** an agent judging another agent can reproduce the
  same assumptions. Prefer objective outcomes, multiple methods, human input,
  baselines, repeated trials, and honest limitations where consequential.
- **Unauthorized observation:** an evidentiary need does not grant access,
  telemetry, user research, retention, or experimental authority.
- **Outcome ambiguity:** implementation correctness is not evidence that the
  original value hypothesis succeeded. Preserve both proof questions.

## Research and activation plan

1. Sample representative past improvement, roadmap, and change decisions and
   identify missing hypotheses, counterevidence, avoidable rework, and outcome
   evidence without rewriting their historical meaning.
2. Compare current in-context Explore with a thin two-mode method on several
   consequential cases. Assess decision usefulness, evidentiary clarity,
   creative option quality, owner rework, time, and context cost.
3. Pilot the smallest hypothesis and evidence-plan structure inside existing
   artifacts. Test whether a separate reusable research plan is ever needed.
4. Apply the proportional experiment-decision gate to the possible comparison
   of in-context research, a frozen manual handoff, and an isolated research
   executor. Run a separately authorized experiment only if cheaper evidence
   produces its escalation signal and the plausible decision value earns the
   total apparatus and execution cost. Record coverage, duplication,
   counterevidence, source quality, context loss, cost, and unsafe or misleading
   behavior.
5. Trace a small number of accepted hypotheses through delivery and later
   outcome evidence. Test whether plans preserved the original prediction and
   whether observed results changed future decisions.
6. Recommend only the smallest mechanisms whose observed decision value exceeds
   their process and portability cost. Negative or inconclusive results may
   justify retaining current thin composition.

## Rejected or deferred paths

Do not revive the obsolete plan, introduce a mandatory research phase, require
a database or evidence registry, assign universal confidence scores, make
telemetry a Governance Kit responsibility, or automatically promote a
well-supported hypothesis into roadmap or change authority. Do not require an
isolated worker merely to make research appear independent. Do not treat more
research as inherently better once additional evidence is unlikely to change
the decision. Do not build or qualify experiment apparatus in this packet; use
the separately governed readiness contract only after an experiment passes the
decision gate.
