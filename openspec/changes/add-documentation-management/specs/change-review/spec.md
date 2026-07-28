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

For changed instructions, review SHALL apply the shared
project-documentation editorial rubric to actual passages and record its own
independent result. For every substantively new or rewritten documentation
surface, review SHALL also obtain one context-isolated fresh-reader
observation using the documentation standard's canonical reader packet. This
review observation is separate from authoring-time cold-read evidence.
When subagents are available, review SHALL run one read-only fresh-reader
subagent with no inherited conversation and SHALL NOT substitute the
reviewer's own reread. If the environment cannot provide an isolated reader,
review SHALL record the missing observation and resulting limitation rather
than claim that the reader check passed.

The reviewer SHALL assess every reader comment against the actual passage,
approved scope, and applicable standards. It SHALL record accepted and
rejected recommendations and limitations, incorporate each accepted
actionable comment into the normal finding and correction route, and remain
responsible for repository-wide accuracy, ownership, relationships, and the
final review result.

Review SHALL record findings and evidence only. It SHALL NOT edit planning,
implementation, or documentation, and a documentation defect SHALL follow the
same implementation, Update, roadmap, or separate-change routing as any other
finding.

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

#### Scenario: Fresh reader identifies an editorial defect
- **WHEN** the context-isolated reader reports a comprehension or writing problem in a substantively changed surface
- **THEN** review evaluates the comment, records its disposition and limitations, and incorporates an accepted actionable comment into the normal finding route without editing the passage

#### Scenario: Fresh reader recommendation is not applicable
- **WHEN** a reader comment conflicts with the approved scope, surrounding supplied text, factual project context, or the documentation standard
- **THEN** review records the rejection and reason rather than changing the result or manufacturing a finding

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

#### Scenario: A shared rule is copied
- **WHEN** several surfaces restate a reusable rule instead of keeping one owner and local links
- **THEN** review records the duplication, canonical owner, affected copies, and smallest correction route
