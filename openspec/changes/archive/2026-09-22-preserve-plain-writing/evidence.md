# Delivery evidence

## Historical writing examples

These three examples check whether the delivered instructions produce clear,
faithful wording in the cases selected by the reviewed plan. They do not prove
future or universal compliance, explain why an earlier agent wrote as it did,
or establish a general model capability.

### Example 1: Owner-facing response

- **Source:** `CR-OWNER-003` in the archived
  `make-external-advisory-packets-artifact-ready` findings. The record preserves
  the presentation defect and required meaning, but not the complete original
  response.
- **Intended reader and need:** The owner needed to understand the practical
  correction and decide whether the recorded correction-and-execution sequence
  could continue without translating an internal finding label.
- **Reconstructed problematic form:** “`CR-OWNER-002` is pending. Do you approve
  it?” This is a reconstruction for the writing check, not a quotation or
  transcript.
- **Rewrite:** “The remaining correction is to centralize the external-advisory
  rules, preserve validated advisory detail through approval and writing, and
  remove duplicate shared rules from individual workflow skills. Approving
  this lets the recorded correction-and-execution sequence continue. It does
  not authorize acceptance, publication, archive, or unrelated work.”
- **Comparison:** The rewrite states the action and consequence before the
  authority boundary. It removes reliance on an internal identifier while
  preserving the three recorded correction elements and every recorded
  excluded effect.
- **Result:** Supported for this reconstructed example. This result does not
  prove that the historical approval-routing defect was fixed.

### Example 2: Proposal passage

- **Source:** The first `What Changes` bullet in
  `bee092251fa5cac17683b21f7a81768ddecb8180:openspec/changes/simplify-proposed-solutions-and-preserve-parent-objective/proposal.md`.
- **Intended reader and need:** The owner needed to understand the four
  decisions and where their complete rule belongs.
- **Source text:** “Make Change Boundaries the canonical owner of the
  smallest-complete-result decision, originating-objective subordination,
  independent promotion, and cumulative reconsideration.”
- **Rewrite:** “Make Change Boundaries the one place that explains how to
  choose the simplest complete result, keep supporting work tied to its
  original objective, require useful value now and explicit owner approval
  before support becomes its own outcome, and reconsider a series of fixes
  that together change the plan.”
- **Comparison:** The rewrite replaces four compressed labels with their
  concrete decisions. It preserves canonical ownership, choosing the simplest
  complete result, the original-objective relationship, useful value and owner
  approval before separation into another outcome, and combined assessment of
  several fixes.
- **Result:** Supported for this proposal passage. The rewrite combines the
  same decisions later stated across the accepted proposal's first and third
  bullets and introduces no new decision.

### Example 3: Clear approved wording

- **Source:** The archived final proposal for
  `simplify-proposed-solutions-and-preserve-parent-objective`, whose final Human
  Acceptance record reports both acceptance labels passed.
- **Intended reader and need:** An implementing or reviewing agent needed to
  recognize when accumulated fixes must return to planning.
- **Source text:** “If a series of fixes would materially change the approved
  plan, stop the affected work and use the existing Plan Review and Change
  Update route.”
- **Attempted rewrite:** “When several fixes add up to a material plan change,
  pause that work and return through Plan Review and Change Update.”
- **Comparison:** The candidate is shorter but weakens two useful details: the
  source says the plan is already approved and directs the agent to stop the
  affected work. Those details make the trigger and action more precise.
- **Result:** The source wording is retained because it is clearer and more
  faithful. The attempt and comparison occurred; retention is not an exemption
  from rewriting.

## Same-context rewrite reconciliation

Before validation, the producing agent applied the delivered rewrite method to
the actual revised durable passages:

- **Governance, Clear communication:** Intended for every governed agent that
  writes a response. The new general duty and source-comparison paragraphs
  were attempted and substantially retained because their distinctions among
  ordinary writing, formal rewrite timing, source comparison, precision,
  metadata, and separate reconciliation are necessary.
- **Kernel template and root managed block:** Intended for agents at startup.
  The approved kernel passage was attempted and substantially retained because
  it is the owner-approved wording and concisely carries the action, comparison,
  rejection, and preservation rules. The two copies remain synchronized.
- **Same-context rewrite skill:** Intended for the producing agent performing
  the operation. The revised paragraphs lead with attempt and comparison,
  identify which candidate to reject, and state exactly when source retention
  is valid. They were substantially retained because the procedure and
  reconciliation categories require exact conditions.
- **Documentation standard:** Intended for maintainers producing durable text.
  The paragraph was simplified around one ordered result: attempt, compare,
  return the clearer faithful text, and reconcile. Existing metadata and
  historical-record safeguards were retained.
- **This evidence record:** Intended for Change Review and the owner. Each
  example leads with reader need, presents source and result, and limits its
  claim to the observed pair. Source identifiers, quoted passages, authority
  boundaries, and evidence labels were retained for fidelity.

No target remains unresolved. This reconciliation records that the operation
occurred; it does not establish independent review or Human Acceptance.

## Automated Evidence 1: The plan and instruction links remain valid

**Result: supported within tested conditions.**

- `openspec validate preserve-plain-writing --strict --json` reported the
  change valid with no issues under OpenSpec 1.8.0.
- `openspec show preserve-plain-writing --json --deltas-only` reported two
  `MODIFIED` requirements. Direct comparison retained all seven accepted
  `governed-work` scenarios and all five accepted `same-context-rewrite`
  scenarios, then added the two reviewed scenarios to each requirement.
- `node --test tests/documentation-target-review.test.mjs
  tests/distribution-boundary.test.mjs` passed all three focused checks.
- `git diff --check` passed.

These checks establish delta structure, accepted-scenario preservation,
resolvable documentation targets, distribution boundaries, and formatting.
They do not establish writing quality, agent compliance, or owner acceptance.

The ordinary `./osgk-test` fast suite reported 12 passing checks and one
failure. `tests/improvement-organization.test.mjs` reports that
`.agents/skills/osgk-roadmap-develop/SKILL.md` links to the unresolved
`operations-and-handoffs.md#hand-off-exact-state` anchor. Neither the skill nor
the Operations standard differs from the reviewed execution base, so this
delivery did not cause or alter that failure. It remains a disclosed baseline
limitation and is not relabeled as a pass or corrected outside this change.

## Automated Evidence 2: The source kernel matches the distributed kernel

**Result: supported within tested conditions.** A direct extraction of the
managed block in root `AGENTS.md` exactly matched
`.openspec-kit/templates/agents-block.md`, including the approved plain-writing
passage. The focused distribution checks passed. This proves synchronized
source text and the existing payload boundary; it does not prove that every
future agent follows the instruction.

## Human Acceptance 1: The three examples are clear and faithful

**Result: passed.** After independent review, bounded remediation, and the
source/result walkthrough, the owner approved the examples and directed
completion with: “HA approved. complete.” The decision confirms that the
response and proposal examples are understandable and faithful and that the
already-clear wording is correctly retained. The historical replay limits and
the disclosed unrelated baseline test failure remain unchanged.

## Change Review return

At delivery checkpoint `61922be7d6605c9fc102af2425f673a40aa1e1da`,
isolated Stage 1 found that Example 2's displayed rewrite leaves owner approval
implicit while its comparison claims to preserve that condition. Stage 2
accepted the finding as blocking Human Acceptance 1 and routed the exact
within-plan evidence correction to bounded Change Execute remediation. The
delivered instructions, Examples 1 and 3, automated evidence, roadmap boundary,
and pending acceptance status remain unchanged.

## Review Finding 1 remediation

Bounded remediation made useful value now and explicit owner approval visible
in Example 2's rewritten sentence and aligned its comparison with that text.
The producer attempted a shorter candidate—“decide with the owner whether
support should become its own outcome”—and rejected it because it omits the
current-value condition. The corrected sentence is the clearer faithful result.
No canonical instruction, plan artifact, other example, evidence method, or
acceptance claim changed.

## Change Review verification

The corrected delivery is review-stable. Independent Stage 1 found no defect
in the delivered instructions and one gap in Example 2. Bounded remediation
resolved that gap by making the accepted useful-value and owner-approval
conditions explicit. The focused checks and strict validation pass after the
correction. Automated Evidence 1 and 2 remain supported within their stated
conditions. The unchanged fast-suite anchor failure remains a disclosed
baseline limitation.

The confirmed outcome is achieved: the kernel now
directly instructs plain writing, Governance owns the complete comparison rule,
the rewrite skill and Documentation preserve clearer approved wording after an
actual attempt, and the three examples exercise simplification and justified
retention without claiming general compliance. Human Acceptance 1 subsequently
passed through the owner's explicit instruction recorded above.

## Completion

OpenSpec 1.8.0 archived the accepted change as
`2026-09-22-preserve-plain-writing` and synchronized two modified
requirements into the accepted `governed-work` and `same-context-rewrite`
specifications. No requirements were added, removed, renamed, migrated, or
retired. Direct comparison confirmed that all seven previously accepted
`governed-work` scenarios and all five previously accepted
`same-context-rewrite` scenarios remain, with two approved scenarios added to
each requirement.

All planned evidence labels have terminal results, including the owner's
explicit Human Acceptance 1 result above. Archive-relative links were updated
to their durable destinations and checked after the move. This standalone
change has no roadmap effect. Ordinary completion retains Paseo workspace
`wks_03fd6c243b979091` and its backing worktree; no Paseo archive or destructive
workspace cleanup was performed. Accepted checkpoint **A** is
`1e44c07b4a0942c1b9af0503e2aeb04ec55835f0`; the surrounding `complete:`
commit is completion checkpoint **C**. The final completion report records the
qualified target **T**, integration merge **M**, publication, and topic-ref
result because those identities are established only after this evidence is
checkpointed.
