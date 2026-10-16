## MODIFIED Requirements

### Requirement: The isolated review packet is the contract and the review identity
The helper SHALL compose the isolated Stage 1 packet as the full contract, then a review identity block built from structured fields (review kind, change, branch, checkpoint and, for Change Review, baseline), then any owner feedback to assess, verbatim. The identity block SHALL state the validated result shape. The packet SHALL add no other instructions or return formats.

#### Scenario: Read-only reviewer receives the delivery diff
- **WHEN** an isolated review with a baseline is started
- **THEN** the helper writes `git diff --stat` and the full `git diff <baseline>..<checkpoint>` of the reviewed worktree to one private file outside the worktree, names its path in the identity block so the reviewer can read it without affecting the post-check, and deletes it when the review ends

#### Scenario: Review diff cannot be written
- **WHEN** writing the baseline diff fails
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Presiding agent adds instructions
- **WHEN** a review request carries free text other than owner feedback to assess
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Reviewer is told the validated shape
- **WHEN** the helper composes a local or external isolated packet
- **THEN** the identity block names the result markers and the expected Limitations section, so every shape rule the helper validates appears in the packet

#### Scenario: Reviewer omits limitations
- **WHEN** the collected result has findings but no limitations section
- **THEN** the result is returned with a validation report naming the missing section, and the presiding agent's usability decision governs whether it is admitted or the external-reviewer handoff applies

### Requirement: An unavailable local reviewer routes to the external reviewer
When the local reviewer is unavailable, fails a profile, pair, start, wait or collection step, returns no or oversized text, or fails the post-check or cleanup, review SHALL admit no partial result, SHALL NOT substitute a model or an uncontained session, and SHALL prepare the External Advisory handoff. A result with only format defects SHALL go to the usability decision instead.

#### Scenario: External fallback needs publication
- **WHEN** the local reviewer is unavailable and the review checkpoint is not already remotely reachable
- **THEN** review asks the owner before the one publication External Advisory allows, and without an answer stops with the frozen packet and the reason

#### Scenario: Native Codex has no local reviewer
- **WHEN** isolated review runs under native Codex
- **THEN** the local reviewer is unavailable and the external-reviewer route applies

#### Scenario: Local reviewer is unavailable
- **WHEN** any local reviewer precondition or safety step fails
- **THEN** no partial result is admitted and the external-reviewer handoff is returned with the exact reason

#### Scenario: Format defect with a clean post-check
- **WHEN** the collected text has only format problems and the post-check and cleanup succeed
- **THEN** the helper returns the text and validation report, and the presiding agent's usability decision governs fallback

### Requirement: A returned review result names its intake
A returned local review result SHALL carry a fixed helper-written intake line naming it advisory Stage 1 input for the review, change and checkpoint, and directing Stage 2 assessment of each finding before any edit. For a flagged result the line SHALL first direct the usability decision. Refused results SHALL NOT carry it.

#### Scenario: Result returns with a finding
- **WHEN** the local reviewer returns a completed result with findings
- **THEN** the presiding agent assesses and records each finding in Stage 2 before editing anything

#### Scenario: Flagged result names the usability step
- **WHEN** the returned result's validation report lists a problem
- **THEN** its intake line directs the presiding agent to record the usable or unusable decision before Stage 2

### Requirement: Isolated Stage 1 retains one bounded owner-selected profile without web
Every isolated lifecycle Stage 1 SHALL use the canonical `stage-1-reviewer` semantic profile defining purpose, minimum capability, isolation, context, read-only permission, frozen packet boundary, the local-or-external route, fallback and truthful configuration records. A local reviewer SHALL expose only permitted repository-read tools, SHALL require no web access, and SHALL NOT inherit arbitrary project extensions.

#### Scenario: The bridge and Paseo integration exceptions stay bounded
- **WHEN** a local reviewer explicitly loads the verified Claude bridge
- **THEN** extension discovery SHALL remain disabled; only the documented Claude bridge MAY be named in the profile, and Paseo's own session-integration extension MAY be appended by Paseo. The read-only tool set SHALL be enforced by configuration and the repository post-check. These trusted-code exceptions SHALL NOT be represented as an operating-system sandbox.

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no producer lookup, reviewer question or isolated dispatch occurs

#### Scenario: A runtime-available reviewer is outside a historical model list
- **WHEN** the owner selects an exact local reviewer model reported by the `pi-reviewer` provider, including a model absent from an older OSGK model-name list
- **THEN** OSGK validates runtime availability and the existing reasoning/isolation contract without imposing a separate model-name allowlist
- **AND** unavailable or unhonorable exact choices stop without substitution, while selection, requested and actual runtime facts remain distinct

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan nor applicable Direction supplies the local-or-external choice and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction supplies a choice
- **THEN** it applies only when the plan has none; a conflict with the controlling plan or a frozen evidence condition routes correction before dispatch

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** dispatch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

#### Scenario: The same plan governs repeated reviews
- **WHEN** the plan's explicit choice remains controlling and no invalidating condition applies
- **THEN** an eligible later review may reuse it without another confirmation

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** the owner chooses a local reviewer and the `pi-reviewer` profile verifies
- **THEN** it creates exactly one fresh contained read-only reviewer and returns one labeled advisory before the session ends

#### Scenario: A different agent executable is available
- **WHEN** the operating agent could launch another CLI or unregistered adapter
- **THEN** it does not use that route as automatic isolation

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected/requested/actual distinct and applies mismatch refusal or truthful unavailable reporting

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, the result is unlocated, empty or oversized, identity mismatches or the session cannot be ended
- **THEN** no partial review is admitted, cleanup is reported and the external-reviewer route applies

#### Scenario: A collected result has only format problems
- **WHEN** reviewer text is collected but lacks markers or a limitations section
- **THEN** it is returned with its validation problems and the presiding agent records a usable or unusable decision; only an unusable decision applies the external-reviewer route

#### Scenario: Overall deadline expires
- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling
- **THEN** the helper ends the session and reports the timeout and elapsed time without new polling or deeper instrumentation

#### Scenario: A project has a web extension
- **WHEN** Stage 1 begins in a host with independently selected web tools
- **THEN** the `pi-reviewer` profile disables extension discovery and MCP, loads only its verified Claude bridge exception, and exposes only permitted repository-read tools

#### Scenario: Material external evidence is missing
- **WHEN** the reviewer cannot establish a decision-relevant external fact from its frozen packet and permitted evidence
- **THEN** it reports the limitation for presiding review handling and invents neither research results nor a future research worker

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

#### Scenario: Another harness gains support
- **WHEN** a new contained local reviewer profile is qualified on another platform
- **THEN** it adds one authoritative profile definition and reuses the local-or-external choice, packet, evidence and fallback contracts; absent complete mapping blocks dispatch

### Requirement: Isolation failures admit no partial result and selection grants no authority
Failure of required permission, packet, runtime truth, output collection, session
end or cleanup SHALL admit no partial result and route to the external reviewer.
A collected result with only format problems is not an output failure; it
follows the presiding usability decision.
Selection SHALL grant no mutation authority.

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, the result is unlocated, empty or oversized, identity mismatches or the session cannot be ended
- **THEN** no partial review is admitted, cleanup is reported and the external-reviewer route applies

#### Scenario: A collected result has only format problems
- **WHEN** reviewer text is collected but lacks markers or a limitations section
- **THEN** it is returned with its validation problems and the presiding agent records a usable or unusable decision; only an unusable decision applies the external-reviewer route

#### Scenario: Overall deadline expires
- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling
- **THEN** the helper ends the session and reports the timeout and elapsed time without new polling or deeper instrumentation

## ADDED Requirements

### Requirement: A collected local review result is validated, not rejected for its format
When reviewer text follows the located packet, the helper SHALL return it with a validation report of markers found, a section-shaped limitations heading or label found (singular, numbered or bold variants such as `Limitation 1:`), size and limit, and specific problems. Without markers the text SHALL be the output after the packet. Format problems SHALL be warnings. An unlocated packet, no text or oversized text SHALL refuse with distinct reasons.

#### Scenario: A numbered limitations heading passes
- **WHEN** the marked result contains findings and headings such as `**Limitation 1: …**`
- **THEN** the validation report finds the limitations section and lists no problem

#### Scenario: A result lacks a limitations section
- **WHEN** the marked result has findings but no limitations section
- **THEN** the helper returns the text with a validation report naming the missing limitations section, and carries the frozen external-reviewer handoff for use if the presiding agent records the result as unusable

#### Scenario: A result lacks markers
- **WHEN** the reviewer produced text after the packet but no complete marked block
- **THEN** the helper returns that text with a validation report naming the missing markers

#### Scenario: No reviewer text or oversized text
- **WHEN** the packet cannot be located in the log, no reviewer text follows it, or the text exceeds the size limit
- **THEN** no result is returned, the reason names the exact condition, and the external-reviewer handoff applies

### Requirement: The presiding agent decides whether a flagged result is usable
For a returned result whose validation lists a problem, the presiding agent SHALL read the text and record one decision before Stage 2 relies on it: *usable*, admitting it with the problems recorded as limitations, or *unusable*, with the reason, followed by the external-reviewer fallback. The decision SHALL NOT trigger a retry, follow-up or model substitution.

#### Scenario: Flagged result is substantive
- **WHEN** a flagged result contains a substantive review of the named checkpoint
- **THEN** the presiding agent records it as usable, records the validation problems as limitations, and enters Stage 2 with it

#### Scenario: Flagged result is not a review
- **WHEN** a flagged result is empty of findings and limitations, off-target or otherwise not a Stage 1 review
- **THEN** the presiding agent records it as unusable with the reason and returns the external-reviewer handoff the flagged result already carries, and no other local session starts
