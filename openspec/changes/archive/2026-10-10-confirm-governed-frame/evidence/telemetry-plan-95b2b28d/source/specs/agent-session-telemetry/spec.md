## Purpose

Let opted-in projects inspect Pi and Codex activity, whole-outcome effort and selected review evidence while preserving source identity, privacy and the limits of observation independently of the chosen analysis backend.

## ADDED Requirements

### Requirement: Both actual agents work in the owner's orchestration environment

The integration SHALL support the owner's actual Pi coding agent and Codex, including their normal Paseo-launched and resumed sessions. It SHALL prefer public agent events, hooks or source records without requiring a Paseo telemetry relay or code modification. Support for a similarly named agent SHALL NOT establish compatibility. Available required observations SHALL NOT be omitted merely to qualify one agent or backend. Missing orchestration-only relationships SHALL carry a source limitation rather than fabricated parentage.

#### Scenario: One agent passes and the other does not
- **WHEN** a candidate captures Codex correctly but its integration with the owner's Pi distribution fails or remains unqualified
- **THEN** the two-agent compatibility gate does not pass and the candidate cannot be approved for the complete outcome

#### Scenario: Direct use passes but normal orchestration loses final records
- **WHEN** standalone agent capture passes but a normal Paseo-launched or resumed session loses available final-turn or tool records
- **THEN** compatibility remains failed until the supported agent integration resolves the gap, without assuming permission to modify Paseo

### Requirement: Project policy controls optional collection

Collection SHALL remain disabled without explicit project opt-in. Each project SHALL choose content mode and finite source, backend, and backup retention. Full-detail collection SHALL be a project choice, not a mandatory kit default. Every read, send, retry, delegated-session capture, and final flush SHALL honor the current policy and verified project/worktree identity. Installation and upgrade SHALL NOT enable hooks, services, global configuration, collection, or historical upload.

#### Scenario: Global enablement conflicts with an excluded project
- **WHEN** global plugin settings enable tracing but the current project has no valid opt-in
- **THEN** the integration copies and sends no session content and reports collection as disabled

#### Scenario: Project revokes collection
- **WHEN** an opted-in project disables collection while records are queued
- **THEN** new reads and sends stop, queued records cannot upload later under the old permission, and retained data remains subject to the explicit deletion policy

#### Scenario: New opt-in has historical source files
- **WHEN** a project enables collection
- **THEN** the collector starts at a recorded new cutoff and does not upload pre-opt-in records without separate historical-upload authority

### Requirement: Credential protection precedes telemetry persistence and transport

The integration SHALL exclude credentials from new retained telemetry, transmitted observations, exports, and diagnostics. It SHALL apply content policy and credential filtering before making telemetry copies, preserve non-sensitive omission reasons, and withhold records whose permitted treatment is unresolved. Metadata mode SHALL exclude message bodies, tool arguments/results, private settings, and free-form sensitive content. Native harness files SHALL remain harness-owned and SHALL NOT be represented as credential-free originals.

#### Scenario: Tool output contains credentials
- **WHEN** a tool result includes a recognized credential or an approved secret value
- **THEN** the telemetry derivative removes that value before storage or upload and records filtering without repeating the value in diagnostics

#### Scenario: Input class cannot be safely filtered
- **WHEN** a record or attachment cannot be qualified under the selected policy
- **THEN** affected content is withheld, the coverage gap is visible, and the integration does not claim complete capture of that content

### Requirement: Capture preserves observable activity and its limits

For permitted records the integration SHALL preserve observable messages, tool inputs/results, failures, native session and delegated-agent relationships, model/settings, token usage, and timing when available. It SHALL identify missing, unknown, filtered, truncated, interrupted, and incomplete data explicitly. It SHALL NOT claim access to hidden reasoning, unobserved child activity, unavailable usage, or omitted source content. A final completed turn SHALL be collected without requiring another user prompt before full-session capture is claimed.

#### Scenario: Final turn has no later prompt
- **WHEN** a session completes its final turn and the owner sends no further message
- **THEN** the supported finalization path captures it, or the session remains explicitly incomplete and the full-session claim fails

#### Scenario: Call has no result at the cutoff
- **WHEN** a frozen prefix ends with a tool call whose result is absent
- **THEN** the review view preserves the call and cutoff and distinguishes an in-progress or missing result from an observed completed failure

#### Scenario: Delegated activity is only partly observable
- **WHEN** a parent session exposes a delegation but the child transcript or relationship cannot be verified
- **THEN** the delegation and missing child evidence are recorded without fabricating its usage, role, content, or parentage

### Requirement: Replay and correlation preserve source identity

The integration SHALL retain credential-filtered source records outside Git with original ordinals, exact cutoffs, integrity hashes, runtime/format identity, and filtering metadata. Stable event identities SHALL prevent duplicate observations or usage when upload repeats. Correlation SHALL support multiple sessions per checkpoint and multiple checkpoints per session, preserve provisional/finalized distinctions, and cite the evidence for project, target, role, phase and checkpoint associations. Telemetry SHALL NOT create governance authority or replace native source identity with export line numbers.

Every successful Git commit created through an observed policy-permitted Pi or Codex source path SHALL retain a factual event in the existing source/manifest model: exact commit SHA, qualified repository/registered worktree, observed branch/ref context where available, native agent/session/source identity, source ordinal or exact cutoff, successful Git command/result or equivalent public event, available timestamp/parent and capture/integrity state. A failed attempt SHALL NOT become a successful creation association. Current HEAD, timestamps or branch/commit-message wording alone SHALL NOT establish creation or governance meaning.

Raw factual provenance SHALL remain distinct from later governance interpretation. Governance status MAY initially be unknown. Authoritative OSGK record revisions/locators SHALL support later change/workflow/phase/role, provisional/reliance/finalization, supersession, review or acceptance associations, bounded to their exact source interval and scope. Enrichment SHALL NOT rewrite the original observation, original knowledge state or unsupported intervals. Creation and evidenced contribution SHALL be separate many-to-many relations; intermediate/amended/squashed/superseded observations SHALL remain reconstructable during the permitted retention period. This SHALL reuse the existing manifest and on-demand association model, without Git polling, daemonized watching, a separate provenance database or semantic classifier. Factual immutability SHALL NOT override opt-in, credential filtering, finite retention or deletion.

Native session/call/source identities SHALL remain retrievable independently of product-assigned trace IDs. Association sources and precedence SHALL be explicit, bounded to the observed source interval, and refreshed without silently applying current labels to historical turns. Conflicts SHALL remain visible. Backend replacement SHALL be qualified for field semantics and evidence links rather than assumed from transport compatibility.

#### Scenario: Resumed session repeats a prior prefix
- **WHEN** capture retries or resumes from records already uploaded
- **THEN** existing event identities are reused, new records extend the session, and usage is not counted twice

#### Scenario: Collector retries after an uncertain send
- **WHEN** the original delivery outcome is uncertain and the qualified composition retries
- **THEN** it preserves the original event identity without duplicate observable usage, or qualification remains failed/inconclusive if public composition cannot supply that behavior within the approved ownership boundary

#### Scenario: Agent session creates a successful Git commit
- **WHEN** an observed permitted Pi or Codex source path establishes successful commit creation
- **THEN** the exact commit SHA, qualified repository/worktree and native session/source cutoff are retained independently of initially unknown governance meaning

#### Scenario: Governance meaning is established after commit creation
- **WHEN** an authoritative OSGK record later establishes governance significance for an already observed commit
- **THEN** reporting adds the record revision/locator and bounded relationship without changing the original event or implying that meaning was known at creation

#### Scenario: One session creates several governed checkpoints
- **WHEN** a resumed session creates two commits in distinct source intervals that later have different governance meanings
- **THEN** each event retains its exact interval and authoritative interpretation rather than assigning one status to the whole session

#### Scenario: Several sessions contribute to one checkpoint
- **WHEN** retained evidence establishes that two sessions contributed to a later relied-upon checkpoint
- **THEN** reporting preserves both contributions separately from commit creation and does not fabricate one owning session

#### Scenario: Unsuccessful commit attempt
- **WHEN** an observed Git commit attempt fails or does not establish an exact created commit
- **THEN** the failed attempt or identity gap remains visible and is not recorded as successful commit creation

#### Scenario: Sanitization removes earlier records
- **WHEN** a retained source ordinal appears at a different exported line number
- **THEN** both positions remain distinguishable and evidence links continue to use the original source identity

#### Scenario: Working checkpoint is superseded
- **WHEN** an observed intermediate commit is amended, squashed, replaced or superseded by a later checkpoint
- **THEN** its factual session/source provenance and original knowledge state remain reconstructable during permitted retention, and the later Git/governance relationship is added separately without rewriting history or restoring permission

#### Scenario: Resumed session crosses phases and later receives acceptance
- **WHEN** a session resumes into another phase/checkpoint and the owning change later records explicit acceptance
- **THEN** earlier source intervals retain their evidenced labels, later intervals acquire their own labels from ordinary sources, and reporting associates acceptance with its exact authoritative record without treating all turns as accepted-phase activity

#### Scenario: Pi session branches from an existing prefix
- **WHEN** Pi resumes or forks a session tree containing records already captured
- **THEN** source branch/entry identity remains distinguishable, shared-prefix usage is not silently counted twice, and missing parent evidence is reported explicitly

### Requirement: Operational views account for effort through accepted outcomes

Operational views SHALL group usage by project/change, model, and known agent role, including failures, retries, planning, execution, review and remediation. Reports SHALL include observed owner intervention, distinguish unknown active time from waiting time, and preserve unaccepted/failed outcomes. Token, duration and cost derivations SHALL state their source, units, cutoff and limits; missing measures SHALL NOT become zero. Acceptance SHALL come from explicit authoritative evidence. Lower execution cost alone SHALL NOT establish improved total effort, semantic correctness, reliability, or causal model superiority.

#### Scenario: Cheaper execution requires more review
- **WHEN** a change uses fewer execution tokens but needs additional review, remediation or owner intervention
- **THEN** the report includes that work and cannot label the result an improvement solely from execution cost

#### Scenario: Cumulative counters and parallel activity are present
- **WHEN** source usage is cumulative or agents execute concurrently
- **THEN** totals avoid repeated cumulative counts and distinguish summed durations from elapsed time, marking unresolvable totals unknown

### Requirement: Review views and summaries resolve to checkable evidence

Review views SHALL show selected turns, matched call/result pairs where available, gaps, source cutoffs, and checkpoint links. Concise summaries SHALL link their material factual claims to source evidence and distinguish interpretation from observation. They SHALL expose missing evidence and SHALL NOT replace primary records with semantic scores or inferred acceptance. Native identity and bounded associations SHALL use the existing manifest; authoritative governance joins and reports SHALL run on demand without continuously interpreting arbitrary prose or adding a database. Views SHALL support session-to-created/contributed-commit and exact-commit-to-source reconstruction. Before full view implementation, qualification SHALL demonstrate one actual authenticated observation-to-retained-source/cutoff journey through existing facilities; a new evidence-serving service or materially different retrieval experience SHALL require a qualified decision.

#### Scenario: Reviewer checks a summary claim
- **WHEN** a reviewer follows a summary's evidence link
- **THEN** the selected turn or call/result evidence and exact source cutoff are retrievable with authorized access, or the view explicitly reports the evidence unavailable

#### Scenario: Dashboard shows a large-record preview
- **WHEN** the product view previews an oversized permitted message or tool result
- **THEN** it labels the preview and provides the qualified authenticated route to complete filtered retained source; preview limits do not justify discarding available permitted detail

### Requirement: Sharing uses a separately sanitized frozen export

An explicit evidence export SHALL freeze its selection and create one canonical sanitized UTF-8 JSONL stream with independently readable ordered turn parts, an optional gzip representation, and a manifest. The manifest SHALL preserve hashes, source ordinals, cutoffs, pairing gaps, incomplete-turn state, redaction classes and limits. Concatenated parts SHALL equal the canonical stream and decompressed archive byte for byte. Sharing sanitization SHALL exclude credentials, hidden reasoning, system/developer instructions, private settings and unnecessary private identifiers. Export SHALL NOT authorize Git inclusion or publication.

#### Scenario: Export ends during an active turn
- **WHEN** the selected cutoff precedes completion
- **THEN** every representation describes a prefix with an incomplete turn, and later events do not silently enter the frozen export

#### Scenario: Source has expired or integrity fails
- **WHEN** required retained evidence is missing or does not match its digest
- **THEN** export reports the limitation and blocks dependent claims instead of reconstructing evidence from a summary

### Requirement: Collection failure is visible and bounded

Transport failures SHALL leave bounded policy-qualified retry state with stable identities and visible status. Storage exhaustion SHALL stop affected capture and mark the resulting gap. Collection failure SHALL become visible within a declared bounded delivery-failure path and SHALL NOT hold ordinary agent work waiting on an unbounded network operation. Collection failure SHALL NOT block ordinary governed work, but SHALL block any claim that required telemetry evidence is complete.

#### Scenario: Backend outage fills the queue
- **WHEN** the configured queue ceiling is reached during an outage
- **THEN** the collector stops further affected capture, reports a gap without leaking content, and does not silently discard data or grow storage without limit

#### Scenario: Telemetry endpoint does not respond
- **WHEN** the endpoint is unavailable or unresponsive
- **THEN** failure becomes visible within the declared bound, retained retry state remains within its ceiling and ordinary agent work continues without unbounded telemetry wait
