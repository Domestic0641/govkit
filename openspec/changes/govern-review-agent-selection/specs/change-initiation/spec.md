## ADDED Requirements

### Requirement: New-change initiation uses two-stage runtime admission

Change Initiate MUST run a bootstrap-safe exact-version preflight before
creating a not-yet-existing change. That admission MUST validate the global
OpenSpec executable, exact required version, repository health, required
commands, and selected schema contracts without calling change Status,
artifact Instructions, or another operation that requires the change to
exist.

Only after bootstrap admission succeeds MAY Change Initiate create the initial
change scaffold. It MUST then run the ordinary change-specific exact-version
preflight immediately, before writing proposal, specs, design, tasks, or other
planning artifacts. Bootstrap admission MUST NOT replace or weaken the normal
preflight for an existing change.

#### Scenario: New change does not exist yet

- **WHEN** Change Initiate targets an unused valid change name
- **THEN** bootstrap admission checks the exact runtime and schema contract
  without calling Status for that name

#### Scenario: Bootstrap admission succeeds

- **WHEN** all bootstrap checks pass for a not-yet-created change
- **THEN** Change Initiate may create only the initial scaffold and then runs
  ordinary change-specific preflight

#### Scenario: Bootstrap admission fails

- **WHEN** the runtime version, repository health, required commands, or schema
  contract fails bootstrap admission
- **THEN** Change Initiate stops without creating the change scaffold

#### Scenario: Ordinary preflight fails after scaffolding

- **WHEN** the scaffold exists but ordinary change-specific preflight fails
- **THEN** Change Initiate stops before planning-artifact mutation and reports
  the exact failure

#### Scenario: Upstream scaffold rejects the proposed name

- **WHEN** bootstrap admission passes but `openspec new change` rejects the
  proposed name
- **THEN** Change Initiate reports the upstream diagnostic and stops without
  artifact mutation or an unauthorized renamed retry

## MODIFIED Requirements

### Requirement: Adaptive upstream planning workflow

Initiation SHALL use the exact-version- and contract-preflighted OpenSpec
runtime's status and artifact instructions and separate exploration from
artifact-generation cadence. Every new target SHALL first pass bootstrap
admission, use upstream New only to create its scaffold, and pass ordinary
existing-change admission before any planning artifact is written. After that
admission, Initiation SHALL follow Propose's complete-plan artifact cadence for
a clear new change, use Explore when consequential ambiguity can change the
plan, use Continue when an artifact-level decision can change downstream
artifacts, and use Fast-forward when a partial plan has a clear remainder.

Initiation SHALL use schema-reported concrete paths and action context and
SHALL treat `isPlanningComplete` as the canonical planning-completion field.
For a change that preserves every accepted behavior contract, initiation MAY
set `skip_specs: true` only after recording the no-spec rationale and SHALL
create no delta files. If requirements change or remain uncertain, it SHALL
omit or remove that marker and create the required deltas. Once the first plan
is complete, later reassessment of that classification belongs to Change Update
and Plan Review rather than silent initiation edits.

Every route SHALL read completed dependencies, apply current project context
and artifact rules without copying them as boilerplate, create or explicitly
skip every Apply-required artifact according to valid metadata, reconcile
feedback across affected artifacts, and reach the same complete-plan quality
gate without ceremonial intermediate stops.

#### Scenario: Clear plan uses the default route

- **WHEN** outcome, boundaries, architecture, and proof are already resolved
- **THEN** initiation performs two-stage admission and follows the complete-
  plan artifact route, internally checking every schema-reported artifact
  before handoff

#### Scenario: Exploration resolves uncertainty

- **WHEN** Explore resolves the material questions and no artifact-level decision remains
- **THEN** initiation may use the complete-plan route rather than imposing incremental generation

#### Scenario: Artifact decision has value

- **WHEN** a consequential decision must be settled before downstream artifacts can be correct
- **THEN** initiation uses an incremental route and returns control only for that material decision

#### Scenario: Remaining artifacts become clear

- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate

#### Scenario: Behavior-preserving work skips specs

- **WHEN** the qualified outcome changes implementation or documentation but no accepted behavior contract
- **THEN** initiation records the rationale, sets valid `skip_specs: true`, and treats the schema-reported skipped specs artifact as satisfied without creating delta files

#### Scenario: Spec impact is discovered after skipping

- **WHEN** planning before first-plan completion establishes that an accepted requirement or scenario changes
- **THEN** initiation removes `skip_specs`, creates coherent delta specifications, and revalidates the complete plan

#### Scenario: Spec impact changes after first-plan completion

- **WHEN** feedback or later evidence changes the spec-impact classification of a complete plan
- **THEN** initiation does not mutate the completed plan and the correction routes through Change Update and Plan Review

#### Scenario: Planning graph reports completion

- **WHEN** every Apply-required artifact is `done` or validly `skipped` and `isPlanningComplete` is true
- **THEN** initiation may prepare the complete first-plan packet without inferring completion from familiar filenames

### Requirement: Initiation creates the first complete plan and delegates later edits

Change Initiate SHALL explicitly select and follow the applicable installed
upstream planning workflow: `openspec-explore` for required pre-authoring
exploration; bootstrap admission, the scaffold step from `openspec-new-change`,
ordinary admission, and the remaining `openspec-propose` artifact mechanics by
default for a new one-pass complete plan; `openspec-continue-change` for an
existing incomplete artifact set; or item-by-item `openspec-continue-change`
after the admitted scaffold only when the owner explicitly requests that route
or confirms it after the agent explains why material uncertainty makes
intermediate artifact review useful. Those upstream workflows SHALL own their
artifact mechanics. Initiation SHALL own target qualification, initial planning
authority, the two admission gates, standards, validation, freeze, working
commit, and handoff, but SHALL NOT own or perform independent review. Once the
first complete plan exists, Initiation SHALL automatically hand its frozen
provisional tree to Plan Review and become terminal for that change. Any later
planning-artifact edit SHALL use Change Update, including feedback received in
the same session.

#### Scenario: Initial artifacts do not exist

- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation performs bootstrap admission, creates only the upstream
  scaffold, performs ordinary admission, and follows the complete-plan
  artifact route unless the owner confirmed item-by-item continuation

#### Scenario: Ambiguity may benefit from intermediate owner review

- **WHEN** material uncertainty makes review of one artifact useful before later artifacts are created
- **THEN** Initiation explains why, asks the owner to confirm item-by-item planning, and uses the complete-plan route if that exceptional cadence is not confirmed

#### Scenario: Human feedback arrives after completion

- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update before returning automatically to Plan Review

#### Scenario: First plan becomes complete

- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit and hands it automatically to Plan Review Preflight, which selects context-integrated or isolated Stage 1 under the proportional shared routing rules
