## MODIFIED Requirements

### Requirement: Cleanup selects only approved branch families
`./osgk branch-cleanup` SHALL support exactly one of `--branch <name>` or
`--sweep`. Eligible families SHALL be `improvement/*`, `roadmap/*`, `change/*`,
`direct/*`, `osgk/upgrade-*` and `osgk/install-*`. It SHALL never select the
default branch, `archive/*` or other families, and prefix membership alone
SHALL NOT prove ownership, authority, integration or safe removal.

#### Scenario: Manual merge leaves eligible residue
- **WHEN** a sweep discovers an eligible branch whose exact tip is contained in qualified integration and every removal guard passes
- **THEN** it removes only that eligible residue and verifies the result

#### Scenario: Integrated DIRECT side branch
- **WHEN** a `direct/<slug>` branch with a clean plain worktree is contained in the verified default and its release evidence is current
- **THEN** `--branch` or `--sweep` removes the branch and worktree under the same guards as other eligible families

#### Scenario: Excluded branch is named
- **WHEN** the caller names default, archive or another excluded branch
- **THEN** cleanup reports refusal or retention and makes no deletion

#### Scenario: Cleanup is rerun
- **WHEN** eligible state was already removed and absence is verified
- **THEN** the command reports absent with no additional effect
