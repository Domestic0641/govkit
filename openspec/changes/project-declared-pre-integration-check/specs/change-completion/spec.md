# Spec Delta

## ADDED Requirements

### Requirement: Completion gates integration on the project's declared check
Before choosing the integration route and after its default-branch currency rechecks, Change Complete SHALL run the declared pre-integration check on the exact tree that integration will produce. That tree is the tree of completion checkpoint `C` when the default tip `T` is an ancestor of `C`, and otherwise the conflict-free `git merge-tree --write-tree T C` result. Complete SHALL run the helper with `--ref` on a throwaway two-parent commit of that tree, SHALL run the declaration found in `T`, and, when `C` holds a different or newly added declaration, SHALL run that declaration too; every run SHALL pass. A `fail` or `invalid-declaration` result SHALL stop integration before any effect, follow the existing recorded stop and resume route, and be recorded in `evidence.md`. Complete SHALL record the tree id and compare it with the tree it then integrates. Complete SHALL NOT describe a waived or failing check as passed.

#### Scenario: Check passes on the integrated tree
- **WHEN** the declared check passes on the prospective integrated tree
- **THEN** Complete records the result and tree id and proceeds to route selection

#### Scenario: Check fails
- **WHEN** the check fails on the prospective integrated tree
- **THEN** Complete performs no integration effect, records the failure, and gives the existing judged-stop report naming the resume route

#### Scenario: Default branch has moved
- **WHEN** `T` is not an ancestor of `C`
- **THEN** Complete checks the merged prospective tree rather than `C`'s tree

#### Scenario: Change adds the declaration
- **WHEN** `T` has no declaration and `C` adds one
- **THEN** Complete runs `C`'s declaration

#### Scenario: Change weakens the declaration
- **WHEN** `T` and `C` hold different declarations
- **THEN** Complete runs both and both must pass

#### Scenario: Nothing declared
- **WHEN** neither `T` nor `C` declares a check
- **THEN** Complete records `pre-integration check: none declared` and proceeds

#### Scenario: Owner waives a failing check
- **WHEN** the owner exactly waives a named failing check under the shared override rule
- **THEN** Complete discloses the failure and risk, records `pre-integration check: waived`, and does not claim a pass

### Requirement: Completion's merge re-checks use no Kit-specific test commands
After a mechanical merge of the default branch, Change Complete SHALL verify strict specification validation, `git diff --check`, the shared final-tree policy and, where a check is declared, the declared check, instead of commands specific to this repository's tests or generator. A project-specific command SHALL be run only through the declaration.

#### Scenario: Installed project without Kit tests
- **WHEN** a project has no `tests/*.test.mjs`
- **THEN** its merge re-check does not require them

#### Scenario: This repository
- **WHEN** this repository declares its own check
- **THEN** its merge re-check runs that declared check
