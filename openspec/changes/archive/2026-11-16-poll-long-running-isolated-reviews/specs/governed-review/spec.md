## MODIFIED Requirements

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
- **WHEN** a `start` or `review-poll` call runs at or after 60 minutes from the review's start and the reviewer has not finished
- **THEN** that call ends the session, runs the post-check and reports `review-timeout` with the elapsed time; no partial result is admitted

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
end or cleanup, a stalled reviewer, or expiry of the overall limit SHALL admit no partial result and route to the external reviewer.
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
- **WHEN** a `start` or `review-poll` call runs at or after 60 minutes from the review's start and the reviewer has not finished
- **THEN** that call ends the session, runs the post-check and reports `review-timeout` with the elapsed time; no partial result is admitted

#### Scenario: Reviewer stalls
- **WHEN** during a `review-poll` call the reviewer's log has not grown for 5 minutes, or the session has failed
- **THEN** the helper ends the session, runs the post-check and reports `review-stalled` with the elapsed time; no partial result is admitted

### Requirement: The local reviewer runs one bounded session
The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait for its result within a 60-minute overall limit, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review.

#### Scenario: Local reviewer always starts fresh
- **WHEN** the local reviewer route dispatches
- **THEN** it creates a new session and never reuses one it did not start for this review

### Requirement: Review launches share the lifecycle launch safeguards
Pre-launch validation, the 200-character helper-built title, bounded correction after a confirmed rejection, reconciliation before retry and the observed-pair check SHALL apply to the review start as they do to lifecycle launches.

#### Scenario: Uncertain review start is reconciled
- **WHEN** the review start times out and reconciliation finds the one session carrying this attempt's marker
- **THEN** the helper adopts that session, starts no second reviewer, and continues under the same review time limits

### Requirement: Session-handoff start instructions state its time limit
Instructions that tell an agent to run `session-handoff.mjs start` SHALL state
that it blocks until it finishes (a review waits up to 600 seconds), and that
it needs a Bash time limit of at least 660 seconds. Instructions for a review
start SHALL also state that a `pending` result is followed by running the
returned `review-poll` command, under the same 660-second limit, until a final
result, and that polling is not a retry.

#### Scenario: Agent dispatches a review or handoff
- **WHEN** an agent follows the review dispatch or a lifecycle handoff instruction
- **THEN** the instruction gives the 660-second minimum time limit

#### Scenario: Review start returns pending
- **WHEN** an agent following review dispatch instructions receives `pending`
- **THEN** the instruction tells it to run the returned `review-poll` command with a Bash time limit of at least 660 seconds until a final result, and not to start another reviewer

## ADDED Requirements

### Requirement: A running local review is polled until it ends
`start` SHALL wait up to 600 seconds for the reviewer. When the reviewer is still running then, `start` SHALL leave it running and return `pending`, and each `review-poll` call SHALL wait up to a further 600 seconds. A poll SHALL leave the reviewer running only while it is on track: the session is running and its log has grown within the last 5 minutes. Polling a session the helper started for this review SHALL send it nothing and is not a retry.

#### Scenario: Reviewer finishes within the first wait
- **WHEN** the reviewer finishes within 600 seconds of `start`
- **THEN** `start` collects, ends the session, runs the post-check and returns the result as before, with no poll needed

#### Scenario: Reviewer is still working when the first wait ends
- **WHEN** the reviewer is still running when `start`'s 600-second wait ends
- **THEN** `start` leaves the session running and returns `pending` with the session id, the elapsed time and the exact `review-poll` command; it runs no cleanup or post-check yet

#### Scenario: Poll finds the reviewer on track
- **WHEN** a `review-poll` call's wait ends while the session is running and its log has grown within the last 5 minutes
- **THEN** the call returns `pending` again with the session id, elapsed time and log size, and sends nothing to the session

#### Scenario: Poll finds the result
- **WHEN** the reviewer finishes during a `review-poll` call
- **THEN** the call collects the result exactly as `start` does, ends the session, runs the post-check against the snapshot taken before the review, and returns the result

#### Scenario: Pending replies stay short
- **WHEN** `start` or `review-poll` returns `pending`
- **THEN** the reply contains no reviewer log text and no fallback packet

#### Scenario: Poll names a session the helper did not start
- **WHEN** `review-poll` names a session for which the helper holds no private review state written by its own `start`
- **THEN** it refuses with `review-session-unknown` and makes no Paseo call

#### Scenario: No stall before the first wait ends
- **WHEN** the reviewer's log does not grow during `start`'s 600-second wait
- **THEN** `start` does not end it for lack of progress; it returns `pending` if the reviewer is still running

#### Scenario: Session id is malformed
- **WHEN** `review-poll --session` contains characters other than letters, digits and hyphens
- **THEN** it refuses with `review-session-invalid` and reads no file and makes no Paseo call

#### Scenario: A poll call is interrupted
- **WHEN** a `review-poll` call is killed before it returns
- **THEN** the next `review-poll` for that session continues from the saved review state, with the same start time and overall limit
