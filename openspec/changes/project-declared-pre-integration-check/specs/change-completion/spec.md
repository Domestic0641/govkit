# Spec Delta

## ADDED Requirements

### Requirement: Completion checks the exact tree integration will produce
After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL run the declared check with `--ref` on a throwaway two-parent commit of the prospective integrated tree: the tree of completion checkpoint `C` when the default tip `T` is an ancestor of `C`, otherwise the conflict-free `git merge-tree --write-tree T C` result. Complete SHALL record the tree id and compare it with the tree it then integrates.

#### Scenario: Check passes on the integrated tree
- **WHEN** the declared check passes on the prospective integrated tree
- **THEN** Complete records the result and tree id and proceeds to route selection

#### Scenario: Default branch has moved
- **WHEN** `T` is not an ancestor of `C`
- **THEN** Complete checks the merged prospective tree rather than `C`'s tree

### Requirement: Completion runs every distinct declaration
Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a different or newly added declaration, SHALL also run `C`'s. Every run SHALL pass. When neither declares a check, Complete SHALL record `pre-integration check: none declared` and proceed.

#### Scenario: Change adds the declaration
- **WHEN** `T` has no declaration and `C` adds one
- **THEN** Complete runs `C`'s declaration

#### Scenario: Change weakens the declaration
- **WHEN** `T` and `C` hold different declarations
- **THEN** Complete runs both and both must pass

#### Scenario: Nothing declared
- **WHEN** neither `T` nor `C` declares a check
- **THEN** Complete records `pre-integration check: none declared` and proceeds

### Requirement: A failing check stops integration
A `fail` or `invalid-declaration` result SHALL stop integration before any effect, follow the existing judged-stop and resume route, and be recorded in `evidence.md`. Only an exact owner waiver under the shared override rule MAY let integration continue; Complete SHALL then disclose the failure and risk, record `pre-integration check: waived`, and SHALL NOT describe the check as passed.

#### Scenario: Check fails
- **WHEN** the check fails on the prospective integrated tree
- **THEN** Complete performs no integration effect, records the failure, and gives the judged-stop report naming the resume route

#### Scenario: Owner waives a failing check
- **WHEN** the owner exactly waives a named failing check
- **THEN** Complete discloses the failure and risk, records `pre-integration check: waived`, and does not claim a pass

### Requirement: Completion's merge re-checks use no Kit-specific test commands
After a mechanical merge of the default branch, Change Complete SHALL verify strict specification validation, `git diff --check`, the shared final-tree policy and, where declared, the declared check, instead of commands specific to this repository. A project-specific command SHALL run only through the declaration.

#### Scenario: Installed project without Kit tests
- **WHEN** a project has no `tests/*.test.mjs`
- **THEN** its merge re-check does not require them

#### Scenario: This repository
- **WHEN** this repository declares its own check
- **THEN** its merge re-check runs that declared check
