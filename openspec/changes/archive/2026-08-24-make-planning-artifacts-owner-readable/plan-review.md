# Plan Review

## Review target and entry

- **Target:** `make-planning-artifacts-owner-readable`
- **Entry:** Automatic handoff from Change Initiate
- **Run base:** `f546483eef144e6c74397c005801524fae06cf3b`
- **Initial plan checkpoint:** `4b437ce03ef444f2c422f878b2e68d1256bfb73c`
- **Roadmap:** None; the owner confirmed a standalone change because the only
  active roadmap concerns experimentation, not writing quality.
- **Overlap:** Execution must wait for
  `establish-experiment-readiness-and-resilient-recovery` because both plans may
  affect Change Initiate and Plan Review guidance.

OpenSpec 1.8.0 reported a complete plan with three added requirements across
`documentation-management`, `change-initiation`, and `plan-review`. Strict
validation, `git diff --check`, archive-applicability inspection, and 19
focused tests passed. The adopted improvement packet is archived intact and
linked from the proposal.

## Preflight decision

- **Coverage:** New. This plan has no earlier review baseline.
- **Rigor:** Focused. The outcome is narrow and reversible, but it changes a
  shared writing rule and two lifecycle behavior contracts and must avoid
  subjective or ceremonial enforcement.
- **Stage 1 mode:** Automatic isolated read-only review.
- **Profile:** `stage-1-reviewer`.
- **Producer lookup:** `codex-current-config.mjs` returned
  `missing_codex_home`. The owner had explicitly supplied Sol low as the
  producer row earlier in this conversation; it was recorded as owner-provided,
  selected-only, and not recovered actual state.
- **Requested reviewer:** Sol medium, selected by the governed mapping.
- **Actual reviewer configuration:** Unknown because the harness did not expose
  it.
- **Reviewer boundary:** One reviewer inspected the frozen packet and made no
  repository change or further dispatch.

## Stage 1 findings and Stage 2 decisions

### Review Finding 1: A planned Change Initiate skill edit is redundant

**Concern:** The current Change Initiate skill already applies the documentation
standard's in-context writing step before handoff, corrects wording within
confirmed meaning, and routes possible meaning changes through confirmation.
If the new canonical rule is placed in that existing path, another local skill
duty is unnecessary.

**Stage 2 assessment:** Supported. The new `change-initiation` behavior contract
remains useful because it makes the result testable, but implementation should
first prove that the existing hook reaches the new rule. Only a missing link may
be added; duplicating the rule or another duty is not permitted.

**Disposition:** Accept as a bounded plan correction. Update the proposal,
design, and tasks. Preserve Plan Review's thin edit because its current skill
does not directly apply the same writing step.

### Review Finding 2: The required documentation plan is missing

**Concern:** The design discusses documentation but does not record the audience,
lasting need, location, action, relationship effects, and proof for each
affected documentation surface.

**Stage 2 assessment:** Supported. Those decisions can be inferred, but the
accepted planning contract requires them to be explicit.

**Disposition:** Accept as a bounded plan correction. Add a compact
documentation plan covering the canonical standard, both lifecycle consumers,
the distributable mirror, generated OpenSpec integration, the decision not to
add a separate guide, and proof.

### Review Finding 3: Automated Evidence 2 promises behavior that fixtures cannot prove

**Concern:** The proposal says automation will exercise agent workflows and
prove they correct, block, route, or accept plans. The design plans structural
fixtures and tests, which cannot execute or prove agent comprehension.

**Stage 2 assessment:** Supported. Structural tests can prove contract presence,
ownership, and fixture classification. Practical comprehension belongs to
review evidence and Human Acceptance 1.

**Disposition:** Accept as a bounded plan correction. Narrow Automated Evidence
2 and its tasks to structural claims and record their limitations. Do not add a
new behavioral harness merely to preserve the broader wording.

### Review Finding 4: Human acceptance appears in the execution task ledger

**Concern:** Task 5.3 tells Apply to present Human Acceptance 1. Human acceptance
belongs after delivery review, not in implementation tasks.

**Stage 2 assessment:** Supported.

**Disposition:** Accept as a bounded plan correction. Make Apply prepare the
example and record the acceptance item as pending. Leave presentation and the
owner decision to Change Review.

### Review Finding 5: The plan does not yet satisfy its own readability rule

**Concern:** The proposal and design rely on terms such as “canonical owner,”
“protected planning meaning,” “thin lifecycle consumer,” “Fresh Reader,” and
“generated OpenSpec integration” without defining them. The plan also promises
a representative example but contains none.

**Stage 2 assessment:** Supported. The practical problem is clear, but these
terms carry important implementation and scope decisions. The plan should model
the behavior it proposes.

**Disposition:** Accept as a bounded plan correction. Define the few necessary
terms once and add a short before-and-after example that preserves technical
precision while making the decision visible.

## Exact Change Update packet

Change Update is authorized to correct only the existing proposal, design,
tasks, and this review record as follows:

1. Keep the three added behavior requirements and all confirmed boundaries.
2. Change the expected Change Initiate implementation from an unconditional
   skill edit to verification that its existing writing hook reaches the new
   rule; permit only the smallest link correction if proof finds a gap.
3. Add the required documentation-plan mapping.
4. Narrow Automated Evidence 2 and related tasks to structural contract,
   ownership, and fixture-classification proof with an explicit limitation.
5. Remove human-acceptance presentation from the Apply ledger; prepare the
   example and leave Human Acceptance 1 pending for Change Review.
6. Define the unavoidable internal terms and add one concrete before-and-after
   example.

The correction changes no objective, capability set, requirement, authority,
roadmap status, dependency gate, implementation boundary, acceptance result, or
external effect. It returns automatically to Plan Review for a bounded recheck.

## Evidence and acceptance preview

Execution must later prove:

- one proportional rule owns owner-readable planning behavior;
- existing and changed lifecycle consumers remain thin;
- fixtures protect an opaque negative case, a technical positive case, and a
  proportional minor case without claiming to simulate agent comprehension;
- existing confirmation, editorial, Fresh Reader, distribution, and generated-
  integration boundaries remain intact; and
- focused and full-project validation pass.

After delivery review, Human Acceptance 1 asks the owner to read the final rule
and example and explain the author duty, review duty, example boundary, and
explicit non-requirements. No pre-delivery statement satisfies that decision.

## Current result

Change Update applies Review Findings 1–5 and returns the corrected packet for
bounded Plan Review. The corrected result and stability decision appear below.
No execution authority exists.

## Bounded correction return

Change Update changed only `proposal.md`, `design.md`, `tasks.md`, and this
record. It preserved the three added requirements and every confirmed outcome,
boundary, dependency, evidence label, acceptance label, and authority limit.

The correction:

- reuses Change Initiate's existing writing hook unless proof finds a missing
  link;
- adds the required documentation plan;
- limits structural fixtures to claims they can actually prove;
- leaves human-acceptance presentation with Change Review; and
- defines the necessary internal terms and includes a concrete before-and-after
  example.

Bounded Plan Review rechecked only these changed and directly affected
surfaces. It confirmed that:

- Review Finding 1 is resolved by reusing Change Initiate's existing hook and
  permitting only a proved link correction;
- Review Finding 2 is resolved by the six-row documentation plan;
- Review Finding 3 is resolved by limiting fixtures to structural ownership,
  contract, and classification claims and stating their limitation;
- Review Finding 4 is resolved because Apply now prepares evidence while
  Change Review owns presentation and the acceptance decision;
- Review Finding 5 is resolved by five early definitions and one concrete
  before-and-after example;
- the same three added requirements remain applicable and archive safely;
- OpenSpec still reports a complete plan and strict validation passes;
- all 19 focused tests and `git diff --check` pass; and
- the standalone classification, execution dependency, authority limits, and
  adopted packet remain unchanged.

The corrected plan is stable and Apply-ready. Execution remains separately
owner-invoked and must stop until
`establish-experiment-readiness-and-resilient-recovery` is complete.

## Owner-supplied evidence after stable review

During delivery of `establish-experiment-readiness-and-resilient-recovery`, two
new standards sections passed structural tests, strict OpenSpec validation, an
isolated Change Review, and a Fresh Reader check scoped to the separate installed
walkthrough. The owner then reported that the standards writing itself was
“confounding.” The original text compressed setup checks, terminal states,
diagnostics, evidence claims, and recovery into dense paragraphs. It also relied
on specialist terms before giving the reader a concrete sequence.

After the owner directed a plain-language rewrite, the same rules became much
easier to follow when the text:

- stated the practical handoff before listing its inputs;
- defined apparatus, generation, and scored observation before using them;
- organized the method as five ordered steps;
- separated run outcomes, diagnostics, evidence claims, and recovery; and
- named the actor, decision, and stop at each point.

A fresh-context reader then understood the full requested flow and found only one
inconsistent terminal-state label, which was corrected. The underlying
requirements, permissions, safeguards, and recovery boundaries did not change.

### Stage 2 assessment and disposition

This is direct evidence of an owner-comprehension failure in durable standards
text. It is not direct evidence about a planning artifact, so it does not expand
this change into a general documentation rewrite. It is applicable because it
shows the same failure mechanism this plan targets: author context, formal
completeness, term-presence tests, and review of a related guide did not establish
that the intended owner could understand the primary text.

The evidence strengthens three existing plan decisions without changing them:

- practical framing, definitions, examples, and visible decisions matter more
  than replacing technical terms;
- structural fixtures can protect the contract but cannot prove comprehension;
  and
- Human Acceptance 1 must remain a real owner judgment after delivery review.

No proposal, design, requirement, task, dependency, authority, or acceptance
change is warranted. Execution may use this observed failure and rewrite as
provenance for the already-planned opaque and understandable fixtures, while
keeping those fixtures focused on planning artifacts. The plan remains stable,
Apply-ready, blocked on completion of the overlapping experiment-readiness
change, and separately dependent on owner-invoked Change Execute authority.

## Feedback Item 1: Correct the nonexistent skill-mirror path

**Source:** Execution-entry inspection and owner-authorized Change Update on
2026-08-24.

**Concern:** The documentation plan and Task 3.3 required changed lifecycle
skills to be mirrored under `.openspec-kit/skills/`, but that directory does
not exist. The repository's declared distribution payload ships
`.agents/skills/osgk-*/` directly, and the installer projects those source
skills to the installed target.

**Stage 2 assessment:** Supported. Creating a second source mirror would
contradict the established distribution model. Replacing that path with the
existing source-and-projection contract corrects the plan without changing its
intended installed behavior or proof strength.

**Disposition:** Accept as a bounded plan correction. Change only `design.md`,
`tasks.md`, and this record. Preserve every requirement, implementation
outcome, dependency, evidence label, acceptance obligation, roadmap decision,
and execution boundary. Return automatically through bounded Plan Review.

## Distribution-path correction return

Change Update replaced the nonexistent mirror requirement with the repository's
declared distribution model: changed Kit skills remain in
`.agents/skills/osgk-*/`, and focused distribution and installation tests prove
their target projection. No proposal, delta specification, implementation
outcome, evidence label, acceptance obligation, dependency, or roadmap meaning
changed.

## Bounded distribution-path recheck

- **Entry:** Automatic handoff from Change Update.
- **Review baseline:** `384dc2c8aea5e0b03dd5765932dcd0236c584250`.
- **Working commit:** `bde9dbffeae4eea0106c59a7558abd661c10af73`.
- **Coverage:** Bounded. The changed wording, its direct distribution effect,
  and its evidence dependencies are exact; protected planning meaning remains
  unchanged.
- **Rigor:** Verification. The correction is narrow, reversible, and directly
  proved by the distribution manifest, installer projection, and focused tests.
- **Stage 1:** Context-integrated under the automatic Verification route. No
  material finding or limitation requires disposition.

Plan Review confirmed that:

- `.agents/skills/osgk-*/` is the declared source distribution boundary;
- the installer projects those source skills to installed targets without a
  second `.openspec-kit/skills/` source tree;
- the documentation plan and task ledger now describe that same architecture;
- no proposal, requirement, scenario, implementation outcome, dependency,
  evidence label, Human Acceptance 1 obligation, roadmap decision, or
  execution boundary changed;
- the existing delta specifications remain applicable and the specification
  classification remains unchanged;
- 15 focused distribution, installation, and OpenSpec documentation tests,
  strict OpenSpec validation, and `git diff --check` pass; and
- Automated Evidence 1-3 remain feasible while Human Acceptance 1 remains
  pending for Change Review.

The corrected plan is stable and Apply-ready. The completed overlap dependency
remains archived, and the owner's original execution authority remains
applicable to this unchanged implementation outcome.
