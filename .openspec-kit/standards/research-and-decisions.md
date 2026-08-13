# Research and decisions

Use this standard when the owner asks for help exploring a problem or
developing ideas, or when facts, ambiguity, risks, or competing approaches can
change an objective, architecture, sequence, scope, change boundary, or proof
of success.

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
