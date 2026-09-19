## ADDED Requirements

### Requirement: Ordinary preflight gates Paseo change mutation on an admitted placement

Ordinary existing-change preflight SHALL evaluate the fail-safe Paseo applicability probe and report its outcome in its structured result. When the probe reports Paseo evidence present, preflight SHALL require an admission for the exact change, branch, checkpoint, and workspace: the run's current workspace is the one Paseo-owned workspace whose branch is `change/<change-name>` at the required checkpoint, established through the canonical shared admission decision. Preflight SHALL stop before the governed OpenSpec mutation when no such admission holds, including when the current workspace is the repository Local checkout holding the change branch, when the branch or checkpoint differs from the required identity, or when the required checkpoint is unavailable. When the probe reports `not-paseo`, preflight SHALL report that outcome and continue without requiring a Paseo admission, leaving native Codex and Pi operation unchanged. The gate SHALL introduce no registry, marker file, session store, or persisted admission record, SHALL add no required caller-supplied placement argument, and SHALL NOT invoke a Paseo mutating operation. Bootstrap admission, which runs before the change exists, SHALL report the probe outcome and require no change-bound admission.

#### Scenario: Paseo evidence is present and the run holds the matching admission

- **WHEN** the probe reports Paseo evidence present and the current workspace is the one Paseo-owned workspace for the named change at the required branch and checkpoint
- **THEN** preflight continues, reports the probe outcome, and reports the admitted placement it matched

#### Scenario: Paseo-hosted change mutation in the Local checkout is stopped

- **WHEN** the probe reports Paseo evidence present and the current workspace is the repository Local checkout holding the change branch
- **THEN** preflight stops before the governed mutation and reports the Local placement, the probe evidence, and the missing admission

#### Scenario: An absent or mismatched admission is stopped

- **WHEN** the probe reports Paseo evidence present and no admission matches the exact change, branch, checkpoint, and workspace, including a different branch, a different checkpoint, or an unavailable required checkpoint
- **THEN** preflight stops with the observed identity facts instead of admitting the mutation

#### Scenario: The exact placement correction is reported

- **WHEN** the probe reports Paseo evidence present, the current run is not in the admitted workspace, and exactly one qualified Paseo-owned workspace exists for the same branch and checkpoint
- **THEN** preflight stops and reports that exact workspace as the correction rather than asking the owner to reconstruct placement

#### Scenario: Native routes are unchanged

- **WHEN** the probe returns `not-paseo`
- **THEN** preflight reports that outcome and continues without requiring a Paseo admission or a Paseo placement

#### Scenario: Bootstrap admission requires no change-bound admission

- **WHEN** preflight runs in bootstrap mode before the proposed change exists
- **THEN** it reports the probe outcome and requires no change-bound admission

#### Scenario: The gate adds no persistent state

- **WHEN** the gate runs in any outcome state
- **THEN** it invokes no Paseo mutating operation and creates no registry, marker file, session store, or persisted admission record
