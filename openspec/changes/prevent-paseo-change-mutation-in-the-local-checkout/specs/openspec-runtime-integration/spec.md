## ADDED Requirements

### Requirement: Ordinary preflight gates Paseo change mutation on an admitted placement

Ordinary existing-change preflight SHALL evaluate the fail-safe Paseo applicability probe and report its outcome in its structured result. When the probe reports Paseo evidence present, preflight SHALL require the admitted placement for the exact change, branch, checkpoint, and workspace: the run's current workspace is the one Paseo-owned workspace holding `change/<change-name>` at the qualified checkpoint, established through the shared admission placement comparison. The authoritative identity is the qualified change lineage rather than the state being validated: the change name comes from the preflight invocation, the branch is `change/<change-name>`, and the required checkpoint is that branch's qualified local or verified published tip. Preflight SHALL stop before the governed OpenSpec mutation when the admitted placement does not hold, including when the current workspace is the repository Local checkout holding the change branch, when the branch or checkpoint differs from the qualified identity, or when the qualified branch or checkpoint is unavailable. The gate proves the admitted placement; it does not prove that the canonical admission command executed, and no stored admission result is required. When the probe reports `not-paseo`, preflight SHALL report that outcome and continue without requiring a Paseo placement, leaving native Codex and Pi operation unchanged. To evaluate the placement and name an exact correction, the gate consumes read-only Paseo workspace facts; it SHALL introduce no registry, marker file, session store, or persisted admission record, SHALL add no required caller-supplied placement argument, and SHALL NOT invoke a Paseo mutating operation. Workspace admission itself SHALL NOT run change-relative OpenSpec status from repository Local before creating or recovering the destination workspace. It SHALL first qualify the branch and checkpoint from Git and publication facts, perform and verify placement, and only then run change-relative OpenSpec inspection from the destination. For an exact qualified published branch, reconstruction MAY establish the same-named local ref at that verified checkpoint and SHALL never derive it from the default branch. A degraded or failed Paseo status response SHALL NOT establish provider absence or provider-derived capability failure from its incomplete payload. Admission SHALL preserve the original diagnostic and MAY, only when the intended daemon endpoint is established as reachable, invoke public `paseo provider ls --json` through the same validated launcher and explicit daemon target. A successful structured result MAY replace only provider-availability evidence when it explicitly reports the selected provider enabled and available; it SHALL NOT replace daemon identity, reachability, version, workspace, or capability evidence. A failed, malformed, endpoint-ambiguous, missing-provider, disabled, or non-available fallback SHALL remain unavailable evidence and block. Bootstrap admission, which runs before the OpenSpec change exists, SHALL report the probe outcome and, when Paseo evidence is present, SHALL apply the same admitted-placement requirement to the proposed `change/<change-name>` branch and its qualified checkpoint before any scaffold is created; the repository Local checkout never satisfies it. A `not-paseo` bootstrap result reports the probe outcome and continues unchanged.

#### Scenario: Paseo evidence is present and the run holds the matching admitted placement

- **WHEN** the probe reports Paseo evidence present and the current workspace is the one Paseo-owned workspace for the named change at the qualified branch and checkpoint
- **THEN** preflight continues, reports the probe outcome, and reports the admitted placement it matched

#### Scenario: Paseo-hosted change mutation in the Local checkout is stopped

- **WHEN** the probe reports Paseo evidence present and the current workspace is the repository Local checkout holding the change branch
- **THEN** preflight stops before the governed mutation and reports the Local placement, the probe evidence, and the missing admitted placement

#### Scenario: An absent or mismatched admitted placement is stopped

- **WHEN** the probe reports Paseo evidence present and no admitted placement matches the exact change, branch, checkpoint, and workspace, including a different branch, a different checkpoint, or an unavailable qualified branch or checkpoint
- **THEN** preflight stops with the observed identity facts instead of admitting the mutation

#### Scenario: The exact placement correction is reported

- **WHEN** the probe reports Paseo evidence present, the current run is not in the admitted workspace, and exactly one qualified Paseo-owned workspace exists for the same branch and checkpoint
- **THEN** preflight stops and reports that exact workspace as the correction rather than asking the owner to reconstruct placement

#### Scenario: The gate proves placement and requires no admission record

- **WHEN** the probe reports Paseo evidence present and the run is in the admitted placement
- **THEN** preflight continues without requiring or persisting a record that the canonical admission command executed

#### Scenario: Native routes are unchanged

- **WHEN** the probe returns `not-paseo`
- **THEN** preflight reports that outcome and continues without requiring a Paseo placement or a Paseo placement change

#### Scenario: Paseo-hosted scaffold in the Local checkout is stopped

- **WHEN** bootstrap admission runs with Paseo evidence present and the current workspace is the repository Local checkout
- **THEN** preflight stops before the scaffold and reports the missing admitted placement for the proposed change branch

#### Scenario: Bootstrap continues from the qualified Paseo workspace

- **WHEN** bootstrap admission runs with Paseo evidence present and the current workspace is the one qualified Paseo-owned workspace holding the proposed `change/<change-name>` branch at its qualified checkpoint
- **THEN** preflight continues and permits the scaffold

#### Scenario: The gate adds no persistent state

- **WHEN** the gate runs in any outcome state
- **THEN** it invokes no Paseo mutating operation and creates no registry, marker file, session store, or persisted admission record

#### Scenario: Workspace reconstruction precedes change inspection

- **WHEN** the named change exists on the qualified branch but not in repository Local and its destination workspace is absent
- **THEN** admission qualifies and reconstructs the workspace before invoking change-relative OpenSpec status from that destination

#### Scenario: Published branch reconstruction preserves lineage

- **WHEN** the exact same-named published change branch and checkpoint are qualified but no local branch ref or workspace exists
- **THEN** reconstruction may establish that local ref at the verified published checkpoint and create the workspace without deriving any commit from the default branch

#### Scenario: Public provider fallback recovers unavailable status detail

- **WHEN** Paseo reports the intended daemon endpoint reachable but status detail remains incomplete after its bounded retry, and `provider ls --json` through the same launcher and target succeeds with the selected provider enabled and available
- **THEN** admission preserves the status diagnostic, uses the public result only for provider availability, suppresses conclusions from the degraded provider list, and continues only when every other required admission fact is available

#### Scenario: Unreliable provider fallback remains unavailable evidence

- **WHEN** status detail remains incomplete and the public provider fallback fails, is malformed or endpoint-ambiguous, omits the selected provider, or reports it disabled or non-available
- **THEN** admission blocks with unavailable evidence and the original diagnostic without asserting provider absence from the degraded status payload
