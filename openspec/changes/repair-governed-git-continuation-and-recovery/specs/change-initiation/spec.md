## ADDED Requirements

### Requirement: Change Initiate presents publication choices as owner outcomes

When no repository publication policy is recorded, Change Initiate SHALL explain the practical collaboration outcomes in plain language, recommend the proportional choice, and ask the owner whether the selection should be remembered for the repository. It SHALL keep policy tokens, remote names, ref mappings, credentials, and branch-tracking mechanics in supporting technical detail unless one unresolved fact changes the owner's decision. Once a standing policy exists, Initiate SHALL reuse it without asking again and SHALL leave routine first-publication destination resolution to Operations.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate asks whether the change should stay on one machine, publish only when another environment needs it, or use pull-request collaboration, and separately asks whether to remember that choice

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration

### Requirement: Change Initiate records first-plan readiness before handoff

Immediately before checkpointing a first complete plan, Change Initiate SHALL apply the canonical complete-plan readiness rule and carry its result into the handoff.

When this reconciliation fails, Change Initiate SHALL keep the first plan incomplete, apply an already authorized correction through the current planning run, and repeat the reconciliation before checkpointing or handoff. It SHALL return an unresolved consequential choice to the owner, but SHALL NOT present an internally correctable eligibility defect as an owner decision.

#### Scenario: Producer detects a first-plan defect
- **WHEN** the readiness record finds a misplaced required section, a checkbox containing materially independent work, or an execution checkbox that requests, infers, or records Human Acceptance
- **THEN** Change Initiate corrects the incomplete first plan within its qualified scope and repeats readiness without checkpointing or handing it to Plan Review

#### Scenario: First-plan readiness passes
- **WHEN** the shared readiness result and required OpenSpec diagnostics all pass
- **THEN** Change Initiate checkpoints the plan and hands the shared result to Plan Review
