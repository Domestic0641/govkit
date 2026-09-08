# Research and decisions

Use this standard when the owner asks for help exploring a problem or
developing ideas, or when facts, ambiguity, risks, or competing approaches can
change an objective, architecture, sequence, scope, change boundary, or proof
of success.

This is the canonical evidence and consequential-decision method. It owns how
to frame an evidence-sensitive decision, develop credible choices, select and
validate evidence, preserve evidence meaning, and decide when to stop or
experiment. It governs research, evidence, and decisions proportionately
throughout ordinary exploratory work, but does not own exploratory conversation
or project investigation in general. The installed OpenSpec Explore skill owns
that interaction; the
[planning and exploration composition](planning-and-exploration.md#apply-research-evidence-and-decision-rules-throughout-explore)
owns its Governance Kit boundary; and the governing lifecycle workflow owns
authority, write confirmation, and the artifact that records a result.

Follow one decision path: frame the question and choose proportional research;
develop only credible alternatives; validate each material claim against its
source, applicability, and local evidence; preserve exploratory versus
confirmatory meaning; stop when the decision is resolved or prepare a
worthwhile experiment; then preserve only the reasoning and evidence the owning
lifecycle record needs. The sections below own those steps in that order.

## Research proportionally

Start from the decision question and choose the smallest research course that
can resolve it. Depending on the question, that may mean project inspection or
evidence, external research, comparing alternatives, asking consequential
questions, or no further research.

- Inspect the relevant real project before relying on analogy: source code,
  configuration, tests, documentation, history, accepted specs, active plans,
  and observed behavior as applicable.
- Consult relevant
  [project operational and governed-work evidence](#consult-project-evidence-when-it-can-change-the-decision)
  when it can support or contradict the problem, failure mode, hypothesis,
  solution, safeguard, recommendation, or proof strategy.
- Use proportional independent external research when current tools, APIs,
  standards, security, integrations, unfamiliar domains, disputed practice, or
  external consensus can materially change the decision. Do not browse merely
  to make routine work appear researched.
- Prefer current primary evidence. When consensus matters, compare independent
  authoritative sources rather than treating one summary or popularity as
  proof. Record the source, relevant date or version, applicability to this
  project, and limitation.
- Separate observed facts, assumptions, recommendations, owner decisions,
  rejected paths, and unresolved questions.
- Surface competing credible interpretations before choosing one.
- Ask only consequential questions: questions whose answers can change the
  objective, design, sequence, boundary, risk treatment, proof, or choice among
  credible approaches. Explain why each question matters and what its answer
  changes.
- Compare viable options and their trade-offs. Recommend the simplest or safest
  approach that fits the evidence, even when that means challenging an initial
  assumption.
- Treat external consensus as evidence, not authority. Reconcile it with the
  project's constraints, observed behavior, and owner decisions.
- Record a consequential decision with its question, options, trade-offs,
  owner decision, rejected paths, consequence, and revisit trigger.
- Persist decision-relevant context in the roadmap, active change, or
  project-owned decision record. Chat history is not the durable source of
  truth.
- Revisit a decision when its evidence or recorded trigger changes, not merely
  because time passed.

## Develop credible choices from evidence

Scale decision development to the consequence, uncertainty, and reversibility
of the decision. Frame the problem, affected audience, desired outcome, and
material premise before narrowing. A direct, reversible decision may need only
its project basis and conclusion. A consequential or ambiguous decision
develops only the credible alternatives that evidence can distinguish,
including the existing or no-action baseline, build versus reuse, and minimal
versus durable routes when they genuinely fit.

External knowledge is useful when it can add, change, or reject an alternative
or challenge a premise. Select source classes by the claim:

- official documentation, standards, source, and changelogs establish bounded
  normative or upstream behavior;
- independent empirical work supports effects only within its studied
  conditions; and
- user research, issue trackers, technical forums, and practitioner
  communities expose lived needs, failure modes, edge cases, and hypotheses,
  but do not by themselves establish general technical truth or local proof.

For each material source, preserve its role in discovery, factual support,
practice signal, user evidence, or counterevidence and the premise,
alternative, rejection, or recommendation it affected. Do not require a
brainstorming ceremony, option quota, unsupported novelty, or external
research when direct project evidence already resolves the choice.

Research establishes which alternatives are credible and what the evidence
supports. It does not decide how much work should be approved. Use the
[Change Boundaries decision](change-boundaries.md#choose-the-minimum-sufficient-result)
to choose the simplest complete result, decide whether supporting work belongs
in the same or a separate change, decide whether that support should become its
own outcome, or respond when a series of fixes would change the approved plan.
The governing lifecycle workflow retains confirmation and mutation authority.

## Validate evidence relative to its claim

For material external evidence, verify actual inspection, provenance, relevant
date or version, claim fit, warranted independence or corroboration,
counterevidence, and applicability to the project's version, environment,
audience, and constraints. A materially influential retrieved source also
needs a re-inspectable locator and access date. Do not add retrieval metadata
to stable local evidence or immutable identifiers merely for ceremony.

Keep the external basis separate from applicability reasoning and local proof.
An authoritative source can be sufficient for the bounded external fact it
states. A claim about current project behavior, compatibility, feasibility,
compliance, or outcome needs the cheapest faithful project inspection or
authorized local validation. If that validation needs access, people, data,
systems, collection, or external effects outside current permission, stop at
the qualified external basis and record the unresolved local limitation.

## Preserve exploratory and confirmatory meaning

State which observations helped generate a claim. Before representing later
work as confirmatory, freeze proportionately and before results are known:

- the decision-relevant claim, audience or context, and predicted observation;
- material conditions and any comparison or baseline;
- support, contradiction, and inconclusive criteria;
- reused development evidence and its limitation;
- the decision the result can change and reconsideration or stop conditions;
  and
- the authority required for the observation.

Without that pre-result basis, label the observation exploratory; never
reconstruct a prediction after seeing the result. Preserve provenance,
applicability, uncertainty, and limitations rather than flattening evidence
into a score. Report a claim as `supported within tested conditions`,
`contradicted`, `inconclusive`, or `superseded`. Implementation correctness,
prototype feasibility, human assertion, and apparatus qualification do not by
themselves establish outcome value, causality, production fitness, or
generality.

## Stop evidence when the decision is resolved

Before gathering material new evidence, identify the claim or decision it can
change, the cheapest faithful method, its conditions and limitations, and the
point at which more evidence is unlikely to change action. Increase depth only
for consequence, uncertainty, weak evidence, credible alternatives, difficult
reversal, or material proof limits. Evidence need never grants access,
collection, retention, human-research, telemetry, worker, prototype,
experiment, lifecycle, or external-effect authority.

Apply the canonical [least-elaborate evidence selection](testing-and-evidence.md#select-the-least-elaborate-faithful-method)
first. If it selects an experiment, continue only when at least one plausible
result can change action, materially reduce risk, or justify the experiment's
total expected effort. Record proportionately:

- the decision or risk the result can change;
- the likely result and any less likely but consequential result;
- their practical value, avoided loss, or uncertainty reduction;
- the cheapest evidence that distinguishes the relevant outcomes;
- total design, execution, infrastructure, scoring, diagnosis, review, and
  upkeep effort;
- the next evidence stage and positive signal needed to enter it; and
- the stop point after which no plausible result can repay more effort.

Technical interest, apparent rigor, available apparatus, and sunk cost do not
justify an experiment. A rare safety result may earn greater effort when its
consequence and rationale are explicit. Preserve decisions, rejected paths,
learning, limits, and reconsideration triggers in the existing artifact or
lifecycle record that owns them; create no universal evidence record, research
phase, or automatic promotion.

When cumulative proof work stops advancing the decision, follow the canonical
[parent-relative reset](testing-and-evidence.md#reset-proof-work-when-it-stops-advancing-the-parent-decision)
instead of adding another experiment stage or apparatus repair here.

Before choosing an experiment, make sure its results could change a real
decision. For each result the team plans to use, write down:

- what it means and which unit it uses;
- which part of the experiment it covers;
- where its source information will come from;
- how that information will be turned into the reported result;
- what to do if the information is unclear; and
- one believable result that would change the team's action or view of risk.

The exact tool or runtime source may remain work to finish before the experiment
is ready. The meaning of the result may not. Do not choose a measure when its
meaning could shift or when none of its likely results would affect a practical
decision.

## Move a worthwhile experiment into readiness

The experiment-value decision answers one question: is this experiment worth
doing? A “yes” does not mean the experiment is ready to run.

Before planning a pilot or collecting results, carry these facts into the
readiness plan:

- the practical decision the experiment could change;
- the exact claim being tested;
- the observations that would support, contradict, or leave that claim
  unresolved;
- the effort the answer is worth;
- the signal required before moving to the next evidence stage; and
- the condition that ends the work.

Put those measure definitions in the readiness plan. Keep the meaning, unit,
covered work, source, calculation, unclear-case rule, and decision-changing
example together. Clearly separate what must exist before building the test
from what only needs to pass before scoring begins.

Then use the shared
[experiment-readiness method](testing-and-evidence.md#prepare-a-worthwhile-experiment)
to check how the experiment will produce and interpret its evidence.

This step does not authorize a pilot, data collection, or an experiment run.
Stop or use cheaper evidence if checking and maintaining the setup would cost
more than the answer is worth. Work already spent on the setup is not a reason
to continue.

## Preserve research and evidence in the owning record

Research and evidence remain conversational until an authorized lifecycle
workflow preserves their decision-relevant meaning. Do not treat chat history
as a durable source of truth or create a universal research artifact. The
workflow that owns the question chooses the existing destination:

| Owning context | Durable destination when preservation is authorized |
| --- | --- |
| Improvement Capture | `improvement.md`, its optional support brief, or optional detailed `evidence.md` |
| Roadmap Develop | The roadmap and, when detail would obscure it, a linked support brief |
| Change planning | Existing proposal, design, specifications, tasks, or a permitted planning support record |
| Plan Review | `plan-review.md` |
| Change Execute or Change Review | The change's `evidence.md`, with material findings and dispositions in `findings.md` |
| Project-wide decision | The project-owned architecture or decision record named by project documentation |

An Explore conversation outside an authorized owning workflow creates no
durable record. Return its result conversationally and identify that it will be
lost as project context unless the owner later authorizes capture through an
eligible workflow.

Preserve only decision-relevant meaning: material sources and locators when
required, what they influenced, applicability, counterevidence, uncertainty,
limitations, alternatives, the resulting decision, and its revisit trigger.
Do not save every search, raw note, or inspected source merely because it was
consulted. Use the owning workflow's confirmation and artifact boundary before
the first write; this standard grants no write or lifecycle authority.

## Consult project evidence when it can change the decision

When operational evidence may be relevant, consult the applicable project
instructions and documentation to learn which sources are available and
authorized; do not assume access or require an inventory. Then consult only
the evidence clearly relevant to the decision question. Project operational
evidence may include logs, telemetry, incidents, support records, observed
behavior, source, tests, configuration, documentation, history, and user
research. Governed-work evidence may include improvement packets, roadmaps,
plans, decisions, review findings, correction traces, and evidence records.
Review traces are one optional source: use their natural item and record
anchors when they can confirm or contradict the decision.

Use the smallest relevant evidence set, look for counterevidence, and state
uncertainty and limitations. Stop when more searching is unlikely to change
the decision. Evidence informs recommendations and decisions but does not
approve them. This standard grants no permission to access, collect, retain,
disclose, or combine project data beyond applicable privacy, consent, access,
retention, and authorization rules.
