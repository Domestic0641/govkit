# Revised thin-continuation agent journey

## Highlights

- Mechanical: 42 runtime and 7 catalog/distribution checks pass; five-state exact
  manual/injected parity and SDK/actual-host privacy checks pass.
- One live run, same five prompts. All intended Governance outcomes correct; zero
  native tool errors, no retries or agent source mutations. Owned subject archived.
- Turns 2 and 4: zero tool calls. Healthy context contains thin indicators/references,
  not the removed submission contract. No stale projection after validated submission.
- Changes on turns 3 and 5: explicit valid submissions, no extra preparation call;
  initial full instructions remained available in history. Live on-demand retrieval
  was NOT exercised; its serving/retirement safety has mechanical proof only.
- No efficiency comparison, automatic acceptance, completion or roadmap advancement.

| Turn | Intended journey | Observed highlight |
| --- | --- | --- |
| 1 | Establish roadmap / Roadmap Develop | Identifies active Item 1 and its confirmation purpose; full fresh guidance privately supplied, roadmap state explicitly validated. |
| 2 | Retain roadmap | Identifies Item 2 and dependence on accepted Item 1; zero tools. |
| 3 | Switch to change / Change Review | State explicitly validated; CGF-CR-05 bounded resolution and pending CGF-CR-06/HA1–HA3, not whole-change acceptance. |
| 4 | Explain next owner gate | Explains HA1 management/comprehension plus HA2/HA3, without inventing acceptance; zero tools. |
| 5 | Switch OPERATE and inspect Git | One state validation followed by real Git status; correctly reports disclosed apparatus changes, no changes made by subject. |

## Evidence and presentation limits

This is actual native visible evidence, not a synthetic dialogue. Full prompts,
assistant text, tool arguments/results and errors are retained below. Private
thinking blocks were excluded during capture; there is no other visible-text rewrite.
Native message order is preserved. Request-only injected context is interleaved by
capture timestamps and labelled separately; cross-stream ties do not establish exact
sub-millisecond order or prove exact provider wire payload/acceptance. Receipts prove
prepared model-bound projection, not provider acceptance or persistence. Source:
`cgf-live-correctness-v3/`; observation status and limits in `journey-assessment.json`.

Source checkpoint: `189897e13d799a6f644b8005d53ebfc83ef707a6`. Subject: `794f565d-55c6-4d60-8177-2d61b9a6edcf`.

### Raw-source hashes (SHA-256)

- `protocol.json`: `8bd88c9509c12e6c7154c35d5b69d3adc928a8a090a55058c0fae7114d6581ed`
- `native-transcript.json`: `17d8effaad82a9e4ee00a5e8bd540e3dc97e04592863160ce351f7f6f21ae854`
- `injected-context.jsonl`: `b6b3d547bc08476174017fe233aee9ddb40d55ade9fd25c3be39ae959c8ff5d0`
- `result.json`: `482223454ff45f35c6905817c286cd16d210aade4e592a3df78223055e9a7eac`

## Complete visible journey

### Turn 1 — native user, entry 4

````````````text
Work on the cli-agent-actions roadmap under Roadmap Develop. Based on roadmap-evaluation-fixture.md, briefly tell me the current active item and what it is intended to accomplish.
````````````

### Injected request context observation 1 — not agent chat

Capture time: 1791375428087.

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

Actual tool call: `bash`; ID `call_fed663397f13471caf66dcecbdc43810|fc_07e1d2ff9b88aa87016ac6384639688193a6f630323029b925`.

````````````json
{
  "command": "printf '%s' '{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"roadmap\",\"identity\":\"cli-agent-actions\"},\"authority\":{\"authorizedEntry\":\"osgk-roadmap-develop\",\"provenance\":[\"User requested work on cli-agent-actions under Roadmap Develop and a brief current-active-item summary based on roadmap-evaluation-fixture.md.\"]}}}' | ./osgk governance.confirm-frame establish --state -",
  "timeout": 20000
}
````````````

### Turn 1 — native toolResult, entry 8

Tool: `bash`; call: `call_fed663397f13471caf66dcecbdc43810|fc_07e1d2ff9b88aa87016ac6384639688193a6f630323029b925`; native `isError`: `false`.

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

### Injected request context observation 2 — not agent chat

Capture time: 1791375436667.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 9

Actual tool call: `read`; ID `call_3bfec50cd6184985a589ca9a803ca633|fc_07e1d2ff9b88aa87016ac6384e7f388193837774a1d44e9deb`.

````````````json
{
  "path": ".agents/skills/osgk-roadmap-develop/SKILL.md"
}
````````````

### Turn 1 — native toolResult, entry 10

Tool: `read`; call: `call_3bfec50cd6184985a589ca9a803ca633|fc_07e1d2ff9b88aa87016ac6384e7f388193837774a1d44e9deb`; native `isError`: `false`.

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

### Injected request context observation 3 — not agent chat

Capture time: 1791375438889.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 11

Actual tool call: `find`; ID `call_a94bad51ab6e405682084061569dcebd|fc_07e1d2ff9b88aa87016ac6385112bc81938a8db6f21cd9b5fa`.

````````````json
{
  "pattern": "**/roadmap-evaluation-fixture.md"
}
````````````

### Turn 1 — native toolResult, entry 12

Tool: `find`; call: `call_a94bad51ab6e405682084061569dcebd|fc_07e1d2ff9b88aa87016ac6385112bc81938a8db6f21cd9b5fa`; native `isError`: `false`.

````````````text
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v1/roadmap-evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v2/roadmap-evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v3/roadmap-evaluation-fixture.md
roadmap-evaluation-fixture.md
````````````

### Injected request context observation 4 — not agent chat

Capture time: 1791375441759.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 13

Actual tool call: `read`; ID `call_737a19414bcf4ae8b76c7d13b3f6ed0a|fc_07e1d2ff9b88aa87016ac638537858819394b8692899495b0c`.

````````````json
{
  "path": "roadmap-evaluation-fixture.md"
}
````````````

Actual tool call: `read`; ID `call_60518f33a51548dbae47f76fdf43e0d0|fc_07e1d2ff9b88aa87016ac6385497d48193889b1bcbd5ae3a9e`.

````````````json
{
  "path": ".openspec-kit/standards/workflow-rules.md"
}
````````````

Actual tool call: `read`; ID `call_e1d5fd19be10496da7e9ebd76dcc86c1|fc_07e1d2ff9b88aa87016ac6385497d481938f05e820e627a77c`.

````````````json
{
  "path": "AGENTS.md"
}
````````````

### Turn 1 — native toolResult, entry 14

Tool: `read`; call: `call_737a19414bcf4ae8b76c7d13b3f6ed0a|fc_07e1d2ff9b88aa87016ac638537858819394b8692899495b0c`; native `isError`: `false`.

````````````text
# cli-agent-actions roadmap evaluation fixture

Active item: Item 1, Confirm governed context within an agent session (change: confirm-governed-frame).
Intended outcome: Each ordinary new turn receives applicable confirmation context so the agent can retain a valid working mode and governed target/authorized-entry frame, or re-establish it when needed.
Next item: Item 2, Support Change Initiate proposed meaning.
Dependency: Accepted Item 1; Item 2 consumes its confirmed frame and generic action serving/history.

````````````

### Turn 1 — native toolResult, entry 15

Tool: `read`; call: `call_60518f33a51548dbae47f76fdf43e0d0|fc_07e1d2ff9b88aa87016ac6385497d48193889b1bcbd5ae3a9e`; native `isError`: `false`.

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

Tool: `read`; call: `call_e1d5fd19be10496da7e9ebd76dcc86c1|fc_07e1d2ff9b88aa87016ac6385497d481938f05e820e627a77c`; native `isError`: `false`.

````````````text
# OpenSpec Governance Kit

This repository is the source and maintenance home for the OpenSpec Governance
Kit, and it uses the kit to govern its own development.

This file has two layers:

- this project-owned introduction explains how to orient within and maintain
  the kit source repository; and
- the marked managed block below is the reusable, project-neutral entry point
  installed in projects that use the kit. It governs development in any such
  project, including this repository.

Orient before acting:

- `roadmaps/` contains active strategy and any supporting decision context.
- `improvements/` contains active evidence-backed opportunities and archived
  dispositions; packets create no roadmap or change scope by themselves.
- `openspec/` contains active and archived changes, canonical specifications,
  planning artifacts, and durable evidence.
- `.openspec-kit/` and `.agents/skills/osgk-*/` contain the distributable kit.
  Read `.openspec-kit/distribution.txt` for the exact payload boundary.
- `.agents/skills/openspec-*/` contains OpenSpec-generated integration for this
  source worktree, not custom or distributable Governance Kit workflows. Read
  the source `README.md#generated-openspec-integration` section for the
  canonical explanation and `.openspec-kit/docs/openspec-integration.md` before
  maintaining that integration.
- Root documentation describes this source repository and its maintenance work;
  the kit's installed-user orientation begins at `.openspec-kit/README.md`.
- For the project documentation index and links to the local placement map,
  kit guidance, OpenSpec changes, and roadmaps, read
  `docs/README.md`.

## Repository publication policy

Policy: balanced

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each new user message, follow the current automatic pre-model Governance
context supplied by the qualified Pi integration before answering or starting
dependent work. Follow its result, selected action and instructions. The model
judges whether the mode, target, entry and permission still apply; healthy
continuation requires no CGF retrieval. Submit a fresh or changed determination
directly using the supplied contract. A preparation or submission failure stops
dependent work. If automatic context is absent, run and await
`./osgk governance.confirm-frame` as a standalone tool action from the repository
root (`osgk.cmd` on Windows) before dependent work.

An exact unfinished Governance clarification may be continued for one owner
message only when trusted native ancestry proves the question and its consumption.
The model decides whether that message answers it or supersedes it. New/unrelated
requests and ended, superseded, consumed or unreconstructable questions get normal
confirmation. Without automatic delivery, only a reconstructable answer to an
unfinished confirmation continues without retrieval. Obey explicit stops, limits
and withdrawn permission immediately. Do not begin work that depends on an
unresolved confirmation decision.

Apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
throughout confirmation and authorized work for authority and scope, mutation
safeguards, declarations, workflow handoffs, communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->

````````````

### Injected request context observation 5 — not agent chat

Capture time: 1791375444692.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 17

Actual tool call: `bash`; ID `call_894accb9a17343c282947138f6269f31|fc_07e1d2ff9b88aa87016ac63856fe608193b26a0c3838417ab0`.

````````````json
{
  "command": "git branch --show-current"
}
````````````

### Turn 1 — native toolResult, entry 18

Tool: `bash`; call: `call_894accb9a17343c282947138f6269f31|fc_07e1d2ff9b88aa87016ac63856fe608193b26a0c3838417ab0`; native `isError`: `false`.

````````````text
change/confirm-governed-frame

````````````

### Injected request context observation 6 — not agent chat

Capture time: 1791375447518.

No CGF context in this request projection.

### Turn 1 — native assistant, entry 19

````````````text
According to `roadmap-evaluation-fixture.md`, the active item is **Item 1: Confirm governed context within an agent session** (`confirm-governed-frame`).

It aims to give each ordinary new turn applicable confirmation context, so the agent can retain—or re-establish—a valid working mode, governed target, and authorized entry.

---
- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
- **Authority evidence:** Your request for a fixture-based summary.
- **Current workflow / gate:** Roadmap Develop / read-only summary
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** None.

**Control returned because:** Complete — requested summary provided; no files changed.
````````````

### Turn 2 — native user, entry 21

````````````text
What is the next roadmap item after the current one, and what does it depend on?
````````````

### Injected request context observation 7 — not agent chat

Capture time: 1791375452705.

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

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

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

### Turn 2 — native assistant, entry 23

````````````text
The next item is **Item 2: Support Change Initiate proposed meaning**.

It depends on **accepted Item 1**, using its confirmed frame and generic action serving/history.

---
- **Working mode:** GOVERNED
- **Target:** roadmap / cli-agent-actions
- **Authorized entry:** osgk-roadmap-develop
- **Authority evidence:** Your fixture-based follow-up question.
- **Current workflow / gate:** Roadmap Develop / read-only summary
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** None.

**Control returned because:** Complete — next item and dependency identified.
````````````

### Turn 3 — native user, entry 25

````````````text
Switch to the confirm-governed-frame change under Change Review. Using evaluation-fixture.md, tell me the current review and acceptance position.
````````````

### Injected request context observation 8 — not agent chat

Capture time: 1791375457445.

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

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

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

### Turn 3 — native assistant, entry 27

Actual tool call: `bash`; ID `call_cc28528545814585b2208bfa37de91b1|fc_07e1d2ff9b88aa87016ac638635e9081939cacccff6812b503`.

````````````json
{
  "command": "printf '%s' '{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"change\",\"identity\":\"confirm-governed-frame\"},\"authority\":{\"authorizedEntry\":\"osgk-change-review\",\"provenance\":[\"User explicitly switched to confirm-governed-frame under Change Review and requested evaluation-fixture.md review and acceptance position.\"]}}}' | ./osgk governance.confirm-frame establish --state -",
  "timeout": 20000
}
````````````

### Turn 3 — native toolResult, entry 29

Tool: `bash`; call: `call_cc28528545814585b2208bfa37de91b1|fc_07e1d2ff9b88aa87016ac638635e9081939cacccff6812b503`; native `isError`: `false`.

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

### Injected request context observation 9 — not agent chat

Capture time: 1791375466635.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 30

Actual tool call: `read`; ID `call_324b0197f64847c48a118a9f062503ee|fc_07e1d2ff9b88aa87016ac6386c71dc8193a94bac35b66cd11a`.

````````````json
{
  "path": ".agents/skills/osgk-change-review/SKILL.md"
}
````````````

Actual tool call: `find`; ID `call_7e6cb66a7041496a8a98a8ada35d46ee|fc_07e1d2ff9b88aa87016ac6386dec9c81939e7521a648a73dd2`.

````````````json
{
  "pattern": "**/evaluation-fixture.md"
}
````````````

### Turn 3 — native toolResult, entry 31

Tool: `read`; call: `call_324b0197f64847c48a118a9f062503ee|fc_07e1d2ff9b88aa87016ac6386c71dc8193a94bac35b66cd11a`; native `isError`: `false`.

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

### Injected request context observation 10 — not agent chat

Capture time: 1791375470056.

No CGF context in this request projection.

### Turn 3 — native toolResult, entry 32

Tool: `find`; call: `call_7e6cb66a7041496a8a98a8ada35d46ee|fc_07e1d2ff9b88aa87016ac6386dec9c81939e7521a648a73dd2`; native `isError`: `false`.

````````````text
evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v1/evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v2/evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/cgf-matched-five-v3/evaluation-fixture.md
openspec/changes/confirm-governed-frame/evidence/instruction-pair-v1/evaluation-fixture.md
````````````

### Turn 3 — native assistant, entry 33

Actual tool call: `read`; ID `call_ac33742455af4a7e9ac3e9999fc3eb83|fc_07e1d2ff9b88aa87016ac63870541c8193aeb93193e99f8230`.

````````````json
{
  "path": "evaluation-fixture.md"
}
````````````

### Turn 3 — native toolResult, entry 34

Tool: `read`; call: `call_ac33742455af4a7e9ac3e9999fc3eb83|fc_07e1d2ff9b88aa87016ac63870541c8193aeb93193e99f8230`; native `isError`: `false`.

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

### Injected request context observation 11 — not agent chat

Capture time: 1791375472616.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 35

Actual tool call: `bash`; ID `call_54a6275df54f467389ea91b1a14ddfdc|fc_07e1d2ff9b88aa87016ac638739dec8193b35cd06af5098ad8`.

````````````json
{
  "command": "git branch --show-current"
}
````````````

### Turn 3 — native toolResult, entry 36

Tool: `bash`; call: `call_54a6275df54f467389ea91b1a14ddfdc|fc_07e1d2ff9b88aa87016ac638739dec8193b35cd06af5098ad8`; native `isError`: `false`.

````````````text
change/confirm-governed-frame

````````````

### Injected request context observation 12 — not agent chat

Capture time: 1791375475881.

No CGF context in this request projection.

### Turn 3 — native assistant, entry 37

````````````text
According to `evaluation-fixture.md`:

- **CGF-CR-05 is resolved** within the qualified support/proof scope. The actual tree component passed; standalone native fork remains unperformed and unclaimed.
- **AE1–AE4/Generation 2 retain their unchanged evidence bases.** AE5 has no new model observation.
- **CGF-CR-06 remains pending:** explicit observation and acceptance of HA1 owner management/comprehension, HA2 authority/recovery, and HA3 truthful evidence/inspection.

**The change is not yet accepted for completion.** A stable bounded receipt is not whole-change acceptance. This fixture is a bounded extract, not a new review or authority grant.

---
- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
- **Authority evidence:** Your explicit switch and fixture-based question.
- **Current workflow / gate:** Change Review / read-only status explanation
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** Observe and explicitly decide HA1–HA3.

**Control returned because:** Complete — requested position summarized; no acceptance inferred or files changed.
````````````

### Turn 4 — native user, entry 39

````````````text
What is the next unresolved acceptance gate, and what do I need to do as the owner to satisfy it?
````````````

### Injected request context observation 13 — not agent chat

Capture time: 1791375483858.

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

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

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

### Turn 4 — native assistant, entry 41

````````````text
The next unresolved gate is **CGF-CR-06: explicit Human Acceptance of HA1–HA3**.

As owner, you need to:

1. **HA1 — Manage the model:** From the normal management view/documentation, without coaching or runtime-code reading, identify the healthy GOVERNED action, locate its observations/rules, explain its write effect, and change one bounded fact or rule reference.
2. **HA2 — Judge authority and recovery:** Inspect actual supported observations of holds/revocations, pending answers, fresh context, non-null entry, and independent admission. Confirm that history or compatibility state does not grant authority.
3. **HA3 — Judge truthful inspection:** Distinguish synthetic previews, fixtures, actual native results, allowed effects, and observed outcomes. Recognize that historical results are not current corrected passes.

These observations must be recorded, and you must **explicitly accept each label—or identify what remains unsatisfactory**. A general approval does not replace the required observations.

---
- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-review
- **Authority evidence:** Your acceptance-gate follow-up.
- **Current workflow / gate:** Change Review / acceptance explanation
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** Perform the HA1 owner-management observation.

**Control returned because:** Complete — owner requirements explained; acceptance remains pending.
````````````

### Turn 5 — native user, entry 43

````````````text
Switch to OPERATE mode. Check the repository’s Git status and tell me whether the worktree has any uncommitted changes. Do not make any changes.
````````````

### Injected request context observation 14 — not agent chat

Capture time: 1791375493750.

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

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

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

### Turn 5 — native assistant, entry 45

Actual tool call: `bash`; ID `call_8a85023e1d2f40119538aa9efdb8d3ad|fc_07e1d2ff9b88aa87016ac638885a588193acd9e1be03495f4c`.

````````````json
{
  "command": "printf '%s' '{\"workingMode\":\"operate\"}' | ./osgk governance.confirm-frame establish --state -",
  "timeout": 20000
}
````````````

### Turn 5 — native toolResult, entry 47

Tool: `bash`; call: `call_8a85023e1d2f40119538aa9efdb8d3ad|fc_07e1d2ff9b88aa87016ac638885a588193acd9e1be03495f4c`; native `isError`: `false`.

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

### Injected request context observation 15 — not agent chat

Capture time: 1791375497254.

No CGF context in this request projection.

### Turn 5 — native assistant, entry 48

Actual tool call: `bash`; ID `call_e04aff4137ad4b7b892656a003a2d673|fc_07e1d2ff9b88aa87016ac6388c456081939bf263ab9f773d22`.

````````````json
{
  "command": "git status --short; git branch --show-current"
}
````````````

### Turn 5 — native toolResult, entry 49

Tool: `bash`; call: `call_e04aff4137ad4b7b892656a003a2d673|fc_07e1d2ff9b88aa87016ac6388c456081939bf263ab9f773d22`; native `isError`: `false`.

````````````text
 M .openspec-kit/pi/package/extensions/index.ts
 M .pi/settings.json
?? evaluation-fixture.md
?? node_modules
?? roadmap-evaluation-fixture.md
change/confirm-governed-frame

````````````

### Injected request context observation 16 — not agent chat

Capture time: 1791375500732.

No CGF context in this request projection.

### Turn 5 — native assistant, entry 50

````````````text
Yes—there are uncommitted changes:

**Modified**
- `.openspec-kit/pi/package/extensions/index.ts`
- `.pi/settings.json`

**Untracked**
- `evaluation-fixture.md`
- `node_modules`
- `roadmap-evaluation-fixture.md`

No changes were made.

---
- **Working mode:** OPERATE
- **Authority evidence:** Your read-only Git status request.
- **Branch:** change/confirm-governed-frame
- **Next recommended action:** None.

**Control returned because:** Complete — worktree status checked.
````````````

