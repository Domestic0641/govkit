## ADDED Requirements

### Requirement: Shared improvement proposal procedure has one canonical owner

The Kit SHALL define one shared improvement-proposal standard as the canonical
procedural owner for rules used across Improvement Capture, Roadmap Develop,
and Change Initiate. The owner-facing guide SHALL describe the human journey
without duplicating the complete internal mutation, recovery, checkpoint, and
handoff procedure. Each consuming skill SHALL reference the applicable shared
rule anchors and retain its workflow-specific authority and safety invariants.

#### Scenario: A maintainer locates a shared improvement rule
- **WHEN** a rule for classification, packet topology, advisory state,
  relevance, adoption, disposition, cleanup, or validation applies to more
  than one improvement workflow
- **THEN** its complete procedural definition is found in the shared standard,
  while the guide and skills link to it for their respective audiences

#### Scenario: A consumer applies the refactored procedure
- **WHEN** Capture, Roadmap Develop, or Change Initiate handles an improvement
  packet after the documentation refactor
- **THEN** classification, privacy, collision, authorization, non-promotion,
  fidelity, adoption, disposition, and fail-closed cleanup behavior remains
  enforceable through the shared rule and the consumer's retained local rules

### Requirement: Improvement disposition closes the active source directory

When an authorized workflow dispositions an active improvement packet, it
SHALL verify that the exact active source directory no longer exists after the
intact packet and required disposition record have been created at the archive
destination. It SHALL treat a remaining source directory, including an empty
untracked directory, as an incomplete disposition; it SHALL repair the
incomplete move or stop with the residual state before reporting success or
checkpointing the disposition. This requirement applies equally to Improvement
Capture, Roadmap Develop, and Change Initiate, without changing historical
archives.

#### Scenario: Disposition leaves an empty source directory
- **WHEN** an authorized disposition has created the archive packet but the
  selected `improvements/features/<short-description>/` or
  `improvements/bugs/<short-description>/` directory still exists
- **THEN** the workflow removes that empty source directory, verifies its
  absence, and only then reports and checkpoints the completed disposition

#### Scenario: Source directory cannot be removed safely
- **WHEN** the selected active source directory remains nonempty or cannot be
  removed after the archive packet is created
- **THEN** the workflow reports the exact residual state and stops without
  claiming a completed disposition
