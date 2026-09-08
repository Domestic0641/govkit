## Context

See `proposal.md` for the problem and desired outcome. Roadmap Item 5A is the
selected Ready item. The accepted baseline distributes a universal clarity
question from Governance, producer evaluation from Documentation, conditional
Fresh Reader behavior, and a shared Pi isolated-review implementation for
lifecycle Stage 1 and Fresh Reader.

The source evidence shows a repeatable local mismatch: producer evaluation and
Fresh Reader reconstructed formal rules but did not prevent owner
comprehension failure. In the same conversation, a direct request to rewrite
the text produced materially clearer faithful wording. Item 5 has since
completed its own phrase-level remediation; this change uses that evidence but
does not reopen its accepted outcome or files as unfinished work.

## Goals / Non-Goals

**Goals:**

- Reproduce the successful direct “rewrite this in simple language” task as an
  explicit, observable same-context producer operation.
- Apply it at the two distinct boundaries that matter: immediately before a
  protected-meaning confirmation and before durable writing stabilizes.
- Preserve necessary meaning and return ambiguity to the parent workflow.
- Retire Fresh Reader completely from active writing behavior without damaging
  lifecycle Stage 1.
- Preserve the accepted canonical-owner and thin-consumer documentation
  architecture.

**Non-Goals:**

- No hook, controller, automatic extra turn, runtime wrapper, external model,
  scoring system, writing service, database, registry, hidden draft,
  transcript storage, or corpus-wide audit.
- No Rewrite Preflight, Stage 1, Stage 2, reviewer selection, findings,
  disposition, approval, or durable lifecycle state.
- No change to Documentation responsibilities other than replacing its weak
  evaluation/Fresh Reader path.
- No rewrite of structured governance metadata, commands, identifiers, quoted
  evidence, or immutable history.
- No reopening of Item 5's completed delivery or unrelated CLI strategy.

## Decisions

### 1. Use one tiny supporting skill

Add `.agents/skills/osgk-same-context-rewrite/SKILL.md` as the sole owner of:

`START → REWRITE → RECONCILE/COMPLETE`

START lists the passages first and maps each passage to its parent-supplied
reader and purpose, including multi-document work with different audiences.
REWRITE performs the transformation and preserves
meaning. RECONCILE/COMPLETE accounts for every target, including materially
simplified text, substantially retained text with its reason, and unresolved
meaning.

The skill receives its target and authority boundary from its parent and
returns immediately. It edits no file by itself, owns no lifecycle phase, and
cannot approve or stabilize anything.

This is preferred over strengthening producer evaluation again because that
path repeatedly allowed a no-change pass. It is preferred over inline
instructions because the complete operation has several current consumers and
would be duplicated. Hooks are premature until explicit invocation is tested.

### 2. Keep triggers and subject-matter rules with existing owners

Governance owns the universal trigger for substantial consequential
communication. Documentation owns durable-document selection, requirements,
owner/consumer relationships, and the durable rewrite boundary. Planning owns
protected-meaning timing and confirmation consequences. Each lifecycle or
support workflow keeps only its local trigger, targets, timing, consequence,
and canonical link.

The rewrite skill does not decide whether a document is complete, accurate,
properly located, or owned correctly. When rewriting suggests an ownership
change, the parent routes it through Documentation. Conversation may explain
canonical rules directly for the owner; permanent anti-duplication rules do not
force the owner to navigate several files to understand a decision.

For durable documentation, the skill points conditionally to Documentation
without absorbing completeness, accuracy, placement, navigation, ownership, or
readiness. Rewritten content is applied to the authorized file; reconciliation
is returned separately to the parent and recorded only where required. Normal
documents, protected-meaning explanations, approval requests, and handoffs do
not expose operation metadata unless the operation itself is their subject.

Lifecycle review verifies target coverage, reader and purpose fit,
reconciliation, and applicable Documentation requirements. It challenges
whether a materially simpler faithful explanation remains, but does not rerun
or silently apply the producer rewrite as a substitute for review.

### 3. Place protected-meaning rewriting immediately before confirmation

The sequence is: develop the recommendation; prepare the protected-meaning
explanation; run same-context rewrite over that explanation; resolve or flag
meaning ambiguity; present the rewritten explanation and existing authorization
summary; obtain the normal exact confirmation; then run mutation admission.

The whole Explore conversation is not rewritten, and no second confirmation is
created. The operation cannot change protected meaning through simplification.

### 4. Rewrite durable writing before stabilization

The producing workflow authors the bounded result, identifies materially new
or revised targets by file and useful heading, invokes the operation, applies
the clearer version to authorized files, reconciles coverage, and only then
freezes or presents the result as ready. A later material edit repeats the
operation only for affected passages.

The implementation should update canonical owners first and then thin
consumers. It must not make a consumer appear clearer by copying the complete
canonical rule into it.

### 5. Remove Fresh Reader and narrow shared Pi support to Stage 1

Remove active Fresh Reader dispatch, selection, packets, result labels,
unavailable-reader behavior, documentation, specifications, and tests.
Historical changes, packets, findings, and evidence remain unchanged.

The Pi extension currently shares profile validation, child-session creation,
containment, and output handling across `stage-1-reviewer` and `fresh-reader`.
Remove only Fresh Reader-specific profile data, selector parsing, input union,
prompt and label, branch behavior, protocol declaration, and tests. Preserve
the common machinery still required by Stage 1.

Update the project protocol revision and package compatibility metadata as one
coordinated migration using the versions current at execution. Do not hardcode
a speculative future kit version in this plan. Old/new mismatches must fail
closed.

At correction execution, use the existing release command's canonical tag
discovery to resolve the current unallocated patch candidate from the latest
released predecessor. Bind the protocol, adapter constant, installation
specification, compatibility tests, and guidance to that one candidate. A
historical release-binding fixture is not evidence for the current migration.

### 6. Preserve evidence roles

Structural tests establish ownership, routing, invocation surfaces,
synchronization, migration, and removal of obsolete behavior. Representative
real workflow observations establish that the operation was actually invoked.
Authoritative comparison establishes meaning preservation. Human Acceptance
establishes whether the owner still needs the manual rewrite request.

No structural test or self-recorded fidelity flag may claim human
comprehension. Fresh Reader absence and Stage 1 health are separate claims and
receive separate proof.

The four passage fixtures establish only the structural case contract. Actual
transformation evidence records the same-context input and output for each case
with its reconciliation, preserved elements, and unresolved ambiguity. The
actual dense-case result must retain the original pre-mutation-admission timing;
replacing that boundary with a later pre-write condition is a fidelity failure.
The
protected-preview observation must occur at a genuine protected-planning
confirmation boundary, and the Explore observation must come from a legitimate
substantive read-only Explore result rather than a labelled example.

## Documentation Plan

### Universal communication trigger — `UPDATE`

- **Audience and need:** Governed agents need to know when substantial
  consequential communication must enter the operation.
- **Canonical owner and location:** `.openspec-kit/GOVERNANCE.md`.
- **Consumer treatment:** The managed agent block keeps only its always-loaded
  trigger and reference.
- **Proof:** Structural owner/reference checks, managed-copy synchronization,
  and representative conversational invocation.

### Same-context rewrite procedure — `ADD`

- **Audience and need:** Producing agents need one complete executable
  transformation procedure.
- **Canonical owner and location:**
  `.agents/skills/osgk-same-context-rewrite/SKILL.md`.
- **Consumer treatment:** Governance, Documentation, Planning, and affected
  workflows link to it and retain only their local responsibilities.
- **Proof:** Procedure-boundary tests and four representative passage cases.

### Durable documentation behavior — `UPDATE`

- **Audience and need:** Documentation producers and maintainers need the
  durable-target timing, actual-file application, coverage reconciliation, and
  meaning-change route.
- **Canonical owner and location:** `.openspec-kit/standards/documentation.md`.
- **Consumer treatment:** `osgk-manage-documentation`, authoring workflows, and
  the human documentation guide retain only justified local behavior.
- **Proof:** Owner/consumer tests, multi-document observation, and removal of
  Fresh Reader behavior.

### Protected planning meaning — `UPDATE`

- **Audience and need:** Owners and planning agents need a clear decision
  preview before the existing confirmation.
- **Canonical owner and location:**
  `.openspec-kit/standards/planning-and-exploration.md`.
- **Consumer treatment:** Roadmap Develop, Change Initiate, Change Update, and
  review correction briefings retain local timing and consequences.
- **Proof:** Protected-preview workflow observation and confirmation-order
  tests.

### Review and lifecycle consumers — `UPDATE`

- **Audience and need:** Workflow agents need the correct local rewrite point
  without confusing it with lifecycle review.
- **Canonical owner and location:** Each affected `osgk-*` skill owns only its
  trigger, target, timing, consequence, and return route; shared lifecycle
  review remains in Review and Response.
- **Consumer treatment:** Inspect every named workflow and use `NONE` when its
  universal trigger already supplies complete behavior without a missing local
  consequence.
- **Proof:** Thin-consumer and no-new-stage tests.

### Fresh Reader guidance — `REMOVE`

- **Audience and need:** Producing agents and maintainers must no longer treat
  Fresh Reader as an active writing control.
- **Canonical owners and locations:** Documentation, isolated-agent profiles,
  affected workflow skills, accepted specifications, and active guidance.
- **Consumer treatment:** Delete active dispatch, selection, packet, result,
  unavailable-reader, and evidence obligations while preserving historical
  records and non-reader assessment and counterevidence behavior.
- **Proof:** Classified active-reference inventory and direct accepted-contract
  comparison; a blanket zero-match search is not sufficient.

### Pi Stage 1 compatibility guidance — `UPDATE`

- **Audience and need:** Maintainers and Pi users need current Stage 1-only
  compatibility instructions.
- **Canonical owners and locations:** Isolated-agent profiles, OpenSpec
  integration guidance, Pi package README, protocol JSON, and extension source.
- **Consumer treatment:** Remove Fresh Reader configuration while preserving
  Stage 1 and ordinary main-agent behavior, fail-closed compatibility, and
  historical records.
- **Proof:** Active-reference inventory, Pi Stage 1 tests, protocol/package
  consistency, links, and distribution checks.

### Planning and evidence records — `ADD`

- **Audience and need:** Implementers and reviewers need the approved behavior,
  migration boundary, tasks, proof, and limitations.
- **Canonical owner and location:** This change's schema-reported artifacts and
  later `plan-review.md`, `findings.md`, and `evidence.md` as their workflows
  require.
- **Proof:** Strict OpenSpec validation and complete-plan review.

### Historical evidence and unrelated documentation — `NONE`

- **Reason:** Archived Fresh Reader records must remain honest history. Item 5,
  unrelated CLI work, and unrelated project documentation do not need changes.

## Risks / Trade-offs

- **Explicit invocation can still be skipped** → Observe real workflow paths
  and treat skips as invocation failures; do not add hooks without later
  evidence and authority.
- **The operation can become ceremonial** → Require actual rewritten text and
  target reconciliation; “already clear” and PASS are invalid results.
- **Simplification can remove important meaning** → Compare actual output with
  authoritative meaning and route ambiguity through the parent workflow.
- **Consumers can duplicate the procedure** → Preserve one skill owner and
  extend the existing structural ownership test.
- **Pi cleanup can damage Stage 1** → Treat profile/runtime migration and Stage
  1 regression proof as separate required work.
- **Protocol migration can strand old installs** → Version the compatibility
  boundary coherently and fail closed on mixed revisions.
- **Owner usability may still fail** → Keep Human Acceptance decisive and use
  repeated manual rewrite requests as reconsideration evidence.

## Migration Plan

1. Freeze the active Fresh Reader and Stage 1 surface inventory and current Pi
   compatibility facts.
2. Add the rewrite skill and canonical triggers before removing the old path.
3. Update Documentation and protected-planning integration, then thin workflow
   consumers.
4. Remove Fresh Reader from standards, guidance, protocol, runtime, tests, and
   specifications while preserving archived history.
5. Migrate Pi compatibility metadata and verify Stage 1 independently.
6. Synchronize managed/generated copies and distribution payloads.
7. Run the rewrite over every materially revised durable target before
   stabilization, then collect the planned evidence.

Rollback before acceptance restores the prior active writing and Pi profile
contracts from the implementation baseline as one coherent set. Do not leave a
mixed state that removes Fresh Reader documentation while retaining callable
runtime behavior, or vice versa.
