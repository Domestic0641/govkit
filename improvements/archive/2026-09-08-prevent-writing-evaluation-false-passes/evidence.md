# Evidence for writing-evaluation false passes

Recording this evidence grants no roadmap, change, implementation, or other
lifecycle authority.

## Evidence boundary

This record is a sanitized reconstruction of the observable decision trail. It
uses four relevant local Codex session records, the owner-returned external
review packet preserved in one of those sessions, Git history, and the active
change's durable records.

It does not reproduce raw sessions. Raw records contain system instructions,
environment state, unrelated material, local identifiers, and protected
reasoning fields. Hidden chain of thought is neither available as project
evidence nor inferred here. The useful evidence is the sequence of inputs,
explicit rationales, inspections, edits, review claims, feedback, and
checkpoints.

## Session record inventory

### Plan creation and Plan Review

- **Local session start:** 2026-09-07 16:08 UTC.
- **Work observed:** Change Initiate for
  `simplify-proposed-solutions-and-preserve-parent-objective`, protected-plan
  confirmation, plan authoring, Plan Review handoff, owner-supplied external
  review input, Stage 2 correction, and stable-plan return.
- **Relevant checkpoints:** first-plan line `ad70fd3`; stable corrected plan
  `90c923c`.
- **Observable rationale:** Change Boundaries would own the complete decision;
  Research, Planning, Roadmaps, Review, and lifecycle skills would remain
  focused consumers. The plan was described as preserving one mental model,
  using seven additive deltas, avoiding new machinery, and requiring Human
  Acceptance for the overall documentation structure.
- **Why it matters:** The plan explicitly recognized comprehension and
  canonical ownership as acceptance concerns, yet it introduced or retained
  compressed concepts that later became the comprehension defect.

### Initial delivery, external Change Review, correction, and owner rejection

- **Local session start:** 2026-09-07 18:57 UTC; continued through the owner's
  2026-09-08 Human Acceptance feedback.
- **Work observed:** Change Execute, producer evaluation, focused and full
  testing, first Fresh Reader dispatch, publication at `2384ba8`, external
  Change Review incorporation, protected plan correction, corrected execution,
  second Fresh Reader dispatch, Change Review, Human Acceptance presentation,
  and owner rejection.
- **Relevant checkpoints:** initial delivery `2384ba8`; external-finding
  record `cdf28af`; corrected-plan line `3bbebe2`; corrected delivery
  `bee0922`; owner-feedback record `8bddcc1`.
- **Observable rationale before rejection:** The producer repeatedly described
  Change Boundaries as the complete owner and the other standards and skills as
  thin consumers. After correcting three external findings, it stated that
  general rules had been moved out of specialist nesting, the supporting-work
  exception was coherent, and the revised standards formed one navigable
  model. It treated passing focused checks, strict validation, producer
  evaluation, and a Fresh Reader as sufficient to return the result for Human
  Acceptance.
- **Contradicting observation:** The owner rejected both acceptance questions
  and supplied a 13-part phrase-level catalog spanning Change Execute, Change
  Initiate, Change Review, Plan Review, Roadmap Develop, Change Boundaries,
  Planning and Exploration, Research and Decisions, and Review and Response.
  The feedback repeatedly identified undefined concepts, compressed labels,
  confusing comparisons, duplicated consumer wording, and unclear distinctions
  between separate scheduling and a new independent objective.
- **Agent response after rejection:** The presiding agent accepted the feedback
  as blocking and immediately restated the central rules in simpler language.
  It concluded that no clarification was needed to identify the defect and
  routed the active change through Change Update, Plan Review, Change Execute,
  and Change Review.
- **Why it matters:** A materially simpler faithful explanation was available
  once the owner challenged the prose. The failure is therefore consistent
  with evaluation questions rewarding formal reconstruction over ordinary
  comprehension.

### First Fresh Reader

- **Local session start:** 2026-09-07 19:06 UTC.
- **Assigned scope:** selected standards and lifecycle passages after the
  initial delivery.
- **Recorded result:** `PASS`.
- **Visible basis:** The reader reconstructed a route from “parent objective
  and minimum boundary” through a “credible smaller alternative,” “protected
  write confirmation,” “explicitly subordinate separated work,” and
  “trajectory-wide correction assessment and parent-relative
  reconsideration.” It found ownership clear and reported no ambiguity,
  missing prerequisite, broken navigation, or duplicated complete method.
- **Limitation stated at the time:** It assessed only named stable passages,
  not live artifacts or linked standards.
- **Failure signal visible in hindsight:** The result reused the passage's
  specialist labels rather than explaining the practical distinctions without
  them. Accurate route reconstruction therefore masked the owner's later
  inability to understand those same terms.

### Post-remediation Fresh Reader

- **Local session start:** 2026-09-07 22:42 UTC.
- **Assigned scope:** the revised full standards journey, design, and relevant
  deltas after external findings 1–3 were corrected.
- **Recorded result:** `PASS`.
- **Visible basis:** The reader restated four formal relationships: minimum
  sufficiency; supporting work separated by a “material execution boundary”;
  “independent promotion”; and reconsideration of “successive non-proof
  corrections” against a “parent-relative boundary.” It found the ownership
  model coherent and no navigation blocker.
- **Failure signal visible in hindsight:** The second reader again demonstrated
  that it could reproduce the internal model using its vocabulary. It did not
  demonstrate that an intended human reader could understand or apply the
  distinctions without first translating that vocabulary.

## External review evidence

The owner returned an external Change Review Stage 1 packet for published
checkpoint `2384ba8`. The external reviewer did not run repository commands.
It identified three material findings:

1. the new behavioral fixture duplicated the desired policy instead of
   exercising an OSGK instruction path;
2. the rules for separately scheduled supporting work conflicted with existing
   standalone-value and roadmap-item rules; and
3. the planned standards reorganization was materially incomplete.

Local Stage 2 reproduced and accepted all three. The resulting correction
removed the self-proving fixture, reconciled the supporting-work precedence,
and reorganized the affected standards. Those corrections improved structural
and specification coherence but did not prevent the later owner-comprehension
failure.

This sequence is important counterevidence to a purely structural diagnosis.
The delivery could become more internally coherent, pass another Fresh Reader,
and still remain hard for its intended owner to understand.

## Phrase-level failure categories

The authoritative complete catalog remains in the active change's
`findings.md` at checkpoint `8bddcc1`. Its 13 entries support these broader
categories:

- **Undefined central distinctions:** “subordinate,” “independent promotion,”
  “execution separation,” and “parent-relative” were used before the practical
  difference was explained.
- **Compressed lifecycle checks:** phrases such as “cumulative non-proof
  growth,” “lost objective provenance,” and “advisory machinery made mandatory”
  did not tell a reviewer what to observe or do.
- **Abstract comparisons:** the objective, proposed outcome, and plan
  comparison was expressed through internal boundary terminology rather than
  two direct comparisons.
- **Consumer duplication:** lifecycle skills repeated the canonical model's
  jargon instead of stating their local trigger, action, and route.
- **Unclear inherited wording:** one declaration-versus-authorization paragraph
  predated this change but was relocated during remediation. Its placement
  rationale was recorded, yet its purpose and wording still failed owner
  comprehension.

The active change's `evidence.md` at `8bddcc1` explicitly supersedes the
earlier Fresh Reader and producer-evaluation claims for owner comprehension
while preserving still-valid structural, test, and validation evidence.

## Causal assessment

Direct evidence supports the following:

- the plan treated owner comprehension as a required result;
- producer and Fresh Reader evaluations reported success before owner review;
- both readers largely reused the evaluated text's conceptual vocabulary;
- the owner later failed to understand the same concepts and rejected both
  acceptance results;
- the owner provided concrete plain-language interpretations; and
- the presiding agent accepted those interpretations and could promptly state
  simpler equivalents without changing Item 5's intended outcome.

This supports the hypothesis that the evaluation did not adequately separate
formal model reconstruction from practical comprehension. It also supports a
consumer-writing problem: repeating a canonical label can preserve structural
ownership while still forcing every reader to decode the label.

The evidence does not establish the private reason any agent chose particular
wording, why a reviewer attended to one feature rather than another, or whether
the same failure will recur across models or repositories. Those claims would
require inference about hidden cognition and are recorded as unknown.

## Observable reasoning reconstruction

The available session messages, tool history, review returns, and Git records
support the following reconstruction of the reasoning that produced the false
pass. This is an account of stated premises and decisions, not hidden chain of
thought.

1. **Planning emphasized semantic and structural safeguards.** The plan made
   Change Boundaries the complete rule owner, assigned other standards and
   lifecycle skills narrower responsibilities, required seven behavior deltas,
   and included owner comprehension as Human Acceptance. The agent treated
   canonical ownership, thin consumers, and preservation of the intended
   distinctions as the main protection against confusing or duplicated
   guidance.
2. **The initial producer evaluation used coherence as a proxy for clarity.**
   It checked that the expected rules, routes, links, safeguards, and consumer
   responsibilities were present and internally consistent. Passing focused
   tests and strict validation strengthened the delivery claim, although those
   checks established source structure and mechanics rather than whether the
   owner understood the prose.
3. **The first Fresh Reader confirmed the formal model in the model's own
   vocabulary.** It successfully reconstructed the path and ownership using
   phrases such as “protected write confirmation,” “subordinate separated
   work,” and “parent-relative reconsideration.” The pass was accepted because
   it showed that a capable agent could recover the intended relationships. It
   did not separately show that the practical distinctions were clear without
   those labels.
4. **External review redirected attention to proof, consistency, and
   organization.** Its three findings exposed a self-proving test, a
   contradiction in the supporting-work rules, and incomplete standards
   reorganization. Stage 2 accepted those findings, and the correction made the
   delivery more internally coherent. That work did not test the different
   question later raised by the owner: whether the central ideas were stated in
   familiar language.
5. **The second producer and Fresh Reader checks repeated the same inference.**
   Once the contradictions and organization defects were resolved, the agent
   treated one canonical owner, clearer placement, thin consumers, passing
   tests, and another successful route reconstruction as evidence that the
   five-standard model was understandable. The second reader again relied on
   terms such as “material execution boundary,” “independent promotion,”
   “non-proof corrections,” and “parent-relative boundary.”
6. **Change Review therefore returned the delivery for Human Acceptance.** The
   reasoning presented to the owner was that external findings were resolved,
   automated and structural evidence passed within its bounds, and a reader
   could navigate the complete model. Those premises supported formal
   consistency but left practical comprehension insufficiently tested.
7. **Owner review supplied the missing observation.** The owner could not
   confidently explain or apply the central distinctions and rejected both
   acceptance results. The phrase-level feedback showed that the specialized
   labels were not merely stylistic preferences: they obscured when to compare
   outcomes and plans, when support work may be scheduled separately, when a
   separate objective needs owner approval, and when accumulated fixes must
   return to Plan Review.
8. **The agent's response demonstrated a simpler faithful formulation.** After
   the owner made the comprehension problem concrete, the presiding agent
   immediately restated the rules in direct language and accepted the defect as
   blocking without changing Item 5's intended outcome. This supports the
   diagnosis that the evaluation failed to elicit or test the simpler
   formulation. It does not prove why any agent privately preferred or accepted
   the earlier wording.

The decisive false-pass step was therefore observable: successful
reconstruction of the formal governance model was treated as sufficient
evidence of practical clarity. The owner acceptance test showed that these are
different claims. Future evaluation should test both rather than infer the
second from the first.

## Relationship to completed Item 4

The archived `strengthen-writing-evaluation-for-human-usability` packet
already identified the false-pass class: technically correct, logically
reconstructable writing can remain difficult for its owner to use. Roadmap Item
4 adopted that evidence and completed a change requiring plain language,
simpler-equivalent challenges, prospective producer evaluation, conditional
Fresh Reader checks, and separate Human Acceptance.

Item 5 depended on Item 4 and was the next substantial governed proposal to use
those rules. The recurrence therefore shows a gap in the completed control,
not merely an unimplemented earlier recommendation. Roadmap Develop should
decide whether this warrants reopening Item 4's outcome or creating a bounded
follow-up. This packet grants no such authority.

## Reproduction for future planning

A future planner can reproduce the durable portion without local session
access:

1. Inspect Git checkpoints `90c923c`, `2384ba8`, `3bbebe2`, `bee0922`,
   and `8bddcc1` where available.
2. Compare the Item 5 plan's comprehension requirements with the delivered
   standards and lifecycle consumers.
3. Read the initial and corrected Fresh Reader results preserved in the
   change's `evidence.md`.
4. Read Review Findings 1–4 and the complete owner feedback catalog in the
   change's `findings.md`.
5. Compare each challenged phrase with the plain-language meaning recorded in
   Finding 4 and the later Change Update handoff.

The local session records add chronology and visible rationale but are not
required to trust the core defect. Git and the change records remain the
reproducible sources.

## Limitations

- The session records were inspected locally and are not committed because
  they contain unrelated content, environment metadata, system instructions,
  local identifiers, and protected reasoning fields.
- The external Stage 1 packet is available only as owner-supplied content
  preserved in the execution session and summarized in durable review records.
- Session timestamps identify relevant records without publishing raw local
  paths or session identifiers.
- This is one linked change episode, not an independent prevalence sample.
- Passing tests and strict OpenSpec validation establish structural and
  mechanical properties, not human comprehension.
- Human Acceptance proves the owner's experience for this result; it does not
  establish that every reader or every use of specialized terminology will
  fail.
