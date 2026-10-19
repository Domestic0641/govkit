# Change Review

## Round 1: automatic first-delivery review

Preflight: delivery `0823a9d41c51001f459d9efbc0af1a28e8646682`, run base
`9879eb3eb6c899a30baeef33b5203e2ce6028bf4`; no prior delivery review baseline.
Coverage new: helper behavior, shell caller and documentation are known; code
and local-only tests pass; publication risk is bounded by unchanged integrate
checks. Complexity is one independent archive and one path union, both required
by D4/D2. Uncertainty: real publication remains pending. Changes are reversible
local source edits; direct proof uses real runtime and disposable Git. Isolated
Stage 1 selected for automatic new delivery.

Reviewer: `paseo-session: contained (pi-reviewer)`, session
`c356a32b-e177-4100-b377-8ceef7ff219e`; model-role planner/default,
ask-on-escalation; requested and independently observed
`claude-bridge/claude-opus-5-5`, low. Validation clean; cleanup and repository
post-check completed. Cannot detect pushes or external/other-branch writes.
Reviewer did not run tests or fully read plan/function context; presiding Stage 2
uses the complete reviewed plan and local checks to fill those specific gaps.

### Review Finding 1: path-union pipeline hides failure — accepted

The pipeline returns sort's status even if the producer exits. Implementation
correction: use Bash pipefail in both exact command copies and a negative test
for a merge with no qualified default parent. Preserve path semantics, command
scope checks and all existing fixtures. Rerun completion-lineage tests and
consistency checks. No requirement or plan change.

### Review Finding 2: second archive uses a different source — rejected

Direct inspection of `rehearse` shows the primary copy also copies working-tree
OpenSpec entries and the same change directory. Its index combines HEAD with
those synchronized specs/archive bytes. The second archive copies the identical
working inputs except replacing specs with T, as D4 requires. `--source-ref`
dispatches to separate `rehearseFromRef`, not this block. Thus no distinct delta
was identified. Preserved production input semantics; no correction required.

### Review Finding 3: comparison failure lacks phase marker — accepted

Preserve existing statuses per D4, but attach `specCombination` with failed
phase and status for second-archive failures. Add a focused failure case and
check help/procedure clarity. No new failure class or plan change.

Correction route: existing exact execution grant covers implementation-only
remediation in this session. Incoming Review-owned findings/evidence content is
qualified for the combined correction checkpoint. Preserve reviewed 0823a9d4;
use one linked execute-prefixed successor for corrections and these records.
No unrelated dirt or overlapping active delivery was found. Independent review
is not yet stable; Human Acceptance remains pending.
