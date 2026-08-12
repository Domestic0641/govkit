## ADDED Requirements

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
