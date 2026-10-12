## REMOVED Requirements

### Requirement: Target evidence is available through pure on-demand observation
**Reason**: Its retained fetched-ref and branch-only inventory semantics conflict with local-only discovery.
**Migration**: Use Local target evidence is available through pure on-demand observation; valid pure-output, authority, ambiguity, archive and freshness scenarios are preserved there.

### Requirement: Target acquisition is concise and branch-aware
**Reason**: Fetched-tree discovery is replaced by present checkout discovery.
**Migration**: Use Target acquisition is concise and checkout-aware; retain titles, grouping, deduplication, archive conflicts and incomplete-coverage protections within local scope.

## ADDED Requirements

### Requirement: Local target evidence is available through pure on-demand observation

target.catalog SHALL be available through the pure read-only utility actions facts --fact target.catalog [--json], using current facts.yaml, existing collector/validator and target-catalog presenter. It SHALL create no semantic state/determination/preparation/session append/network, select no target and grant no owner authority/readiness/lifecycle admission. Establish and all continuation actions SHALL NOT unconditionally deliver the catalog. Exact owner-named kind/identity need not retrieve the full candidate list solely to repeat identity; unclear spelling/kind/identity, material new-versus-existing or archive/source coverage MAY require on-demand evidence. Candidates and locations remain evidence, not intent. Failed/incomplete/conflicting/archived source evidence SHALL preserve existing truthful limitations and archive protections, not absence/newness or resurrection. New/existing remains derived, never stored in the frame. Current native GOVERNED submission SHALL independently recollect/qualify current selected target/entry/archive/source evidence and recheck selected-target stability regardless of prior model lookup. Existing available-worktree grouping, local default placement, title/audit and source-coverage safeguards SHALL remain within the checked-out-only contract. Unchecked-out branch/ref trees SHALL NOT supply ordinary targets. Readable text SHALL support ordinary active-candidate/kind/placement discovery and concise coverage warnings, omitting archive-only/archived-conflict rows without claiming full conflict/provenance disclosure. Structured JSON SHALL retain detailed archive-only/active-archive-conflict/source provenance and coverage evidence. Material archive/conflict/source-audit decisions SHALL use the structured output; collection and presentation SHALL reuse existing owners without a new index or catalog platform.

#### Scenario: Similar names across kinds
- **WHEN** one reference could identify a roadmap and change
- **THEN** the ordinary procedure retrieves pure target evidence and asks the owner without branch-based tie breaking

#### Scenario: Branch differs from owner target
- **WHEN** the owner names roadmap while branch suggests change foo
- **THEN** foo remains candidate evidence and cannot override owner target

#### Scenario: New and existing all target kinds
- **WHEN** qualified inspected sources establish presence or absence of selected roadmap/change/improvement
- **THEN** the agent derives existence for compatible entry and does not persist it

#### Scenario: Branch-only target is not locally available
- **WHEN** selected identity exists only on an unchecked-out relevant branch
- **THEN** local inventory omits it, reports the local-only limit and does not claim global absence or authorize duplicate creation

#### Scenario: Incomplete or archived coverage
- **WHEN** a relevant source is failed/uninspected or archive identity conflicts
- **THEN** absence is not asserted; the limitation is resolved narrowly or acquisition stops

#### Scenario: Exact owner-named target
- **WHEN** authentic owner direction identifies exact target kind and identity with no material discovery ambiguity
- **THEN** Establish/selected Continue need not retrieve or display the complete catalog solely to repeat that identity, while submitted GOVERNED still performs current native qualification before success

#### Scenario: Pure target lookup
- **WHEN** actions facts --fact target.catalog is invoked with or without --json
- **THEN** existing collector/validator/presenter returns repository evidence and coverage limitations without state/preparation/session append/network or authority

#### Scenario: New versus existing needs evidence
- **WHEN** owner intent names a target whose new/existing status materially affects its interpretation
- **THEN** the model retrieves target evidence or asks the owner, while complete GOVERNED submission independently validates current existence/entry evidence

#### Scenario: Prior lookup does not qualify submission
- **WHEN** target evidence was looked up earlier and a GOVERNED determination is submitted
- **THEN** native validation recollects current evidence and selected-target stability instead of treating lookup as authority or a preparation token

#### Scenario: Readable discovery and structured audit have distinct responsibilities
- **WHEN** target.catalog contains ordinary active candidates, archive-only or archived-conflict rows and detailed source coverage
- **THEN** readable output supplies ordinary candidate discovery and concise warnings without promising every archive/conflict/provenance detail
- **AND** JSON retains detailed archive/conflict/source evidence and limitations for decisions materially depending on those facts
- **AND** either form remains pure evidence with no state, owner authority or admission

### Requirement: Target acquisition is concise and checkout-aware

Acquisition SHALL group unarchived targets by kind, deduplicate by kind/identity and inspect canonical markers in present qualified same-repository worktrees only, without unchecked-out ref enumeration, fetching or worktree mutation. Audit-only descriptive titles SHALL come from the same revision as the marker, with identity-only fallback and no generated summaries or mandatory metadata. Ordinary output SHALL omit titles, all archived rows including archived conflict rows, repeated conflict instructions and successful per-source coverage tables. Bug/feature grouping SHALL follow canonical packet paths. Own-branch labels SHALL appear only with inspected default-branch absence and own-branch presence; missing default evidence SHALL be a limitation, not assumed absence. Archive evidence SHALL remain available for narrow named-target qualification; active/archive conflicts SHALL remain explicit in structured audit and named-target qualification and SHALL NOT silently resurrect an archived target. Failed scans SHALL preserve limitations and SHALL NOT establish absence.

#### Scenario: Target exists only on an unchecked-out fetched branch
- **WHEN** a canonical marker exists only in an already-fetched remote-tracking tree without a present checkout
- **THEN** local acquisition does not list it and makes no global absence, creation or checkout-authority claim

#### Scenario: Stale branch contains an archived identity
- **WHEN** active branch evidence conflicts with archive evidence
- **THEN** the audit preserves the conflict, archived effective-status rows stay out of the list, and narrow qualification preserves the archive restriction rather than treating the identity as new

#### Scenario: Ordinary acquisition contains many archives
- **WHEN** repository archive markers greatly outnumber active targets
- **THEN** ordinary instructions list only unarchived candidates and conflicts, with full evidence available for owner inspection

### Requirement: Named checked-out target qualification avoids unrelated inventory
A complete exact owner-named GOVERNED target submission SHALL obtain current selected local target, archive, entry, source and placement evidence and required consistency rechecks without constructing an unrelated full target catalog or enumerating unchecked-out refs. Per-invocation immutable observations SHALL be shared while their dependencies remain applicable; mutable consequential facts SHALL still be rechecked. Ordinary compatible continuation SHALL retain its cheap core and require no GitHub, full catalog, unsolicited OpenSpec readiness or extra owner prompt. Discovery ambiguity SHALL use pure on-demand local evidence or owner clarification, never an authority shortcut.

#### Scenario: Existing named local target
- **WHEN** a sufficiently authorized submission names an exact checked-out target
- **THEN** only necessary local source/placement observations and rechecks are collected with unchanged native/source/entry restrictions

#### Scenario: Ordinary compatible continuation
- **WHEN** current bound mode/frame remains applicable
- **THEN** one applicable invocation uses the cheap core with zero creation-scan calls and no full inventory

#### Scenario: Selected evidence changes
- **WHEN** a selected source or placement changes before success
- **THEN** validation refuses stale evidence regardless of any performance saving

## MODIFIED Requirements

### Requirement: CLI-derived target kind retains independent qualification

Entry-derived kind SHALL use the existing finite native compatibility contract, normalizing new/existing change classes without establishing target existence or lifecycle eligibility. Strict semantic validation, current selected-source qualification, native entry resolution, archive/source restrictions, selected-target stability, source/session/worktree correlation and ordinary input/result protections SHALL remain independently applicable to flag submission. Syntactic validity SHALL NOT grant owner permission or workflow admission.

#### Scenario: Derived kind is not target existence
- **WHEN** syntactically valid governed flags identify a target and entry
- **THEN** current repository evidence independently qualifies existence/newness/archive/source and target-entry compatibility before validation succeeds

#### Scenario: Stale source or incompatible target refuses
- **WHEN** flag-derived input follows stale delivered instructions or current selected evidence changes or entry is incompatible
- **THEN** existing native source/target/stability safeguards refuse without accepting the flags as authority
