## ADDED Requirements

### Requirement: Review returns one complete material pass and preserves nonblocking learning

Stage 1 SHALL complete its proportional material inspection of the scoped
target and evidence before Stage 2 returns a consolidated set of findings and
one authorized correction batch. A returned correction SHALL receive a bounded
recheck of the changed and directly affected surfaces; only a defect genuinely
introduced or previously unobservable because of that correction MAY justify
the existing follow-up correction cycle. Review SHALL NOT recurse because a
correction changes file count, terminology, subject matter, or exposes another
merely useful idea.

Stage 2 SHALL explicitly disposition useful nonblocking opportunities as
rejected, deferred, or routed for authorized later preservation. A finding
SHALL NOT create implementation scope, active-roadmap scope, a new change, or
an external action by itself.

#### Scenario: Initial inspection finds several related defects
- **WHEN** Stage 1 can observe several material defects in the scoped target and evidence
- **THEN** it completes the material pass and Stage 2 returns one consolidated disposition and correction batch rather than serially discovering ordinary in-scope findings

#### Scenario: Correction introduces a new blocker
- **WHEN** bounded recheck proves that the first correction introduced or made observable a blocking defect that could not reasonably have been returned in the initial pass
- **THEN** the existing single follow-up correction cycle may address that defect and repeat only invalidated proof

#### Scenario: Review identifies a useful later idea
- **WHEN** a valid opportunity is unnecessary for the current target and does not block its claims
- **THEN** Stage 2 records a nonblocking disposition and the opportunity changes no active scope unless a separately authorized owner route adopts it
