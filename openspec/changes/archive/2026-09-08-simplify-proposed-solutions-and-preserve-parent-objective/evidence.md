# Delivery evidence

## Baseline and scope

- **Implementation start:** `90c923c` (`main`), with unrelated modified
  `dist/osgk-release.tar.gz` excluded from every edit and checkpoint.
- **Runtime:** `node .openspec-kit/bin/openspec-preflight.mjs --change
  simplify-proposed-solutions-and-preserve-parent-objective` passed with exact
  `@fission-ai/openspec@1.8.0`, healthy Doctor output, repository-local
  `spec-driven` status, and matching package templates.
- **Baseline source suite:** `node --test tests/*.test.mjs` ran 190 tests: 189
  passed and one existing `pi-isolated-review.test.mjs` integration case failed
  because its temporary fixture could not resolve `jiti`. The failure is
  unrelated to the affected standards and is preserved as a limitation.
- **Harness limitation:** `npm test` is unavailable because `package.json`
  defines no test script. The repository's direct Node test inventory is the
  executable source suite.
- **Plan relationship:** roadmap Item 5 was Active with the exact
  `change-execute simplify-proposed-solutions-and-preserve-parent-objective`
  pointer. Change Update and evidence-driven exploration remain behaviorally
  unchanged.

## Semantic crosswalk

| Baseline owner / old anchor | Final owner / new anchor | Preserved or changed meaning | Consumers and proof |
| --- | --- | --- | --- |
| Change Boundaries / `choose-the-minimum-sufficient-result` | same anchor plus `apply-the-boundary-at-the-owning-lifecycle-decision` | Preserves smallest complete result, next usable state, closure, safeguards, documentation, proof, and exclusion of unsupported optionality; moves general lifecycle application out of proof-specific nesting | Roadmaps, Planning, Research, Review; focused instruction-contract checks |
| Change Boundaries / proof subordination | `keep-supporting-work-subordinate-to-its-originating-objective`, then `keep-proof-subordinate-to-its-parent-objective` | Generalizes objective inheritance to prerequisites, split changes, advisory mechanisms, helpers, and proof while preserving every proof-specific trigger and safeguard | Research, Planning, Roadmaps, Review; subordinate and advisory fixtures |
| Change Boundaries / `a-sufficient-change` | same anchor | Preserves independent sufficiency while making a required subordinate boundary and honest proof explicit alternatives to standalone value and independent proof | Initiate and Review; focused instruction-contract checks |
| Change Boundaries / combine and split | existing anchors plus the supporting-work anchor | Preserves present-value, proof, delivery, risk, rollback, and no-quota meaning; gives an accepted execution boundary explicit precedence over combine-by-default without promoting the work | Initiate, Plan Review; focused instruction-contract checks |
| Change Boundaries / `decide-whether-a-correction-stays-in-this-change` | same anchor | Preserves within-plan correction rules and adds whole-trajectory reconsideration for material cumulative non-proof growth | Execute and shared Review; cumulative-growth fixture |
| Change Boundaries / new decision and roadmap route | existing anchors | Unchanged owner-decision, separate-outcome, and Roadmap Develop routes | Existing outcome-preservation and roadmap suites |
| Roadmaps / `define-bounded-items` | same anchor | Preserves objective decomposition and explicitly retains either independently valuable items or subordinate items required by an accepted execution boundary; adds pre-confirmation comparison and provenance | Roadmap Develop; focused instruction-contract checks |
| Planning / Explore and durable-write paths | `apply-research-evidence-and-decision-rules-throughout-explore`, `confirm-meaning-before-a-durable-write`, and `add-requirements-for-protected-planning-meaning` | Keeps Planning's invocation, composition, confirmation, and preservation duties; consolidates Research-method detail with Research and places the common durable-write sequence in its owning path | Change Initiate; adaptive-confirmation and exploration suites |
| Research / credible alternatives | opening decision path and `develop-credible-choices-from-evidence` | Preserves the complete evidence method in one ordered Research path while sending normative boundary, subordination, promotion, and growth decisions to Change Boundaries | Planning and lifecycle research consumers; evidence-driven exploration suite |
| Review / Stage 1 assessment | `stage-1--inspect-and-challenge` plus `preserve-lifecycle-review-inputs-and-routes` | Preserves target-sensitive review and existing response classes while moving general roadmap alignment and finding routing outside Documentation-specific nesting | Plan Review and Change Review; documentation and objective-boundary suites |

No decision-bearing baseline rule was deleted. The only consolidation makes
proof subordination explicitly a specialist application of the new general
supporting-work rule. Generated `openspec-*` skills, Governance authority,
Change Update, Human Acceptance, Fresh Reader ownership, lifecycle phases, and
roadmap transition ownership are unchanged.

## Automated evidence

- **Automated Evidence 1 — supported within tested conditions:** The crosswalk
  above accounts for every planned baseline row with concrete final anchors;
  inspection found no semantic orphan.
- **Automated Evidence 2 — supported within tested conditions:**
  `objective-preserving-boundaries.test.mjs` verifies one canonical boundary
  owner, thin standard and lifecycle consumers, required links, and absence of
  prohibited objective registry/score/service/gate machinery. Existing
  distribution and documentation-consumer tests cover managed boundaries and
  locators.
- **Automated Evidence 3 — supported within tested conditions:** Focused checks
  inspect the actual canonical and lifecycle instruction sources for the
  smaller-complete comparison, required safeguards, and stable-plan duties.
  They establish the published instruction contract, not universal agent
  behavior.
- **Automated Evidence 4 — supported within tested conditions:** Focused checks
  inspect the actual source rules that distinguish governance-justified
  subordinate separation from independent, owner-authorized promotion and
  preserve parent constraints. Applied interpretation remains a Change Review
  and Human Acceptance responsibility.
- **Automated Evidence 5 — supported within tested conditions:** Focused checks
  inspect the actual advisory-authority and cumulative-growth routes in their
  canonical owners and lifecycle consumers. They do not implement or simulate
  a second policy engine.
- **Automated Evidence 6 — supported within tested conditions:** The Change
  Update fixture applies a confirmed correction without reopening planning;
  existing adaptive-confirmation, evidence-driven-exploration,
  outcome-preservation, documentation-review, and roadmap tests remain green.
- **Automated Evidence 7 — supported within tested conditions:** OpenSpec Show
  reports seven distinct `ADDED` requirements. Direct comparison with all
  accepted requirements and scenarios found additions only: no accepted
  scenario is replaced or omitted, and no `MODIFIED`, `REMOVED`, or `RENAMED`
  operation is needed. `openspec validate ... --strict --json` passes. A
  temporary archive candidate adds no decision value for additive-only deltas
  and was not run.
- **Automated Evidence 8 — supported within tested conditions:** Focused tests
  pass 42/42 after remediation. The complete source suite runs 193 tests:
  192 pass and only the identical baseline `jiti` resolution failure remains.
  Strict OpenSpec validation and final structural checks pass.
- **Automated Evidence 9 — supported within tested conditions:** Producer
  evaluation checked the five-standard reader path and four changed lifecycle
  consumers for factual accuracy, ownership, progressive disclosure, link
  targets, followability, and duplication. Change Boundaries owns the full
  normative decision; Research supplies evidence, Planning composes and
  confirms, Roadmaps decomposes, Review challenges, and lifecycle skills state
  only local action and consequence. No additional guide or overview is needed.

## Documentation evaluation and Fresh Reader

The producer evaluation found and corrected one exact-prose regression caused
by line wrapping in Change Initiate. Remediation then consolidated Planning's
Research invocation, kept the ordered evidence method in Research, moved the
common durable-write sequence to its owning Planning path, moved lifecycle
boundary application outside proof-specific nesting, and moved general review
routing outside Documentation-specific nesting. Existing useful anchors remain
stable and no unique baseline meaning was removed.
Because the stable packet materially changes route-heavy agent guidance and a
cross-standard decision journey, the conditional Fresh Reader trigger applied.
The post-remediation `gpt-5.6-terra`, low-reasoning reader returned `PASS`: it could
follow parent objective -> credible smaller alternative -> protected
confirmation -> separated subordinate work -> cumulative correction ->
reconsideration; it identified the five canonical owners and thin lifecycle
consumers; and it found no concrete ambiguity, missing prerequisite, broken
navigation, contradiction, or invented authority. It assessed the current five
standards, design, and relevant deltas read-only; executable behavior and
runtime state remained outside its scope.

## Final validation

- Focused Item 5 and affected regression command: 42/42 pass.
- `node --test tests/*.test.mjs`: 192/193 pass. The sole failure is the same
  baseline temporary-fixture `jiti` resolution limitation; no new failure was
  introduced.
- Strict OpenSpec validation: pass.
- `git diff --check`: pass. Documentation consumer/link, generated/managed
  synchronization, roadmap, distribution, and release-boundary checks pass as
  part of the complete source suite.

## Representative decision journey

Start with the roadmap or legitimate standalone parent objective. Research
develops credible evidence-backed alternatives; Change Boundaries determines
which is the smallest complete result. Planning makes the recommended and
credible smaller routes visible before protected owner confirmation. If a
genuine execution boundary separates a prerequisite or helper, its ordinary
proposal and design preserve the objective, discovery reason, subordinate
status, and inherited constraints. Separation does not promote it. Later
corrections are assessed cumulatively; material non-proof growth returns to
the existing lifecycle owner for parent-relative reconsideration. Review
challenges lost provenance, unsupported promotion, authority-role changes,
and growth, then routes them through existing response classes without
creating scope or authority.

## Human Acceptance preview

- **Human Acceptance 1 — pending:** In the post-review walkthrough, confirm
  that the five-owner architecture and thin lifecycle consumers form one
  comprehensible mental model, including what moved and where a maintainer now
  goes for each decision.
- **Human Acceptance 2 — pending:** Separately confirm that the representative
  journey exposes a smaller complete route before approval, preserves the
  parent objective across subordinate work, permits only evidence-backed
  owner-authorized promotion, retains required complexity, and reconsiders
  cumulative growth.

## Change Review return

Owner-operated external Stage 1 inspected published delivery `2384ba8` and
returned three material findings. Local Preflight confirmed checkpoint,
publication, runtime health, 22/22 Apply progress, strict validation, and the
reported source contradictions. Stage 2 accepted all three as blocking:

- Automated Evidence 3–5 and task 8.2 are invalidated because the new fixture
  duplicates rather than exercises the policy. Structural contract and broad
  regression evidence remain preserved.
- Delta applicability and the core subordinate-separation claim are invalidated
  until the contradiction among subordinate separation, standalone value,
  combine rules, roadmap item value, and the roadmap-development delta is
  corrected and independently re-reviewed.
- Documentation architecture, semantic-crosswalk completeness, producer
  evaluation, and Fresh Reader sufficiency are invalidated until the approved
  bounded reorganization is actually delivered. Runtime, unrelated regression,
  authority, lifecycle, and roadmap-strategy evidence remain preserved.

The owner approved the consolidated correction. Change Update corrected the
proof plan, subordinate-separation precedence and deltas, restored remediation
tasks, and returned the result to Plan Review. Invalidated delivery evidence
remains invalid until corrected execution and review; Human Acceptance remains
closed.

Bounded Plan Review independently rechecked the correction and found no new
defect. The corrected plan is stable: four remediation tasks remain, affected
deltas are additive and directly applicable, `skip_specs` remains false,
strict validation passes, and execution may resume under the owner-approved
sequence. Invalidated delivery evidence remains pending until remediation.

## Corrected execution

The four restored remediation tasks are complete. The canonical standards and
two corrected deltas now state one precedence model: combine work lacking
standalone value by default, except when an accepted material execution
boundary requires a coherent subordinate delivery unit; separation preserves
the parent objective and does not authorize promotion. The test-local decision
function was removed and its fixtures now identify actual source contracts and
required concepts. The approved bounded reorganization is reflected in the
crosswalk and producer evaluation above.

Focused tests pass 42/42, strict OpenSpec validation and `git diff --check`
pass, and the complete suite remains 192/193 with only the identical baseline
`jiti` limitation. Direct delta inspection confirms seven additive requirements
remain applicable; no accepted requirement is replaced or omitted. The
post-remediation Fresh Reader passed. These results restore Automated Evidence
1–9 within their stated bounds and return Findings 1–3 to Change Review for
resolution. Human Acceptance remains pending.

## Human Acceptance rejection and evidence reset

On 2026-09-08 the owner rejected both pending acceptance results after reading
the delivered standards and lifecycle consumers. The owner identified unclear
or undefined language across Change Execute, Change Review, Plan Review,
Roadmap Develop, Change Initiate, Change Boundaries, Planning and Exploration,
Research and Decisions, and Review and Response. `findings.md` preserves the
complete phrase-level catalog and exact affected surfaces.

This direct owner observation supersedes the earlier Fresh Reader's conclusion
for the Human Acceptance claims. Automated Evidence 1, 2, 6, 7, and 8 remain
valid for structure, regressions, delta applicability, and validation within
their tested conditions. Automated Evidence 3–5 remain valid only as evidence
that the instruction contracts contain the tested phrases and routes; they do
not show that those instructions are understandable. Automated Evidence 9 and
the post-remediation Fresh Reader result are contradicted for the intended
owner's comprehension task. Human Acceptance 1 and 2 are rejected, not pending
or passed.

The current delivery is not acceptance-ready. Finding 4 requires a protected
plan correction followed by revised delivery, affected proof, repeated
documentation evaluation, and a new owner walkthrough. The review finding has
no roadmap-layer effect: Item 5's intended outcome remains supported, while its
current vocabulary and presentation do not.

## Finding 4 plan correction

The owner authorized Change Update on 2026-09-08. The proposal, design, seven
deltas, and task ledger now use direct statements of the three intended rules
and reserve the challenged wording for historical evidence only. Seven new
delivery tasks cover the canonical explanation, lifecycle consumers, focused
contracts, evidence, reader checks, and a new owner walkthrough. Human
Acceptance remains rejected until corrected delivery completes review and the
owner explicitly accepts it.

This planning correction invalidates the current implementation's instruction
wording, the affected focused phrase checks, Automated Evidence 3–5 and 9, the
latest producer and Fresh Reader results, and the earlier acceptance preview.
It preserves the Item 5 objective, roadmap relationship, seven-capability
classification, one-owner/thin-consumer architecture, unrelated regression
evidence, and the baseline `jiti` limitation. The Improvement Capture route is
outside this session's authorized scope.

During corrected execution, task 12.7 exposed a lifecycle-timing contradiction:
Execute was told to present a walkthrough that Change Review must own. A bounded
plan correction changes “present” to “prepare” and leaves Change Review as the
presenter after technical review is stable. No implementation or evidence claim
changes, and the existing execution direction remains applicable after bounded
Plan Review.

Bounded Plan Review verified that correction at unpublished successor
`a825ef1` before safe review-record amendment. Exact OpenSpec 1.8.0 preflight,
planning completeness, 26/33 Apply progress, strict validation, and
`git diff --check` pass. The seven implementation tasks remain the only
incomplete work, and execution may resume without repeating unaffected proof.

## Finding 4 corrected delivery

The canonical and consumer text now uses three direct rules:

1. Before approval, compare the proposal with a credible simpler approach that
   can still deliver the complete outcome with all necessary work and safeguards.
2. Supporting work may need a separate item or change for a material delivery
   reason, but it still serves the original objective. It becomes its own
   outcome only when it provides useful value now and the owner explicitly
   approves that decision.
3. Consider fixes together. If their combined effect would materially change
   the approved plan or no longer clearly serve the approved outcome, stop the
   affected work and return through Plan Review and Change Update.

Change Boundaries owns the complete explanation at `choose-the-minimum-
sufficient-result`, `keep-supporting-work-tied-to-the-objective-that-needs-it`,
`a-sufficient-change`, and `decide-whether-a-correction-stays-in-this-change`.
Roadmaps applies it to roadmap items. Planning states what Initiate must record
before approval. Research supplies evidence and sends the size and separation
decision to Change Boundaries. Review and Response gives reviewers observable
checks. Roadmap Develop, Change Initiate, Plan Review, Change Execute, and
Change Review state only their local action and route.

The producer evaluation compared the actual changed passages with the owner's
13-part catalog. Every challenged phrase introduced by Item 5 is absent from
the changed implementation passages. The explanation-versus-state-declaration
paragraph now says why both exist: the explanation helps the owner understand
and decide; the declaration and footer report current workflow status and
authority. Existing specialist terminology outside Item 5's changed passages
was not expanded into a repository-wide rewrite.

The required `gpt-5.6-terra`, low-reasoning Fresh Reader returned `PASS` against
all eight owner-derived questions. It restated the three rules, distinguished
separate delivery from a separate outcome, identified the combined-fixes stop
and exact return route, understood Initiate's two comparisons, found safeguards
clear without “required closure,” found observable review checks, and understood
the declaration paragraph's purpose. Its only non-material note was inconsistent
“own objective” versus “own outcome” wording; the canonical standard was changed
to “own outcome.” No rerun was needed because the correction adopted the
reader's exact terminology recommendation without changing meaning, navigation,
authority, or its task.

Automated Evidence 3–5 are restored within their bounded meaning: the focused
fixture reads actual instructions and confirms the simpler-complete comparison,
separately scheduled support, owner-approved separate outcome, optional support
made mandatory, and combined-fixes route. It remains contract evidence, not a
simulation of agent judgment. Automated Evidence 9 is restored only as producer
and bounded Fresh Reader evidence; Human Acceptance remains separate and
pending for this corrected delivery.

Focused Item 5 and affected regression tests pass 42/42 after the final fixture
correction. The final complete suite runs 193 tests: 192 pass and only the same
baseline temporary-fixture `jiti` resolution failure remains. Strict OpenSpec
validation, seven-delta inspection, and `git diff --check` pass.

### Prepared owner walkthrough

Start with the three numbered rules above. Then follow one example: Roadmap
Develop compares a proposed item sequence with a simpler complete sequence;
Change Initiate compares the proposed change outcome with the objective and the
plan with that outcome; supporting work uses a separate change only when a
material delivery reason requires it and retains the original objective's
requirements; Execute stops when several fixes together would change the plan;
Plan Review and Change Review independently check those decisions and use the
existing correction routes. Research provides evidence but does not decide how
much work is approved. Planning composes and records the proposal. Change
Boundaries owns the complete rule. Review routes defects without creating
scope. This walkthrough is prepared for Change Review; it does not infer Human
Acceptance 1 or 2.

## Finding 4 final review result

Change Review independently rechecked corrected delivery
`d76af7db7ca448be6cf196815bdfdabe8bd3f2e2` with bounded,
context-integrated Verification. Fresh Preflight found exact OpenSpec 1.8.0
healthy; status is planning-complete; Apply reports 33/33 tasks complete; the
checkpoint is an unpublished successor to published `0028cc0`. Strict
validation, direct inspection of seven additive deltas, the 42/42 focused
result, the 192/193 complete-suite result with only the unchanged baseline
`jiti` limitation, the owner-derived challenged-term scan, and `git diff
--check` all support the corrected result within their stated conditions.

Finding 4 is resolved. The earlier rejected delivery and contradicted reader
claim remain historical evidence; they are not silently rewritten as passing.
The corrected producer evaluation and Fresh Reader establish acceptance
readiness only. Human Acceptance 1 and 2 remain open and require the owner's
explicit decision after the prepared walkthrough.

## Final Human Acceptance

- **Human Acceptance 1:** Accepted by the owner on 2026-09-08 with “I accept ha
  1.” The revised standards and lifecycle responsibilities are accepted as an
  understandable documentation architecture.
- **Human Acceptance 2:** Accepted by the owner on 2026-09-08 with “Pass,” after
  a plain-language explanation and concrete examples. The accepted behavior is:
  compare substantial proposals with a credible simpler complete approach;
  keep separately delivered support tied to the objective that needs it;
  require useful value now and explicit owner approval before support becomes
  its own outcome; assess a series of fixes together; and retain complexity
  genuinely required for correctness, safety, recovery, compatibility,
  migration, documentation, or honest evidence.

Both Human Acceptance labels now pass. The change is reviewed and explicitly
accepted, but it is not completed or archived by this review record.

## Interim Human Acceptance decisions before the final owner response

- **Human Acceptance 1 — accepted:** The owner explicitly accepted the revised
  standards architecture and lifecycle responsibility model on 2026-09-08.
- **Human Acceptance 2 — pending:** The owner requested an explanation of the
  behavioral acceptance decision. No acceptance is inferred.

This interim state was superseded by the later explicit Human Acceptance 2
decision recorded under `Final Human Acceptance` above.

## Completion result

- **Completion instruction:** The owner directed “Complete” on 2026-09-08
  after accepting both Human Acceptance labels.
- **Specification synchronization:** OpenSpec 1.8.0 archived the change with
  seven requirements added and no modified, removed, or renamed requirements.
  The accepted capabilities are `change-execution`, `change-initiation`,
  `change-review`, `governed-review`, `governed-work`, `plan-review`, and
  `roadmap-development`.
- **Archive:** The active change moved intact to
  `openspec/changes/archive/2026-09-08-simplify-proposed-solutions-and-preserve-parent-objective/`.
- **Roadmap:** Item 5 is Done and links to this archive. Item 6 is the single
  eligible successor and is Ready; the roadmap points to
  `change-initiate make-retained-testing-and-evidence-proportionate` without
  starting that work or granting planning authority.
- **Validation:** `openspec validate --all --strict --json` passed all 20
  accepted specifications; its only diagnostics were informational notices
  about existing long requirement text. Focused Item 5, documentation, and
  roadmap checks passed 28/28. The complete source suite remained 192/193 with
  only the baseline limitation below. The archived change contains no Markdown
  links requiring relocation, every roadmap link check passed, and
  `git diff --check` passed.
- **Known limitation:** The complete source suite remains 192/193 because the
  same baseline `pi-isolated-review.test.mjs` temporary fixture cannot resolve
  `jiti`; completion does not relabel that failure as a pass.

Bounded Plan Review passed after one within-scope coherence correction removed
remaining shorthand from the design and completed task descriptions. Exact
OpenSpec 1.8.0 preflight, planning-complete status, strict validation, direct
inspection of seven additive requirements, 20/20 focused planning tests, and
`git diff --check` pass. Apply reports 26/33 tasks complete; tasks 12.1–12.7 are
the only remaining delivery work. The corrected plan is stable, but plan
stability grants no execution authority by itself.
