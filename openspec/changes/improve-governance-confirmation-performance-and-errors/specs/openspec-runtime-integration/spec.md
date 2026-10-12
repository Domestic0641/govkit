## ADDED Requirements

### Requirement: Bootstrap success is separate from remote duplicate clearance
New-change bootstrap SHALL continue to qualify only runtime, root, schema, templates and locally unused name. Its success SHALL NOT establish remote identity absence or authorize creation. Before a creating workflow provisions a branch/worktree or scaffold, it SHALL separately consume change-initiation's New governed target creation requires fresh GitHub duplicate evidence. Ordinary existing-change preflight SHALL NOT acquire a standing GitHub dependency.

#### Scenario: Local name is unused but remote duplicate exists
- **WHEN** bootstrap passes and the owning workflow observes a remote exact identity collision
- **THEN** creation remains blocked despite successful bootstrap

#### Scenario: Existing change is admitted offline
- **WHEN** qualified local existing-change preflight runs without GitHub availability
- **THEN** its independent runtime/root/placement checks remain usable without creation scan
