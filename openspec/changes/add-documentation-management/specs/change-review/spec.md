## ADDED Requirements

### Requirement: Independent documentation audit
Review SHALL independently compare the approved documentation plan, delivered
implementation, affected canonical documentation, direct links and copies, and
execution evidence under the universal documentation standard, default map,
and applicable project map.

For every plan entry it SHALL assess completeness, factual and behavioral
accuracy, canonical ownership, placement, audience fit, clarity, concision,
coherence, link integrity, progressive disclosure, stale or contradictory
content, and material duplication. It SHALL verify that reasoned `NONE`
entries and deferrals remain truthful and that documentation management did
not mutate lifecycle artifacts outside their owners.

For changed instructions, review SHALL apply a cold-reader check to actual
passages and record the result. Without relying on surrounding planning
artifacts, the reviewer SHALL determine whether the intended reader can state
the passage's purpose, who acts, what they do to which object, what happens
next, where approval or stop boundaries apply, and the meaning of any necessary
term. Review SHALL apply the shared project-documentation editorial rubric,
including plain language, terms defined before use, avoidance of coined
compound nouns and compressed policy labels, practical headings and examples,
audience fit, progressive disclosure, and links instead of copied rules.

Review SHALL record findings and evidence only. It SHALL NOT edit planning,
implementation, or documentation, and a documentation defect SHALL follow the
same implementation, Update, roadmap, or separate-change routing as any other
finding.

The reviewer itself SHALL supply the fresh independent reader perspective.
Review MAY ask a read-only cold-reader subagent for supporting evidence only
when execution evidence is absent, stale after remediation, inadequate, or the
reviewer identifies a distinct unresolved material comprehension risk. It
SHALL NOT repeat an adequate current observation merely because a subagent is
available. The reviewer SHALL retain responsibility for the judgment, and
unavailable subagent capacity SHALL NOT block review.

#### Scenario: Documentation result passes
- **WHEN** every scope element is covered and the delivered canonical content and affected references satisfy the applicable standards and plan
- **THEN** review records a documentation pass, evidence, limitations, and acceptance readiness without editing the result

#### Scenario: Content is complete but duplicated
- **WHEN** two apparent canonical surfaces repeat the same durable instruction
- **THEN** review records a finding identifying the proper owner, duplicated copies, effect, and smallest correction route

#### Scenario: Plan claims no documentation impact incorrectly
- **WHEN** implementation creates durable user or agent knowledge but its plan entry says `NONE`
- **THEN** review treats the plan as materially defective and routes an exact Update and remediation proposal

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

#### Scenario: A shared rule is copied
- **WHEN** several surfaces restate a reusable rule instead of keeping one owner and local links
- **THEN** review records the duplication, canonical owner, affected copies, and smallest correction route

#### Scenario: Review delegates a cold read
- **WHEN** current reader evidence is missing or invalidated or the reviewer identifies a distinct unresolved comprehension risk
- **THEN** review may use one read-only cold-reader observation as supporting evidence while the governing reviewer independently reaches and records the final judgment

#### Scenario: Execution evidence is current and adequate
- **WHEN** execution recorded a current author self-check and review can independently assess the actual passage
- **THEN** review performs its own fresh judgment without routinely invoking another subagent
