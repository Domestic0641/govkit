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

Alongside that upstream composition, Initiation SHALL apply the complete shared
research and decision standard proportionally when facts, ambiguity, risks, or
competing approaches can materially affect the problem definition, objective,
architecture, sequence, scope, change boundary, or proof of success. It SHALL
let the planning question and that standard determine the best proportional
course, which may include project inspection, project evidence, external
research, alternatives, consequential questions, or no further research. When
operational evidence may be relevant, Initiation SHALL consult applicable
project instructions and documentation to identify available authorized
sources rather than assuming or inventorying them. Research and evidence SHALL
remain inputs rather than authority and SHALL grant no new permission to
access, collect, retain, or expose project data.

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

#### Scenario: Research follows the planning question

- **WHEN** research can materially affect a planning decision
- **THEN** initiation applies the complete shared research method alongside the selected OpenSpec workflow and selects the best proportional course for the question

#### Scenario: Available operational evidence is project-defined

- **WHEN** operational evidence may materially affect a planning decision
- **THEN** initiation consults applicable project instructions and documentation to identify available authorized sources before selecting relevant evidence without assuming access or requiring an inventory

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
