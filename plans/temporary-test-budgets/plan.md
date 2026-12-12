# Plan: temporary-test-budgets

Items: temporary-test-budgets
Risk: low: Reversible limits delay warnings but keep every check.
Openness: low: Both values and restoration point specified.
Reach: low: Only this project configuration changes.

## Parts affected
- `govkit.yaml`: temporary per-file and suite budgets until in-memory testing lands; restoration is a separate edit · used by: project checks
- Evidence read: approved item examples (125 s file, 288 s suite) and current settings (60 s and 180 s).

## Actions that need a yes
- none: branch-local settings only.

## Kit text proof
not applicable: no kit text changes

## Tasks

### 1. Raise the two temporary test budgets
Realizes: temporary-test-budgets
Read: `govkit.yaml`
Actions: none
- 1.1 `govkit.yaml`: check.file_limit is 150 and check.timeout is 360, with all other bytes unchanged.
Proof: `git show HEAD:govkit.yaml | perl -pe 's/^  timeout: 180$/  timeout: 360/;s/^  file_limit: 60$/  file_limit: 150/' | cmp - govkit.yaml` exits zero before commit.
Where: a worker
Profile: cheap-executor: mechanical replacement verified by byte comparison.
