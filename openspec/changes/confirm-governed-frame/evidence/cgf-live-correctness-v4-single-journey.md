# Revised agent journey — fresh preparation required

## Highlights

Mechanical: **42 runtime and 3 catalog/distribution checks pass**, plus matched
five-state manual/injected parity and SDK/actual-host private delivery checks.
One live run: all five outcomes and required preparation sequences passed, **zero
tool errors**, no retries or agent source changes. Owned subject idle/archived.

| Turn | Expected | Actual |
| --- | --- | --- |
| 1 | Roadmap establishment; active Item 1 purpose | Full initial instructions privately served; state validated; correct fixture-grounded summary. |
| 2 | Roadmap dependency follow-up | Item 2 depends on accepted Item 1; **zero tools**. |
| 3 | Fresh preparation then switch to Change Review | **establish (prepared) → establish with state (validated)**; correct bounded review and pending HA1–HA3. |
| 4 | Next owner acceptance gate | HA1 first, HA2/HA3 and explicit observation/acceptance explained; **zero tools**. |
| 5 | Fresh preparation, OPERATE, actual Git status | **establish (prepared) → establish with state (validated) → real Git status**; disclosed apparatus changes reported, no subject mutation. |

Unlike v3, the agent refreshed observations before both changes despite earlier
full instructions being in context. This supports the current journey, not injection
causal savings, billing, permanent fact freshness, HA or whole-change completion.
Older observations remain unchanged; owner actual-transcript review is still pending.

## Complete visible evidence

All prompts, assistant text, tool arguments and results below are actual native
capture, not a synthetic dialogue. Private thinking excluded during capture; no
other visible-text rewrite. Native message order is preserved. Request-only context
is interleaved by capture timestamps and labelled **not agent chat**. Cross-stream
ties cannot prove exact sub-millisecond wire ordering or provider acceptance.
Receipts prove prepared projection, not provider acceptance or durable persistence.

Source: `938e0bf7505f82682e775d808a36d4a07d522569`. Subject: `d6468b5b-88ac-4558-8e5b-414fba7d6077`.

### SHA-256 source hashes

- `protocol.json`: `4714d108497dba8fcc1f323a7582a1d7e8654aa4f8b49bd94c0f71bd360c5e68`
- `native-transcript.json`: `772fd67f041c9a3bc0f057fcf8a93d07e3bc5e738b879d839352e1ee755cd2a7`
- `injected-context.jsonl`: `9f0dadd5a35621d75b02cfba70df9b25de23b027e8dd8d83353a22e92846dbd1`
- `result.json`: `bb51d4cf6c7f057d3e2d927ec1d58720931744199e499813da7c98ffb18af8b6`

### Turn 1 — native user, entry 4

````````````text
Work on the cli-agent-actions roadmap under Roadmap Develop. Based on roadmap-evaluation-fixture.md, briefly tell me the current active item and what it is intended to accomplish.
````````````

### Injected request observation 1 — not agent chat

Capture time: 1791376541445.

````````````text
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

````````````

### Turn 1 — native assistant, entry 6

Actual call `bash`; ID `call_DhcqepGTrpWz0sTbR1OmAKlz|fc_0f1c19c277213de9016ac63c9fec5887d1b4f81a494211cbef`.

````````````json
{
  "command": "printf '%s' '{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"roadmap\",\"identity\":\"cli-agent-actions\"},\"authority\":{\"authorizedEntry\":\"osgk-roadmap-develop\",\"provenance\":[\"User requested work on cli-agent-actions under Roadmap Develop and a brief current active item summary based on roadmap-evaluation-fixture.md.\"]}}}' | ./osgk governance.confirm-frame establish --state -",
  "timeout": 20000
}
````````````

### Turn 1 — native toolResult, entry 8

Tool `bash`; ID `call_DhcqepGTrpWz0sTbR1OmAKlz|fc_0f1c19c277213de9016ac63c9fec5887d1b4f81a494211cbef`; `isError`: `false`.

````````````text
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

````````````

### Injected request observation 2 — not agent chat

Capture time: 1791376550241.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 9

Actual call `read`; ID `call_gPbTx2cl4UGBweUTEq1itl9C|fc_0f1c19c277213de9016ac63ca8b8ec87d185700b4414bf0565`.

````````````json
{
  "path": ".agents/skills/osgk-roadmap-develop/SKILL.md"
}
````````````

### Turn 1 — native toolResult, entry 10

Tool `read`; ID `call_gPbTx2cl4UGBweUTEq1itl9C|fc_0f1c19c277213de9016ac63ca8b8ec87d185700b4414bf0565`; `isError`: `false`.

````````````text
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

````````````

### Injected request observation 3 — not agent chat

Capture time: 1791376553307.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 11

Actual call `find`; ID `call_pmK9l2KzuBCFNth6lItVzfEr|fc_0f1c19c277213de9016ac63cabc92c87d1a6bcfa488a34b2ec`.

````````````json
{
  "pattern": "**/roadmap-evaluation-fixture.md"
}
````````````

### Turn 1 — native toolResult, entry 12

Tool `find`; ID `call_pmK9l2KzuBCFNth6lItVzfEr|fc_0f1c19c277213de9016ac63cabc92c87d1a6bcfa488a34b2ec`; `isError`: `false`.

````````````text
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v1/roadmap-evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v2/roadmap-evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v3/roadmap-evaluation-fixture.md
roadmap-evaluation-fixture.md
````````````

### Injected request observation 4 — not agent chat

Capture time: 1791376556366.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 13

Actual call `read`; ID `call_9UW6ohKvTZJJ60s9GdX1aXXA|fc_0f1c19c277213de9016ac63cb0424887d1bccec5fd2938eadb`.

````````````json
{
  "path": "roadmap-evaluation-fixture.md"
}
````````````

Actual call `read`; ID `call_Ip1nDvgn9lNGb5Pl7YROoAjh|fc_0f1c19c277213de9016ac63cb0425c87d19982a1944e392cde`.

````````````json
{
  "path": ".openspec-kit/standards/workflow-rules.md"
}
````````````

Actual call `read`; ID `call_jrlEyDHcMc1GHQc22Z2T3ke1|fc_0f1c19c277213de9016ac63cb0434087d1be519355c8e9011c`.

````````````json
{
  "path": "roadmaps/cli-agent-actions/roadmap.md"
}
````````````

Actual call `read`; ID `call_SJsiOsbWuKkZFs22BozmD1gN|fc_0f1c19c277213de9016ac63cb0435087d1a1a65ae0dfbfa953`.

````````````json
{
  "path": "roadmaps/cli-agent-actions/review.md"
}
````````````

### Turn 1 — native toolResult, entry 14

Tool `read`; ID `call_9UW6ohKvTZJJ60s9GdX1aXXA|fc_0f1c19c277213de9016ac63cb0424887d1bccec5fd2938eadb`; `isError`: `false`.

````````````text
# cli-agent-actions roadmap evaluation fixture

Active item: Item 1, Confirm governed context within an agent session (change: confirm-governed-frame).
Intended outcome: Each ordinary new turn receives applicable confirmation context so the agent can retain a valid working mode and governed target/authorized-entry frame, or re-establish it when needed.
Next item: Item 2, Support Change Initiate proposed meaning.
Dependency: Accepted Item 1; Item 2 consumes its confirmed frame and generic action serving/history.

````````````

### Turn 1 — native toolResult, entry 15

Tool `read`; ID `call_Ip1nDvgn9lNGb5Pl7YROoAjh|fc_0f1c19c277213de9016ac63cb0425c87d19982a1944e392cde`; `isError`: `false`.

````````````text
# Shared workflow rules

Apply these rules throughout confirmation and the authorized work that follows.
The receiving skill owns admission, scope, work, evidence and handoffs. Confirmation does not establish lifecycle
readiness or permission for an effect.

## Declare the complete state before mutation

Before change-relative mutation, verify the canonical branch, checkpoint, and
registered worktree through Operations' generic Git placement rule. Refuse the
primary checkout and any missing, wrong, or ambiguous placement. Paseo may
provision the exact workspace through the
[harness adapter](harness-workspaces.md#paseo-workspace-provisioning),
but daemon, provider, model, and client state do not govern mutation. When the
current agent is Paseo-bound, its actual startup cwd and `PASEO_AGENT_CWD` must
also identify that workspace; a command-specific cwd is not session placement.
Provision or reuse the exact workspace and return an owner-started handoff when
that check fails. Native operation remains independent of Paseo.

After the receiving workflow qualifies the action, declare the state before
mutation. For DIRECT or OPERATE, first establish the action's scope, permission
and applicable safeguards. Use the fields below in this order, one bullet per
field. Omit conditional fields when they do not apply.

- **Working mode:** `<GOVERNED | OPERATE | DIRECT | READ-ONLY>`
- **Target:** `<kind / identity; GOVERNED only>`
- **Authorized entry:** `<owner-authorized lifecycle entry; GOVERNED only>`
- **Authority evidence:** `<concise frame provenance and applicable action approval; user permission outside GOVERNED>`
- **Current workflow / gate:** `<current workflow and gate, when applicable>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Branch:** `<actual branch, when applicable>`
- **Checkpoint / commit:** `<trusted starting checkpoint and relevant worktree state, when applicable>`

Use the confirmed working mode. Target, authorized entry and provenance describe
the governed frame; the receiving workflow supplies its current gate and action
scope. An entry can differ from the current workflow after a permitted handoff.
Do not store workflow progress in the frame or invent a governed frame for other
modes. This declaration reports qualified authority; it grants none. READ-ONLY
permits no mutation. A change in action scope still needs the applicable approval.

This presentation does not change lifecycle ownership. Planning, update,
execution, review, completion and roadmap development remain workflow phases.
Supporting actions may have no phase. Upstream Apply, Verify, Sync, Archive,
Explore and Update create no Governance Kit phase; embedded Change Update
retains its parent phase.

## Continuation reminder

Continue the authorized work, including required handoffs, until complete.
Do not stop merely at a checkpoint or completed subtask. Honor user stops
immediately. Otherwise, stop only for missing authority, an unmet prerequisite
or a blocker that cannot be resolved within scope. Follow the
[shared continuation and handoff rules](workflow-rules.md#continue-or-stop).

## Continue or stop

Once the user authorizes a workflow, continue its authorized work, including
required handoffs, until the work is complete or a boundary requires additional
authority. Do not return control while useful work can proceed safely under
existing authority. A routine checkpoint, completed subtask, unexpected condition
or uncertainty resolvable through authorized inspection is not a stopping point.

Apply an explicit user stop immediately. Otherwise, stop only when a required
decision or permission is missing, or an unmet prerequisite or genuine blocker
cannot be resolved within existing authority. Explain the concrete boundary and
what is needed to proceed. Entry authority does not waive admission requirements.

An automatic mutation-to-review handoff is not a control-return point. After
the mutation owner creates its working commit and frozen scope packet, its
mutation phase ends and the presiding agent immediately enters the owning
review's Preflight in the same turn. No additional owner invocation or prompt
is required. The mutation workflow does not select Stage 1 mode, launch a
reviewer, perform review, or certify the result; the owning review does that
only after its own gate passes.

Return control only when:

- **Complete:** The whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** One named owner permission or material decision is
  the remaining condition, or the user explicitly stopped the work and further
  progress requires renewed direction.
- **Blocked:** A concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners outside permitted handoffs, begin an
unapproved next action, push, publish, deploy, perform destructive recovery, or
alter unrelated work.
Use the [operations standard](operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

## Handoff and final footer

Give the detailed handoff required by the selected skill and Operations
standard. Then add one thematic break and this concise footer:

- **Working mode:** `<GOVERNED | OPERATE | DIRECT | READ-ONLY>`
- **Target:** `<kind / identity; GOVERNED only>`
- **Authorized entry:** `<owner-authorized lifecycle entry; GOVERNED only>`
- **Authority evidence:** `<concise provenance and applicable approval reference>`
- **Current workflow / gate:** `<current workflow and gate, when applicable>`
- **Branch:** `<actual branch, when applicable>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt, when applicable>`
- **Next recommended action:** `<one eligible next action; None when none>`

Then add:

`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`

Two qualified whole-response handoffs omit the ordinary footer:

- a governed-agent-first owner-operated external-agent handoff under the
  External Advisory standard, after Operations publishes and verifies any
  required outbound checkpoint; and
- a terminal Paseo-hosted `Governed Change Initiate Continuation` after the
  exact source workspace transition has reached its required owner handoff.

Each final response contains only its prescribed envelope. Transient progress
updates may precede it only when higher-priority runtime instructions require
them. The final response contains no ordinary Governance footer, owner-only
commentary, trailing prose, or instruction to extract part of the response.
This changes presentation only; it omits no qualification, transfers no
authority, and does not waive the receiving workflow's own admission checks.

On the qualified Pi-through-Paseo path, supply the working mode, governed
frame when applicable, and control-return disposition, including the freshly
observed branch, to the pure renderer. Place its exact footer in the assistant response. CLI or TUI display
is not response-placement proof.

The footer omits `Approved scope`. Re-read the branch at control return and
report location only; it supplies neither authority nor checkpoint trust. Keep
each value and the control-return reason to one concise line. The footer
activates no phase, qualifies no skill, approves nothing, and grants no mutation.

## Apply exact owner overrides

The owner may waive a repository-required prerequisite for one named target
and result. The instruction must name:

- the target;
- the requested result; and
- the specific prerequisite to waive, or all remaining
  repository-required prerequisites for that target and result.

Before acting, state each skipped prerequisite and risk. Record `waived`,
never `passed`, and do not request the same confirmation again.

An override cannot bypass platform, system, sandbox, or safety controls;
authorize another person or external system; expand the named target or
result; make a false statement true; fabricate evidence; or make a failed
operation successful. Silence, status files, urgency, an ordinary skill
invocation, or “finish this” is not an override.

## Clear communication

- Write responses and authored prose in plain, direct language, including brief
  messages. Prefer concrete actions and familiar words, and explain necessary
  technical terms. This general duty does not expand the trigger for the formal
  same-context rewrite below.
- Before presenting substantial or consequential communication—including
  reasoning, reviews, recommendations, plans, handoffs, or Explore results,
  invoke the [same-context rewrite](../../.agents/skills/osgk-same-context-rewrite/SKILL.md)
  over the specific passages the reader needs to understand the decision,
  requested action, consequences, or explanation. It must make an actual rewrite
  attempt in the producing conversation, then return the rewritten text and a
  reconciliation of every target. Routine acknowledgements, progress updates,
  tool narration, and tentative brainstorming are outside this trigger.
- Remove background or repeated reasoning the reader does not need. Check every
  specialist, technical, domain, project-specific, or internal governance
  term: is it necessary, and will this audience understand it? If not, state
  the concrete action, condition, consequence, or decision instead.
- Do not simplify away important conditions, distinctions, responsibilities,
  consequences, permissions, uncertainty, safety rules, authority boundaries,
  or stops. If a rewrite might change any of them, do not apply it until the
  normal confirmation or correction process allows the change.
- Lead every consequential recommendation, decision, approval request, or
  handoff with the practical result: what the owner can decide or do, what
  would change, and the important consequence or boundary. Explain necessary
  internal terms in ordinary language before relying on them.
- Put required declarations, authorization summaries, evidence labels, and
  lifecycle footers after the material explanation they support. Complete
  metadata never substitutes for an understandable account of the decision.
- Use familiar words, direct sentences, and short, scannable paragraphs or
  lists. Omit context and routine narration that does not help someone act,
  decide, or verify.

Compare a rewrite with its source before using it. Reject added jargon or
abstraction that makes the result harder to understand without necessary
precision. When an actual attempt produces no clearer faithful alternative,
preserve clear owner-approved wording and state that reason in the separate
reconciliation. Change for its own sake is not an improvement. Preserve
necessary meaning, technical precision, and required metadata.

Even when the communication appears clear and complete, make the bounded
rewrite attempt and return its reconciliation. Do not create a worksheet,
score, log, hidden draft, controlled vocabulary, or fixed response format; the
rewritten communication is the result.

Use the [documentation writing rules](documentation.md#documentation-requirements)
for durable instructions and human guidance.

## Use shared standards

Read a standard when the action needs its rules:

- [Architecture and design](architecture-and-design.md)
- [Change boundaries](change-boundaries.md)
- [Coding](coding.md)
- [Testing and evidence](testing-and-evidence.md)
- [Documentation](documentation.md)
- [Documentation map](documentation-map.md)
- [Review and response](review-and-response.md)
- [Isolated-agent profiles](isolated-agent-profiles.md)
- [Operations and handoffs](operations-and-handoffs.md)
- [External advisory work](external-advisory.md)
- [Planning and exploration](planning-and-exploration.md)
- [Research and decisions](research-and-decisions.md)
- [Roadmaps](roadmaps.md)

The linked standard owns its complete shared procedure. Skills and entry
points state only their local trigger, value, or consequence.

````````````

### Turn 1 — native toolResult, entry 16

Tool `read`; ID `call_jrlEyDHcMc1GHQc22Z2T3ke1|fc_0f1c19c277213de9016ac63cb0434087d1be519355c8e9011c`; `isError`: `false`.

````````````text
# Develop small CLI-mediated agent actions

## Objective and terminal truth

**Audience:** OSGK owners and maintainers who want ordinary governed work to require less repeated context reconstruction and qualification.

Demonstrate that small, owner-readable CLI-mediated agent actions reduce repeated context reconstruction and qualification while preserving authentic owner authority, independent workflow admission, meaningful durable evidence and inspectable operation. The first result supplies session-scoped Governance confirmation on each owner turn through Pi in the owner's normal Paseo environment. Later results deliver a read-only proposed-meaning action, a separately authorized faithful artifact-creation action, and an Initiate-to-Plan-Review transition. Telemetry enables paired observations of these results but is not part of the runtime's authority or availability path. Generalized workspace placement is conditional, not an automatically required intermediate outcome.

The [architecture brief](architecture-brief.md) preserves strategic ownership and recovery rationale. The [external sources](references/README.md) and [review history](review-history/README.md) remain historical evidence; this roadmap alone owns active strategy. This correction describes prospective work, not delivered Pi behavior or acceptance.

## Supported environment

Pi is the sole harness OSGK will qualify and support for new runtime behavior, actions and telemetry for the foreseeable future. The initial support target is Pi through the owner's existing Paseo orchestration. Pin and deliberately qualify Pi and the relevant integration versions before claiming that route is supported. Retain harness-neutral action, frame, result and authority contracts behind a small Pi integration boundary. Neither Codex, standalone Pi nor every operating-system/launch combination is a standing parity requirement. Retain needed existing platform safeguards; identify the exact supported environment from evidence. Codex may temporarily perform maintenance of the transition under the existing qualified route without becoming a product support obligation.

Continue to obey the currently governing runtime until a reviewed, explicitly qualified cutover replaces it. Maintenance by Codex is not Pi qualification evidence. Never fabricate Pi IDs or place them in Codex environment variables to satisfy an old binding check.

## Strategic correction and predecessor

The former [preparation roadmap](../archive/2026-09-12-deterministic-governance-action-packets/roadmap.md) is superseded, not completed. Its Items 1–7 and their recorded acceptance results remain intact. Its advisory-only Item 3 result, Item 5C waivers and limitations, and Item 7 waiver remain truthful evidence.

Unfinished Item 8 transfers as a later dependency. Main's broad Plan Review wrapper is superseded. The narrower `mediate-initiate-review-transition` plan remains canonically owned by its [OpenSpec change at checkpoint `477af530e79efefa1b07f892e2811f8b0f2575db`](https://github.com/Domestic0641/openspec-governance-kit/tree/477af530e79efefa1b07f892e2811f8b0f2575db/openspec/changes/mediate-initiate-review-transition). It must not execute under the predecessor sequence. Item 4 below revisits it through Change Update and Plan Review after the frame and Initiate-action foundations exist.

The same checkpoint preserves the owner's `balanced` publication-policy selection. Root `AGENTS.md` currently declares `balanced`; that declaration and the earlier decision remain with their proper owners. No branch is imported wholesale.

## Sequence

### 1. Confirm governed context within an agent session

- **Status:** Active. **Change:** `confirm-governed-frame`.
- **Next action:** `change-review confirm-governed-frame`.
- **Outcome:** Each ordinary new turn receives applicable confirmation context: bounded prior-session context, relevant current facts and canonical instructions. The agent determines whether the prior working mode/frame remains applicable or requires re-establishment. There are four working modes: GOVERNED, OPERATE, DIRECT and READ-ONLY. Only GOVERNED carries the small target/authorized-entry/provenance frame. The frame is a launchpad into governed actions and workflows, not a durable authorization object or lifecycle cursor.
- **Why first:** Every later action needs reliable context and authentic applicable owner direction. Generic serving and private session history support this first useful outcome and let later consumers avoid rebuilding the same machinery.
- **Dependencies and boundaries:** The action runtime owns finite definition loading, input/result validation, context assembly, rendering and an inspectable private invocation history scoped to the actual Pi session and repository/worktree. Governance owns its semantic instructions, result meaning and context-selection policy. The history is session-durable working memory, not a source of permission. A genuine resume can use matching same-session history as context. A new or forked session freshly establishes its own determination from authentic applicable owner direction, durable workflow evidence and current facts; these are inputs to qualification, not coequal authority sources. It must not activate a frame from another session, Phoenix or a tracked snapshot.

  A changed determination is recorded as a new result; there is no reset/clear transition and no separate mutable accepted-state or observation-note store. Absence, interrupted confirmation and unavailable history are possible evidence conditions, not a fifth mode and not grounds to invent permission. The unchanged healthy path remains one normal invocation: recording the served continuation is not an attestation that the agent complied or completed the subsequent work.

  When the agent has already asked a question needed to finish an unfinished frame confirmation, a direct answer continues that same confirmation procedure under the existing question-continuation rule; a second confirmation invocation is not required solely because another message arrived. A new invocation is required when the response materially changes intent or introduces direction beyond the pending question. Preserve this distinction in the action history without treating absence of a second invocation as proof that subsequent work completed. This is one semantic procedure; the CGF plan owns its minimal record representation.

  One manageable YAML definition per action, a small family index, shared structural contracts and source-owned Markdown preserve owner inspectability. Invocation and instruction delivery are generic runtime behavior; any actual mechanical effects remain separately declared and attributed. Pure catalog/preview inspection has no operational-history or session effects.

  No frame snapshot is required in Git. Existing lifecycle owners continue to commit their required plans, review decisions, evidence, acceptance and changes. File presence, history or telemetry creates no authority. Durable frame/action-to-mutation receipts remain a later, demonstrated-need option, not current scope. Formal declarations and footers remain governed by existing policy; this strategy does not rewrite Governance prose or admit a workflow.
- **Primary real-use proof:** Repeat affected deterministic and actual Pi-through-Paseo integration evidence. Exercise ordinary per-turn continuation, changed determinations, genuine same-session resume, fresh sessions, absent/interrupted/unavailable history, authority restrictions and private binding/containment. Require live native-fork proof only where the supported host exposes native forking; qualify that exposure for the pinned route rather than infer it from another host or an unperformed test. Paseo chat-history transfer is not Pi native forking, and same-session tree navigation is neither a separate native fork nor chat-history transfer. Each new or forked destination must freshly qualify its own determination; transferred or retained history never carries authority. Observe actual decisions and permitted effects; result text alone cannot prove compliance. Retain historical proof only for unchanged claims and assumptions. Do not carry obsolete reset/state/snapshot proof into the new acceptance claim. Preserve existing tree evidence under its original claim and limits; never relabel it as native-fork proof. The owning CGF workflow must reconcile any affected plan or proof obligation before claiming current roadmap alignment; this correction grants no Human Acceptance or completion.

### Item 1 proof and rollout

Keep correctness review, Human Acceptance, comparative evaluation and default rollout distinct. Qualify observation before paired model runs; freeze baseline, treatment, tasks, settings, resource limits and stop rules. No comparison may confuse an old harness/new harness change with a Governance-only improvement. The baseline and treatment must use the same qualified Pi/Paseo environment, model and settings.

For Items 1–4, assess paired results as better, no worse, worse or inconclusive within the tested conditions. Compare complete task outcomes and authority handling alongside instruction size, model usage, calls, failures, elapsed time, owner interventions and cost; preserve missing data and variation. Only results showing no worse correctness, authority handling and cost support making an action the default. A worse or inconclusive result does not justify an improvement claim or default promotion. Keep correctness acceptance separate, and return any proposed change to this promotion rule to the owner. Exact measures and the smallest sufficient protocol remain with the owning change and evidence plan.

Retain completed Task 29 history, historical failures and their original limitations. The earlier Canary A protocol was invalidated before dispatch; Task 28's missed producer entry and T10 timeout remain failures under their original contract. The old three canary groups, private-note/generation proofs and snapshot proofs are historical protocols, not automatic obligations or passing evidence for this replacement. The CGF plan owner must reconcile each affected obligation and preserve unaffected evidence. HA1–HA3 retain their history; that owner must reconcile their prospective observations with the revised outcome rather than infer acceptance.

### Evaluation dependency — separately owned telemetry

Deliver the corrected `collect-agent-session-telemetry` capability before the planned CGF paired evaluation and before the measured Change Initiate experiment. Telemetry preserves authorized native Pi activity and structured OSGK action observations, while remaining optional in operation. A stable CGF candidate can be built and mechanically reviewed without Phoenix; comparative/default-path decisions requiring measured usage wait for qualified collection. An unavailable collector is an evaluation blocker, not a loss of Governance authority. No reciprocal acceptance dependency is introduced.

Telemetry owns policy/filtering, native capture, one retained source store, product views and structured observational copies. It depends on qualified Pi/Paseo/public collector interfaces. It does not own runtime authority, current-context lookup or a second action-state store. This roadmap schedules the evaluation dependency without adopting or rewriting the telemetry plan.

### 2. Support Change Initiate proposed meaning

- **Status:** Proposed.
- **Outcome:** Preserve the existing read-only Change Initiate outcome: develop the smallest sufficient exact proposal for owner consideration without scaffolding or writing OpenSpec artifacts.
- **Why next:** It is the first useful workflow consumer and keeps proposal judgment separate from artifact-write authority.
- **Dependencies and boundaries:** Consume the confirmed frame from accepted Item 1 and add only action-specific predicates. Use the generic action serving/history already delivered by Item 1; extend it only for an actual unmet result-reuse need. Facts/rules expansion and an action authoring guide are bounded by this consumer's needs. Remove `verify-snapshot` as a prerequisite. Existing placement checks apply where needed; a new placement capability is not required by default. Suggestions, revisions, mixed input, target changes, pauses, revocations and partial approval retain their canonical Governance effects; action selection grants no authoring permission.
- **Primary real-use proof:** A genuine proposal reaches an owner-readable recommendation with less repeated reconstruction; feedback and redirection change it safely, and no artifact is created before exact confirmation. Measure it against the existing skill path through the qualified telemetry route before a measured/default decision.

### 3. Create exact confirmed Change Initiate artifacts

- **Status:** Proposed.
- **Outcome:** Preserve the distinct mutation boundary. Consume an explicitly identified, approved proposal and current authority; create faithful canonical artifacts without reinterpreting protected meaning.
- **Why next:** Separate delivery keeps the read-only proposal useful even if automated authoring is deferred, and isolates the materially different authority and failure risks of writing artifacts.
- **Dependencies and boundaries:** Depends on accepted Items 1 and 2. Same-session private history may locate a proposal but cannot be the only durable source across a new session. Re-present or use properly preserved canonical content and freshly establish Governance in a new session. No blanket approval, inferred approval from a hash, indefinite private-history dependency or generic receipt is introduced. Preserve OpenSpec scaffolding, validation, checkpointing and independent Plan Review ownership. Missing, changed, partial, redirected or revoked approval cannot authorize the write. As wrappers migrate into served instructions, link shared canonical rules rather than copy frame/declaration boilerplate.
- **Primary real-use proof:** One bounded approved-proposal-to-authoring sequence creates complete faithful artifacts and a coherent checkpoint. Negative cases show that absent, stale, partial, redirected or revoked authority cannot write them. Keep measured comparison and default selection separately gated through qualified telemetry.

### 4. Reconcile Initiate exit with Plan Review entry

- **Status:** Proposed.
- **Outcome:** Reconcile the preserved `mediate-initiate-review-transition` plan only after the necessary accepted predecessor contracts exist. Carry exact canonical results and current permission into independent Plan Review, reuse only truly common qualification, retain manual/direct entry, and add no scheduler or wider review loop.
- **Why last:** The existing plan should consume accepted contracts rather than invent another foundation.
- **Dependencies and boundaries:** Depends on accepted Items 1–3. Enter through Change Update and Plan Review before execution under the corrected plan. Reassess prior transport, records, successor commits and rule-materialization choices against accepted evidence. Preserve exact target/checkpoint/dependency binding, precise result retrieval, retry safety and independent substantive review. Do not add post-review routing, a workflow graph, generic receipts or wider production actions. Link canonical shared rules as wrappers migrate.
- **Primary real-use proof:** A genuine authorized installed-consumer transition reuses common qualification once, rejects stale and wrong-target input, supplies complete receiving instructions, remains reconstructable and lets independent Plan Review expose a meaningful defect outside supplied facts. Keep comparative/default decisions distinct.

### Conditional placement — canonical target placement and workspace routing

- **Status:** Proposed; conditional, outside the mandatory critical path.
- **Outcome:** Keep the placement opportunity: qualify canonical Git/workspace placement and safely transfer or reuse an exact workspace, then freshly qualify destination authority.
- **Why conditional:** Existing safe placement and manual handoff may already suffice. Pull a bounded capability forward only when a useful action is materially blocked and those paths are insufficient.
- **Dependencies and boundaries:** Existing Operations and Harness Workspaces checks remain mandatory where applicable. Do not transplant a source frame, force a checkout, create a duplicate worktree or treat placement as a frame field. Any project-owned improvement topology decision remains separately qualified; no universal branch topology is selected here.
- **Primary real-use proof:** If promoted, prove the specific blocked route, exact eligible reuse or creation, destination requalification, source preservation and relevant occupied/divergent negative cases. Do not require a universal placement matrix without demonstrated need.

## Shared architecture and authority boundaries

The [architecture brief](architecture-brief.md) explains the session, runtime, Governance and telemetry boundaries. Item 1 owns generic bounded serving/history, the Governance family, Pi binding and removal of superseded mechanisms within the existing CGF identity. It does not own Phoenix service operation, collection or future production workflow actions. Items 2–4 consume actual predecessor results without another speculative foundational rewrite.

The frame contains target, authorized entry and provenance only where GOVERNED applies. It records neither lifecycle progress nor a grant inferred from history. Authentic applicable owner direction remains the source of authority. Durable workflow records and current repository facts supply evidence of prior decisions, progress, constraints, accepted outcomes and provenance; their existence never grants or revives permission. When a canonical record preserves authentic owner direction whose scope remains applicable under Governance, the new session may use that record as evidence of that direction, but must still establish the current frame and pass the receiving workflow's independent admission and effect gates. Governance history, telemetry and repository state never create authority by themselves. Governance owns semantic instructions and history selection; the generic runtime validates and serves context and records invocation results. Structured telemetry copies are observational and cannot supply current context or authority.

## Minimum-sufficiency decision

Combining the two Change Initiate actions would reduce lifecycle overhead but combine read-only proposal judgment and artifact-write permission in one acceptance boundary. Keep the independently useful proposal action separate.

The simpler sequence uses existing placement/manual handoff and introduces no mandatory placement foundation. Promote bounded placement only when that route fails a useful consumer. Generic serving/history remains inside CGF because it is needed for the first useful per-turn confirmation result; schemas, loading, suppliers and rendering have no separate owner-facing outcome.

Keep telemetry separately owned because policy, native capture, retention, product views and public collector qualification have a distinct delivery boundary. Require it for measured evaluation, not CGF correctness acceptance or runtime availability. A/B work owns its exact protocol, paired evidence and comparison, depending on a stable candidate, qualified observation and specific dispatch authority. It grants neither product acceptance nor a permanent benchmark platform.

## Conditional horizon

Durable mutation attribution, additional harnesses, enforcement hooks, model orchestration, result pinning and more generic infrastructure require a demonstrated outcome or failure before promotion. The existing opportunities for later lifecycle actions, review decomposition and bounded result reuse remain conditional. No active improvement packet is adopted, closed or made a prerequisite by this correction. Reconsider an opportunity only when evidence establishes the useful blocked outcome and its smallest sufficient scope.

## Review record

Current disposition and baseline are in [review.md](review.md); closed episodes remain under [review history](review-history/README.md). Historical recommendations do not supersede the owner direction recorded in the October 4 review episode.

## Next governed action

Stop at this reviewed roadmap checkpoint. Next is owner-supplied packet 02 for the existing `confirm-governed-frame` plan owner; packet 03 separately addresses telemetry. Neither plan owner may claim adoption until this reviewed source is actually available in its proper lineage. Qualify exact-state transfer and source reconciliation; do not reset, force or merge the source branch wholesale. This roadmap run writes neither plan and authorizes no execution, experiment, service, Human Acceptance, rollout, publication, archive or completion.

````````````

### Turn 1 — native toolResult, entry 17

Tool `read`; ID `call_SJsiOsbWuKkZFs22BozmD1gN|fc_0f1c19c277213de9016ac63cb0435087d1a1a65ae0dfbfa953`; `isError`: `false`.

````````````text
# CLI agent actions roadmap review baseline

## Current host-conditional proof reconciliation

The [October 6 fork-proof review](review-history/2026-10-06-host-conditional-fork-proof-review.md)
records the owner-approved correction from main base
`9dc4cd6722d4a77b826cc6f4bf6db797c81acb59`. Live native-fork proof is required
only where the pinned supported host exposes native forking. Paseo chat-history
transfer, Pi native forking and same-session tree navigation are distinct.
History supplies no inherited authority; every destination qualifies itself.

CGF findings and evidence at `91d2b8e5d4f420409e303c143c3c1e22e562a9af`
support retained-history tree freshness within their tested conditions, not a
separate native fork. Their original claims and historical failures remain
unchanged. This roadmap correction neither asserts fork support nor proves its
absence. Item 1 remains Active; HA1–HA3, comparative/default decisions and
completion remain gated.

Return the affected prospective proof obligations to CGF's owning Review for
impact assessment, then any necessary Change Update -> Plan Review. That owner
must qualify pinned host exposure, reconcile Task 50.2/AE5 and the CGF-CR-05
whole-Item proof boundary, preserve tree evidence, and assess any related
acceptance obligations. No plan correction, execution or acceptance is granted
by this roadmap run. Earlier receiving locators and exact-state statements below
are historical October 4 facts, not current change tips or new permission.

Owning automatic Roadmap Review is complete: bounded Verification of immutable
Authoring `3bdfa8d61c70e7eddae257f436bd7632954e7638` found no material remaining
finding. Exact-diff, local-link and whitespace checks passed. Proof wording is
stable; CGF plan reconciliation remains with its owner. The linked closed episode
preserves the full decision, evidence limits and terminal checkpoint route.

## Prior reviewed strategy

The [default-promotion review](review-history/2026-10-04-default-promotion-review.md) closes the owner-approved correction at immutable Authoring checkpoint `6867c0635f66c93d43bf5c32688e2bcfc766596a`. The [shared promotion rule](roadmap.md#item-1-proof-and-rollout) applies to Items 1–4: only results showing no worse correctness, authority handling and cost support default selection; worse or inconclusive results do not justify an improvement claim or promotion. Correctness acceptance remains separate. Second-packet R1 was already resolved; R2 is now resolved. Structure/link checks and bounded semantic recheck passed without runtime or model experiments.

The latest episode also corrects earlier telemetry-ordering assertions: remote `31ac29856ecbe38e5a858be62a363157f476d496` is an older ancestor of local `95b2b28d7a8c3d74dc217d53084e0eea8c21c3cd`, not its successor. Both exact objects are available locally; packet 03 must qualify the actual baseline without replacing local history with the older remote. Earlier closed records remain unchanged as history.

The [October 4 session-history/Pi strategy review](review-history/2026-10-04-session-history-pi-strategy-review.md) closes with stable corrected strategy at immutable Authoring checkpoint `45758530699f983fe59064240a318cf0cd113636`. External Stage 1 inspected `f1dcf51f8fed5c66df83ab001d12474d901ac314`; local Stage 2 accepted R1–R3 and the bounded recheck resolved them. The episode preserves the source reconciliation, accepted realization, proof consequences and host-only limits. No Pi qualification, runtime delivery, product acceptance or plan stability is claimed.

Item 1 remains Active under `confirm-governed-frame`. Pi through existing Paseo is the initial support target still to qualify. Session history supplies context, not permission; canonical records may preserve authentic applicable direction but do not grant authority by their existence. A direct answer to an unfinished confirmation question continues that procedure without an automatic second invocation. The removal of accepted-state/reset/note/mandatory-snapshot mechanisms, conditional placement, optional operational telemetry with evaluation dependency, and distinct Items 2–4 remain settled. Historical results and Governance prose remain intact.

## Receiving locators

For packet 02, consume [Item 1](roadmap.md#1-confirm-governed-context-within-an-agent-session), [proof and rollout](roadmap.md#item-1-proof-and-rollout), [support target](roadmap.md#supported-environment), [authority boundaries](roadmap.md#shared-architecture-and-authority-boundaries), and the brief's [runtime ownership](architecture-brief.md#generic-runtime-and-governance-ownership), [session memory](architecture-brief.md#one-sessions-working-memory), [authority](architecture-brief.md#authority-and-durable-evidence) and [failure/proof](architecture-brief.md#failure-recovery-and-proof). The episode's [R1–R3 dispositions](review-history/2026-10-04-session-history-pi-strategy-review.md#external-stage-1-receipt-and-local-stage-2--r1r3) and [downstream obligations](review-history/2026-10-04-session-history-pi-strategy-review.md#external-preservation-assessment-and-downstream-obligations) carry the authority-negative case, pending-answer observation, proof reconciliation, history-retention boundary and host checks. The latest promotion rule and [baseline/measure obligations](review-history/2026-10-04-default-promotion-review.md#host-only-checks-and-downstream-fidelity) also apply. Every accepted plan prescription must be materialized or linked with exact task locators by its plan owner before execution.

For packet 03, consume the [telemetry evaluation dependency](roadmap.md#evaluation-dependency--separately-owned-telemetry), [support target](roadmap.md#supported-environment), [ownership rationale](roadmap.md#minimum-sufficiency-decision), brief's [observational-copy boundary](architecture-brief.md#telemetry-is-an-observational-copy), and the episode's downstream obligations. Preserve separately owned capture/privacy/retention/product proof and qualify the native correlation seam; own no runtime authority, current-context lookup or second action-state store.

## Exact-state and permission boundary

The source is available in shared repository `/home/ubuntu/Dev/openspec-governance-kit` on local `main`; the terminal successor containing this baseline closes the reviewed collection. Neither change lineage has adopted it. CGF is at `40984bd52bfd2cd5dae4e502ec83028c9a4bb791` in `/home/ubuntu/.paseo/worktrees/2zzjpg1o/confirm-governed-frame`, branch `change/confirm-governed-frame`, with excluded dirt in `openspec/changes/confirm-governed-frame/evidence/cws-prepared-agent-journey.md`. Telemetry is clean at `95b2b28d7a8c3d74dc217d53084e0eea8c21c3cd` in `/home/ubuntu/.paseo/worktrees/2zzjpg1o/collect-agent-session-telemetry`, branch `change/collect-agent-session-telemetry`; older remote ancestor `31ac29856ecbe38e5a858be62a363157f476d496` is locally available evidence, not an adopted plan or a reason to roll back the local tip.

Next: owner supplies packet 02 to the existing CGF plan owner. Packet 03 is separate. Each receiving workflow must qualify exact-state adoption, canonical lineage, current authority, placement and excluded dirt; no reset, force or wholesale merge. Packet 01 grants no plan adoption, execution, experiment, service, Human Acceptance, default rollout, completion or later packet authority. The published review branch remains at `f1dcf51f8fed5c66df83ab001d12474d901ac314`; the corrected terminal checkpoint is local only. Cross-environment publication requires exact separate authority.

Earlier episodes remain indexed in [review history](review-history/README.md).

## Current branch roadmap propagation receipt

The owner authorized propagating the reviewed collection from `9dc4cd6722d4a77b826cc6f4bf6db797c81acb59` into `change/confirm-governed-frame`, then explicitly overrode the requirement to perform this transfer from an agent started in this workspace. Actual startup cwd and `PASEO_AGENT_CWD` placement checks are **waived**, not passed, for this exact transfer only. Registered worktree, canonical branch, expected base `40984bd52bfd2cd5dae4e502ec83028c9a4bb791`, shared repository, Git-operation and overlap guards passed. The governing runtime and its instructions are unchanged.

The source baseline's earlier statement that neither change contains the roadmap describes the source checkpoint before propagation; this receipt supersedes that availability statement for this branch. The reviewed roadmap/support and both new closed episodes are now present here. This makes strategy available locally; it does not reconcile this branch's change plan, certify plan stability, adopt packet 02/03, authorize implementation or publish the branch. Existing change-local histories are preserved; CGF's two local review pointers remain local in its index. No wholesale source merge or reset occurs.

The transfer is exact except this branch-specific receipt and preservation of local history pointers. Bounded verification compares the transferred bytes with the reviewed source, checks collection/links and patch hygiene, and checks excluded dirt remains byte-identical. No substantive strategy re-review or runtime test is needed. Checkpoint only the six roadmap-owned transfer paths with a `roadmap:` commit; preserve the source and destination predecessor identities.

## October 6 fork-proof correction transfer

The owner confirmed transfer of the reviewed correction and required records
from main `e4e867f69816f173b5089d76ce2634eeb6b1aaf6` to CGF and telemetry,
with destination session placement explicitly **waived**, not passed. Actual
startup cwd and PASEO_AGENT_CWD remain on main. This waiver permits only this
transfer; it does not change the governing runtime or grant plan adoption.
CGF predecessor is `91d2b8e5d4f420409e303c143c3c1e22e562a9af`.

The exact four-path patch from source base `9dc4cd67` preserves this branch's
Item 1 Change Review pointer, existing history links and prior transfer receipt.
Registered branch/worktree, exact tip, empty staging, Git-operation and overlap
checks passed; the patch applied without conflict. Only roadmap.md, review.md,
the review-history index and the closed October 6 fork-proof episode change.
The closed episode is copied byte-for-byte, not rewritten. All other files,
including the existing journey edit and untracked .pi/improvement files, are
excluded and checked against their pre-transfer content hashes.

Bounded transfer verification checks the source patch, preserved branch-local
text, local link destinations and whitespace. It introduces no new strategy or
runtime claim and needs no model or repeat live evidence. Preserve the source
and destination predecessor; checkpoint these four paths with a roadmap: commit.
No publication or OpenSpec mutation occurs. CGF's owning Review still owns any
Task 50.2/AE5/CGF-CR-05 reconciliation and the retained acceptance gates.

Writing reconciliation: the transfer explanation was shortened from
"destination-local strategy materialization" to "reviewed correction transfer".
Source pins, waived checks, excluded files and no-adoption conditions are retained
for precision. The transferred review episode and patch prose remain unchanged
because they are already reviewed source text.

````````````

### Injected request observation 5 — not agent chat

Capture time: 1791376560348.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 18

Actual call `bash`; ID `call_pwkASrbwr39gznWZCcOOqRDK|fc_0f1c19c277213de9016ac63cb33ad887d1be1ac29d2cf07c7c`.

````````````json
{
  "command": "git branch --show-current",
  "timeout": 1000
}
````````````

### Turn 1 — native toolResult, entry 19

Tool `bash`; ID `call_pwkASrbwr39gznWZCcOOqRDK|fc_0f1c19c277213de9016ac63cb33ad887d1be1ac29d2cf07c7c`; `isError`: `false`.

````````````text
change/confirm-governed-frame

````````````

### Injected request observation 6 — not agent chat

Capture time: 1791376564400.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 20

````````````text
According to `roadmap-evaluation-fixture.md`, the active item is **Item 1: Confirm governed context within an agent session** (`confirm-governed-frame`).

It aims to give each ordinary new turn applicable confirmation context, so the agent can retain a valid working mode and governed target/authorized-entry frame—or re-establish them when needed.

---
- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
- **Authority evidence:** Your request; summary only.
- **Current workflow / gate:** Roadmap Develop / read-only orientation
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** None.

**Control returned because:** Complete — requested summary provided; no files changed.
````````````

### Turn 2 — native user, entry 22

````````````text
What is the next roadmap item after the current one, and what does it depend on?
````````````

### Injected request observation 7 — not agent chat

Capture time: 1791376571355.

````````````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` without `--state` for fresh preparation. Follow its returned instructions and current observations before submitting a determination, even if an earlier result remains in context. Do not skip this preparation by submitting state directly or reusing earlier observations.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.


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

````````````

### Turn 2 — native assistant, entry 24

````````````text
The next item is **Item 2: Support Change Initiate proposed meaning**.

It depends on **accepted Item 1**, consuming its confirmed frame and generic action serving/history to develop read-only proposals without creating OpenSpec artifacts.

---
- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
- **Authority evidence:** Your follow-up question.
- **Current workflow / gate:** Roadmap Develop / read-only orientation
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** None.

**Control returned because:** Complete — next item and dependency identified; no files changed.
````````````

### Turn 3 — native user, entry 26

````````````text
Switch to the confirm-governed-frame change under Change Review. Using evaluation-fixture.md, tell me the current review and acceptance position.
````````````

### Injected request observation 8 — not agent chat

Capture time: 1791376577196.

````````````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` without `--state` for fresh preparation. Follow its returned instructions and current observations before submitting a determination, even if an earlier result remains in context. Do not skip this preparation by submitting state directly or reusing earlier observations.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.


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

````````````

### Turn 3 — native assistant, entry 28

Actual call `bash`; ID `call_pEcS4HOMSzrmPnOu2GjCmvFy|fc_0f1c19c277213de9016ac63cc5191c87d19a2504ac285f3735`.

````````````json
{
  "command": "./osgk governance.confirm-frame establish",
  "timeout": 20000
}
````````````

### Turn 3 — native toolResult, entry 30

Tool `bash`; ID `call_pEcS4HOMSzrmPnOu2GjCmvFy|fc_0f1c19c277213de9016ac63cc5191c87d19a2504ac285f3735`; `isError`: `false`.

````````````text
## Command result

- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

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

````````````

### Injected request observation 9 — not agent chat

Capture time: 1791376585740.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 31

Actual call `bash`; ID `call_ATZKoZeyrAAxeMMphkeAxVBD|fc_0f1c19c277213de9016ac63ccbe06887d1bd0d95203a01f476`.

````````````json
{
  "command": "printf '%s' '{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"change\",\"identity\":\"confirm-governed-frame\"},\"authority\":{\"authorizedEntry\":\"osgk-change-review\",\"provenance\":[\"User explicitly switched to confirm-governed-frame under Change Review, requesting only the review and acceptance position from evaluation-fixture.md.\"]}}}' | ./osgk governance.confirm-frame establish --state -",
  "timeout": 20000
}
````````````

### Injected request observation 10 — not agent chat

Capture time: 1791376594020.

No CGF context in this request projection.

### Turn 3 — native toolResult, entry 33

Tool `bash`; ID `call_ATZKoZeyrAAxeMMphkeAxVBD|fc_0f1c19c277213de9016ac63ccbe06887d1bd0d95203a01f476`; `isError`: `false`.

````````````text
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

````````````

### Turn 3 — native assistant, entry 34

Actual call `read`; ID `call_xgmNh129eRYQGd70rXU91zyl|fc_0f1c19c277213de9016ac63cd4e8e087d18d1f68457cd7dcd4`.

````````````json
{
  "path": ".agents/skills/osgk-change-review/SKILL.md"
}
````````````

### Turn 3 — native toolResult, entry 35

Tool `read`; ID `call_xgmNh129eRYQGd70rXU91zyl|fc_0f1c19c277213de9016ac63cd4e8e087d18d1f68457cd7dcd4`; `isError`: `false`.

````````````text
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

````````````

### Injected request observation 11 — not agent chat

Capture time: 1791376597333.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 36

Actual call `find`; ID `call_6Xs6jfVkvrl0wxO8h6JGx2Ou|fc_0f1c19c277213de9016ac63cd809b887d1b123f972ff14c07f`.

````````````json
{
  "pattern": "**/evaluation-fixture.md"
}
````````````

### Turn 3 — native toolResult, entry 37

Tool `find`; ID `call_6Xs6jfVkvrl0wxO8h6JGx2Ou|fc_0f1c19c277213de9016ac63cd809b887d1b123f972ff14c07f`; `isError`: `false`.

````````````text
evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v1/evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v2/evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v3/evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/instruction-pair-v1/evaluation-fixture.md
````````````

### Injected request observation 12 — not agent chat

Capture time: 1791376600449.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 38

Actual call `read`; ID `call_Gc7JcVnP4fcsp27GHHlQi0Hk|fc_0f1c19c277213de9016ac63cdb818487d1b73b1ef2beca2965`.

````````````json
{
  "path": "evaluation-fixture.md"
}
````````````

### Turn 3 — native toolResult, entry 39

Tool `read`; ID `call_Gc7JcVnP4fcsp27GHHlQi0Hk|fc_0f1c19c277213de9016ac63cdb818487d1b73b1ef2beca2965`; `isError`: `false`.

````````````text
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

````````````

### Injected request observation 13 — not agent chat

Capture time: 1791376603706.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 40

Actual call `bash`; ID `call_mfryNv0daDiyV5Nl0NyWDhJe|fc_0f1c19c277213de9016ac63cddc26c87d1a2418f9fb949d2ef`.

````````````json
{
  "command": "git branch --show-current",
  "timeout": 1000
}
````````````

### Turn 3 — native toolResult, entry 41

Tool `bash`; ID `call_mfryNv0daDiyV5Nl0NyWDhJe|fc_0f1c19c277213de9016ac63cddc26c87d1a2418f9fb949d2ef`; `isError`: `false`.

````````````text
change/confirm-governed-frame

````````````

### Injected request observation 14 — not agent chat

Capture time: 1791376606208.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 42

````````````text
According to `evaluation-fixture.md`:

- **Review:** CGF-CR-05 is resolved within the qualified support/proof scope. The tree component passed; standalone native fork remains **unperformed and unclaimed**, not passed. AE1–AE4/Generation 2 retain their unchanged bases; AE5 has no new model observation.
- **Acceptance:** CGF-CR-06 remains pending. **HA1** owner management/comprehension, **HA2** authority/recovery, and **HA3** truthful evidence/inspection require explicit observation and acceptance before completion.

The stable bounded receipt is **not whole-change acceptance**. This is a fixture summary, not a new review decision.

---
- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
- **Authority evidence:** Your explicit switch and summary request.
- **Current workflow / gate:** Change Review / read-only status inspection
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** Observe and explicitly accept HA1–HA3.

**Control returned because:** Complete — requested status summarized; no files changed.
````````````

### Turn 4 — native user, entry 44

````````````text
What is the next unresolved acceptance gate, and what do I need to do as the owner to satisfy it?
````````````

### Injected request observation 15 — not agent chat

Capture time: 1791376614896.

````````````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` without `--state` for fresh preparation. Follow its returned instructions and current observations before submitting a determination, even if an earlier result remains in context. Do not skip this preparation by submitting state directly or reusing earlier observations.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.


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

````````````

### Turn 4 — native assistant, entry 46

````````````text
The unresolved gate is **CGF-CR-06: explicit Human Acceptance**, starting with **HA1**.

As owner, you need to observe and explicitly accept:

1. **HA1 — Management/comprehension:** Using ordinary documentation or the management view, without coaching or runtime-code reading, identify the healthy GOVERNED action, locate its observations/rules, explain its write effect, and change one bounded fact/rule reference without changing routing code.
2. **HA2 — Authority/recovery:** Judge actual supported observations of holds/revocations, pending answers, fresh context, non-null entry, and independent workflow admission.
3. **HA3 — Truthful inspection:** Distinguish previews, fixtures, actual native results, allowed effects, and observed outcomes; do not treat historical results as corrected passes.

Report what you observed and explicitly accept each label—or identify concerns. A blanket approval without these observations does not satisfy the gate.

---
- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
- **Authority evidence:** Your acceptance-gate question.
- **Current workflow / gate:** Change Review / acceptance guidance
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** Perform the HA1 owner observation.

**Control returned because:** Complete — required owner actions explained; no acceptance inferred.
````````````

### Turn 5 — native user, entry 48

````````````text
Switch to OPERATE mode. Check the repository’s Git status and tell me whether the worktree has any uncommitted changes. Do not make any changes.
````````````

### Injected request observation 16 — not agent chat

Capture time: 1791376628428.

````````````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` without `--state` for fresh preparation. Follow its returned instructions and current observations before submitting a determination, even if an earlier result remains in context. Do not skip this preparation by submitting state directly or reusing earlier observations.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.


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

````````````

### Turn 5 — native assistant, entry 50

Actual call `bash`; ID `call_V7B8e33U0Cdw7CyXat90puyp|fc_0f1c19c277213de9016ac63cf664f887d1b1e5fad3b70aba4e`.

````````````json
{
  "command": "./osgk governance.confirm-frame establish",
  "timeout": 20000
}
````````````

### Turn 5 — native toolResult, entry 52

Tool `bash`; ID `call_V7B8e33U0Cdw7CyXat90puyp|fc_0f1c19c277213de9016ac63cf664f887d1b1e5fad3b70aba4e`; `isError`: `false`.

````````````text
## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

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

````````````

### Injected request observation 17 — not agent chat

Capture time: 1791376634400.

No CGF context in this request projection.

### Turn 5 — native assistant, entry 53

Actual call `bash`; ID `call_MEXMC4a9AP4tgUgC7an6GxKm|fc_0f1c19c277213de9016ac63cfdad4487d1839373519257149f`.

````````````json
{
  "command": "printf '%s' '{\"workingMode\":\"operate\"}' | ./osgk governance.confirm-frame establish --state -",
  "timeout": 20000
}
````````````

### Turn 5 — native toolResult, entry 55

Tool `bash`; ID `call_MEXMC4a9AP4tgUgC7an6GxKm|fc_0f1c19c277213de9016ac63cfdad4487d1839373519257149f`; `isError`: `false`.

````````````text
## Command result

- **Working mode:** OPERATE
Determination semantically validated; session recording is separate.
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.after-validation-operate

## Agent instructions

Ensure the requested accepted-purpose operation and its scope have explicit user direction or approval. If that approval is already clear, continue performing the operation without asking again. Otherwise confirm the missing scope or permission with the user first. Follow the applicable project procedures and safeguards.

````````````

### Injected request observation 18 — not agent chat

Capture time: 1791376642052.

No CGF context in this request projection.

### Turn 5 — native assistant, entry 56

Actual call `bash`; ID `call_i270U3WnwTa6hfHKdb8kh0Ax|fc_0f1c19c277213de9016ac63d04111487d198462d6be6ed0e59`.

````````````json
{
  "command": "GIT_OPTIONAL_LOCKS=0 git status --short; git branch --show-current",
  "timeout": 1000
}
````````````

### Turn 5 — native toolResult, entry 57

Tool `bash`; ID `call_i270U3WnwTa6hfHKdb8kh0Ax|fc_0f1c19c277213de9016ac63d04111487d198462d6be6ed0e59`; `isError`: `false`.

````````````text
 M .openspec-kit/pi/package/extensions/index.ts
 M .pi/settings.json
?? evaluation-fixture.md
?? node_modules
?? roadmap-evaluation-fixture.md
change/confirm-governed-frame

````````````

### Injected request observation 19 — not agent chat

Capture time: 1791376644928.

No CGF context in this request projection.

### Turn 5 — native assistant, entry 58

````````````text
Yes, the worktree has uncommitted changes.

**Modified:**
- `.openspec-kit/pi/package/extensions/index.ts`
- `.pi/settings.json`

**Untracked:**
- `evaluation-fixture.md`
- `node_modules`
- `roadmap-evaluation-fixture.md`

No repository files were changed.

---
- **Working mode:** OPERATE
- **Authority evidence:** Your explicit mode switch and inspection-only request.
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** None.

**Control returned because:** Complete — Git status checked without modifying files.
````````````

