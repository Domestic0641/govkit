## Purpose

Qualify and operate the owner's preferred Phoenix service or MLflow fallback within a manageable single-operator footprint, preserving privacy, finite retention and recovery without assuming spare VPS capacity.

## ADDED Requirements

### Requirement: Candidate approval depends on all qualification gates

Phoenix SHALL be the preferred candidate and MLflow SHALL be the fallback if Phoenix fails qualification. Product selection SHALL require passing all six planned gates covering both-agent capture, project privacy, source-evidence integrity, useful views, VPS capacity/recovery and solo upkeep. Unresolved or inconclusive results SHALL NOT count as passes. The same gates SHALL apply to fallback, with failed observations preserved. Before fallback, qualification SHALL distinguish backend-specific from shared capture/policy/evidence failure; fallback SHALL proceed only where its different qualified composition can address the failure, without another repair allowance for the same shared mechanism. Qualification SHALL be performed during separately authorized execution using the predeclared workload, operating policy and finite repair/recheck limits. Product approval SHALL NOT constitute execution permission, formal Change Review or Human Acceptance.

#### Scenario: Preferred candidate passes every gate
- **WHEN** the qualified evidence shows Phoenix passes all six gates for the declared versions and operating envelope
- **THEN** the owner's conditional product selection is satisfied without another tool-choice approval, MLflow testing is unnecessary, and the retained delivery review/acceptance gates still apply

#### Scenario: Preferred candidate cannot satisfy a required gate
- **WHEN** Phoenix fails a gate after the allowed bounded repair or requires an excluded architectural expansion
- **THEN** its collection/server is stopped under the trial contract, its evidence is preserved, and MLflow is qualified sequentially against the same gates only where its qualified composition can address the recorded failure; unresolved shared defects return for decision without maintaining parallel backends

#### Scenario: Neither candidate qualifies
- **WHEN** both candidates fail or remain inconclusive after their allowed qualification attempts
- **THEN** the outcome remains unfinished and the agent returns the evidence for a new owner decision without reducing capture, dropping either agent, purchasing infrastructure or building a new platform

### Requirement: Deployment requires current host and version qualification

Before deployment, the operator SHALL establish exact component versions, ARM64 support, resource needs and capacity alongside existing services. Qualification SHALL cover the complete source/retry, database, log, backup and sequential restore footprint and a declared operating envelope. The existing bounded smoke SHALL include one representative deterministic retained-data case, a large permitted record, export/backup overlap and quota exhaustion with predeclared volume/ceiling calculations, without filling the host to its maximum or adding a benchmark. A historical snapshot SHALL NOT establish fitness. Insufficient capacity SHALL stop affected deployment without implicit service eviction, resize, swap or paid infrastructure. Only the explicitly planned fallback SHALL be eligible without another backend-selection decision.

#### Scenario: Existing workloads leave insufficient memory
- **WHEN** the pinned stack and required headroom do not fit the current VPS
- **THEN** deployment stops with capacity evidence, and the change remains unfinished pending a qualified owner decision

### Requirement: Service activation remains separately authorized and private

Deployment and collection SHALL require authority separate from planning. The deployed service SHALL use authenticated private or encrypted access, restricted internal service ports, protected credentials, bounded resources and an inspected egress policy. Synthetic qualification SHALL precede real-content collection. Project policy SHALL be checked before live activation.

#### Scenario: Plan is complete but deployment is not approved
- **WHEN** planning and Plan Review finish without deployment authority
- **THEN** no service, global hook, live collection setting, historical upload or paid experiment is started

#### Scenario: Access boundary fails
- **WHEN** a deployment exposes unapproved access or fails authentication/transport checks
- **THEN** collection remains disabled and the exposure must be resolved under the authorized deployment procedure

### Requirement: Unpaid self-hosted retention covers every retained copy

The deployment SHALL meet the selected finite retention policy without a paid feature dependency. Expiry/deletion SHALL cover retained source/retry records, selected-product trace stores and attachments, and backup generations. Archival SHALL NOT be represented as deletion. The operator SHALL declare original event-time or first-qualified-capture lifetime anchors, logical completion/deletion windows, backup-generation expiry and physical reclamation separately. Retry or restore SHALL NOT reset record lifetime. API deletion SHALL NOT be represented as immediate erasure of all historical physical copies. The operator SHALL verify completion and prevent retry/restore from resurrecting expired data. Unsupported deletion semantics SHALL block live activation rather than silently retain data indefinitely.

#### Scenario: Expired trace has queued updates and backup copies
- **WHEN** retention expires for a trace
- **THEN** its applicable copies expire under the declared policy, queued updates cannot recreate it, and backup handling records the remaining deletion window

#### Scenario: API deletion leaves required residue
- **WHEN** qualification cannot establish deletion from a store covered by the project policy
- **THEN** live activation stops and the policy or architecture returns for a qualified decision

### Requirement: Backups are restorable within declared objectives

The deployment SHALL use encrypted consistent backups with separately protected keys and explicit retention, recovery point and recovery time objectives. Before live collection, an isolated restore SHALL verify required databases, objects, manifests and configuration without resuming ingestion or external jobs. Current policy, revocation and deletion decisions SHALL be reconciled before restored content is served or resent, with collection disabled and original lifetime anchors preserved. The result SHALL record observed data loss and recovery time rather than assume backup success proves recoverability.

#### Scenario: Restore succeeds but exceeds the recovery objective
- **WHEN** a restored dataset is intact but recovery time or data loss exceeds the configured objective
- **THEN** the objective remains unmet and activation waits for remediation or an explicit qualified policy correction

#### Scenario: Current policy differs from the backup
- **WHEN** restore contains content collected under a policy that has since changed or been revoked
- **THEN** collection stays disabled and current policy/deletion decisions are applied before access or resend, without restarting the content lifetime

### Requirement: Operator can stop and recover without hidden destructive effects

The operating guide SHALL explain project opt-in/off, capacity limits, health/backlog, credential handling, retention, backup/restore, upgrades and rollback. Routine capture, retry, expiry and scheduled backup SHALL NOT require per-turn tagging or repeated manual transcript handling. Before substantial custom integration, material retained responsibility owners, demonstrated gaps/public boundaries, anticipated implementation/diagnosis effort and recurring burden SHALL be disclosed. Working targets SHALL be 30 minutes/month routine hands-on maintenance and one hour per normal planned upgrade/rollback, with qualitative owner assessment based on ascertained facts; these SHALL NOT become hard numerical passes or a proven future monthly rate. No hard implementation-hour limit is assumed. Material unapproved collector ownership, an additional service or recurring repair SHALL return for a concrete decision rather than be hidden by successful ingestion. Setup/off, upgrade/rollback and restore SHALL be rehearsed, with hands-on work separate from machine elapsed time, before final G1–G6 qualification and live activation. The existing finite qualification/repair limits SHALL remain in force. The recorded effort and remaining uncertainty SHALL support later solo-operation acceptance. Resource/health violations SHALL stop collection under the operating contract. Rollback SHALL NOT imply deleting volumes, rewriting Git/history, changing unrelated services or widening capture. A failed qualification or single-agent implementation SHALL NOT be presented as the full outcome.

#### Scenario: Collection harms existing agent service health
- **WHEN** the declared resource budget is exceeded or co-resident service health deteriorates
- **THEN** collection stops, authorized diagnostics preserve the failure, and normal use resumes only after the operating envelope is requalified

#### Scenario: Nominal automation requires recurring transcript repair
- **WHEN** routine capture or retries require the owner to move transcripts, tag every turn or manually reconcile queues
- **THEN** the solo-upkeep gate fails despite successful backend ingestion, and the burden cannot be hidden by calling the deployment lightweight

#### Scenario: Integration exceeds the approved maintenance boundary
- **WHEN** qualification needs material unapproved collector ownership, an additional service or recurring manual repair
- **THEN** successful ingestion alone does not pass solo upkeep, and the concrete responsibility and burden return for owner decision

#### Scenario: Operating rehearsal is incomplete
- **WHEN** setup/off, upgrade/rollback or restore rehearsal evidence is missing
- **THEN** final product qualification and live activation remain blocked even if ingestion and other technical checks pass
