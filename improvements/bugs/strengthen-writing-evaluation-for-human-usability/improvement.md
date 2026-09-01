# Strengthen writing evaluation for human usability

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Strengthen writing evaluation for human usability
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit's writing workflow can pass prose that is technically
correct and logically reconstructable but unnecessarily difficult for its
intended human maintainer to understand. In one change episode, producer
evaluation, Fresh Readers, Change Review, and automated reconstruction evidence
passed before repeated owner feedback produced materially clearer wording.

The writing-evaluation method should distinguish technical or logical
reconstructability from practical human comprehension. A precise, route-heavy
passage should not pass merely because a capable reader can recover its state
and routing machinery. The intended maintainer should also be able to identify
the central idea, practical action, important distinctions, and consequences
on a first ordinary read without translating unnecessary abstractions.

## Current understanding and evidence

The directly observed evidence is one change episode,
`preserve-user-outcomes-through-delivery`, with repeated correction inside the
case. The detailed chronology and provenance are preserved in
[evidence.md](evidence.md).

The first delivery at `8efc7f4` passed the producer's writing evaluation, a
Fresh Reader, a reader-triggered routing correction, a second Fresh Reader,
Change Review, and automated evidence that agents could reconstruct the rule's
owners, inputs, criteria, routes, and stops. Human Acceptance nevertheless
found the canonical rule materially too dense on an ordinary read and found an
opening applicability sentence that appeared to narrow a universal duty.

The correction delivered at `5af066b` made a substantial improvement without
abandoning the core governance outcome. It led with the universal practical
rule, separated the conditional workflow-and-burden extension, grouped the
decisions under short headings, used more direct actions, and added one useful
example. Its producer evaluation and Fresh Reader separately tested first-pass
comprehension and logical reconstruction and reported no material issue.

That correction did not end the writing cycle. The owner's next review found
remaining specialist shorthand, unnecessary conceptual terminology, unclear
lifecycle responsibility boundaries, and duplicated substantive assessment
between Change Review and Complete. The owner also distinguished known
requirements that Initiate should plan, approved work that Execute should
finish, and discoveries that may require a governed plan correction.

The same agent immediately explained the simpler distinctions, recognized that
the existing wording obscured them, and produced the corrected plan at
`cd5ebc0` and delivery at `9821b86`. The final wording replaces abstract labels
with the actions they meant, gives Initiate, Execute, Change Review, and
Complete distinct responsibilities, and removes repeated substantive review
from Complete. The change records show that it preserved universal outcome
preservation, the conditional workflow-and-burden protection, the existing
Plan Review Stage 2 correction route, roadmap boundaries, security and
authority rules, and one canonical owner with thin consumers.

This recurrence strengthens a workflow hypothesis: materially clearer language
was available from the same agent after concrete owner feedback without major
loss of protected meaning. It supports an elicitation or evaluation failure
more strongly than a general writing-capability limitation. Recent completed
changes now provide additional repository cases, though they still do not
prove causation or a universal model property.

In `route-kit-owned-improvements-to-canonical-source`, in-context evaluation
and a Fresh Reader initially passed route-heavy text. Owner feedback later
found unnecessary repetition, dense sentences, and an unclear remote gate.
After the standard became the sole complete owner and the skill and guide were
shortened, another Fresh Reader found the phrase “qualified GitHub route” did
not tell an agent how to perform the required read-only lookup. The final text
added the concrete command and stop.

In `close-plan-review-obligation-and-terminal-evidence-gaps`, the first writing
evaluation passed and did not select a Fresh Reader. Later owner feedback still
required shared-rule consolidation and plain-language rewrites: recovery became
“find experiment paths that can try again,” mechanical OpenSpec completeness
was separated from Governance Kit semantic checks, and duplicated Change
Initiate review/checkpoint detail became one direct handoff instruction.

`prevent-proof-system-overbuild` supplies a smaller corroborating case. Its
initial Fresh Reader correctly reconstructed owners, triggers, resets, and
finding mappings, but later owner feedback still removed change-specific
language from a permanent requirement and simplified the guide and standards.
The correction deliberately avoided renaming stable terms that were not the
problem, showing that simplification can remain targeted.

Pi compatibility supplies counterevidence and a boundary. Its final package
and integration guidance passed owner acceptance after stating prerequisites,
roles, failure behavior, and ownership in decision order. The later empty
`Fresh Reader Result:` incident was an output-admission defect; it cannot count
as comprehension evidence and does not show that the prose itself was unclear.

## Competing explanations

The evidence does not support one undifferentiated diagnosis.

- **General model writing-capability limitation:** weakly supported. Repeated
  owner feedback was ordinary iterative editing, but each concrete challenge
  led quickly to a materially simpler faithful result. The later wording did
  not require abandoning the principal safeguards or lifecycle design.
- **Producer self-evaluation failure:** strongly supported within this case.
  The producer certified earlier passages, then recognized and corrected their
  density, terminology, and responsibility problems as soon as the owner made
  them concrete.
- **Evaluation-question false-pass:** strongly supported within this case. The
  first review sequence rewarded accurate reconstruction of owners, routes,
  and stops. Even the strengthened first-pass questions after the first owner
  correction did not expose the remaining jargon and responsibility ambiguity.
- **Documentation architecture or ownership failure:** a secondary
  contributor. Canonical placement remained sound, but the final improvement
  partly came from deleting conceptual responsibility from consumers and
  giving each lifecycle workflow one direct local duty.
- **Unavoidable governance complexity:** contradicted for the corrected
  passages. The final rewrite preserved the material outcome, routes,
  safeguards, and ownership boundary while reducing abstraction. Necessary
  Governance terms still remain where replacing them would distort or copy
  their canonical mechanism.

## Exploration, ideas, and options

The documentation standard now already requires ordinary words; actor, action,
object, and next step; practical framing before internal machinery; prospective
producer evaluation; conditional Fresh Reader selection; route reconstruction;
and separate Human Acceptance. Those delivered rules should not be proposed
again.

The residual defect spans the producer and reader boundary. A future
correction should strengthen the existing method proportionately rather than
add a new review system:

- require the producer to state a substantial passage's practical rule or
  action in one ordinary-language sentence, then compare the final prose with
  that simpler statement before readiness;
- ask whether the same protected meaning can be expressed materially more
  simply and with fewer
  conceptual layers and whether each specialist term is necessary to the
  intended reader rather than merely mirroring the internal governance model;
- have the producer and, when selected, Fresh Reader identify the actor,
  condition, action, consequence, and stop in ordinary language before
  reconstructing detailed routes, then record practical comprehension and
  logical reconstruction separately;
- ask whether an important abstraction can be replaced with the actual action
  and whether examples accidentally appear to define applicability; and
- preserve later owner rejection after a writing-evidence pass as stronger
  counterevidence for the challenged passage, invalidating the prior usability
  pass even when route reconstruction remains valid.

The evidence does not yet warrant a fixed recurrence threshold, automatic
method-review trigger, mandatory additional reader, or a rule that Change
Review overrides a passing Fresh Reader. A plan should first determine the
smallest integration that makes a producer's self-certification meaningfully
challengeable without turning ordinary editing into lifecycle machinery.

Improving task-specific questions is preferable to a readability score,
banned-word list, controlled vocabulary, rigid template, generic prose
rewriter, generic language-model judge, or another mandatory reader. Those
mechanisms can reward surface simplicity without proving faithful meaning or
first-pass understanding. Human Acceptance must remain distinct from producer,
automated, and Fresh Reader evidence.

## Recommendation and likely value

Plan one bounded Governance Kit correction that strengthens the existing
writing evaluation's already separate reconstruction and comprehension checks:

1. whether an agent can faithfully reconstruct and execute the rule; and
2. whether the intended human reader can readily understand its practical
   idea, action, distinctions, and consequences on a first ordinary read.

The correction should improve both the producer and risk-specific Fresh Reader
questions. It should add the ordinary-language statement, actor/condition/
action/consequence/stop reconstruction, and simpler-equivalent challenge;
distinguish necessary domain terms from internal shorthand; and make post-pass
owner correction supersede the challenged usability claim. It should not add
another review system or treat a reader pass as a substitute for Human
Acceptance. This should reduce false confidence from technically correct but
unnecessarily difficult prose while preserving precision, executable routing,
proportionality, and the owner's independent decision.

## Related proposals and roadmap fit

The archived
[`evaluated-writing-quality`](../../archive/2026-08-12-evaluated-writing-quality/improvement.md)
packet is the direct predecessor. It identified compressed policy language and
technically correct prose that remained difficult to use, then led to the
conditional Fresh Reader method. This episode strengthens the conclusion that
the adopted method did not completely close that original problem; it should
not rewrite the archived record.

The archived
[`make-planning-artifacts-owner-readable`](../../archive/2026-08-23-make-planning-artifacts-owner-readable/improvement.md)
packet addressed the narrower defect that a formally complete plan remained
difficult for its owner to assess. The completed
`make-documentation-and-protected-meaning-previews-human-readable` change made
the producer check prospective and later needed an owner-driven readability
and non-duplication remediation after production and Fresh Reader evidence had
passed. Together these are related predecessors and recurrence evidence, but
this active bug owns the residual cross-document evaluation-effectiveness gap.

The active
[`operational-documentation-architecture`](../../features/operational-documentation-architecture/improvement.md)
packet is related but separate. It owns placement, canonical ownership,
duplication, local-versus-linked content, consumer relationships, and
collection-level architecture. The current episode supplies secondary evidence
for it because comprehension improved when lifecycle consumers lost abstract
shared responsibility and retained one plain local action. This packet still
owns evaluation effectiveness: correct canonical placement and a structurally
thin consumer can contain prose that the writing method fails to make usable.

One later change may adopt both packets because their affected standard,
consumer, and test surfaces overlap. Its requirements and evidence must remain
separate: canonical placement, justified consumer content, links, and non-
duplication cannot prove first-read comprehension; clear prose cannot prove
that the correct document owns it.

No active roadmap currently owns this writing-evaluation outcome. The active
deterministic action-packets roadmap owns source change episodes, not this
advisory method correction. The original recurrence plus the recent route,
plan-obligation, and proof-guidance corrections are sufficient for a bounded
Change Initiate. Capture does not select or start a roadmap or OpenSpec change.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not prescribe a universal readability metric, prose score,
large readability matrix, controlled vocabulary, banned-word list, mandatory
Fresh Reader for every edit, mandatory multiple readers, generic semantic
linter, generic prose rewriter, generic model judge, model or reasoning-profile
change, or full-corpus audit. It does not claim that Fresh Reader is generally
ineffective or that every later owner preference invalidates otherwise sound
evidence; the contradiction must concern practical comprehension of the same
passage.

The local session supports the number and character of owner feedback rounds
and the agent's immediate ability to simplify, but the packet preserves only
sanitized paraphrases and Git-backed conclusions. It excludes private
conversation details, hidden reasoning, identifiers, and unrelated content.
The evidence now includes one detailed repeated episode and three recent
corroborating change records, plus Pi counterevidence. These are related
Governance Kit cases rather than an independent prevalence sample.

Reconsider this recommendation if a broader sample shows that explicit
first-pass questions reliably expose the same defects before presentation, if
clearer versions routinely require changing material safeguards, or if the
added producer challenge creates disproportionate maintenance cost without
reducing owner correction. Reassign only the placement and consumer-ownership
parts if later evidence shows those are the primary cause rather than a
contributor.

This advisory packet grants no roadmap adoption, OpenSpec change,
implementation, writing-standard change, experiment, acceptance, push,
publication, installation, or deployment authority.
