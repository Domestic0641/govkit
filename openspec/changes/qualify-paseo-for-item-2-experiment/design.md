## Context

See `proposal.md` for motivation and scope. The accepted experiment method in
`.openspec-kit/standards/testing-and-evidence.md` requires decision-sensitive
measures, truthful source-linked provenance, pre-score stops, configuration
separation, privacy-safe evidence, and honest limitations. Current canonical
records at immutable base `e09729d88fa0e62bec11c80df6ea554b9b073076`
directly state that deterministic Governance action packets roadmap Item 1 is
Done and Item 2 is Ready with no planning started. Governance separately says
repository state is evidence, never lifecycle phase or authority.

The read-only Happy source checkout at
`/home/ubuntu/Dev/happy-codex-continuity-hotfix` is dirty and ahead of its
remote, so only committed durable findings and evidence at its observed HEAD
`96a03ab2a13c2197ae817c3c7e9bdaddf6f6791d` may inform challenge shapes.
Those records establish observable sequences to challenge—early parent
completion, delayed reviewer registration, duplicate scheduling, queued owner
precedence, terminal failure/abort followed by a late result, early response
followed by later evidence, ambiguous completion, and configuration limits—
but establish no Paseo cause.

This is a frontend qualification whose final mobile-usability facts require
owner observation. The producing session can collect and review evidence but
cannot apply the frozen hard gates or weighted score.

## Goals / Non-Goals

**Goals:**

- Produce the smallest structured, privacy-safe evidence that an external
  adjudicator can use to apply the owner-frozen gates and weights.
- Exercise real Governance Kit planning, isolated review, post-review work,
  evidence writing, execution checkpointing, and automatic Change Review.
- Preserve event order, source class, expected and observed behavior, owner
  intervention, repeated effects, configuration evidence, and limitations at
  every decision-critical boundary.
- Leave the owner-only iOS observation fields explicitly pending.

**Non-Goals:**

- Scoring or deciding Paseo admissibility, or comparing Paseo generally with
  Happy.
- Initiating or designing Item 2, opening its future historical corpus,
  constructing a packet, or running a CLI/action-packet comparison.
- Changing product behavior, accepted specifications, reusable Governance Kit
  guidance, roadmaps, improvements, source, installation, or deployment.
- Committing full raw Paseo or Codex transcripts.

## Decisions

### Use a schema-valid evidence-only change

The change sets `skip_specs: true` because it changes no accepted behavior.
Its durable outputs are planning/review records, `evidence.md`, and
`findings.md` only if a material qualification finding exists. Inventing a
capability delta would misrepresent the experiment as product behavior.

Alternative considered: keep the qualification prompt-only. Rejected because
the requested reviewer boundary, exact checkpoint provenance, evidence-quality
review, and pending Human Acceptance state need one inspectable governed
lifecycle record.

### Use one calibration question and a structured trace

The substantive calibration asks only whether current records show Item 1
Done, Item 2 Ready and uninitiated, and the accepted evidence method requiring
truthful source-linked measurement/provenance without treating repository
facts as lifecycle authority. Each conclusion retains the smallest exact
source excerpt. A structured Markdown event table records UTC timestamp or
order token, event identity, source class, expectation, observation, owner
intervention, repeated effect, runtime evidence, and limitation.

Alternative considered: preserve the full session transcript. Rejected as
unnecessary, privacy-heavy, and weaker than decision-critical structured
ordering evidence.

### Exercise natural lifecycle boundaries without fake product complexity

Automatic Plan Review and Change Review supply legitimate review boundaries.
The execution evidence sequence performs several read-only repository/tool
checks, one safe intentional nonzero command while a separate read-only result
remains pending, evidence writing, and post-review validation/checkpoint work.
The isolated reviewer must be launched only when Review Preflight selects it;
exactly one reviewer is permitted for the target and baseline.

The owner will supply one real steering message while work is active and will
background or disconnect Paseo during one active multi-step portion. The
session records those observations but does not synthesize them. If either
owner action does not occur, the corresponding evidence remains unavailable
and is a limitation rather than an invented pass.

### Keep terminal experiment outcomes separate

The intentional failure probe is a disposable read-only tool command with a
known nonzero status. A distinct delayed read-only result may arrive afterward,
but the tool branch stays terminal and causes no mutation or retry. This tests
ordering and truthful presentation only. It is not a terminal Codex-generation
failure/abort and cannot establish the resurrection hard gate. Unless such a
generation terminal event occurs naturally and safely, that challenge remains
unavailable.

After the legitimate final result, the owner—not the producing session—can
observe the bounded no-third-turn interval. The session does not emit a
synthetic extra root turn merely to prove that none occurred.

### Separate runtime claims

Evidence records requested model/reasoning, harness-selected model/reasoning,
and independently observed actual model/reasoning separately. Missing actual
configuration is recorded as unavailable. The producing session may state
whether this creates a matched-comparison limitation and identify the only
neutralization condition—an independently qualified identical configuration
across arms—but may not call selected configuration actual.

### Reserve suitability adjudication and owner observations

`evidence.md` includes the frozen hard-gate candidates without disposition and
the exact heading `Owner observations pending` with all ten owner-only fields
blank. Plan Review and Change Review assess plan/evidence validity only. The
terminal lifecycle state is “Evidence ready for external frontend
adjudication; Human Acceptance pending.”

### Freeze the external adjudication input contract

The structured trace preserves evidence for these hard gates without passing,
failing, or scoring them: premature control return; false terminal
presentation; steering loss or duplication; duplicate continuation; session
loss; duplicate effects after reconnect; failure/abort resurrection; later
evidence suppression; untruthful runtime configuration; unacceptable mobile
usability; and unacceptable progress ambiguity. Missing or ambiguous evidence
is recorded as such and is never converted to a pass.

Only after every hard gate later passes may the external adjudicator score
Control and lifecycle continuity (30), Steering and queued-input integrity
(20), Session persistence and reconnect (15), Runtime/evidence fidelity (15),
Mobile text usability (15), and Operational overhead (5). The external
adjudicator owns the checked source-to-score trace and the local 80/100
comparison. No score is calculated during this change.

The trace uses one setup identity (immutable base, change, session/log source,
and requested/selected/actual configuration fields) and one qualification
generation identity (the governed execution through Change Review). Before
capture it confirms scope, permission, privacy, base, roadmap state, and corpus
exclusion. Before external scoring, the later adjudicator must confirm required
trace fields, owner observations, configuration limits, evidence fidelity, and
hard-gate admission. Missing prerequisites remain unavailable or inadmissible.

No retry is permitted for a decision-critical frontend event merely because it
failed. One technical evidence-write or validation repair is allowed within
the reviewed plan without erasing the original event. Every response or event
is included with provenance, excluded for a recorded planned reason, or marked
unavailable; it is never silently rewritten.

## Risks / Trade-offs

- **[Owner steering or reconnect does not occur during the run]** → Mark that
  challenge unavailable and preserve the limitation; do not infer a pass.
- **[Frontend-visible state is not observable to the agent]** → Keep the
  owner-visible field pending and distinguish Codex observation from owner
  observation.
- **[A hard-gate candidate appears]** → Preserve exact ordering and bounded
  safe excerpts; create `findings.md` when material, without assigning cause or
  performing suitability adjudication.
- **[Raw logs contain sensitive or unrelated data]** → Record only sanitized
  local source identity/location; commit a bounded excerpt only if necessary
  for a decision-critical claim and privacy review passes.
- **[The qualification itself contaminates Item 2]** → Read only current
  roadmap/status/evidence rules and Happy failure-shape evidence; never inspect
  or select Item 2's future historical cases.
- **[No independent actual runtime signal exists]** → Report the limitation
  and its matched-comparison consequence; do not infer actual settings.
- **[Review detects an evidence-quality defect]** → Correct only within this
  reviewed evidence plan and return automatically to the originating Change
  Review; never let review score Paseo.
- **[A safe terminal Codex generation failure/abort cannot be created without
  disrupting the governed run]** → Do not manufacture it. Record the
  generation-level challenge as unavailable; use the bounded nonzero tool
  branch only for late-result ordering and truthful presentation.
