## MODIFIED Requirements

### Requirement: Cleanup selects only approved branch families
`./osgk branch-cleanup` SHALL support exactly one of `--branch <name>` or
`--sweep`. Eligible families SHALL be `improvement/*`, `roadmap/*`, `change/*`,
`osgk/upgrade-*` and `osgk/install-*`, plus any family the caller declares
for that run with a repeatable `--eligible-prefix <prefix/>`. It SHALL never
select the default branch, `archive/*` or other families, and prefix
membership alone SHALL NOT prove ownership, authority, integration or safe
removal.

#### Scenario: Manual merge leaves eligible residue
- **WHEN** a sweep discovers an eligible branch whose exact tip is contained in qualified integration and every removal guard passes
- **THEN** it removes only that eligible residue and verifies the result

#### Scenario: Excluded branch is named
- **WHEN** the caller names default, archive or another excluded branch
- **THEN** cleanup reports refusal or retention and makes no deletion

#### Scenario: Cleanup is rerun
- **WHEN** eligible state was already removed and absence is verified
- **THEN** the command reports absent with no additional effect

#### Scenario: Declared prefix makes a family eligible
- **WHEN** the caller passes `--eligible-prefix job/` and a `job/x` branch is contained in qualified integration and passes every removal guard
- **THEN** cleanup removes `job/x` with either `--branch job/x` or `--sweep`

#### Scenario: Undeclared family stays excluded
- **WHEN** the caller declares only `job/` and cleanup sees `project/y`, or the caller declares no prefix and cleanup sees `job/x`
- **THEN** cleanup retains that branch as excluded and makes no deletion

#### Scenario: Declared prefix does not bypass retention
- **WHEN** a branch in a declared family is unmerged, current, primary, Paseo-held, unsafe or lacks required release evidence
- **THEN** cleanup retains it with the same reason it would give a default-family branch

#### Scenario: Unsafe or forbidden prefix is refused
- **WHEN** an `--eligible-prefix` value does not end in exactly one `/`, contains characters refused for `--branch`, or has `archive` as its first segment
- **THEN** cleanup stops before any effect and reports the refusal

## ADDED Requirements

### Requirement: Integrate passes declared prefixes to its cleanup
`./osgk integrate` SHALL accept a repeatable `--eligible-prefix <prefix/>`,
validated as for `branch-cleanup`, and SHALL pass the declared prefixes only
to its post-publication branch cleanup. The option SHALL NOT change source,
scope, merge, policy or publication checks.

#### Scenario: Integrate cleans a declared family after publication
- **WHEN** integrate publishes a merged `job/x` with `--eligible-prefix job/` and every cleanup guard passes
- **THEN** its cleanup removes `job/x` and integration reports `integrated`

#### Scenario: Integrate without the prefix keeps the branch
- **WHEN** integrate publishes a merged `job/x` without `--eligible-prefix`
- **THEN** integration reports `integrated` and cleanup retains `job/x` as excluded, as it does now

#### Scenario: Integrate refuses an unsafe prefix
- **WHEN** an `--eligible-prefix` value given to integrate fails validation
- **THEN** integrate stops before fetch, merge or publication
