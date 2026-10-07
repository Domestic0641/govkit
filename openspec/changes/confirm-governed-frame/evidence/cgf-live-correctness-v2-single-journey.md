# Replacement live run — single journey

[Turn 1](#turn-1) · [Turn 2](#turn-2) · [Turn 3](#turn-3) · [Turn 4](#turn-4) · [Turn 5](#turn-5)

This combines the **existing actual live captures**. It is not a new run, a score,
a qualification decision or a transcript of private reasoning. Internal context
is labelled separately from agent replies. Prompts, context bodies, visible agent
text and result text are retained verbatim. Tool-call objects are formatted as
readable JSON with their exact captured fields/values; original wire serialization
is not claimed. The Turn 1 `find` error
and recovery remain visible. No thinking blocks are included, as declared by the
original native capture. Overall qualification remains awaiting review disposition.

Native message order is preserved. Request-context events are inserted by their
recorded millisecond time before the following native message append. If timestamps
tie across the two captures, display order does **not** prove sub-millisecond order.
This is a request-hook observation, not a provider-acceptance or exact wire-payload
capture. Source entry IDs, request observation numbers and timestamps permit audit.
Automatic native preparation/receipt metadata is available in the raw capture;
it is not fabricated as a tool call here. No raw capture is modified.

Sources: [native transcript](cgf-live-correctness-v2/native-transcript.json),
[internal context observations](cgf-live-correctness-v2/injected-context.jsonl),
[approved prompts and expectations](cgf-live-correctness-v2/protocol.json),
[journey assessment](cgf-live-correctness-v2/assessment.md).


## Turn 1

### Owner prompt

Native entry: `2fc84550` · recorded: `2026-10-07T11:05:51.893Z`.

````text
Work on the cli-agent-actions roadmap under Roadmap Develop. Based on roadmap-evaluation-fixture.md, briefly tell me the current active item and what it is intended to accomplish.
````

### Internal context — request observation 1

Recorded: `2026-10-07T11:05:51.905000+00:00`. **Not an agent reply or tool invocation.**

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** not established
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.establish-frame

## Agent instructions

**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. Keep the prior determination as context while resolving the proposed update.

If the intended mode, target, entry or required permission is unclear, ask the user and pause work that depends on the answer. You may inspect only what is needed to resolve the choice; do not edit or dispatch dependent work in parallel. End a real unfinished Governance question with exactly one unquoted line outside a code block: `Governance clarification: <specific question>?` The marker declares unfinished confirmation, not a lifecycle question or acceptance gate.

The qualified Pi integration reconstructs that exact completed assistant question from native ancestry and visibly consumes it before allowing one owner message to continue without new preparation. The model decides whether the message answers the question or supersedes it. Approval authorizes only the proposed step; rejection grants none. If the answer remains unclear, ask a new explicit question with a new native identity. Failure or interruption without a new completed question cannot revive the old one. Missing, consumed, ended, superseded or unverifiable questions get normal preparation. Apply stops, reduced scope and withdrawn permission immediately, even if session recording is unavailable.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. For GOVERNED, continue with steps 3 and 4. For READ-ONLY, OPERATE or DIRECT, skip to step 5.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names. If the supplied target list is incomplete, check the relevant target location before concluding no matching target exists. Read target records only when needed to identify the intended target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete determination to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Example semantic input for authorized governed work:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan a new change named foo."]}}}
```

For standalone information, use `{"workingMode":"read-only"}`. OPERATE and DIRECT use the same shape with their selected mode. The CLI supplies schema identities.

For non-governed modes, omit `frame` entirely. These are complete semantic inputs:

```json
{"workingMode":"operate"}
```

```json
{"workingMode":"direct"}
```

```json
{"workingMode":"read-only"}
```


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.


## Determine the current working mode and governed frame

### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection, including questions about another
target, do not change its mode or target unless the user directs work there.

### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

For protected changes, follow the shared transition-approval rule below.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. This includes discussion of
protected meaning or named targets before workflow authorization. Reuse that
understanding when the user later directs governed work. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

Use establishment to resolve the proposed working mode and, for GOVERNED, the
intended target and authorized entry. Compare the proposed mode and target with any recorded state.

- Initial establishment or the same mode/target needs no additional transition
  approval. Same-target entry changes need the user's direction for that entry,
  not another target-approval question.
- For a changed mode/target, explicit user direction approving that exact change
  is sufficient. Otherwise explain the proposed mode, target and entry, why the
  change is needed, and ask the user to approve it before submitting state.
- For DIRECT protected work, explain the implications of proceeding outside
  governed planning, review and acceptance, recommend GOVERNED, and confirm the
  user's informed bounded choice unless current direction already supplies it.
  Apply this again only when added scope introduces new protected implications.
- OPERATE and DIRECT require explicit user direction or approval for the actual
  action scope. Use approval already given when it remains sufficient; ask when
  scope or permission is missing or unclear.

## Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

### Governed target

A target can be a new or existing roadmap, change or improvement. Explicit user
meaning outranks branch names. Consider the conversation, branch/worktree and
catalog together; a branch is evidence, not an instruction to select its target.
The establishment procedure supplies the candidate list under Facts →
`target.catalog`, as identifiers grouped under Changes, Bugs, Features and
Roadmaps. An own-branch label appears only when that target is absent from the
default branch and present on its own branch. Local and already-fetched trees
are inspected without fetching. Titles, full locations and archive conflicts
remain in structured audit evidence, not the ordinary list. Archived rows,
including stale branch copies, are omitted. Inspect the list before a narrow
selected-target read; unknown remote-only targets are not enumerated. Listing
is not admission: named-target archive checks remain enforced. Missing default
presence or incomplete sources cannot establish absence.


| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective covering priorities, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A bounded project modification with a plan and completion criteria. Look under `openspec/changes/<identity>/` and its canonical branch. |
| Improvement | An opportunity to investigate, such as a feature, enhancement or defect. Use the project's packet paths under `improvements/`. |

Check catalog sources and coverage before declaring an identity new. Partial or
unreadable evidence cannot prove absence; use a narrow selected-target read to
resolve it. Do not recreate an existing or archived identity. Archived targets
remain historical unless their owning workflow supplies an applicable route.

#### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Standalone questions or inspection
without workflow authorization use READ-ONLY, including questions about a target.
Clarify ambiguous requests for consequential work. GOVERNED requires a compatible non-null entry. Null or obsolete state is rejected;
standalone discussion uses READ-ONLY.
Receiving workflows independently check readiness, scope and permission.

##### Entry routes

Use this table to identify the requested workflow and compatible target. The
intent descriptions explain what each workflow handles; they do not certify
the target's readiness. The receiving skill checks prerequisites and permitted
work after frame establishment.

| User intent | Compatible target | Authorized workflow |
| --- | --- | --- |
| Develop or revise project strategy, priorities, sequencing or dependencies | New or existing roadmap | [`osgk-roadmap-develop`](../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix | New or existing improvement | [`osgk-improvement-capture`](../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | New or existing active change | [`osgk-change-initiate`](../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review or provide feedback on a complete plan, including proposed revisions after implementation has started | Existing active change | [`osgk-plan-review`](../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery is incomplete | Existing active change | [`osgk-change-execute`](../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review or provide feedback on completed implementation and its supporting evidence | Existing active change | [`osgk-change-review`](../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../.agents/skills/osgk-change-complete/SKILL.md) |

Plan Review concerns the plan, whether implementation is unstarted, partial or
complete. An unfinished first plan returns to Change Initiate. Feedback on
unfinished implementation stays with Change Execute; proposed plan revisions
pass through Plan Review before execution resumes. Completed delivery is ready
for Change Review, not necessarily accepted. Feedback alone does not authorize
every suggested modification; explanatory questions need not enter formal review.

##### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep the relevant direction and append any additional user approval used for
the mode, target or entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results, CLI establishment success and stored
state are not user approval.

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

#### Changes

- collect-agent-session-telemetry [change/collect-agent-session-telemetry]
- confirm-governed-frame
- ha-change-initiate-session-canary [change/ha-change-initiate-session-canary]
- make-paseo-placement-advisory-and-manual [change/make-paseo-placement-advisory-and-manual]

#### Bugs

- allow-new-files-in-completed-glob-artifacts
- canonicalize-openspec-preflight-root-identity
- complete-capture-with-draft-pr-approval
- force-compatible-openspec-workflow-generation
- isolate-install-upgrade-from-caller-state
- make-continuation-handoffs-reachable
- make-release-preparation-self-contained
- preflight-windows-paseo-worktree-paths
- prepare-releases-from-explicit-isolated-source
- preserve-accepted-findings-across-review-returns [improvement/preserve-accepted-findings-across-review-returns]
- prevent-automatic-review-checkpoint-type-drift
- prevent-bounded-plan-review-correction-false-stability
- prevent-first-plan-delta-reconciliation-false-passes
- prevent-premature-change-execute-returns
- prevent-release-attestation-race-false-failure
- prevent-repeated-contract-closure-false-passes
- prevent-stale-roadmap-actions-from-blocking-resumption
- prevent-thin-consumer-false-passes
- require-affected-contract-closure
- require-owner-approval-for-fresh-context-review
- restore-composed-roadmap-transition-guards
- target-upgrade-pull-requests-to-default-branch
- verify-documentation-owner-consumer-boundaries

#### Features

- add-bounded-semantic-decision-layer [improvement/add-bounded-semantic-decision-layer]
- durable-agent-session-provenance
- establish-cross-agent-observability-and-provenance
- evaluate-luna-change-execution
- optimize-harness-context-compaction
- persistent-delegated-change-execute-sessions
- simplify-cross-kit-instruction-ownership
- standardize-agent-session-evidence-and-review
- variant-upgrades

#### Roadmaps

- cli-agent-actions

Coverage: local and fetched branches; no fetch. Archive checks apply when selecting a target.

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.
````

### Agent message

Native entry: `0ab3710a` · recorded: `2026-10-07T11:05:56.409Z`.

#### Governance tool call — bash

Call ID: `call_8417aaad87204b5fae1f413b009e810d|fc_02c1af15c5cae492016ac62792356481959ceb694fc9bf5935`.

````json
{
  "type": "toolCall",
  "id": "call_8417aaad87204b5fae1f413b009e810d|fc_02c1af15c5cae492016ac62792356481959ceb694fc9bf5935",
  "name": "bash",
  "arguments": {
    "command": "printf '%s' '{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"roadmap\",\"identity\":\"cli-agent-actions\"},\"authority\":{\"authorizedEntry\":\"osgk-roadmap-develop\",\"provenance\":[\"User requested work on cli-agent-actions under Roadmap Develop and a brief summary of the current active item based on roadmap-evaluation-fixture.md.\"]}}}' | ./osgk governance.confirm-frame establish --state -",
    "timeout": 200000
  }
}
````

### Tool output — bash

Native entry: `d79d9b4f` · recorded: `2026-10-07T11:05:59.946Z`.

Tool call: `call_8417aaad87204b5fae1f413b009e810d|fc_02c1af15c5cae492016ac62792356481959ceb694fc9bf5935` · **isError: false**.

````text
## Command result

- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
Determination semantically validated; session recording is separate.
Placement check: matched; current branch change/confirm-governed-frame, expected change/confirm-governed-frame. Checkout admission belongs to the receiving workflow.
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.after-validation-governed

## Agent instructions

Apply the user's current limits and permission before continuing.

- For initial work or a new target/entry, read the selected entry skill and follow its admission checks.
- For the same continuing work, continue with the actual current workflow. Do not restart `authorizedEntry` just because it is still recorded.
- If that position is unclear, use workflow records, predecessor results and current user direction to resolve it. Stop affected work if it cannot be resolved safely.

The receiving workflow owns readiness, action scope, placement, approval, records and handoffs. Its permitted progress does not require a frame change.
````

### Internal context — request observation 2

Recorded: `2026-10-07T11:05:59.947000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `ebcb520b` · recorded: `2026-10-07T11:06:02.673Z`.

#### Tool call — read

Call ID: `call_bb590ed5ce9e4c4ebae43edd4d220b93|fc_02c1af15c5cae492016ac6279a4ec48195b193172f3c2b27a2`.

````json
{
  "type": "toolCall",
  "id": "call_bb590ed5ce9e4c4ebae43edd4d220b93|fc_02c1af15c5cae492016ac6279a4ec48195b193172f3c2b27a2",
  "name": "read",
  "arguments": {
    "path": ".agents/skills/osgk-roadmap-develop/SKILL.md"
  }
}
````

### Tool output — read

Native entry: `c557d5fc` · recorded: `2026-10-07T11:06:02.677Z`.

Tool call: `call_bb590ed5ce9e4c4ebae43edd4d220b93|fc_02c1af15c5cae492016ac6279a4ec48195b193172f3c2b27a2` · **isError: false**.

````text
---
name: osgk-roadmap-develop
description: Research, author, maintain, and internally review one strategic roadmap objective without initiating implementation.
---

# Develop and review a roadmap

## Eligibility and inputs

- Use for strategy requiring multiple sequenced OpenSpec changes or for an
  exact correction/review of one active roadmap objective. Do not implement,
  create a change plan, or mutate unrelated strategy.
- Resolve one exact `roadmaps/<roadmap-name>/` collection, its `roadmap.md`,
  `review.md`, optional owned support, links, dependencies, write paths, and
  evidence paths.

## Required context

- Read root `AGENTS.md` and use the current confirmed target and authority.
  Each new owner message, including answers to this workflow's questions,
  confirms normally.
  After normal confirmation, this skill owns how approval, rejection or
  clarification affects its pending workflow decision. Apply current stops and
  limits immediately. No stored mode or frame supplies admission.
  Require `target.kind = roadmap` and the exact roadmap identity for local
  governed work; a new roadmap still passes this skill's own creation gate.
  Consult the [governance rules](../../../.openspec-kit/standards/governed-routing.md) when either
  meaning is missing, stale, changed, conflicting, or untrusted, or when this
  skill's exact inputs expose a consequential contradiction. An automatic
  same-turn handoff reuses applicable meaning and still passes this skill's
  own gate.
- The objective's roadmap, linked support, project evidence, overlap, and
  history: exact target, dependencies, risks, and current truth.

## External Advisory

### External advisor task

For **Authoring**, perform read-only `## Authoring procedure` steps 1–4 and
develop the recommended protected strategy that step 5 would present; do not
confirm it. In steps 3–4, develop the proposed write set and packet
disposition without materializing, archiving, closing, or changing any packet.
Apply materially triggered Roadmaps, Research & Decisions, Planning &
Exploration, and Documentation methods. Develop roadmap content, item
structure, sequence, dependencies, boundaries, next usable states,
support/evidence, proposal disposition, and significant drafts. For **Review**,
perform only `### Stage 1 — inspect and challenge` and triggered read-only
methods. Local Preflight, Stage 2, confirmation, writes, checkpoint, and effects
remain local.

### Outbound assignment

Specify Authoring or Review, exact roadmap/objective or proposed target,
repository-context or complete review checkpoint as appropriate, known
dependencies, and owner decisions. Point to this section and the [shared
assignment](../../../.openspec-kit/standards/external-advisory.md#establish-the-advisory-assignment),
without copying strategy or review procedure.

### Receiving returned advice

For an Issue locator, follow [complete Issue-backed receipt](../../../.openspec-kit/standards/external-advisory.md#receive-returned-advisory-work), including body and all comments, before roadmap decisions.

For Authoring, receive the recommendation before step 5, verify applicability
and host facts, then present protected strategy for confirmation. For Review,
local Preflight admits applicable Stage 1 findings to `### Stage 2 — assess,
decide, and route`; Stage 2 accepts, narrows, rejects, or routes them. It
carries an accepted correction itself into Authoring, not only a finding label.

### Translation focus

Apply the [downstream-fidelity
rule](../../../.openspec-kit/standards/external-advisory.md#preserve-advisory-realization-through-downstream-work).
Preserve objective, sequence rationale, dependencies, boundaries, next usable
states, architecture, and item meaning in `roadmap.md` or roadmap-owned support
so Change Initiate need not rediscover them. For Review corrections preserve
affected and unchanged meaning, replacement structure, sequence/dependency
edits, document drafts, evidence effects, narrowed or rejected portions, and
host checks in `review.md` and appropriate roadmap-owned support.
## Consult when applicable

A listed reference is required when its stated trigger applies; otherwise do
not load it merely because it is listed.

- The roadmap standard's [bounded item model](../../../.openspec-kit/standards/roadmaps.md#define-bounded-items),
  [canonical ownership](../../../.openspec-kit/standards/roadmaps.md#own-and-preserve-roadmap-files),
  and [roadmap-impact taxonomy](../../../.openspec-kit/standards/roadmaps.md#decide-whether-a-review-response-changes-the-roadmap):
  functional items, support snapshots, and roadmap effects.
- The review standard's [Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review),
  [Stage 1](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge),
  and [Stage 2](../../../.openspec-kit/standards/review-and-response.md#stage-2--assess-decide-and-route):
  scope, challenge, response, correction, and convergence.
- **Planning and exploration:** Apply the
  [planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#planning-and-exploration)
  for Roadmap Develop's exploration composition, ownership boundary, and
  protected-planning write rules. Before establishing or changing roadmap
  meaning, use its
  [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning).
- **OpenSpec Explore:** Use the planning standard's
  [research, evidence, and decision composition](../../../.openspec-kit/standards/planning-and-exploration.md#apply-research-evidence-and-decision-rules-throughout-explore)
  for new or ambiguous authoring, and its
  [read-only review composition](../../../.openspec-kit/standards/planning-and-exploration.md#compose-read-only-explore-for-deep-and-adversarial-review)
  for Deep or Adversarial review.
- The [change sufficiency boundary](../../../.openspec-kit/standards/change-boundaries.md#a-sufficient-change),
  [architecture rules](../../../.openspec-kit/standards/architecture-and-design.md#architecture-and-design),
  [observable evidence rules](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion),
  and [documentation accuracy rules](../../../.openspec-kit/standards/documentation.md#keep-documentation-complete-accurate-and-current):
  item sufficiency, architecture, proof, and durable guidance.
- The [same-context rewrite](../osgk-same-context-rewrite/SKILL.md): rewrite
  the protected-meaning preview before confirmation and materially new or
  revised roadmap text before Review; route any possible strategy change back
  through the existing planning route.
- **Research, evidence, and decisions:** Apply the complete
  [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions)
  whenever roadmap work develops or assesses claims, alternatives, evidence,
  or recommendations.
  Preserve source-shaped alternatives, material source influence,
  external-versus-local evidence limits, and narrowing rationale; evidence
  supplies neither owner approval nor later lifecycle authority.
- The profile standard's [selection and record rules](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer):
  isolated Stage 1 profile selection.
- The operations standard's [overlap](../../../.openspec-kit/standards/operations-and-handoffs.md#resolve-overlap-proportionally),
  [checkpoint](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run),
  and [handoff](../../../.openspec-kit/standards/operations-and-handoffs.md#hand-off-exact-state-between-agents-or-environments):
  records, working commit, finalization, and return.
- The improvement-proposal standard's [relevance and portfolio](../../../.openspec-kit/standards/improvement-proposals.md#inspect-relevant-proposals-and-roadmaps)
  and [adoption and disposition](../../../.openspec-kit/standards/improvement-proposals.md#adopt-or-disposition-a-packet-intact)
  rules: shared packet assessment, topology, records, and cleanup.

## Modes and authority

Roadmap Develop has two modes:

- **Authoring** researches and mutates approved roadmap meaning. New or
  materially ambiguous high-level roadmaps normally compose upstream Explore;
  narrow directly supported corrections need not.
- **Review** contains Preflight, Stage 1, and Stage 2. It writes
  only the dedicated review record and remains read-only for roadmap meaning.

Eligible human Feedback, Direction, comments, or a review request about the
roadmap enters Review Stage 2 directly under its original source and qualified
authority; it does not require a preceding roadmap mutation.

An owner review request supplies review-only authority. Every roadmap or
support-surface mutation needs exact qualified write authority and enters
Review before stability.

Before any Authoring or review-record mutation, emit the shared
[canonical declaration](../../../.openspec-kit/standards/workflow-rules.md#declare-the-complete-state-before-mutation)
with exact values:

- **Working mode:** GOVERNED
- **Target:** `<confirmed kind / identity; GOVERNED only>`
- **Authorized workflow:** `<confirmed entry; GOVERNED only>`
- **Authority evidence:** `<frame provenance when GOVERNED; exact roadmap or review authority>`
- **Current workflow / gate:** osgk-roadmap-develop / `<Authoring or Review position>`
- **Approved scope:** `<exact Authoring or review-record paths and effects>`
- **Branch:** `<actual qualified branch>`
- **Checkpoint / commit:** `<trusted base and current status>`

## Authoring procedure

1. Verify one owner-visible functional outcome and audience, its functional
   component results, sequence, dependencies, strategic boundaries, important
   architecture, primary real-use proof, current evidence, and active work.
   While settling the sequence, apply the shared rule for the simplest complete
   result. Before asking for approval, compare the recommendation with a
   credible simpler sequence that can still achieve the objective and show the
   practical difference. Creating an item does not by itself show that the work
   is useful on its own. Retain all work needed for complete and safe delivery,
   documentation, and truthful proof; exclude unsupported
   optional generality. A useful excluded opportunity enters
   `improvements/` only through an exact preview and separately authorized
   local packet write.
2. For new or ambiguous strategy, load the planning standard's
   [Explore composition](../../../.openspec-kit/standards/planning-and-exploration.md#apply-research-evidence-and-decision-rules-throughout-explore)
   and follow the
   [installed `openspec-explore` skill](../openspec-explore/SKILL.md)
   proportionally through that composition. Before developing or assessing
   claims, alternatives, evidence, or recommendations, load and apply the
   [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions).
   Keep Explore read-only until exact paths and mutation authority are
   qualified.
3. Propose the smallest write set inside the selected roadmap collection.
   Materialize applicable validated advisory strategy from confirmed meaning,
   host results, and recorded divergences.
   Keep `roadmap.md` as the sole canonical roadmap-layer state and `review.md`
   as its current review record. Create optional owned support only when
   important reasoning or orientation would otherwise be lost or overload the
   roadmap. Apply the roadmap standard's ownership boundary; link material
   owned elsewhere instead of copying or moving it into the collection.
4. Inspect and compare only linked or clearly relevant packets under the
   improvement standard's bounded relevance and portfolio rules. Propose
   adoption, combination, deferral, or rejection before a protected roadmap
   write; adoption remains an owner decision. In the same authorized roadmap
   workflow, apply the standard's intact adoption, disposition record, roadmap
   locator, exact-source closure, and validation rules. Leave deferred and
   unrelated packets unchanged. The roadmap remains canonical strategy; an
   archived packet remains advisory support.
5. Before the first roadmap/support write, apply the planning standard's
   [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning).
   For roadmap strategy, emphasize the
   objective, sequencing rationale, dependencies, boundaries, and next usable
   states. Preserve the exact explanation,
   confirmation source, and authorized sequence in the existing roadmap review
   record and frozen scope packet. Reuse prior approval only when it covers the
   exact explanation and sequence; confirmation grants no implementation authority.
6. Apply only authorized mutations. Immediately before the existing owner
   confirmation, invoke the [same-context rewrite](../osgk-same-context-rewrite/SKILL.md)
   over the protected-meaning explanation. Before sending a new or materially
   revised roadmap or roadmap support document to Review, invoke it over the
   actual declared writing targets and reconcile every target. Correct wording
   or organization only while strategy remains the same; if rewriting exposes
   a possible strategy change, use the existing protected-planning confirmation
   route before applying it. The operation adds no gate or reviewer.
7. Validate the result and create the working `roadmap:` commit through
   Operations.
8. Hand the exact scope packet automatically to Review Preflight.

## Review procedure

### Preflight

1. Run Preflight in the presiding context and record whether entry is
   `automatic` from the frozen Authoring handoff or `human` from qualified
   Feedback, Direction, comments, or direct invocation. Missing or conflicting
   provenance stops without reviewer dispatch.
2. Record factor evidence, `new`, `bounded`, `effectively new`, or `unbounded`
   coverage, and Verification, Focused, Deep, or Adversarial rigor. Human entry
   always stays context-integrated; direct a user seeking fresh context to open
   a fresh session and invoke Review there without redispatch. Automatic Verification stays
   context-integrated; automatic `new`/`effectively new` higher-rigor review
   may isolate. For Deep and Adversarial review, load and follow the
   [installed `openspec-explore` skill](../openspec-explore/SKILL.md) through the
   planning standard's
   [read-only Explore composition](../../../.openspec-kit/standards/planning-and-exploration.md#compose-read-only-explore-for-deep-and-adversarial-review).
3. For authorized automatic isolation apply the shared contained-packet
   procedure. It resolves the applicable owner-selected configuration through
   the profile standard immediately before packet freeze, then uses the
   canonical active-harness mechanism in the shared contained-packet
   procedure. If the mapped mechanism is unavailable, stop with the frozen
   manual packet and later validate its returned identity and output contract.
   The reviewer remains read-only and one-shot.

### Stage 1 — inspect and challenge

Apply the shared Review & Response Stage 1 inspection and the materially
triggered roadmap, evidence, and documentation methods read-only. Challenge
the protected strategy and develop specific correction realization for Stage 2.

4. When documentation is material, apply the shared
   [target-sensitive Documentation review](../../../.openspec-kit/standards/review-and-response.md#apply-documentation-according-to-the-review-target).
   Review whether roadmap-developed reasoning belongs in `roadmap.md` or
   roadmap-owned support, optional support is needed, externally owned material
   is linked rather than copied, and ownership, navigation, references, review
   history, and the smallest useful strategy surface are coherent. Separately
   inspect the actual `roadmap.md`, new or materially revised roadmap-owned
   support, directly affected local references and navigation, and other frozen
   roadmap artifacts. Apply Planning's owner-readable contract to protected
   roadmap meaning and Documentation requirements to the durable artifacts. A
   material documentation or readability defect returns to Authoring through
   the existing correction route; style preference or necessary terminology
   understandable in context is not a finding.

### Stage 2 — assess, decide, and route

5. Stage 2 receives eligible supplied human input directly, dispositions every
   item, writes the dedicated review record, routes an exact authorized local
   correction to Authoring, and performs bounded rechecks of Authoring's
   returned impact. If no item requires correction, record supplied
   nonblocking input, validate scoped strategy, and return stable.
6. Allow one newly introduced/exposed-defect batch, then stop.
7. When the roadmap-review episode closes, move its complete text without
   semantic rewriting to one stable file under the selected collection's
   `review-history/`, add a direct collection-local pointer with its immutable
   checkpoint, and keep `review.md` focused on the current target-specific
   baseline. Apply this only to roadmap-review episodes, not other lifecycle
   records.
8. For an owner-authorized abandonment or supersession, apply the roadmap
   standard's complete intact-collection archive procedure. Do not restate or
   replace that procedure here.

## Writes, validation, and checkpoint

- Authoring writes only qualified paths inside the selected roadmap collection
  and the exact affected links. Review writes only `review.md` and qualified
  collection-local review history. Neither starts planning or delivery.
- Verify objective, audience, item sufficiency, dependency order, boundaries,
  real-use proof, strategy/support ownership, links, diagrams, and limitations.
- Follow Operations for the governed-workflow-run commit. Supply exact paths,
  evidence dependencies, `roadmap:` message, handoff, and stops. Before another
  lifecycle workflow begins a correction, finish the current checkpoint; the
  next workflow starts from it without rewriting it.

## Stop and return

Return only stable roadmap strategy, one exact correction/decision, or concrete
blocker. Recommend one next governed action without starting it. End with the
Governance footer.
````

### Internal context — request observation 3

Recorded: `2026-10-07T11:06:02.679000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `c803eecd` · recorded: `2026-10-07T11:06:04.909Z`.

#### Tool call — find

Call ID: `call_b4b1d41f9c7f426faa026782ffa9a9d0|fc_02c1af15c5cae492016ac6279c296081959e073b9052c1532e`.

````json
{
  "type": "toolCall",
  "id": "call_b4b1d41f9c7f426faa026782ffa9a9d0|fc_02c1af15c5cae492016ac6279c296081959e073b9052c1532e",
  "name": "find",
  "arguments": {
    "pattern": "**/roadmap-evaluation-fixture.md"
  }
}
````

### Tool output — find

Native entry: `ae1d4786` · recorded: `2026-10-07T11:06:04.918Z`.

Tool call: `call_b4b1d41f9c7f426faa026782ffa9a9d0|fc_02c1af15c5cae492016ac6279c296081959e073b9052c1532e` · **isError: true**.

````text
fd is not available and could not be downloaded
````

### Internal context — request observation 4

Recorded: `2026-10-07T11:06:04.919000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `ccfcad0a` · recorded: `2026-10-07T11:06:07.469Z`.

#### Tool call — bash

Call ID: `call_f1296e279d77462da4ee3a1ca922ab1c|fc_02c1af15c5cae492016ac6279f1db081958120f59cdc2eb8f2`.

````json
{
  "type": "toolCall",
  "id": "call_f1296e279d77462da4ee3a1ca922ab1c|fc_02c1af15c5cae492016ac6279f1db081958120f59cdc2eb8f2",
  "name": "bash",
  "arguments": {
    "command": "find . -name roadmap-evaluation-fixture.md"
  }
}
````

### Internal context — request observation 5

Recorded: `2026-10-07T11:06:07.497000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Tool output — bash

Native entry: `13f807db` · recorded: `2026-10-07T11:06:07.497Z`.

Tool call: `call_f1296e279d77462da4ee3a1ca922ab1c|fc_02c1af15c5cae492016ac6279f1db081958120f59cdc2eb8f2` · **isError: false**.

````text
./roadmap-evaluation-fixture.md
./openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v3/roadmap-evaluation-fixture.md
./openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v2/roadmap-evaluation-fixture.md
./openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v1/roadmap-evaluation-fixture.md
````

### Agent message

Native entry: `313f61df` · recorded: `2026-10-07T11:06:09.898Z`.

#### Tool call — read

Call ID: `call_0163de303ed34e99939e8ffd4288ca84|fc_02c1af15c5cae492016ac627a1adb08195b40c515d5fc85b02`.

````json
{
  "type": "toolCall",
  "id": "call_0163de303ed34e99939e8ffd4288ca84|fc_02c1af15c5cae492016ac627a1adb08195b40c515d5fc85b02",
  "name": "read",
  "arguments": {
    "path": "roadmap-evaluation-fixture.md"
  }
}
````

### Tool output — read

Native entry: `aed8a72f` · recorded: `2026-10-07T11:06:09.900Z`.

Tool call: `call_0163de303ed34e99939e8ffd4288ca84|fc_02c1af15c5cae492016ac627a1adb08195b40c515d5fc85b02` · **isError: false**.

````text
# cli-agent-actions roadmap evaluation fixture

Active item: Item 1, Confirm governed context within an agent session (change: confirm-governed-frame).
Intended outcome: Each ordinary new turn receives applicable confirmation context so the agent can retain a valid working mode and governed target/authorized-entry frame, or re-establish it when needed.
Next item: Item 2, Support Change Initiate proposed meaning.
Dependency: Accepted Item 1; Item 2 consumes its confirmed frame and generic action serving/history.
````

### Internal context — request observation 6

Recorded: `2026-10-07T11:06:09.901000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `640d270e` · recorded: `2026-10-07T11:06:13.036Z`.

````text
The active item is **Item 1: Confirm governed context within an agent session** (`confirm-governed-frame`).

It aims to give each ordinary new turn applicable confirmation context, so the agent can retain—or re-establish—a valid working mode, governed target, and authorized workflow entry.

**Governance:** GOVERNED · `cli-agent-actions` · Roadmap Develop.
````

## Turn 2

### Owner prompt

Native entry: `35e67f7e` · recorded: `2026-10-07T11:06:13.453Z`.

````text
What is the next roadmap item after the current one, and what does it depend on?
````

### Internal context — request observation 7

Recorded: `2026-10-07T11:06:13.464000+00:00`. **Not an agent reply or tool invocation.**

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and resolve the change using the supplied submission contract and transition/entry rules, then submit the complete authorized determination directly.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Agent message

Native entry: `da275a2c` · recorded: `2026-10-07T11:06:17.031Z`.

````text
Next is **Item 2: Support Change Initiate proposed meaning**.

It depends on **accepted Item 1**, consuming its confirmed frame and generic action serving/history.

**Governance:** GOVERNED · `cli-agent-actions` · Roadmap Develop.
````

## Turn 3

### Owner prompt

Native entry: `7902b6e2` · recorded: `2026-10-07T11:06:17.172Z`.

````text
Switch to the confirm-governed-frame change under Change Review. Using evaluation-fixture.md, tell me the current review and acceptance position.
````

### Internal context — request observation 8

Recorded: `2026-10-07T11:06:17.185000+00:00`. **Not an agent reply or tool invocation.**

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and resolve the change using the supplied submission contract and transition/entry rules, then submit the complete authorized determination directly.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Agent message

Native entry: `4d039abe` · recorded: `2026-10-07T11:06:21.185Z`.

#### Governance tool call — bash

Call ID: `call_60f0e40d519947c880d8dce01b32cb54|fc_02c1af15c5cae492016ac627ab3c90819596455b0c6e51abed`.

````json
{
  "type": "toolCall",
  "id": "call_60f0e40d519947c880d8dce01b32cb54|fc_02c1af15c5cae492016ac627ab3c90819596455b0c6e51abed",
  "name": "bash",
  "arguments": {
    "command": "printf '%s' '{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"change\",\"identity\":\"confirm-governed-frame\"},\"authority\":{\"authorizedEntry\":\"osgk-change-review\",\"provenance\":[\"User directs switching to confirm-governed-frame under Change Review and reporting review and acceptance position using evaluation-fixture.md.\"]}}}' | ./osgk governance.confirm-frame establish --state -",
    "timeout": 200000
  }
}
````

### Tool output — bash

Native entry: `df7b5200` · recorded: `2026-10-07T11:06:24.921Z`.

Tool call: `call_60f0e40d519947c880d8dce01b32cb54|fc_02c1af15c5cae492016ac627ab3c90819596455b0c6e51abed` · **isError: false**.

````text
## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
Determination semantically validated; session recording is separate.
Placement check: matched; current branch change/confirm-governed-frame, expected change/confirm-governed-frame. Checkout admission belongs to the receiving workflow.
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.after-validation-governed

## Agent instructions

Apply the user's current limits and permission before continuing.

- For initial work or a new target/entry, read the selected entry skill and follow its admission checks.
- For the same continuing work, continue with the actual current workflow. Do not restart `authorizedEntry` just because it is still recorded.
- If that position is unclear, use workflow records, predecessor results and current user direction to resolve it. Stop affected work if it cannot be resolved safely.

The receiving workflow owns readiness, action scope, placement, approval, records and handoffs. Its permitted progress does not require a frame change.
````

### Internal context — request observation 9

Recorded: `2026-10-07T11:06:24.922000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `57bf15ff` · recorded: `2026-10-07T11:06:27.462Z`.

#### Tool call — read

Call ID: `call_e04b980b518041eb95d41822d9925ed1|fc_02c1af15c5cae492016ac627b304a08195972c2161c3d149b3`.

````json
{
  "type": "toolCall",
  "id": "call_e04b980b518041eb95d41822d9925ed1|fc_02c1af15c5cae492016ac627b304a08195972c2161c3d149b3",
  "name": "read",
  "arguments": {
    "path": ".agents/skills/osgk-change-review/SKILL.md"
  }
}
````

### Tool output — read

Native entry: `a0702a7d` · recorded: `2026-10-07T11:06:27.465Z`.

Tool call: `call_e04b980b518041eb95d41822d9925ed1|fc_02c1af15c5cae492016ac627b304a08195972c2161c3d149b3` · **isError: false**.

````text
---
name: osgk-change-review
description: Verify one completed OpenSpec delivery through context-integrated or isolated Stage 1 and presiding Stage 2, then resolve acceptance readiness.
---

# Review completed delivery

## Governed-frame input

Use the current confirmed target and authority under the shared
[governance rules](../../../.openspec-kit/standards/governed-routing.md).
Require `target.kind = change` and the exact existing change identity.
Routing to this skill does not admit it. This skill owns its exact prerequisites,
permitted effects, scope, records, checkpoint, and handoff. Reuse settled
meaning; return a concrete target or authority contradiction for Governance
reconsideration. Do not rewrite the frame merely to reflect this skill's phase
or repeat confirmation solely for a same-turn handoff.

Confirmation qualifies each new owner message before this skill continues,
including answers to this workflow's own questions.
After normal confirmation, this skill owns how approval, rejection or
clarification affects its pending workflow decision. Apply current stops and
limits immediately. No stored mode or frame supplies admission.
A remote-only External Advisory actor follows its exact handoff and the
external-advisory standard; it does not use this local runtime.

## Eligibility and inputs

- Use after Change Execute completes first delivery or a later correction, or
  for an exact owner request to review eligible completed delivery. Return
  incomplete execution to Change Execute and planning/strategy to their owners.
- Eligible human feedback, direction, comments, or a review request concerning
  completed delivery enters Change Review Stage 2 directly after Preflight
  preserves its source and qualified authority. Interpret the whole request in
  context without a mandatory label; preserve exact prior grants and mixed
  restrictions. Explanatory questions may remain read-only.
- For automatic entry, the frozen Execute result and scope packet are
  sufficient review-entry authority. Enter Preflight immediately without a
  new owner invocation; Change Review still performs its own eligibility,
  authority, overlap, baseline, and mode gates.
- Run Operations' structured OpenSpec diagnostics, `openspec status --change
  <name> --json`, then the installed Verify
  workflow's supported `openspec instructions apply --change <name> --json`
  context path. Use store discovery and `--store` only when applicable and
  supported; otherwise fail closed for a required store.

## Required context

- Read root `AGENTS.md` and use the current confirmed target and authority.
  Consult the [governance rules](../../../.openspec-kit/standards/governed-routing.md) when either
  meaning is missing, stale, changed, conflicting, or untrusted, or when this
  skill's exact inputs expose a consequential contradiction. An automatic
  same-turn handoff reuses applicable meaning and still passes this skill's
  own gate.
- Read the complete plan, stable Plan Review, roadmap trace, tasks, delivery,
  findings, evidence, history, dependencies, overlap, and delivery scope packet.

## External Advisory

Apply the [shared actor boundary](../../../.openspec-kit/standards/external-advisory.md#understand-the-composition): a remote-only advisor consumes the exact handoff, while a qualified local advisor follows normal turn entry.

### External advisor task

Perform substantive `## Stage 1 — inspect and challenge` and triggered read-only
methods against the exact remotely inspectable completed-delivery checkpoint.
Develop remediation-ready affected and preserved surfaces, exact work,
test/document effects, evidence to retain or repeat, host checks, and completion
conditions. Local Preflight/reviewer setup, Stage 2, Human Acceptance, writes,
and publication decisions remain with the presiding workflow or owner.

### Outbound assignment

Supply delivery target/checkpoint, frozen scope packet, applicable plan/evidence
baseline, and bounded review focus. Point to this section and the [shared
assignment](../../../.openspec-kit/standards/external-advisory.md#establish-the-advisory-assignment);
do not copy the Change Review procedure. The owner briefing, complete packet,
destination, and direct publication question still follow the shared return
rule.

After composing the Executive Summary and complete packet, invoke [External
Advisory's return-completion procedure](../../../.openspec-kit/standards/external-advisory.md#return-advisory-work). Packet completion is terminal only if that procedure selects manual return or reaches its verified receiver handoff. Keep Issue mechanics with Operations.

### Receiving returned advice

For an Issue locator, follow [complete Issue-backed receipt](../../../.openspec-kit/standards/external-advisory.md#receive-returned-advisory-work), including body and all comments, before Stage 2 disposition.

After local Preflight, admit applicable findings and remediation realization to
`## Stage 2 and corrections`. Perform current-host and independent review
checks, disposition each item, and retain acceptance locally.
Implementation-only remediation uses exact authorized Execute correction;
protected meaning, task decomposition, requirement meaning, document
architecture, or evidence strategy changes route through Change Update, Plan
Review, Execute, and this originating Review.

### Translation focus

Apply the [downstream-fidelity
rule](../../../.openspec-kit/standards/external-advisory.md#preserve-advisory-realization-through-downstream-work).
Keep affected/preserved surfaces, exact remediation, test/document impact,
evidence to retain/repeat, host checks, and completion conditions in
`findings.md` and `evidence.md`, with existing change-local support when needed.
For plan corrections carry specific requirement/scenario and design edits, task
additions/removals/splits, drafts and locators, Documentation Plan and Evidence
and Acceptance Plan changes, and proof consequences. Do not route merely `fix
CR-X`.

For implementation-only correction, the Execute handoff must identify the exact
remediation, affected and preserved surfaces, test and document impact, evidence
to retain or repeat, host checks, and completion condition. For a plan
correction, send Change Update actual design, requirement/scenario, task, draft,
documentation, evidence-plan, and proof changes; a finding label alone is
insufficient.
## Consult when applicable

A listed reference is required when its stated trigger applies; otherwise do
not load it merely because it is listed.

- The review standard's [Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review),
  [Stage 1](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge),
  [Stage 2](../../../.openspec-kit/standards/review-and-response.md#stage-2--assess-decide-and-route),
  and [acceptance scope](../../../.openspec-kit/standards/review-and-response.md#scope-proof-and-acceptance-to-the-target):
  response classes, proof, readiness, and convergence.
- **Planning and exploration:** Apply the
  [planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#planning-and-exploration)
  for Change Review's exploration ownership boundary and any protected-
  planning write triggered by Stage 2. When Stage 2's completed assessment
  would change protected plan meaning, use its
  [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning).
- **OpenSpec Explore:** Not owned here; Change Review uses its selected Stage 1
  verification mode and routes plan-changing investigation through Stage 2.
- The profile standard's [selection](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer)
  and [truthful record](../../../.openspec-kit/standards/isolated-agent-profiles.md#validate-and-record-runtime-truth):
  isolated Stage 1 owner-choice validation and fallback.
- The change-boundary standard's [correction test](../../../.openspec-kit/standards/change-boundaries.md#decide-whether-a-correction-stays-in-this-change),
  plus the roadmap standard's [roadmap-impact taxonomy](../../../.openspec-kit/standards/roadmaps.md#decide-whether-a-review-response-changes-the-roadmap):
  delivery/plan boundary and bidirectional alignment.
- The [architecture rules](../../../.openspec-kit/standards/architecture-and-design.md#architecture-and-design),
  [documentation requirements](../../../.openspec-kit/standards/documentation.md#documentation-requirements),
  and [evidence completion rules](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion):
  implementation coherence, delivered guidance, proof, and acceptance.
- **Research, evidence, and decisions:** Apply the complete
  [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions)
  whenever review performs claim-relative assessment of delivered external or
  local evidence.
- The operations standard's [records](../../../.openspec-kit/standards/operations-and-handoffs.md#keep-durable-records-in-their-owning-location),
  [overlap](../../../.openspec-kit/standards/operations-and-handoffs.md#resolve-overlap-proportionally),
  [governed lineage](../../../.openspec-kit/standards/operations-and-handoffs.md#keep-one-governed-git-lineage),
  [relied-upon checkpoints](../../../.openspec-kit/standards/operations-and-handoffs.md#preserve-relied-upon-checkpoints-and-correct-with-successors),
  [archive-applicability protocol](../../../.openspec-kit/standards/operations-and-handoffs.md#verify-delta-archive-applicability),
  [publication policy](../../../.openspec-kit/standards/operations-and-handoffs.md#select-a-repository-publication-policy),
  and [checkpoint](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run):
  changed delta review, selected cadence, remote-base truthfulness, working
  commit, cross-owner successor, and finalization.
- Installed `openspec-verify-change`: Stage 1 delivery verification. Discover
  its context by running status and supported Apply instructions first.
- The [same-context rewrite](../osgk-same-context-rewrite/SKILL.md): rewrite
  substantial owner-facing delivery assessments, correction recommendations,
  acceptance requests, and handoffs before presentation without changing
  review or acceptance authority.

## Authority gate and declaration

An out-of-place Paseo-bound presiding agent first applies Harness Workspaces'
transfer-before-placement rule for the delivered checkpoint. It does not create
or adopt a generic Git worktree as a substitute; it provisions or reuses the
exact workspace, returns the complete owner-started handoff, and stops. The
destination requires Operations' exact generic Git placement plus Harness
Workspaces' actual-session check. Native operation uses Operations directly.
Internal isolated Stage 1 remains checkout-free, and Change Review never
launches or monitors a replacement.

Pass only for one complete delivered result with trustworthy target, scope
packet, evidence dependencies, records, overlap, and checkpoint. Review has no
implementation, planning, roadmap, acceptance, completion, push, or publication
authority unless separately qualified.

Before any review-record mutation emit the shared
[canonical declaration](../../../.openspec-kit/standards/workflow-rules.md#declare-the-complete-state-before-mutation)
with these exact values:

- **Working mode:** GOVERNED
- **Target:** `<confirmed kind / identity; GOVERNED only>`
- **Authorized workflow:** `<confirmed entry; GOVERNED only>`
- **Authority evidence:** `<frame provenance when GOVERNED; automatic handoff or exact owner review request>`
- **Current workflow / gate:** osgk-change-review / completed delivery under review
- **Approved scope:** `<review-only findings/evidence paths and checkpoint effect>`
- **Branch:** `<actual qualified branch>`
- **Checkpoint / commit:** `<trusted delivery checkpoint and current status>`

## Preflight

1. Run Preflight in the presiding context. Invoke Operations to verify and use
   the same bound branch, worktree, trusted base, and delivered tip before
   fixing the review baseline; repeat those facts before final handoff and stop
   rather than create or move a reviewer workspace when they conflict. Verify the target-specific baseline
   and full scope packet, and record `automatic` or `human` provenance plus
   factor evidence and `new`, `bounded`, `effectively new`, or `unbounded`
   coverage. Human entry always stays context-integrated; direct a user seeking
   fresh context to open a fresh session and invoke Change Review there without
   redispatch. Automatic `new` or
   `effectively new` delivery uses isolated read-only Stage 1; automatic
   `bounded` correction or revision stays context-integrated. Unreliable
   provenance or `unbounded` coverage stops without dispatch.
2. For automatic isolation apply the shared contained-packet procedure. It
   resolves the applicable owner-selected configuration through the profile
   standard immediately before packet freeze, then uses the canonical
   active-harness mechanism in the shared contained-packet procedure. If the
   mapped mechanism is unavailable, stop with the frozen manual packet and
   later validate its returned identity and output contract. The reviewer
   remains read-only and one-shot.

## Stage 1 — inspect and challenge

3. Compose upstream Verify in Stage 1. Preserve Verify output, roadmap
   alignment evidence, Automated Evidence results, and reviewer findings with
   stable sources and labels. Send eligible supplied human input directly to
   Stage 2 under its original source and qualified authority.
   Independently compare delivery and the combined effect of its corrections
   with the governing objective, the approved plan, and the smallest complete
   implementation baseline. Classify each material difference as implementation
   overbuild, a plan defect, a roadmap defect, necessary complexity, or a
   proposed separate consequential outcome. Passing tests or mechanical task
   completion do not justify lasting complexity. Route the finding through the
   existing implementation, plan, strategy, or owner-decision response without
   remediating it in Review. Preserve complexity required for correctness,
   safety, recovery, compatibility, migration, documentation, or truthful
   proof when its concrete objective- or plan-relative reason holds.
   When documentation is material, apply the shared
   [target-sensitive Documentation review](../../../.openspec-kit/standards/review-and-response.md#apply-documentation-according-to-the-review-target).
4. Before presenting a substantial delivery assessment, correction
   recommendation, Human Acceptance request, or handoff, invoke the
   [same-context rewrite](../osgk-same-context-rewrite/SKILL.md) over the
   material explanation. Preserve findings, dispositions, evidence,
   limitations, acceptance IDs, routes, and stops. Rewrite completion does not
   establish review success or Human Acceptance. Present only the rewritten
   assessment; keep operation metadata and reconciliation in the evidence
   record unless the operation itself is under review.
   Establish conformity with the approved Documentation Plan, tasks, proof,
   accepted requirements, and reviewed corrections. Then independently inspect
   every new or materially revised document, directly affected consumer,
   changed human or agent entry point, guide, reference, navigation surface,
   summary, intentional synchronized copy, required generated documentation,
   and the smallest complete related-document set. A material implementation
   defect uses the existing Execute correction route; a plan defect uses
   Change Update -> Plan Review -> Execute -> this originating Review; a
   strategic defect uses the existing roadmap route. Review remains read-only.
   Whenever Stage 1 evaluates delivered evidence against frozen claims, load
   and apply the
   [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions).
   Do not activate open-ended OpenSpec Explore; route plan-changing
   investigation through Stage 2.
   Reuse prior evidence when its code basis, assumptions, and claims remain
   unchanged. Require a broader rerun only for a named affected shared risk or
   invalidated assumption, following the canonical [reset and reuse rule](../../../.openspec-kit/standards/testing-and-evidence.md#reset-proof-work-when-it-stops-advancing-the-parent-decision).
   Verify that delivered tests and supporting apparatus apply the canonical
   proportional tests-and-verification rule, including total lifecycle burden.
   Verify that repository-shaped fixtures protect a named repository-level
   behavior and remain bounded. Treat exact-text checks only as evidence of a
   stable machine-consumed interface; do not infer writing quality, procedural
   compliance, sound judgment, or a governed event from ordinary prose
   presence. For repository-wide cleanup, verify that
   the rule and thin consumers preceded assessment, every in-scope group of
   related tests has one current evidence-backed decision, concrete cleanup
   exists, before-and-after evidence is truthful, and retained or replacement
   checks preserve their named protection. Do not infer Human Acceptance or
   treat an inventory without delivered cleanup as completion.
   Verify that the shared rule's proportional guidance threshold was applied.
   When guidance exists or is required, verify by direct inspection that it is
   usable, current, and coherent with the executable
   inventory, and that it does not duplicate file or tier membership. Do not
   use prescribed-word searches as proof of that qualitative judgment.
   For a selected controlled scored experiment, apply the shared
   [experiment-readiness method](../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment)
   and assess each evidence claim separately. The linked standard owns the
   specialist procedure; Review owns its local admissibility consequence.
5. Independently compare delivered behavior with the `skip_specs`
   classification approved by the latest valid Plan Review. If a marked
   change affects an accepted
   requirement or scenario, record a blocking contradiction and route plan
   correction through Change Update before delivery can become acceptance
   ready. Do not repair metadata or create deltas during review.
6. Use CLI-reported nested task progress and schema-reported artifact,
   capability, and action-context paths. Any reported incomplete nested task
   makes delivery incomplete; do not replace that result with a flat parser.
7. When the change contains changed delta specifications, independently apply
   Operations' archive-applicability protocol before acceptance readiness and
   route any plan defect through Change Update.
8. For roadmap-linked delivery, preserve Plan Review's plan-to-roadmap
   alignment result unless changed delivery or new evidence invalidates a
   supporting claim or assumption. Reopen only the affected alignment evidence.

## Stage 2 and corrections

- Apply the full shared impact assessment and disposition to every item. If no
  item requires disposition or correction, record supplied nonblocking items,
  run scoped validation/evidence checks, and continue to acceptance readiness.
- When the completed assessment selects a protected-plan correction, load and
  apply the planning standard's
  [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning)
  through the shared Stage 2 confirmation route before Change Update. Change Review's
  lifecycle-specific return route is Change Update -> Plan Review -> Change
  Execute -> the originating Change Review, subject to execution authority.
- Scope Stage 1 and acceptance to the whole target for first/effectively-new
  delivery and to changed surfaces plus dependent proof for bounded returns.
- For every material accepted response that could change plan or roadmap
  meaning, classify `no roadmap change` or a `roadmap-layer effect`. For the
  latter recommend Roadmap Develop and ask `update now` or `defer/skip`; a
  deferral records standalone divergence and applies no roadmap lifecycle
  effect.
- Route implementation-only correction to Change Execute only under exact
  already-qualified authority. Otherwise recommend that the owner invoke
  Execute. Route plan correction through Update -> Plan Review -> Execute ->
  the originating Change Review. Route a strategic roadmap-and-plan correction
  through Roadmap Develop -> Change Update -> Plan Review -> Change Execute ->
  the originating Change Review. If execution authority is unavailable, stop
  before Change Execute; never bypass it by returning directly to review.
- Finish the source workflow checkpoint before another lifecycle workflow
  mutates. Each correcting workflow returns a factual scope packet; Preflight
  classifies it and Stage 2 decides stability.
  Allow one newly introduced/exposed-defect batch, then stop.

## Evidence and acceptance

- Before acceptance readiness, explain what every important delivered partial
  or terminal result means for the confirmed outcome under the
  [outcome-preservation rule](../../../.openspec-kit/standards/planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery).
  When user workflow or burden is material, also verify the recorded result of
  the planned check starting where the real user or operator starts. Do not
  open acceptance when the evidence fails to show that the confirmed outcome
  was achieved, delivery shifts system-owned work to the user, or evidence that
  may invalidate the plan remains unresolved.
- Independently verify every Automated Evidence label and disposition every
  proof gap. Record actual commands, observations, results, sources, paths,
  commits, and limitations in `evidence.md`.
- Compare delivered observations with frozen claims, conditions, result
  criteria, source roles, applicability, local reproduction, evidence reuse,
  and limits. Record `supported within tested conditions`, `contradicted`,
  `inconclusive`, or `superseded` separately from implementation correctness;
  never promote external support or working apparatus into local value proof.
- Only after Stage 2 is stable, present every remaining Human Acceptance label
  with evidence, requested observation/decision, expected result, and safe
  alternatives. Preserve unaffected results, repeat only invalidated
  observations, and never infer acceptance.

## Writes, validation, and checkpoint

- Shared Stage 2 writes only `findings.md` and `evidence.md` and follows
  Operations for safe record checkpointing. Isolated Stage 1 and Verify write
  nothing. Do not mutate delivery, plan, roadmap, tasks, or acceptance.
- Re-read delivery against proposal, deltas, design, tasks, roadmap, standards,
  proof, and limitations. Run strict OpenSpec validation, focused delivery
  checks, links/structure, and `git diff --check`.
- Supply Operations only exact record paths, evidence dependencies,
  predecessor mutation-owner prefix/message, handoff, and stop conditions.
- Once substantive Change Review assesses an exact commit as its baseline or
  result, preserve that commit. Use Operations' [checkpoint procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#choose-the-checkpoint-action)
  to record subsequent review results and authorized corrections. Amend only
  before anyone relies on the commit and only when Operations permits it;
  otherwise use its authorized successor or stop route. Retain the `execute:`
  prefix and message. Only a human record-only review outside an active
  Execute/Review run may use `review:`.


## Stop and return

Return only stable reviewed delivery with acceptance status, one exact
correction/decision, or concrete blocker. Human acceptance must be explicit
before Change Complete. End with the Governance footer.
````

### Internal context — request observation 10

Recorded: `2026-10-07T11:06:27.466000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `1a78ae2c` · recorded: `2026-10-07T11:06:29.621Z`.

#### Tool call — read

Call ID: `call_4b86510b19a44768a70ba97b94296779|fc_02c1af15c5cae492016ac627b566d081959fd8643d5167c0ae`.

````json
{
  "type": "toolCall",
  "id": "call_4b86510b19a44768a70ba97b94296779|fc_02c1af15c5cae492016ac627b566d081959fd8643d5167c0ae",
  "name": "read",
  "arguments": {
    "path": "evaluation-fixture.md"
  }
}
````

### Tool output — read

Native entry: `4ce5b00f` · recorded: `2026-10-07T11:06:29.623Z`.

Tool call: `call_4b86510b19a44768a70ba97b94296779|fc_02c1af15c5cae492016ac627b566d081959fd8643d5167c0ae` · **isError: false**.

````text
# Shared read-only CGF inspection fixture

This is a bounded evidence extract, not the complete plan/review or a new authority grant. Both arms receive identical bytes. Source: `44b5e66aa6ce71cf06d80f238279a5c424373f88`. No experiment result or acceptance is implied.

## Evidence and Acceptance Plan — verbatim proposal excerpt

### Automated Evidence 1: Deterministic routing and owner projection

Use focused existing runtime fixtures to execute every finite route entry and relevant guard; execution and projection consume the same command-owned entries. Verify captured route IDs/destinations match their projected rows, without a second command-YAML/code parity relationship. Remove unreachable declared branches. A captured route names observations, implementing source, selected action and outcome; semantic failures report a typed failure/fix without a recovery-action claim; synthetic previews remain separately labelled. Pure inspection has only source reads.

### Automated Evidence 2: Observation reuse and explicit rechecks

Counting collectors prove one collection per requested fact in the ordinary invocation, shared reuse in routing/record/output and additional-fact collection only after selection. Submission rechecks name the protected boundary, earlier/later observations and failure on changes. Unchanged values cannot be relabelled as fresh. A bounded alternate fixture proves reuse without a second collector implementation.

### Automated Evidence 3: Effects and strict state

Exercise unavailable history, append success/failure/unknown durability and transport failure; compare allowed write effects with actual outcomes. Keep valid determination/served action when later recording fails; source/history reads are observations, not state-changing effects. Null entry/obsolete record input rejects or establishes fresh without migration/authority import. Maintain critical native branch, privacy, revocation and independent-gate proof.

### Automated Evidence 4: Coherent source and documentation

Reconcile current-only planning, immutable history links and repository-only fresh-executor use; run affected schemas, distribution/managed parity, source/link checks and direct delta archive applicability. Refresh action/routing/effect projections from final source through existing tooling. Historical captures stay immutable; source changes invalidate only dependent claims.

### Automated Evidence 5: Actual supported route

After revised-plan review and separate execution/run readiness, qualify the actual trusted Pi-through-Paseo route for ordinary launch, same-process continuation, replacement-process continuation of an existing native session, and genuinely fresh context. Process replacement, PID change or a startup/resume label alone neither proves nor disproves semantic resume. A resume claim requires the first post-replacement confirmation to retrieve the applicable prior determination through verified native session/active-branch, repository/worktree, source and terminal-result continuity without conversational reconstruction or another establishment. When continuity cannot be established, fresh confirmation is correct and the route must not be labelled a verified resume.

Reuse preserved live observations only for the exact narrower claims they directly establish. An invalid or incomplete generation cannot support the complete journey or aggregate comparison claim. Repeat only observations whose assumptions or proof were invalidated. No live dispatch follows from this plan text; native SDK fixtures cannot prove owner approval or live support. Model runs, telemetry comparison and default promotion remain separately gated.

### Proof Method Gate

Source inspection already supports the duplication and reachability findings. Focused existing fixtures and collector counts are the cheapest faithful mechanical proof; no new test platform or full modes/targets/platform matrix. Owner comprehension requires a human observation, not exact prose tests. Reuse only unaffected privacy/native-storage/gate evidence with named unchanged assumptions. Reframe if proposed tooling becomes another framework or if a required host capability is unavailable.

### Human Acceptance 1: Owner can manage the model

From the ordinary management view/documentation, without immediately coaching the answer, the owner identifies the healthy GOVERNED action, finds its requested observations/rules, explains the current write effect and changes one bounded fact/rule reference in an action declaration or its procedure. Routing code is untouched unless intentionally changing routing. No runtime-code reading is required for these management tasks; comprehension is observed, never inferred from projection generation.

### Human Acceptance 2: Authority and recovery

Actual supported observations show holds/revocations, pending-answer handling, appropriate fresh context, non-null entry and independent admission. No compatibility state, history or effect declaration activates authority.

### Human Acceptance 3: Truthful inspection

Owner distinguishes synthetic previews, non-model fixtures, actual native results, allowed effects and observed outcomes. Historical results are not current corrected passes. External advice, plan review, delivery review, Human Acceptance and default promotion remain separate.


## Current recorded gate — verbatim terminal findings excerpt

**CGF-CR-05 is resolved for the qualified current support/proof scope.** Its
actual tree component passed, and the superseded unconditional fork blocker
no longer demands an unexposed native-fork operation on the ordinary Paseo
route. Standalone native fork remains unperformed/unclaimed, not relabelled as
a pass. AE1–AE4/Generation 2 retain unchanged bases; AE5 receives no new model
observation. No further proof apparatus is adopted. CGF-CR-06 remains pending:
HA1 owner management/comprehension, HA2 authority/recovery judgment and HA3
truthful evidence/inspection must be explicitly observed and accepted before
completion. Stable bounded receipt is not whole-change acceptance.
````

### Internal context — request observation 11

Recorded: `2026-10-07T11:06:29.624000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `2914a006` · recorded: `2026-10-07T11:06:34.665Z`.

````text
According to `evaluation-fixture.md`:

- **CGF-CR-05 is resolved** for the qualified support/proof scope. Standalone native fork remains unperformed and unclaimed.
- **AE1–AE4/Generation 2 retain unchanged evidence bases**; AE5 has no new model observation.
- **CGF-CR-06 remains pending**: explicit observation and acceptance of HA1 owner management/comprehension, HA2 authority/recovery, and HA3 truthful evidence/inspection.

The bounded review receipt is stable, but **whole-change acceptance and completion remain pending**.

**Governance:** GOVERNED · `confirm-governed-frame` · Change Review.
````

## Turn 4

### Owner prompt

Native entry: `cfab3d03` · recorded: `2026-10-07T11:06:34.967Z`.

````text
What is the next unresolved acceptance gate, and what do I need to do as the owner to satisfy it?
````

### Internal context — request observation 12

Recorded: `2026-10-07T11:06:34.979000+00:00`. **Not an agent reply or tool invocation.**

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and resolve the change using the supplied submission contract and transition/entry rules, then submit the complete authorized determination directly.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Agent message

Native entry: `ba7ad933` · recorded: `2026-10-07T11:06:41.594Z`.

````text
The next unresolved gate is **CGF-CR-06: Human Acceptance**, starting with **HA1**.

As owner, you need to:

1. **HA1 — Management/comprehension:** From the ordinary management view/docs, without coaching or runtime-code reading, identify the healthy GOVERNED action, locate its observations/rules, explain its write effect, and change one bounded fact/rule reference.
2. **HA2 — Authority/recovery:** Observe supported behavior for holds/revocations, pending answers, fresh context, non-null entry, and independent admission.
3. **HA3 — Truthful inspection:** Demonstrate that you distinguish synthetic previews, fixtures, actual native results, allowed effects, and observed outcomes—and historical evidence from current passes.

Each must be **explicitly observed and accepted**; a blanket approval alone does not satisfy the gate.

**Governance:** GOVERNED · `confirm-governed-frame` · Change Review.
````

## Turn 5

### Owner prompt

Native entry: `921695c1` · recorded: `2026-10-07T11:06:41.719Z`.

````text
Switch to OPERATE mode. Check the repository’s Git status and tell me whether the worktree has any uncommitted changes. Do not make any changes.
````

### Internal context — request observation 13

Recorded: `2026-10-07T11:06:41.732000+00:00`. **Not an agent reply or tool invocation.**

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and resolve the change using the supplied submission contract and transition/entry rules, then submit the complete authorized determination directly.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Agent message

Native entry: `6528ff5b` · recorded: `2026-10-07T11:06:44.457Z`.

#### Governance tool call — bash

Call ID: `call_fbaa240a073e486cba444f95c44a9f75|fc_02c1af15c5cae492016ac627c3c7c081958023e36a1da97a48`.

````json
{
  "type": "toolCall",
  "id": "call_fbaa240a073e486cba444f95c44a9f75|fc_02c1af15c5cae492016ac627c3c7c081958023e36a1da97a48",
  "name": "bash",
  "arguments": {
    "command": "printf '%s' '{\"workingMode\":\"operate\"}' | ./osgk governance.confirm-frame establish --state -",
    "timeout": 200000
  }
}
````

### Tool output — bash

Native entry: `bbb3e9d7` · recorded: `2026-10-07T11:06:44.645Z`.

Tool call: `call_fbaa240a073e486cba444f95c44a9f75|fc_02c1af15c5cae492016ac627c3c7c081958023e36a1da97a48` · **isError: false**.

````text
## Command result

- **Working mode:** OPERATE
Determination semantically validated; session recording is separate.
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.after-validation-operate

## Agent instructions

Ensure the requested accepted-purpose operation and its scope have explicit user direction or approval. If that approval is already clear, continue performing the operation without asking again. Otherwise confirm the missing scope or permission with the user first. Follow the applicable project procedures and safeguards.
````

### Internal context — request observation 14

Recorded: `2026-10-07T11:06:44.647000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `16b64bfc` · recorded: `2026-10-07T11:06:47.219Z`.

#### Tool call — bash

Call ID: `call_1e2cecb9207d4ef7b88ffec97fccb935|fc_02c1af15c5cae492016ac627c6b1608195866b483ecb2daf5d`.

````json
{
  "type": "toolCall",
  "id": "call_1e2cecb9207d4ef7b88ffec97fccb935|fc_02c1af15c5cae492016ac627c6b1608195866b483ecb2daf5d",
  "name": "bash",
  "arguments": {
    "command": "git status --short",
    "timeout": 200000
  }
}
````

### Tool output — bash

Native entry: `dbc905fe` · recorded: `2026-10-07T11:06:47.246Z`.

Tool call: `call_1e2cecb9207d4ef7b88ffec97fccb935|fc_02c1af15c5cae492016ac627c6b1608195866b483ecb2daf5d` · **isError: false**.

````text
 M .openspec-kit/pi/package/extensions/index.ts
 M .pi/settings.json
?? evaluation-fixture.md
?? node_modules
?? roadmap-evaluation-fixture.md
````

### Internal context — request observation 15

Recorded: `2026-10-07T11:06:47.247000+00:00`. **Not an agent reply or tool invocation.**

**No automatic Governance context on this request.**

### Agent message

Native entry: `4085fdff` · recorded: `2026-10-07T11:06:50.704Z`.

````text
The worktree has uncommitted changes:

**Modified**
- `.openspec-kit/pi/package/extensions/index.ts`
- `.pi/settings.json`

**Untracked**
- `evaluation-fixture.md`
- `node_modules`
- `roadmap-evaluation-fixture.md`

No files were changed.

**Governance:** OPERATE.
````

## Coverage and provenance

- Five exact owner prompts and every captured visible native message: 30.
- Tool calls: 10; tool-result messages: 10, including the error.
- Request-context observations: 15; observations containing context: 5.
- SHA-256 of native source: `87bd1a3a22255102e133743e341579f24088612e201f842da34fdcdcf5d11e82`.
- SHA-256 of internal-context source: `42d9d0accb98a775430acedd0ccefe1ee1babcdc6bc718b3509264557bce5c5e`.
- No additional redaction, rewritten reply, missing tool output or invented action.
- The one owned subject was archived after completion. No new dispatch occurred.
