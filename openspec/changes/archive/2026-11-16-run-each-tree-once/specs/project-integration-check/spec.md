## MODIFIED Requirements

### Requirement: A project declares at most one pre-integration check
A project MAY declare its pre-integration check in the tracked file `.osgk/integration-check.yaml`. The file SHALL contain `version: 1`, `command` as a non-empty list of strings, optionally `timeout` as a positive integer number of seconds (default 900, maximum 3600), and optionally `reuse-practice-pass` as a boolean (default `true`). The helper SHALL read the file from the tree being checked: the index without `--ref`, the named commit with `--ref`, never an untracked file.

#### Scenario: Valid declaration
- **WHEN** the checked tree holds `version: 1` and `command: [node, scripts/check.mjs]`
- **THEN** the declaration is valid with the default timeout of 900 seconds and practice-pass reuse allowed

#### Scenario: Staged declaration in place
- **WHEN** the helper runs without `--ref` and the declaration is staged but not committed
- **THEN** the helper reads the staged declaration

#### Scenario: Project opts out of reuse
- **WHEN** the declaration holds `reuse-practice-pass: false`
- **THEN** the declaration is valid and the helper never reuses a practice pass for it

### Requirement: An invalid declaration fails loudly
Any key other than `version`, `command`, `timeout` and `reuse-practice-pass`, a missing or wrong `version`, an empty `command` or a non-string element, an out-of-range `timeout`, a non-boolean `reuse-practice-pass`, or unparseable YAML SHALL make the declaration invalid, and the helper SHALL report `invalid-declaration` with the reason.

#### Scenario: Unknown key
- **WHEN** the file holds `version: 1`, a valid `command` and an extra key
- **THEN** the helper reports `invalid-declaration` with the reason

#### Scenario: Out-of-range timeout
- **WHEN** `timeout` is 0, negative, non-integer or above 3600
- **THEN** the declaration is invalid

#### Scenario: Non-boolean opt-out
- **WHEN** `reuse-practice-pass` is not `true` or `false`
- **THEN** the declaration is invalid

### Requirement: The helper reports one result record
The helper SHALL print one record stating `status` (`pass`, `reused`, `fail`, `none-declared` or `invalid-declaration`), the checked tree id, the declaration's SHA-256 digest, the exit code when one exists, the duration, a reason when not `pass`, and the last at most 40 lines or 4000 characters of combined output with control characters other than newline removed. It SHALL exit 0 for `pass`, `reused` and `none-declared`, and non-zero otherwise.

#### Scenario: Passing record
- **WHEN** the command passes
- **THEN** the record names the tree id and declaration digest and the helper exits 0

#### Scenario: Failing record
- **WHEN** the command fails
- **THEN** the record carries the capped, cleaned output tail and the helper exits non-zero

#### Scenario: Reused record
- **WHEN** the helper reuses a practice pass
- **THEN** the record has `status: reused`, the checked tree id, `reusedFrom` (the practice tree id) and the reason, runs no command, and the helper exits 0

#### Scenario: Reuse not applied
- **WHEN** `--practice` is given and the helper runs the check
- **THEN** the record also carries `reuse: {applied: false, reason}`

## ADDED Requirements

### Requirement: The helper reuses a matching practice pass
With `--ref <commit>` and `--practice <path>` naming a saved practice-archive JSON, the helper SHALL report `reused`, running nothing, only when the practice passed and its listing rebuilds its tree id, `T` and the declarations are unchanged, no declaration opts out, and only the change's archived evidence differs. Otherwise it SHALL run the check and name the first failed condition.

#### Scenario: Only evidence differs
- **WHEN** the practice check passed, `T` is unchanged, the digests match, and every path whose mode or blob differs from the practice `checkedTree` listing is `openspec/changes/archive/<YYYY-MM-DD>-<change>/evidence.md` or under that directory's `evidence/`, `<change>` being the practice JSON's change name
- **THEN** the record is `reused` with `reusedFrom` set to the practice tree id and no command runs

#### Scenario: Practice did not pass
- **WHEN** the practice `integrationCheck.status` is not `pass`
- **THEN** the helper runs the check and the record names `practice-not-passed`

#### Scenario: Target moved
- **WHEN** the first parent of `--ref` differs from the practice `targetCommit`
- **THEN** the helper runs the check and the record names `target-changed`

#### Scenario: Declaration changed
- **WHEN** the declaration digests differ from the practice run digests
- **THEN** the helper runs the check and the record names `declaration-changed`

#### Scenario: Other path differs
- **WHEN** any path outside the practice change's archived `evidence.md` and `evidence/` differs
- **THEN** the helper runs the check and the record names `tree-differs` with that path

#### Scenario: Project opted out
- **WHEN** a declaration sets `reuse-practice-pass: false`
- **THEN** the helper runs the check and the record names `opted-out`

#### Scenario: Practice file unusable
- **WHEN** the practice file is missing, unreadable or lacks the listing
- **THEN** the helper runs the check and the record names `practice-unreadable`

#### Scenario: Listing does not match the practice tree
- **WHEN** the practice `checkedTree` listing does not rebuild the practice `treeId`
- **THEN** the helper runs the check and the record names `practice-unverified`
