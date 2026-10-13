## REMOVED Requirements

### Requirement: Local target coverage and truthful branch placement
**Reason**: Replaced by checked-out-only discovery; unchecked-out ref trees are no longer routine target sources.
**Migration**: Use Local checked-out target coverage. Existing available-worktree, uncommitted-marker, archive, coverage and branch protections remain; fetch/checkout is a separately authorized route, never automatic.

### Requirement: Compact representative target placement
**Reason**: Default/ref and remote-only representative fallbacks contradict checked-out-only inventory.
**Migration**: Use Compact checked-out target placement. Remote-only candidates require a qualified reuse/checkout decision outside routine discovery.

## ADDED Requirements

### Requirement: Local checked-out target coverage
Routine target discovery and qualification SHALL inspect the current checkout and present, qualified Git-registered same-repository worktrees, including uncommitted canonical markers, without enumerating unchecked-out local branches or fetched remote-tracking trees, fetching or mutating worktrees. A local ref or a missing registered checkout SHALL NOT establish target availability. Unsafe, unreadable or foreign listed checkouts SHALL make coverage explicitly incomplete; roots proven absent SHALL be noted as absent, not captured. Selected-target archive and source/placement stability checks SHALL retain the same local scope and required source freshness. Local absence SHALL NOT be described as absence everywhere.

Provenance SHALL retain source root, marker path, observed branch and applicable source binding. Duplicate identities SHALL merge without losing active/archive conflicts or title ownership. Archive-only and active/archive conflicts observed within qualified local checkout scope SHALL retain existing owning-route restrictions. Qualification SHALL not claim an unobserved archived identity is absent elsewhere. Local-only acquisition or successful qualification SHALL not substitute for the receiving workflow’s independent current placement, source, archive, permission or lifecycle checks.

#### Scenario: Uncommitted target in another local checkout
- **WHEN** another present qualified worktree contains an uncommitted canonical marker, including a space-path or detached checkout
- **THEN** it appears once with actual root/path/branch provenance and no fetch or file mutation

#### Scenario: Missing or unsafe listed worktree
- **WHEN** a registered checkout is absent, unsafe, foreign or unreadable
- **THEN** actual absent or incomplete coverage is reported; necessary selected-target checks fail closed on unavailable evidence and no placement or absence is invented

#### Scenario: Target on a noncanonical checked-out branch
- **WHEN** a target is found in a present checkout but not confirmed in a checked-out default source
- **THEN** the observed branch is labelled and detached or unknown placement remains explicit

#### Scenario: Unchecked-out refs contain targets
- **WHEN** an identity exists only on a local branch or fetched remote-tracking ref without a present qualified checkout
- **THEN** it is omitted from ordinary inventory without claiming global nonexistence, recreating it or authorizing checkout

#### Scenario: Selected source changes before validation
- **WHEN** the selected target's source, branch, checkout or archive evidence changes between observation and submission
- **THEN** affected validation refuses stale evidence while unrelated target changes do not force a full inventory

#### Scenario: Local active and archived sources conflict
- **WHEN** qualified inspected local sources contain both active and archived markers for one identity
- **THEN** structured evidence retains the conflict and qualification does not resurrect the identity

#### Scenario: Archive exists only outside local checkout scope
- **WHEN** an externally arranged fixture contains a local active marker and an archived counterpart only on an unchecked-out ref outside local acquisition
- **THEN** ordinary acquisition makes no global absence or archive-clearance assertion, does not inspect or fetch that ref, and retains independent receiving-workflow admission
- **AND** creation, if proposed, independently requires remote duplicate admission; local output does not claim to have observed the hidden archive

### Requirement: Compact checked-out target placement
Ordinary output SHALL list each eligible target once. Confirmed presence in an inspected present default checkout SHALL be unlabelled; otherwise one evidenced own checked-out branch or deterministic present local fallback SHALL represent it. Detached and unknown placement SHALL be distinguished and missing default coverage SHALL be stated once. Unchecked-out origin/local copies SHALL not appear as fallback locations. Full observed local sources, titles, archive conflicts and coverage SHALL remain in structured audit; representative labels SHALL imply neither uniqueness nor authority. The legend SHALL explain Bugs/Features as improvement proposals and brackets as observed branches without repetitive coverage prose.

#### Scenario: Target shared with checked-out default
- **WHEN** a target exists in an inspected default checkout and other checkouts
- **THEN** one unlabelled row appears and all observed sources remain in audit

#### Scenario: Several local checkouts share one target
- **WHEN** multiple present local sources contain one identity
- **THEN** one preferred observed label appears without duplicate copies or a claim of unique placement

#### Scenario: Only unchecked-out remote location exists
- **WHEN** only a fetched remote tree contains the target
- **THEN** ordinary local inventory omits it and states its local-only limit rather than presenting a remote location as available

### Requirement: Native failure diagnostics preserve bounded observed causes
The native confirmation wrapper SHALL preserve a safe bounded diagnosis before private transport cleanup when discovery, verification or recording fails. It SHALL distinguish positively established failure phase/cause, abort versus timeout, attempt/completion presence or unknown status and applicable call correlation. Missing, multiple, invalid or mismatched evidence SHALL remain unresolved where effect or association cannot be proved. It SHALL NOT infer absence of effects from empty effects, raw exit status or a diagnostic code, expose arbitrary raw exceptions, private transcripts, credentials or indefinite transport retention, replay uncertain effects or reuse obsolete state. Valid semantic results SHALL remain distinct from uncertain later recording and unknown durability. The Bash timeout parameter SHALL be described and forwarded in Pi SDK seconds without silent conversion or changed SDK behavior.

#### Scenario: Abort before and after attempt
- **WHEN** native cancellation occurs before any positively absent attempt or after qualified attempt evidence appears
- **THEN** available observations distinguish those states, unknown discovery remains unknown and possible serving after attempt remains safely unresolved

#### Scenario: SDK timeout occurs
- **WHEN** native Bash expires its numeric timeout
- **THEN** the diagnostic identifies positively observed timeout separately from cancellation and the supplied value retains seconds semantics

#### Scenario: Completion evidence is missing multiple invalid or mismatched
- **WHEN** the wrapper positively observes one of those verifier failures
- **THEN** it returns that bounded cause where established, retains uncertainty, correlates only qualified facts and cleans private transport without replay

#### Scenario: Valid result has uncertain recording
- **WHEN** semantic validation succeeds but later append, association or durability is uncertain
- **THEN** the known validated result is retained separately from recording uncertainty and neither successful durable history nor reusable old state is invented

#### Scenario: Exception contains sensitive text
- **WHEN** a failure contains private paths, credentials or transcript content
- **THEN** only declared safe phase/cause facts survive cleanup and sensitive raw text is not retained as diagnosis

## MODIFIED Requirements

### Requirement: CLI input recovery is useful and effect-qualified

Finite CLI input refusal, including pure inspection syntax, SHALL identify the rejected or missing option, accepted values and a valid example without exposing provenance. Displayed mode case variants SHALL normalize to canonical lowercase while unknown/whitespace/duplicate/forbidden/schema/bounds checks remain strict. Only positively established parser-stage rejection before semantic serving/invocation-record/native-append request MAY permit a corrected-input submission under still-sufficient permission. Empty effects or a code alone SHALL NOT prove safe retry. Prior automatic delivery effects SHALL remain distinct from the rejected CLI invocation. Generic, partial, uncertain or lost-effect outcomes SHALL prohibit blind replay and allow narrow diagnostic inspection while dependent work remains stopped. No general recovery engine, persistent store or authority shortcut SHALL be introduced.

#### Scenario: Displayed mode and strict malformed input
- **WHEN** a displayed uppercase mode or malformed/unknown/whitespace mode is supplied
- **THEN** supported case spelling normalizes, malformed input refuses and diagnostics list canonical accepted modes without weakening validation

#### Scenario: Proven pre-effect rejection
- **WHEN** the supported CLI path rejects finite input before semantic serving or native invocation/append creation
- **THEN** the outcome explicitly limits its no-effect claim to that CLI attempt and permits only a corrected sufficiently authorized input, not replay or inferred answer authority

#### Scenario: Partial or uncertain outcome
- **WHEN** validation/serving/recording or transport has partial or uncertain effects
- **THEN** actual known outcome is retained, dependent work stops and narrow diagnosis may proceed without blindly replaying effects

#### Scenario: Harmless inspection refusal preserves qualified frame
- **WHEN** an inspection parser positively rejects input before semantic serving, invocation recording or native append request
- **THEN** the typed failure names rejected syntax and a supported correction, limits no-effect assurance to that attempt and does not imply invalidity of otherwise qualified prior state

### Requirement: Every failure states its fix
Every failure the CLI prints SHALL include a `fix` line naming the exact next
command or decision. A finite command-owned failure/fix table SHALL supply prescriptive fixes and known-outcome diagnostics through shared rendering. A failed routing, validation or serving operation SHALL return typed status:error, code, diagnostic, knownOutcome, fix and actual write-effect outcomes; it SHALL NOT select a semantic recovery action solely to render failure text or claim successful delivery from an error. A later recording failure SHALL remain a side-effect outcome and SHALL NOT erase a validated determination or successfully served action. A broken-manifest bootstrap SHALL stop dependent work and state only actual known effects. Any other coded failure SHALL keep its code and
receive a general fix that says to report it and not to retry blindly or
loosen file protections; an uncoded exception SHALL be reported as
`internal-error` with that general fix. Every operation and the actions namespace SHALL accept `--help` without semantic effects,
typed Establish arguments SHALL remain the sole public submission interface, and printed commands SHALL name the
repository-root launcher.

#### Scenario: A judgment does not match the printed shape
- **WHEN** the submitted JSON has an unknown field or lacks a required one
- **THEN** the failure keeps `establishment-schema-invalid` and its fix says to submit exactly the semantic fields shown in the instruction's example

#### Scenario: The agent uses typed submission arguments
- **WHEN** the agent runs establishment with typed mode/frame flags
- **THEN** the command constructs and validates the bounded semantic object without a second public stdin submission interface

#### Scenario: Actions namespace help
- **WHEN** `./osgk actions --help` is requested
- **THEN** accurate namespace command help succeeds with exit zero and no semantic determination or recording effects
