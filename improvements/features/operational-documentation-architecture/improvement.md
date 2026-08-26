# Operational documentation architecture

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit states sound documentation principles, including one
complete owner for shared knowledge, progressive disclosure, distinct human
and agent audiences, related-document assessment, and removal of obsolete
restatements. Its current documentation plan also records where a complete
explanation belongs and supports `DELETE`, `MOVE`, `SPLIT`, and `NONE` actions.

Those rules do not yet make the treatment of every directly affected consumer
an explicit planning and review decision when a material shared concept
changes. Successive changes can therefore leave locally plausible passages
while gradually increasing duplicated normative explanation, stale structural
facts, audience leakage, or default agent-context size.

The desired outcome is a small documentation-management enhancement that makes
canonical ownership, justified local context, consolidation, and proportional
collection-level assessment routine decisions for project and Kit
documentation. For any defined audience and documentation collection,
reusable content should have one complete owner. Other surfaces should contain
only a canonical reference, an intentional audience-appropriate summary, or
local content with an observable reason. Future changes should be able to
update one complete explanation and only the consumer context genuinely needed
for that audience's task.

## Current understanding and evidence

Direct inspection on 2026-08-12 establishes that the current system already:

- asks a documentation plan to name the document and location of each complete
  explanation;
- tells authors to choose one complete owner, link consumers, and remove
  obsolete or contradictory restatements;
- assesses organization and document relationships through a selected
  documentation neighborhood;
- derives the distributable skill surface from
  `.openspec-kit/distribution.txt` and tests against hard-coded workflow
  counts; and
- assigns repository architecture, canonical ownership, hierarchy, and
  discoverability to the governing context rather than the Fresh Reader.

The historical hard-coded-count drift described in the source brief is thus
evidence for structural derivation, not a current defect. Likewise, canonical
ownership, deletion, audience separation, and neighborhood assessment are
present principles rather than missing concepts.

The remaining gap is operational precision. The documentation-plan fields do
not explicitly disposition directly affected consumers of a materially
changed concept, the critical-local-information exception does not sharply
separate a minimum local invariant from a linked canonical procedure, and the
Kit has no clearly named proportional release-level documentation-architecture
sweep. Current structural tests demonstrate useful owner/link patterns, but
the broader principle for choosing structural, behavioral, and prose
assertions is not explicit.

These observations establish a credible enhancement opportunity. They do not
prove the frequency or cost of every alleged corpus problem. A future plan
should verify representative current examples before selecting exact workflow
or test changes.

The completed `make-protected-confirmations-adaptive` change supplies one
bounded representative case. Its initial delivery checkpoint `85b4461`
changed 14 files with 423 insertions and 53 deletions, yet later owner feedback
was still needed to:

- move protected-meaning confirmation after the assessment that determines
  whether such confirmation is required;
- distinguish durable writes from protected meaning and consolidate repetitive
  canonical requirements; and
- keep Plan Review, Change Review, and other phase wrappers as thin consumers
  of shared rules while retaining only their unique lifecycle behavior.

The corrective checkpoint `e03da21` changed 12 files with 114 insertions and
80 deletions. Focused checks passed 33/33, the full suite passed 103/103,
strict OpenSpec validation and `git diff --check` passed, and a fresh-reader
check found no material defect. This demonstrates that ordinary local review
and passing automation can coexist with avoidable rule-ownership, ordering,
and consumer-duplication defects that owner feedback must later unwind. It is
one repository case, not a frequency or cost estimate, and it does not prove
that automation, a new artifact, or mandatory full-corpus review is needed.

The completed
`make-documentation-and-protected-meaning-previews-human-readable` change
supplies a second bounded representative case. At checkpoint `58ea275`, the
delivery named the intended canonical owners, linked consumers to them,
reported singular ownership, and passed focused, fast, integration,
validation, distribution, and Fresh Reader checks. Human Acceptance still
found substantial shared method content copied into Change Initiate, Review
Stage 2, and the managed kernel. The correction through checkpoint `b05b074`
removed copied procedure, retained lifecycle-specific timing, emphasis,
application, consequence, and route, improved the kernel through architectural
deletion rather than compression, made guide authority explicit, and replaced
a literal `thin` label with positive owner/link/local-duty checks and negative
assertions against known copied payloads. This is another repository case, not
a universal failure-rate estimate. It strengthens the diagnosis that stated
ownership and passing automation do not prove non-redundancy in delivered
text.

## Exploration, ideas, and options

The smallest credible approach is to strengthen the existing documentation
plan, three-lens assessment, documentation neighborhood, Manage Documentation
action, execution and review duties, and directly affected tests. When
materially changed reusable content has multiple consumers, planning should
record its complete owner and the intended treatment of directly affected
consumers. Planning should determine the minimum useful representation rather
than automatically adopting labels such as `LINK`, `LOCAL INVARIANT`,
`SUMMARY`, `REMOVE`, or `NONE`.

This is broader than normative agent rules. It applies to project and Kit
guidance for a defined audience, including operator procedures, user workflows,
support and troubleshooting guidance, agent instructions, reference material,
and lifecycle records when they carry reusable content. Within one audience's
relevant documentation neighborhood, repetition without an observable reason
is an architecture defect. The neighborhood is determined by content ownership
and consumer relationships, not an arbitrary collection label. Across
audiences, the same underlying fact may be presented differently when their
tasks genuinely require adaptation; that adaptation should still be
distinguished from an unmanaged copy.

The enhancement should distinguish information required locally before an
actor can safely decide or enter another procedure from the complete procedure
needed after that decision. The former may remain as a short local invariant;
the latter should normally stay with its canonical owner and be linked.
Other justified repetition may include a deliberately self-contained quick
start or emergency procedure, navigation needed at several entry points, an
intentional attributed summary, or a generated or synchronized copy with an
explicit mechanism. Safety, permission, prerequisite, scope, timing, recovery,
and stop information remain locally visible when the audience needs them
before following a reference.

A proportional architecture trigger should expand assessment only when
material shared knowledge, several related consumers, audience entry points,
structural facts, or release-level readiness make a broader view necessary.
Ordinary small documentation edits should continue to use the smallest
complete related-document set.

Testing should prefer a canonical owner, correct consumer relationship,
justified local behavior, and behavioral invariant over requiring identical
English prose across consumers. Where practical, positive assertions about the
owner, reference, and retained local duty should be paired with targeted
negative assertions against distinctive copied payload. A link, word count,
`thin` label, or successful Fresh Reader result is not proof of
non-redundancy. Deterministic phrase assertions remain useful when exact
wording is itself a contract. Structural facts should be derived from
manifests, patterns, configuration, or canonical sources where practical.
Automation cannot prove semantic equivalence across arbitrary prose and should
not pretend to do so.

See the [support brief](support-brief.md) for scenarios, trade-offs, possible
phasing, and the deferred consolidation boundary.

## Recommendation and likely value

Initiate one bounded future change that operationalizes the existing
documentation architecture rather than replacing it. The plan should:

1. require an explicit canonical-owner and directly affected consumer decision
   for materially changed reusable content with multiple consumers during
   planning and governing review, before repeated consumer content spreads
   across the documentation neighborhood;
2. require proportional consideration of deletion, reduction, or consolidation
   alongside additions and updates;
3. require execution to verify that changed non-owner surfaces contain only
   justified audience- or task-specific content plus canonical references,
   preferring deletion of copied content over compression;
4. define the boundary between justified local content and a linked canonical
   procedure or explanation;
5. require Change Review to challenge whether claimed ownership is true in the
   delivered text rather than trusting the ownership trace, using the
   diagnostic question: what necessary audience-specific action, safety, or
   comprehension would be lost if the shared content were deleted and only the
   canonical reference plus justified local duty remained?
6. define triggers for broader collection assessment and a reusable release-
   level Manage Documentation profile without creating another lifecycle
   phase; and
7. establish testing guidance that protects canonical ownership, consumer
   relationships, derivable structural facts, local behavior, and known
   non-redundancy failures without banning justified exact-prose assertions or
   claiming mechanical semantic proof.

This should reduce coordinated restatement, stale copies, maintenance cost,
and default context size while preserving justified local context, audience
adaptation, and discoverability. Reduced word count alone is not success; the
delivered relationships and behavior must remain complete. The
simplest complete alternative is to rely on the current general principles and
perform occasional manual cleanups. That avoids workflow change but does not
make consumer disposition or release-level architecture assessment routine,
so the bounded operational enhancement is preferable if planning confirms
representative present failures.

## Related proposals and roadmap fit

This proposal is separate from and complementary to
[evaluated writing quality](../../archive/2026-08-12-evaluated-writing-quality/improvement.md).
That proposal evaluates editorial quality and conditional Fresh Reader use;
this proposal concerns placement, canonical ownership, duplication, document
relationships, and corpus structure. Fresh Reader redesign remains entirely
with the existing proposal.

No active roadmap currently owns this outcome. The archived first-usable-
release roadmap and its documentation hardening provide historical context but
grant no current scope. If adopted, this bounded machinery change should
precede any separate outcome that consolidates the existing agent-facing
governance corpus.

## Optional supporting material

- Detailed evidence: inline above
- Extended rationale, scenarios, alternatives, and phasing:
  [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not create a lifecycle phase, documentation database,
generic controller, mandatory repository inventory, controlled vocabulary,
heavyweight taxonomy, second review system, generic LLM judge, automatic
semantic rewrite, automatic deletion, mandatory Fresh Reader, or full-corpus
review requirement for every small edit.

It does not authorize Fresh Reader changes, a broad rewrite of Governance,
standards, skills, `AGENTS.md`, or human documentation, or migration of
installed projects. Representative governance documents are planning evidence,
not automatic implementation scope. Exact labels, workflow fields, tests,
compatibility effects, and sweep triggers remain planning decisions. Claims of
current duplication or audience leakage require bounded verification before
they become accepted plan premises.

It does not prohibit repetition. A future change must preserve repetition that
has a demonstrated audience, task, navigation, safety, permission,
prerequisite, scope, timing, recovery, stop, self-containment, summary, or
generated-copy reason. Nor does it require every change to produce a large
ownership artifact when the relationship is obvious and local.
