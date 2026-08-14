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
4. Compare in-context research, a frozen manual handoff, and one separately
   authorized isolated-research experiment. Record coverage, duplication,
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
the decision.
