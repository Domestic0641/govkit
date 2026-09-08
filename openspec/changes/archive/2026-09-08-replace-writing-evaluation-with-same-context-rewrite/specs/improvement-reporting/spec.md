## ADDED Requirements

### Requirement: Approved improvement writing receives same-context rewrite
After writing an approved new or materially revised improvement packet and
before checkpoint, Improvement Capture SHALL invoke the same-context rewrite
over the actual authorized writing. It MAY correct the text only while approved
meaning remains unchanged and SHALL use its existing owner-decision stop for a
possible meaning change. It SHALL dispatch no writing reviewer.

#### Scenario: Approved packet is ready for checkpoint
- **WHEN** Capture has written materially new or revised approved packet content
- **THEN** it rewrites and reconciles the actual target passages before fidelity validation and checkpoint
