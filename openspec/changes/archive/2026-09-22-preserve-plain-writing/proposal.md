## Why

OSGK's writing rules can still produce needlessly abstract responses, and the
rewrite instruction does not clearly permit keeping wording because it is
already clear. Tell agents to write plainly in the kernel and keep clear owner-approved
wording when a rewrite would not improve it.

## What Changes

- Add a direct instruction for plain responses and authored prose, including
  brief messages, to the distributed kernel and its source-repository copy.
- Keep Governance as the complete communication-rule owner. Strengthen the
  existing rewrite operation to compare its result with the source, reject
  added jargon or abstraction, and retain clear owner-approved wording when
  no clearer faithful alternative results from the attempt.
- Check three historical examples: a response, a proposal passage, and
  already-clear owner-approved wording. Assess understanding and fidelity,
  without a scoring system or claims of universal compliance.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Make plain writing explicit for brief and substantial
  communication while keeping the existing substantial-rewrite trigger.
- `same-context-rewrite`: Require source comparison and permit justified
  retention of clear owner-approved wording after an actual rewrite attempt.

## Impact

Delivery is limited to `.openspec-kit/templates/agents-block.md`, the managed
block in root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and
`.agents/skills/osgk-same-context-rewrite/SKILL.md`, plus the directly related
retention wording in `.openspec-kit/standards/documentation.md` if needed for
consistency. The two specification deltas and change-local evidence describe
and verify those effects. No runtime or CLI behavior changes.

This is the owner's standalone correction. The active
[roadmap](../../../../roadmaps/deterministic-governance-action-packets/roadmap.md)
contains related completed Items 4 and 5A. Preserve their completion, accepted
history, dependencies, and the CLI experiment sequence. This change neither
reopens them nor adds a roadmap prerequisite or transition. There are no other
active OpenSpec changes at initiation. Historical improvement packets supply
evidence only; no packet is adopted or dispositioned again.

## Confirmed scope and authority

The owner supplied this exact continuation scope:

1. "Put a direct plain-writing instruction in the distributed kernel and its
   source-repository copy. Apply it to responses and authored prose, including
   brief messages."
2. "Strengthen the existing rewrite rule: preserve clear owner-approved
   wording, compare the rewrite with its source, and reject added jargon or
   abstraction. Preserve meaning, necessary technical precision, and required
   metadata."
3. "Use three historical examples covering a response, a proposal passage, and
   preservation of already-clear wording. Assess understanding and fidelity;
   do not claim universal compliance."

The continuation also says: "Keep Governance as the complete communication-rule
owner. Use the existing rewrite skill and documentation rules. Add no writing
service, reviewer, scoring system, new lifecycle, or repository-wide rewrite."
A kernel-only reminder would leave the rewrite-retention gap unresolved; the
selected outcome joins the direct reminder, source comparison, and three
bounded examples. The design records the smallest complete delivery.

- **Scope:** First plan for this standalone correction, as explained above.
- **Authority:** "ok scaffold a new change with this. keep it tighta nd high
  impact." Reconfirmed by "Planning authority is already granted for this
  scope. Implementation and publication are not authorized."
- **Intended mutation surfaces:** `openspec/changes/preserve-plain-writing/`:
  `.openspec.yaml`, proposal, design, two specification deltas, tasks, and
  `plan-review.md`.
- **Excluded authority:** Implementation, publication, roadmap changes,
  historical rewrites, and unrelated proposal edits.
- **Authorized sequence:** Verify destination placement; revalidate bootstrap;
  scaffold with `spec-driven`; immediately run ordinary preflight; create,
  validate, and checkpoint the complete plan locally; automatically enter
  Plan Review Preflight.

## Evidence and Acceptance Plan

### Automated Evidence 1: The plan and instruction links remain valid

- **Check:** Strict OpenSpec validation, direct comparison of delta operations
  with accepted requirements and every retained scenario, the existing
  `tests/documentation-target-review.test.mjs` check, and `git diff --check`.
- **Expected result:** Valid deltas, resolvable affected links, and clean
  formatting. Direct inspection also confirms one complete communication-rule
  owner and preserved safeguards. These checks do not prove writing quality.

### Automated Evidence 2: The source kernel matches the distributed kernel

- **Check:** Compare the root managed block with
  `.openspec-kit/templates/agents-block.md` and run the existing
  `tests/distribution-boundary.test.mjs` check after delivery.
- **Expected result:** Matching managed content and unchanged distribution
  boundaries. No new exact-prose test, fixture system, or test group is needed.

### Human Acceptance 1: The three examples are clear and faithful

- **Observation or decision:** After independent Change Review, the owner
  reads the three source/result pairs specified in the design and decides
  whether the practical point is understandable and the necessary meaning is
  preserved. The clear-wording example must keep the approved wording unless
  an identifiable defect justifies a change.
- **Expected result:** The response and proposal are easier to understand,
  clear wording survives the rewrite attempt, and permissions, conditions,
  uncertainty, technical precision, and required metadata remain intact.
- **Timing:** Execution prepares the pairs and source comparison in
  `evidence.md`; Change Review presents them after review and remediation.
  Planning and execution do not infer owner acceptance.

The primary real-use scenario is the owner reading a substantial OSGK proposal
without needing to request another plain-language rewrite. Three historical
replays are the closest bounded representative here. They are development
examples, not independent confirmation, a causal experiment, or proof of
future compliance. A clarity or fidelity defect requires correction and
rechecking the affected example; unresolved source or approval provenance
stays inconclusive. Stop at these three examples rather than expanding a
corpus or building a writing evaluator. The recent reported Astra proposal
rewrite has not been individually identified; its cause is not verified.
