## ADDED Requirements

### Requirement: Command-first setup selects a supported source release

The ordinary command-first setup path SHALL tell an owner to create a normal
full clone from the canonical repository, select the documented exact supported
release tag, verify the resulting clean checkout, and only then invoke the root
`osgk` command. Selecting the tag SHALL NOT substitute for or weaken the
existing source remote, commit, tree, history, object-closure, callback,
nesting, target, approval, replay, staging, checkpoint, or cleanup checks.

#### Scenario: Owner installs from the supported release
- **WHEN** an owner follows Getting Started for a new or clean existing target
- **THEN** the source checkout is the exact commit selected by the documented supported tag and `osgk` independently qualifies that commit, tree, and complete required history before recommending a target operation

#### Scenario: Owner remains on moving development
- **WHEN** an owner clones the canonical repository but does not select the documented supported release and current `main` differs from it
- **THEN** the documentation does not represent that arbitrary development checkout as the supported released product

#### Scenario: Detached tagged checkout is qualified
- **WHEN** a clean canonical full clone is detached at the supported release tag
- **THEN** source qualification accepts it when every existing exact-source safety invariant passes and does not require a mutable local branch

